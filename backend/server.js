import express from "express";
import path from 'path';
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import uploadRoutes from "./routes/uploadRoutes.js"
import cors from "cors"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors())

app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {}));

app.use('/api/upload', uploadRoutes);

app.listen(3000, () => {
    connectDB();
    console.log("Server is listening to port 3000");
});