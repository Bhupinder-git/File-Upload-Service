// Importing
const express = require('express');
require('dotenv').config();
const fileUpload = require('express-fileupload');
const connectWithRetry = require('./config/database');
const cloudinaryConnect = require('./config/cloudinary');
const Upload = require('./routes/FileUpload');


// Initializing app
const app = express();
const port = process.env.PORT || 4000;

// Middleware to parse JSON body 
app.use(express.json());

// Middleware for uploading files 
app.use(fileUpload({
    useTempFiles : true,
    tempFileDir : '/tmp/'
}));

// DB Connection
connectWithRetry();

// Cloudinary Connection
cloudinaryConnect();

// Mounting api routes
app.use('/api/v1/upload', Upload);

// Starting the server
app.listen(port, () => console.log(`App is running at ${port}`));

// Default route
app.get('/', (req,res) => {
    res.status(200).send("<h1>Hello Jee Kaise Ho Saare!</h1>");
});
