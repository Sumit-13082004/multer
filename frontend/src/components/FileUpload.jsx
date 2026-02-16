import React, { useState } from 'react'
import {
    Upload,
    User,
} from 'lucide-react'
import ImageGallery from './ImageGallery.jsx';

const FileUpload = () => {
    const [avatarData, setAvatarData] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [imageData, setImageData] = useState(null)


    const handleAvatarChange = (event) => {
        const file = event.target.files[0];

        if (!file) return;

        setAvatarData(file);

        const reader = new FileReader();
        reader.onload = (event) => {
            setAvatarPreview(event.target.result);
        }
        reader.readAsDataURL(file);

    }

    const handleUpload = async (event) => {
        const formData = new FormData();
        formData.append("image", avatarData);

        try {
            setLoading(true);

            const res = await fetch('http://localhost:3000/api/upload/single-file', {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            setImageData(data);
            console.log(data);
            alert("Upload successful");

        } catch (error) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center flex-col space-y-4'>
            <div className='w-64 h-64 bg-gray-200 rounded-full flex items-center justify-center'>
                {avatarPreview ? (
                    <img
                        src={avatarPreview}
                        alt='avatar_image'
                        className='w-full h-full rounded-full object-cover'
                    />
                ) : (
                    <User className='w-50 h-50 text-gray-400' />
                )}
            </div>

            <div className='flex flex-col items-center justify-center gap-2'>
                <input
                    type='file'
                    id='avatar'
                    accept='image/*'
                    onChange={handleAvatarChange}
                    className='hidden'
                />
                <label htmlFor="avatar" className='cursor-pointer bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors flex items-center space-x-3'>
                    {/* <Upload className='w-4 h-4' /> */}
                    <span>choose Photo</span>
                </label>
                <button
                    onClick={handleUpload}
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    {loading ? "Uploading..." : "Upload Image"}
                </button>
                <p className='text-xs text-gray-500 mt-1'>JPG, PNG up to 5MB</p>
            </div>
            {imageData && <ImageGallery prop={imageData}/>}
            <ImageGallery prop={imageData}/>
        </div>
    )
}

export default FileUpload;