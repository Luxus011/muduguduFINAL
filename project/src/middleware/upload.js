const multer = require('multer');
const path   = require('path');
const fs     = require('fs');

// On Render, the filesystem is ephemeral — files written to disk are lost on restart.
// For production, use cloud storage (Cloudinary, AWS S3, etc.).
// For now we use memoryStorage in production and diskStorage in development.

let storage;

if (process.env.NODE_ENV === 'production') {
  // Memory storage — files available in req.file.buffer
  storage = multer.memoryStorage();
} else {
  const uploadDir = process.env.UPLOAD_DIR
    ? path.resolve(process.env.UPLOAD_DIR)
    : path.join(__dirname, '../../public/assets/uploads');

  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename:    (req, file, cb) => {
      const ext  = path.extname(file.originalname);
      const name = `worker_${req.userId}_${Date.now()}${ext}`;
      cb(null, name);
    },
  });
}

const fileFilter = (req, file, cb) => {
  const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
  const ext = path.extname(file.originalname).toLowerCase();
  allowed.includes(ext) ? cb(null, true) : cb(new Error('Only JPG/PNG/WEBP allowed'));
};

module.exports = multer({
  storage,
  fileFilter,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 },
});
