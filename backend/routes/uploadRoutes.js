import express from "express";
import Upload from "../models/Upload.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post('/single-file', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        const fileUrl = `${req.protocol}://${req.host}/${req.file?.destination}/${req.file?.filename}`;
        
        const uploadedSingleImage = await Upload.create({
            singleImage: fileUrl || "",
        });

        res.status(200).json({ message: "file send successfully", imageUpload: uploadedSingleImage });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;