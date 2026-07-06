const multer = require("multer");
const path = require("path");
const fs = require("fs");

// absolute safe path
const uploadPath = path.join(process.cwd(), "uploads");

// auto-create folder if not exists
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + path.extname(file.originalname)
        );
    }
});

const upload = multer({ storage });

module.exports = upload;