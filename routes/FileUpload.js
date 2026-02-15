// Importing express
const express = require('express');
const router = express.Router();

// Importing Controllers
const {localFileUpload, imageUpload, videoUpload, imageCompressUpload} = require('../controllers/fileUpload');

// Mapping route
router.post("/localFileUpload",localFileUpload);
router.post("/imageUpload",imageUpload);
router.post("/videoUpload",videoUpload);
router.post("/imageCompressUpload",imageCompressUpload);

// Exporting it
module.exports = router;

