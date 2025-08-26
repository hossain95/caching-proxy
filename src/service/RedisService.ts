import { RedisClient } from "../config/RedisClient";

export class RedisService {
    private readonly ttl: number;
    private redisClient = RedisClient.getClient();

    constructor() {
        this.ttl = 300;
    }

    async setCache(key: string, value: string): Promise<void> {
        console.log("Set cache:", key);
        await this.redisClient.setex(key, this.ttl, value);
    }

    async getCache(key: string): Promise<string | null> {
        console.log("Get cache:", key);
        return this.redisClient.get(key);
    }
}
