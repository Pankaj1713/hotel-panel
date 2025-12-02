import React, { useState, useEffect } from "react";
import { AdaptableCard, DoubleSidedImage } from "components/shared";
import { Upload } from "components/ui";
import { uploadFileToS3 } from "utils/utils";

const BannerImage = ({
  fieldName,
  touched,
  errors,
  title,
  values,
  setFieldValue,
  logo, // now supports array
}) => {
  const [previewImages, setPreviewImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Load initial images (string, array of strings, or array of objects)
  useEffect(() => {
    if (!logo) return;

    if (Array.isArray(logo)) {
      const imgs = logo.map((img) => (typeof img === "string" ? img : img.url));
      setPreviewImages(imgs);
    } else {
      setPreviewImages([logo]);
    }
  }, [logo]);

  const ImageHandler = async (files) => {
    const file = files[0];
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);

    const result = await uploadFileToS3(
      file,
      (progress) => setUploadProgress(progress),
      (err) => console.error("Upload error:", err)
    );

    if (result.success) {
      const updatedList = [...previewImages, result.url];
      setPreviewImages(updatedList);
      setFieldValue(fieldName, updatedList);
    }

    setUploading(false);
  };

  const removeImage = (index) => {
    const updated = previewImages.filter((_, i) => i !== index);
    setPreviewImages(updated);
    setFieldValue(fieldName, updated);
  };

  return (
    <AdaptableCard className="mb-4" divider>
      <h5>{title}</h5>

      <Upload
        draggable
        name={fieldName}
        uploadLimit={1}
        accept="image/*"
        showList={false}
        onChange={(e) => ImageHandler(e)}
      >
        <div className="text-center">
          <DoubleSidedImage
            className="mx-auto"
            src="/img/others/upload.png"
            darkModeSrc="/img/others/upload-dark.png"
          />
          <p className="font-semibold">
            <span className="text-gray-800 dark:text-white">
              Drop your image here, or{" "}
            </span>
            <span className="text-blue-500">browse</span>
          </p>
          <p className="mt-1 opacity-60 dark:text-white">
            Support: jpeg, png, svg
          </p>
        </div>
      </Upload>

      {uploading && (
        <div className="mt-2 text-center">
          <p className="text-sm text-gray-600 dark:text-white">
            Uploading... {uploadProgress}%
          </p>
          <div className="w-full h-2 bg-gray-200 rounded-full mt-1">
            <div
              className="h-2 bg-blue-500 rounded-full"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* MULTIPLE IMAGE PREVIEW */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
        {previewImages.map((img, index) => (
          <div
            key={index}
            className="relative w-40 h-32 border border-gray-300 rounded-xl overflow-hidden bg-gray-100"
          >
            <img
              src={img}
              alt="preview"
              className="object-cover w-full h-full"
            />

            <button
              onClick={() => removeImage(index)}
              type="button"
              className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </AdaptableCard>
  );
};

export default BannerImage;
