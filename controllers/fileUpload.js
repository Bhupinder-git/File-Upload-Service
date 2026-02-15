// Importing Model
const File = require("../models/File");

// Importing Cloudinary
const cloudinary = require("cloudinary").v2;

// Handler Function for localFileUpload
exports.localFileUpload = async (req, res) => {
  try {
    // Check if files are uploaded
    if (!req.files || !req.files.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded. Please upload a file.",
      });
    }

    // Fetching file
    const file = req.files.file;
    console.log("File Agyi Ji :", file);

    // Check if file has a valid name
    if (!file.name) {
      return res.status(400).json({
        success: false,
        message: "Invalid file. File name is missing.",
      });
    }

    // getting the extension of the file
    const ext = file.name.split(".")[1];

    if (!ext) {
      return res.status(400).json({
        success: false,
        message: "Invalid file format. File extension is missing.",
      });
    }

    // Path where we are going to store this file
    const path = __dirname + "/Uploads/" + Date.now() + `.${ext}`;
    console.log("Path :", path);

    // moving the file to the path defined before
    file.mv(path, (err) => console.log(err));

    res.json({
      success: true,
      message: "Local File Uploaded Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error Occurred During Local File Upload",
    });
  }
};

// Function to check file type supported or not
function isFileTypeSupported(fileType, supportedTypes) {
  return supportedTypes.includes(fileType);
}

// Function to upload file on cloudinary
async function uploadFileToCloudinary(file, folder,quality) {
  console.log("File Temp Path ->", file.tempFilePath);
  const options = { folder };
  options.resource_type = "auto";
  if(quality){
    options.quality = quality;
  }
  return await cloudinary.uploader.upload(file.tempFilePath, options);
}

// Handler function for Cloudinary imageUpload
exports.imageUpload = async (req, res) => {
  try {
    // 1.Fetch Data
    const { name, tags, email } = req.body;
    console.log(`Name -> ${name}\nTags -> ${tags}\nemail -> ${email}`);

    // Check if files are uploaded
    if (!req.files || !req.files.imageFile) {
      return res.status(400).json({
        success: false,
        message: "No image file uploaded. Please upload an image file.",
      });
    }

    const image = req.files.imageFile;
    console.log(`Image -> ${image}`);

    // 2.Validation

    // Check if image has a valid name
    if (!image.name) {
      return res.status(400).json({
        success: false,
        message: "Invalid image file. File name is missing.",
      });
    }

    // Check if the type is supported or not
    const supportedTypes = ["jpg", "jpeg", "png"];
    const imageType = image.name.split(".")[1]?.toLowerCase();
    console.log(`Image Type -> ${imageType}`);

    if (!imageType) {
      return res.status(400).json({
        success: false,
        message: "Invalid file format. File extension is missing.",
      });
    }

    if (!isFileTypeSupported(imageType, supportedTypes)) {
      return res.status(400).json({
        success: false,
        message:
          "File format not supported. Please upload JPG, JPEG, or PNG files.",
      });
    }

    // 3.Image type supported then upload it
    console.log("Uploading the image on cloudinary...");
    const response = await uploadFileToCloudinary(image, "Codehelp");
    console.log(response);

    // 4.Save it in DB
    const imageData = await File.create({
      name,
      url: response.secure_url,
      tags,
      email,
    });

    // 5.Sending successful response
    res.status(200).json({
      success: true,
      imageUrl: response.secure_url,
      message: "Image Uploaded Successfully",
    });
  } catch (err) {
    console.error("Cloudinary Upload Error:", err);
    res.status(500).json({
      success: false,
      message: "Error Occurred During Cloudinary Image Upload",
    });
  }
};

