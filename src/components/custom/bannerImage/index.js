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
  logo,
}) => {
  const [previewImage, setPreviewImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    if (logo && typeof logo === "string") {
      setPreviewImage(logo);
    } else if (logo instanceof File) {
      const objectUrl = URL.createObjectURL(logo);
      setPreviewImage(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreviewImage(null);
    }
  }, [logo]);

  const ImageHandler = async (e) => {
    const file = e[0];
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);

    const result = await uploadFileToS3(
      file,
      (progress) => setUploadProgress(progress),
      (err) => console.error("Upload error:", err)
    );

    if (result.success) {
      setFieldValue(fieldName, result.url);
      setPreviewImage(result.url);
    }

    setUploading(false);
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

      {previewImage && (
        <div className="my-4 w-80 h-40 mx-auto pt-4 border border-gray-300 rounded-xl overflow-hidden flex items-center justify-center bg-gray-100">
          <img
            src={previewImage}
            alt={`${title} Preview`}
            className="object-contain w-full h-full"
          />
        </div>
      )}
    </AdaptableCard>
  );
};

export default BannerImage;
