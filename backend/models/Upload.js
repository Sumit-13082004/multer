import mongoose from "mongoose";

const uploadSchema = mongoose.Schema({
    singleImage: {
        type: String,
        default: "",
    },
    multipleImage: [
        {
            type: String,
            default: "",
        }
    ]
});

export default mongoose.model("UploadImage", uploadSchema);