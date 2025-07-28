import React from "react";

const ImageModal = ({ isOpen, imageUrl, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
      <div className="relative w-full h-full p-4 flex items-center justify-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-3xl font-bold z-50"
        >
          &times;
        </button>

        {/* Image */}
        <img
          src={imageUrl}
          alt="Full Screen"
          className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
          height={"50%"}
          width={"50%"}
        />
      </div>
    </div>
  );
};

export default ImageModal;
