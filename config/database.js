// Importing mongoose
const mongoose = require('mongoose');

// Importing env variables
require('dotenv').config();

// Function to establish connection with RETRY logic
const connectWithRetry = function(){
    console.log("Attempting MongoDB Connection...");
    mongoose.connect(process.env.DATABASE_URL)
    .then(() => console.log("✅ DB Connected Successfully"))
    .catch((err) => {
        console.log("❌ Error Connecting DB");
        console.error(err);
        console.log("Trying MongoDB Connection in 5 seconds...");
        setTimeout(connectWithRetry, 5000);
    });
}

// Exporting
module.exports = connectWithRetry;