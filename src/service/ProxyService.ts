import express from "express";
import { getOrigin } from "../config/origin-config";
import { RedisService } from "./RedisService";

export class ProxyService {
    redisService = new RedisService();

    handleProxyRequest = async (req: express.Request, res: express.Response) => {
        const forwardUrl = `${getOrigin()}${req.originalUrl}`;

        console.log(`Forward URL: ${forwardUrl}`);

        const cacheData = await this.redisService.getCache(forwardUrl);
        if (cacheData) {
            console.log("✅ Cache HIT for key:", forwardUrl);
            res.setHeader("X-Cache", "HIT");
            return res.status(200).json(JSON.parse(cacheData));
        }

        console.log("❌ Cache MISS. Fetching from origin...");
        const restResponse = await fetch(forwardUrl);
        const restData = await restResponse.json();

        await this.redisService.setCache(forwardUrl, JSON.stringify(restData));

        res.setHeader("X-Cache", "MISS");
        return res.status(200).json(restData);
    };
}
