// Importing the Cloudinary library
const cloudinary = require("cloudinary").v2;

// Importing environment variables
require("dotenv").config();

// Function to establish cloudinary connection
const cloudinaryConnect = () => {
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  } catch (err) {
    console.log("Error Connecting Cloudinary");
    console.error(err);
  }
};

// Exporting connection
module.exports = cloudinaryConnect;
