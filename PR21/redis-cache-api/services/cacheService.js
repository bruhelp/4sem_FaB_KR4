const { redisClient } = require("../config/redis");

async function saveToCache(key, data, ttl) {
    try {
        await redisClient.set(
            key,
            JSON.stringify(data),
            {
                EX: ttl
            }
        );
    } catch (error) {
        console.error("Save cache error:", error);
    }
}

async function invalidateUsersCache(id = null) {
    try {
        await redisClient.del("users:all");

        if (id) {
            await redisClient.del(`users:${id}`);
        }
    } catch (error) {
        console.error("Users cache invalidate error:", error);
    }
}

async function invalidateProductsCache(id = null) {
    try {
        await redisClient.del("products:all");

        if (id) {
            await redisClient.del(`products:${id}`);
        }
    } catch (error) {
        console.error("Products cache invalidate error:", error);
    }
}

module.exports = {
    saveToCache,
    invalidateUsersCache,
    invalidateProductsCache
};