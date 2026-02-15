// Importing Mongoose
const mongoose = require('mongoose');

// Importing node-mailer
const nodeMailer = require('nodemailer');

// Importing env variables
require('dotenv').config();

const fileSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    url : {
        type : String,
        required : true
    },
    tags : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
    }
});

// Post Middleware : Send Email just after doc created
fileSchema.post("save", async function(doc){
    try{
        console.log(`DOC -> ${doc}`);

        // 1. Creating transporter
        let transporter = nodeMailer.createTransport({
            host : process.env.MAIL_HOST,
            auth : {
                user : process.env.MAIL_USER,
                pass : process.env.MAIL_PASS,
            },
        })

        // 2. Sending email
        let info = await transporter.sendMail({
            from : `CodeHelp`,
            to : doc.email,
            subject : "New File Uploaded on Cloudinary",
            html : `<h2>Hello Jee</h2> <p>File Uploaded</p> View here : <a href="${doc.url}">${doc.url}</a>`
        });

        console.log(`Info -> ${info}`);
    }catch(err){
        res.status(500).json({
            success : false,
            message : "Error Occurred While Sending Mail!"
        });
    }
})

// Creating model
const File = mongoose.model("File",fileSchema);

// Exporting the model
module.exports = File;