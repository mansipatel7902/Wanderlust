require("dotenv").config();
const mongoose = require('mongoose');
const initdata = require('./data.js');
const Listing = require('../models/listing.js');

const MONGODB_URL = process.env.MONGODB_URL;

async function main() {
    await mongoose.connect(MONGODB_URL);
    console.log("Connected to MongoDB");
}
const initDB = async () => {
    await Listing.deleteMany({});
    
    initdata.data= initdata.data.map(obj => ({
        ...obj,
        owner: "6b33ce407683ea30844f7dde" 
    }));
    await Listing.insertMany(initdata.data);
    console.log("Database initialized with data");
}
initDB();


main().catch((err) =>{
    console.error(err);
});
