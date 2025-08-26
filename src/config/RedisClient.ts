import Redis from "ioredis";

export class RedisClient {
    private static instance: Redis | null = null;

    static async init() {
        if (!this.instance) {
            this.instance = new Redis({
                host: "127.0.0.1",
                port: 6379,
            });

            await new Promise<void>((resolve, reject) => {
                this.instance?.once("ready", () => {
                    console.log("✅ Redis connected");
                    resolve();
                });
                this.instance?.once("error", (err) => reject(err));
            });
        }
    }

    static getClient(): Redis {
        if (!this.instance) {
            throw new Error("Redis not initialized. Call RedisClient.init()");
        }
        return this.instance;
    }

    static async clearCache(): Promise<void> {
        if (this.instance) {
            await this.instance.flushall();
            console.log("🧹 Redis cache cleared!");
        }
    }

    static async disconnect(): Promise<void> {
        if (this.instance) {
            await this.instance.quit();
            this.instance = null;
            console.log("🛑 Redis disconnected");
        }
    }
}
