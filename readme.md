# 🚀 Caching Proxy Server CLI

A simple **Command Line Interface (CLI)** tool to start a caching proxy server.
It forwards requests to the origin server and caches the responses in **Redis**.
If the same request is made again, the cached response is returned instead of forwarding the request.

👉 Project specification from [roadmap.sh](https://roadmap.sh/projects/caching-server).

---

## ✨ Features

* Start a proxy server on a custom port
* Forward requests to a given origin URL
* Cache responses using **Redis**
* Clear cache with a single command
* Configurable using `.env`

---

## 📦 Installation

Clone the repository and install dependencies:

```bash

git clone <your-repo-url>
cd caching-proxy
npm install
```

(Optional) Link it globally for convenience:

```bash

npm link
```

---

## ⚙️ Configuration

Create a `.env` file in the project root:

```env
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_TTL=3600   # default cache TTL in seconds
```

---

## 🖥️ Usage

Start the caching proxy server:

```bash

caching-proxy --port <port> --origin <origin-url>
```

Clear the cache:

```bash

caching-proxy --clear-cache
```

Show help:

```bash

caching-proxy --help
```

---

## 🛠️ Example

```bash

# Start proxy on port 4000 with example origin
caching-proxy --port 4000 --origin https://dummyjson.com

# Fetch data via proxy
curl http://localhost:4000/products
```

On the first request, the response is fetched from dummyjson.com API and cached.
Subsequent requests are served from Redis cache.

---

## 📖 Scripts

For building:

```bash

npm run build
```

---

## 🧹 Cache Management

* Cache is stored in Redis with a configurable TTL (default: `3600s`).
* Use `--clear-cache` to manually clear all cached entries.

---

## 📌 License

MIT License © 2025
