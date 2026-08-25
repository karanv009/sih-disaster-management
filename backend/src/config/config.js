const dotenv = require("dotenv");

dotenv.config();

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI is not present in .env");
}

if (!process.env.JWT_ACCESS_SECRET) {
  throw new Error("JWT_ACCESS_SECRET is not present in .env");
}

if (!process.env.JWT_REFRESH_SECRET) {
  throw new Error("JWT_REFRESH_SECRET is not present in .env");
}

const config = {
  MONGO_URI: process.env.MONGO_URI,
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,

  MONGO_DNS_SERVERS: process.env.MONGO_DNS_SERVERS
    ? process.env.MONGO_DNS_SERVERS
        .split(",")
        .map((server) => server.trim())
        .filter(Boolean)
    : [],
};

module.exports = config;