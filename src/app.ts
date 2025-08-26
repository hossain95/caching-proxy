import express from "express";
import { ProxyService } from "./service/ProxyService";
import dotenv from "dotenv";
import {RedisClient} from "./config/RedisClient";

dotenv.config();

const app = express();


async function bootstrap() {
    await RedisClient.init();

    const proxy = new ProxyService();
    app.use(proxy.handleProxyRequest)
}

bootstrap().catch((err) => {
    console.error("Failed to start app:", err);
});

export default app;

