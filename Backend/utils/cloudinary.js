const { v2: cloudinary } = require("cloudinary");
const dotenv = require("dotenv");
dotenv.config() //ye karke object ko call kar dunga

cloudinary.config({ //& iske andar object pass karna hota hai
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.API_KEY,
    api_secret:process.env.API_SECRET
});

module.exports = cloudinary;