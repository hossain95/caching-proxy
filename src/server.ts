import app from "./app";
import * as http from "node:http";
import { setOriginConfig } from "./config/origin-config";
import { RedisClient } from "./config/RedisClient";

export const startServer = async (port: number, origin: string) => {
    setOriginConfig(origin, port);

    const server = http.createServer(app);

    server.listen(port, () => {
        console.log(`🚀 Server running on port ${port}`);
    });

    server.on("error", (err: NodeJS.ErrnoException) => {
        console.error(`\nPort ${port} is already in use\n`);
        console.error(err.stack);
        process.exit(1);
    });
};
