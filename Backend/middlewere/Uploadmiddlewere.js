const multer=require('multer')
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{cb(null,'uploads/')},
    filename: (req, file, cb) => { cb(null, Date.now() + '-' + file.originalname); }
})


const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    
    // Check if the file's MIME type is in the allowed list
    if (allowedTypes.includes(file.mimetype)) {
        // Accept the file
        cb(null, true);
    } else {
        // Reject the file and provide an error message
        cb(new Error('Only .jpeg, .jpg and .png formats are allowed'), false);
    }
};

const upload = multer({ storage, fileFilter });

// Export the upload middleware
module.exports = upload;