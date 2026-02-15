# File Upload Service

A robust Node.js file upload service that supports local file storage and cloud-based uploads using Cloudinary. The application provides multiple upload options including image compression and video uploads, with automatic email notifications for successful uploads.

## Features

- **Local File Upload**: Save files directly to the server
- **Image Upload**: Upload images to Cloudinary with format validation (JPG, JPEG, PNG)
- **Video Upload**: Upload videos to Cloudinary with size and format validation (MOV, MP4, MKV)
- **Image Compression**: Upload compressed images to Cloudinary (quality: 50%)
- **Email Notifications**: Automatic email notifications sent after successful file uploads
- **MongoDB Integration**: Store file metadata including name, URL, tags, and email
- **Validation**: Comprehensive file type and size validation
- **Error Handling**: Robust error handling for upload failures

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database for storing file metadata
- **Mongoose** - MongoDB ODM
- **Cloudinary** - Cloud storage for images and videos
- **express-fileupload** - File upload middleware
- **Nodemailer** - Email service
- **dotenv** - Environment variable management

## Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Cloudinary account
- Email service credentials (SMTP)

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd 08FileUpload
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```env
PORT=4000
DATABASE_URL=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
MAIL_HOST=your_mail_host
MAIL_USER=your_mail_user
MAIL_PASS=your_mail_password
```

4. Start the server:

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:4000`

## Environment Variables

| Variable                | Description                 |
| ----------------------- | --------------------------- |
| `PORT`                  | Server port (default: 4000) |
| `DATABASE_URL`          | MongoDB connection string   |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name       |
| `CLOUDINARY_API_KEY`    | Cloudinary API key          |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret       |
| `MAIL_HOST`             | SMTP mail host              |
| `MAIL_USER`             | Email username              |
| `MAIL_PASS`             | Email password              |

## API Endpoints

### Base URL

```
http://localhost:4000/api/v1/upload
```

### 1. Local File Upload

**Endpoint:** `POST /localFileUpload`

**Request:**

- Content-Type: `multipart/form-data`
- Body:
  - `file`: File to upload

**Response:**

```json
{
  "success": true,
  "message": "Local File Uploaded Successfully"
}
```

### 2. Image Upload (Cloudinary)

**Endpoint:** `POST /imageUpload`

**Request:**

- Content-Type: `multipart/form-data`
- Body:
  - `imageFile`: Image file (JPG, JPEG, PNG)
  - `name`: File name
  - `tags`: Tags for categorization
  - `email`: User email for notification

**Response:**

```json
{
  "success": true,
  "imageUrl": "https://cloudinary.com/...",
  "message": "Image Uploaded Successfully"
}
```

### 3. Video Upload (Cloudinary)

**Endpoint:** `POST /videoUpload`

**Request:**

- Content-Type: `multipart/form-data`
- Body:
  - `videoFile`: Video file (MOV, MP4, MKV, max 10MB)
  - `name`: File name
  - `tags`: Tags for categorization
  - `email`: User email for notification

**Response:**

```json
{
  "success": true,
  "videoUrl": "https://cloudinary.com/...",
  "message": "Video Uploaded Successfully"
}
```

### 4. Compressed Image Upload (Cloudinary)

**Endpoint:** `POST /imageCompressUpload`

**Request:**

- Content-Type: `multipart/form-data`
- Body:
  - `imageFile`: Image file (JPG, JPEG, PNG, max 2MB)
  - `name`: File name
  - `tags`: Tags for categorization
  - `email`: User email for notification

**Response:**

```json
{
  "success": true,
  "imageUrl": "https://cloudinary.com/...",
  "message": "Image Uploaded Successfully"
}
```

## File Validation Rules

### Images

- **Supported formats**: JPG, JPEG, PNG
- **Max size (compressed)**: 2MB
- **Max size (regular)**: No limit

### Videos

- **Supported formats**: MOV, MP4, MKV
- **Max size**: 10MB

## Project Structure

```
08FileUpload/
│
├── config/
│   ├── cloudinary.js      # Cloudinary configuration
│   └── database.js         # MongoDB connection with retry logic
│
├── controllers/
│   ├── fileUpload.js       # Upload handler functions
│   └── Uploads/            # Local file storage directory
│
├── middlewares/            # Custom middleware (if any)
│
├── models/
│   └── File.js             # File schema and email notification logic
│
├── routes/
│   └── FileUpload.js       # API route definitions
│
├── .env                    # Environment variables (not in repo)
├── index.js                # Application entry point
├── package.json            # Project dependencies
└── README.md              # Project documentation
```

## Email Notifications

The application automatically sends email notifications when files are uploaded to Cloudinary. The email includes:

- Confirmation of successful upload
- Direct link to the uploaded file

This is implemented using Mongoose post-save middleware in the File model.

## Error Handling

The application includes comprehensive error handling for:

- Missing files
- Invalid file formats
- File size exceeding limits
- Missing file extensions
- Upload failures
- Database connection errors

## Development

To run the application in development mode with auto-restart:

```bash
npm run dev
```

This uses nodemon to automatically restart the server when file changes are detected.

## Testing the API

You can test the API using tools like:

- Postman
- Thunder Client
- cURL
- Any HTTP client

Example cURL command for local file upload:

```bash
curl -X POST http://localhost:4000/api/v1/upload/localFileUpload \
  -F "file=@/path/to/your/file.txt"
```

## Notes

- Temporary files are stored in `/tmp/` directory during upload processing
- Local uploads are stored in `controllers/Uploads/` directory
- Cloudinary uploads go to the "Codehelp" folder by default
- MongoDB connection includes automatic retry logic with 5-second intervals
- All file uploads are logged to the console for debugging

## License

ISC

## Author

Bhupinder

---

Made with ❤️ using Node.js and Express
