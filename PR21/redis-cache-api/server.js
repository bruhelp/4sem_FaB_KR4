const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const cacheMiddleware = require("./middleware/cacheMiddleware");

const {
    connectRedis
} = require("./config/redis");

const {
    saveToCache,
    invalidateUsersCache,
    invalidateProductsCache
} = require("./services/cacheService");

const app = express();

app.use(express.json());

const PORT = 3000;

const ACCESS_SECRET = "access_secret";
const REFRESH_SECRET = "refresh_secret";

const USERS_CACHE_TTL = 60;
const PRODUCTS_CACHE_TTL = 600;

const users = [];
const products = [];

const refreshTokens = new Set();

function generateAccessToken(user) {
    return jwt.sign(
        {
            sub: user.id,
            username: user.username,
            role: user.role
        },
        ACCESS_SECRET,
        {
            expiresIn: "15m"
        }
    );
}

function generateRefreshToken(user) {
    return jwt.sign(
        {
            sub: user.id,
            username: user.username,
            role: user.role
        },
        REFRESH_SECRET,
        {
            expiresIn: "7d"
        }
    );
}

function authMiddleware(req, res, next) {

    const header = req.headers.authorization || "";

    const [scheme, token] = header.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({
            error: "Unauthorized"
        });
    }

    try {

        const payload = jwt.verify(
            token,
            ACCESS_SECRET
        );

        const user = users.find(
            u => u.id === payload.sub
        );

        if (!user || user.blocked) {
            return res.status(401).json({
                error: "User blocked or not found"
            });
        }

        req.user = payload;

        next();

    } catch {
        return res.status(401).json({
            error: "Invalid token"
        });
    }
}

function roleMiddleware(roles) {
    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                error: "Forbidden"
            });
        }

        next();
    };
}

//
// AUTH
//

app.post("/api/auth/register", async (req, res) => {

    const { username, password, role } = req.body;

    const exists = users.find(
        u => u.username === username
    );

    if (exists) {
        return res.status(409).json({
            error: "User exists"
        });
    }

    const passwordHash =
        await bcrypt.hash(password, 10);

    const user = {
        id: String(users.length + 1),
        username,
        passwordHash,
        role: role || "user",
        blocked: false
    };

    users.push(user);

    res.status(201).json(user);
});

app.post("/api/auth/login", async (req, res) => {

    const { username, password } = req.body;

    const user = users.find(
        u => u.username === username
    );

    if (!user) {
        return res.status(401).json({
            error: "Invalid credentials"
        });
    }

    const valid =
        await bcrypt.compare(
            password,
            user.passwordHash
        );

    if (!valid) {
        return res.status(401).json({
            error: "Invalid credentials"
        });
    }

    const accessToken =
        generateAccessToken(user);

    const refreshToken =
        generateRefreshToken(user);

    refreshTokens.add(refreshToken);

    res.json({
        accessToken,
        refreshToken
    });
});

//
// USERS
//

app.get(
    "/api/users",
    authMiddleware,
    roleMiddleware(["admin"]),
    cacheMiddleware(
        () => "users:all",
        USERS_CACHE_TTL
    ),
    async (req, res) => {

        const data = users.map(u => ({
            id: u.id,
            username: u.username,
            role: u.role,
            blocked: u.blocked
        }));

        await saveToCache(
            req.cacheKey,
            data,
            req.cacheTTL
        );

        res.json({
            source: "server",
            data
        });
    }
);

app.get(
    "/api/users/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    cacheMiddleware(
        req => `users:${req.params.id}`,
        USERS_CACHE_TTL
    ),
    async (req, res) => {

        const user =
            users.find(
                u => u.id === req.params.id
            );

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        const data = {
            id: user.id,
            username: user.username,
            role: user.role,
            blocked: user.blocked
        };

        await saveToCache(
            req.cacheKey,
            data,
            req.cacheTTL
        );

        res.json({
            source: "server",
            data
        });
    }
);

app.put(
    "/api/users/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    async (req, res) => {

        const user =
            users.find(
                u => u.id === req.params.id
            );

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        Object.assign(user, req.body);

        await invalidateUsersCache(user.id);

        res.json(user);
    }
);

app.delete(
    "/api/users/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    async (req, res) => {

        const user =
            users.find(
                u => u.id === req.params.id
            );

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        user.blocked = true;

        await invalidateUsersCache(user.id);

        res.json({
            message: "User blocked"
        });
    }
);

//
// PRODUCTS
//

app.post(
    "/api/products",
    authMiddleware,
    roleMiddleware(["admin"]),
    async (req, res) => {

        const product = {
            id: String(products.length + 1),
            name: req.body.name,
            price: req.body.price,
            description: req.body.description
        };

        products.push(product);

        await invalidateProductsCache();

        res.status(201).json(product);
    }
);

app.get(
    "/api/products",
    authMiddleware,
    cacheMiddleware(
        () => "products:all",
        PRODUCTS_CACHE_TTL
    ),
    async (req, res) => {

        await saveToCache(
            req.cacheKey,
            products,
            req.cacheTTL
        );

        res.json({
            source: "server",
            data: products
        });
    }
);

app.get(
    "/api/products/:id",
    authMiddleware,
    cacheMiddleware(
        req => `products:${req.params.id}`,
        PRODUCTS_CACHE_TTL
    ),
    async (req, res) => {

        const product =
            products.find(
                p => p.id === req.params.id
            );

        if (!product) {
            return res.status(404).json({
                error: "Product not found"
            });
        }

        await saveToCache(
            req.cacheKey,
            product,
            req.cacheTTL
        );

        res.json({
            source: "server",
            data: product
        });
    }
);

app.put(
    "/api/products/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    async (req, res) => {

        const product =
            products.find(
                p => p.id === req.params.id
            );

        if (!product) {
            return res.status(404).json({
                error: "Product not found"
            });
        }

        Object.assign(product, req.body);

        await invalidateProductsCache(product.id);

        res.json(product);
    }
);

app.delete(
    "/api/products/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    async (req, res) => {

        const index =
            products.findIndex(
                p => p.id === req.params.id
            );

        if (index === -1) {
            return res.status(404).json({
                error: "Product not found"
            });
        }

        products.splice(index, 1);

        await invalidateProductsCache(req.params.id);

        res.json({
            message: "Product deleted"
        });
    }
);

connectRedis().then(() => {

    app.listen(PORT, () => {
        console.log(
            `Server started: http://localhost:${PORT}`
        );
    });

});