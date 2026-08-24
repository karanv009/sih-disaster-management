const mongoose= require("mongoose");
const dns = require("dns");

const config=require("./config");

async function connectDB(){
    if (config.MONGO_DNS_SERVERS.length > 0) {
        dns.setServers(config.MONGO_DNS_SERVERS);
    }

    await mongoose.connect(config.MONGO_URI)

    console.log("connected to db");
}

module.exports=connectDB;