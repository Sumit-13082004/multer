import { useEffect, useState } from "react";

export default function ImageGallery({ prop }) {
    const [images, setImages] = useState(null);
    const [selectedImg, setSelectedImg] = useState(null);
    // const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     const fetchImages = async () => {
    //         try {
    //             const res = await fetch("http://localhost:3000/api/upload/single-file");
    //             const data = await res.json();
    //             setImages(data);
    //         } catch (err) {
    //             console.error("Failed to fetch images", err);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     fetchImages();
    // }, []);

    useEffect(() => {
        setImages([prop]);
    }, [prop]);
    // if (loading) {
    //     return <p className="text-center mt-10">Loading images...</p>;
    // }

    return (
        <>
            {/* Gallery */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-4">
                {images && images.map((img) => (
                    <div
                        key={img.imageUpload._id}
                        className="cursor-pointer overflow-hidden rounded-lg"
                        onClick={() => setSelectedImg(img)}
                    >
                        <img
                            src={img.imageUpload.singleImage}
                            alt="title"
                            className="w-full h-40 object-cover transition-transform duration-300 hover:scale-110"
                        />
                    </div>
                ))}
            </div>

            {/* Modal */}
            {/* {selectedImg && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
                    onClick={() => setSelectedImg(null)}
                >
                    <div
                        className="max-w-3xl w-[90%]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImg.url}
                            alt={selectedImg.title}
                            className="w-full rounded-lg"
                        />
                        <p className="text-white text-center mt-2">
                            {selectedImg.title}
                        </p>
                    </div>
                </div>
            )} */}
        </>
    );
}
