#!/usr/bin/env node

import { Command } from "commander";
import { startServer } from "./server";
import { RedisClient } from "./config/RedisClient";

const program = new Command();

program
    .option("--port <port>", "Port for proxy server", "3000")
    .option("--origin <url>", "Origin url for forward requests")
    .option("--clear-cache", "Clear the cache");

program.parse(process.argv);

const options = program.opts();

async function clearCache() {
    await RedisClient.clearCache();
    await RedisClient.disconnect();
}

(async () => {
    if (options.clearCache) {
        await clearCache();
    } else if (options.port && options.origin) {
        await RedisClient.init();
        await startServer(options.port, options.origin);
    } else {
        program.help();
    }
})();
