const { redisClient } = require("../config/redis");

function cacheMiddleware(keyBuilder, ttl) {
    return async (req, res, next) => {
        try {
            const key = keyBuilder(req);

            const cachedData = await redisClient.get(key);

            if (cachedData) {
                return res.json({
                    source: "cache",
                    data: JSON.parse(cachedData)
                });
            }

            req.cacheKey = key;
            req.cacheTTL = ttl;

            next();

        } catch (error) {
            console.error("Cache error:", error);
            next();
        }
    };
}

module.exports = cacheMiddleware;