// Handler Function for Cloudinary Video Upload
exports.videoUpload = async (req, res) => {
  try {
    // 1.Fetch Data
    const { name, tags, email } = req.body;
    console.log(`Name -> ${name}\ntags -> ${tags}\nemail -> ${email}`);

    // Check if files are uploaded
    if (!req.files || !req.files.videoFile) {
      return res.status(400).json({
        success: false,
        message: "No video file uploaded. Please upload a video file.",
      });
    }

    const video = req.files.videoFile;
    console.log(`Video -> ${video}`);

    // 2.Validation

    // check if video has a valid name
    if (!video.name) {
      return res.status(400).json({
        success: false,
        message: "Invalid video file. File name is missing.",
      });
    }

    // check if video is of supported type or not
    const supportedTypes = ["mov", "mp4", "mkv"];
    const videoType = video.name.split(".")[1].toLowerCase();
    console.log(`Video Type -> ${videoType}`);

    if (!videoType) {
      return res.status(400).json({
        success: false,
        message: "Invalid file format. File ext. is missing.",
      });
    }

    if (!isFileTypeSupported(videoType, supportedTypes)) {
      return res.status(400).json({
        success: false,
        message:
          "File format not supported. Please upload MOV, MP4, or MKV files.",
      });
    }

    // Check video file size (should be less than 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB in bytes
    if (video.size > maxSize) {
      return res.status(400).json({
        success: false,
        message:
          "File size too large. Please upload a video file smaller than 10MB.",
      });
    }

    // 3.Video type supported and size is valid, then upload it
    console.log("Uploading the video on cloudinary....");
    const response = await uploadFileToCloudinary(video, "Codehelp");
    console.log(response);

    // 4.Saving it in DB
    const videoData = await File.create({
      name,
      url: response.secure_url,
      tags,
      email,
    });

    // 5.Sending successful response
    res.status(200).json({
      success: true,
      videoUrl: response.secure_url,
      message: "Video Uploaded Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error Occurred During Cloudinary Video Uplaod",
    });
  }
};

// Handler Function for Cloudinary Image Upload (upto 1MB)
exports.imageCompressUpload = async (req, res) => {
  try {
    // 1.Fetch Data
    const { name, tags, email } = req.body;
    console.log(`Name -> ${name}\nTags -> ${tags}\nemail -> ${email}`);

    // Check if files are uploaded
    if (!req.files || !req.files.imageFile) {
      return res.status(400).json({
        success: false,
        message: "No image file uploaded. Please upload an image file.",
      });
    }

    const image = req.files.imageFile;
    console.log(`Image -> ${image}`);

    // 2.Validation

    // Check if image has a valid name
    if (!image.name) {
      return res.status(400).json({
        success: false,
        message: "Invalid image file. File name is missing.",
      });
    }

    // Check if the type is supported or not
    const supportedTypes = ["jpg", "jpeg", "png"];
    const imageType = image.name.split(".")[1]?.toLowerCase();
    console.log(`Image Type -> ${imageType}`);

    if (!imageType) {
      return res.status(400).json({
        success: false,
        message: "Invalid file format. File extension is missing.",
      });
    }

    if (!isFileTypeSupported(imageType, supportedTypes)) {
      return res.status(400).json({
        success: false,
        message:
          "File format not supported. Please upload JPG, JPEG, or PNG files.",
      });
    }

    // Check image file size(Should be less than 2MB)
    const maxSize = 2 * 1024 * 1024;
    if (image.size > maxSize) {
      return res.status(400).json({
        success: false,
        message: "File size too large. Please upload a image file smaller than 2MB."
      });
    }

    // 3.Image type supported then upload it
    console.log("Uploading the image on cloudinary...");
    const response = await uploadFileToCloudinary(image, "Codehelp",50);
    console.log(response);

    // 4.Save it in DB
    const imageData = await File.create({
      name,
      url: response.secure_url,
      tags,
      email,
    });

    // 5.Sending successful response
    res.status(200).json({
      success: true,
      imageUrl: response.secure_url,
      message: "Image Uploaded Successfully",
    });
  } catch (err) {
    console.error("Cloudinary Upload Error:", err);
    res.status(500).json({
      success: false,
      message: "Error Occurred During Cloudinary Image Upload",
    });
  }
};