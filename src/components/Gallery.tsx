import { useState } from "react";
import "./Gallery.css";

interface GalleryProps {
    images: string[];
}

function Gallery({ images }: GalleryProps) {
    const [isOpen, setOpen] = useState(false);
    const [activeUrl, setActiveUrl] = useState('');

    const openImage = (url: string) => {
        setActiveUrl(url);
        setOpen(true);
    };

    return (
        <>
            {isOpen && (
                <div className="gallery-modal" onClick={() => setOpen(false)}>
                    <img src={activeUrl} className="gallery-modal-img" />
                </div>
            )}
            <div className="gallery-wrapper">
            <div className="gallery-grid">
                {images.map((img, i) => (
                    <div key={i} className="gallery-item" onClick={() => openImage(img)}>
                        <img src={img} className="gallery-thumbnail" />
                    </div>
                ))}
            </div>
            </div>
        </>
    );
}

export default Gallery;
