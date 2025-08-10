import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current directory for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const publicPath = path.join(__dirname, '..', 'public');
    cb(null, publicPath);
  },
  filename: (req, file, cb) => {  
    cb(null, Date.now() + '-' + file.originalname);
  } 
});

const upload = multer({ storage });
export default upload;
