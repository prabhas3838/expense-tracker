import React, { useRef, useState } from "react";

const Profileselector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setImage(file);

      // Create preview of the selected image
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);

    // Clear file input manually
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      
      {/* Hidden File Input */}
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {/* Image Preview Area */}
      {previewUrl ? (
        <img
          src={previewUrl}
          alt="Profile Preview"
          className="w-32 h-32 object-cover rounded-full border-2 border-violet-500"
        />
      ) : (
        <div className="w-32 h-32 rounded-full border-2 border-dashed border-slate-400 flex items-center justify-center text-slate-500 text-sm">
          No Image
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onChooseFile}
          className="px-4 py-1 rounded-md bg-violet-600 text-white text-sm hover:bg-violet-700"
        >
          Choose Photo
        </button>

        {previewUrl && (
          <button
            type="button"
            onClick={handleRemoveImage}
            className="px-4 py-1 rounded-md bg-red-500 text-white text-sm hover:bg-red-600"
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
};

export default Profileselector;
