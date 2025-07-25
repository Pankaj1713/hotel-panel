import React, { useState, useEffect } from "react";
import { AdaptableCard, DoubleSidedImage } from "components/shared";
import { Upload } from "components/ui";

const BannerImage = ({
  touched,
  errors,
  title,
  values,
  setFieldValue,
  logo,
}) => {
  const [previewImage, setPreviewImage] = useState(null);
  useEffect(() => {
    if (logo && typeof logo !== "string") {
      const objectUrl = URL.createObjectURL(logo);
      setPreviewImage(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    } else if (typeof logo === "string") {
      setPreviewImage(logo);
    } else {
      setPreviewImage(null);
    }
  }, [logo]);

  const ImageHandler = (e) => {
    const newLogo = e[0];
    setFieldValue("logo", newLogo);
  };

  return (
    <AdaptableCard className="mb-4" divider>
      <h5>{title}</h5>

      <Upload
        draggable
        name="logo"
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
      {previewImage && (
        <div className="my-4 w-80 h-40 mx-auto pt-4 border border-gray-300 rounded-xl overflow-hidden flex items-center justify-center bg-gray-100">
          <img
            src={previewImage}
            alt="Selected"
            className="object-contain w-full h-full"
          />
        </div>
      )}
    </AdaptableCard>
  );
};

export default BannerImage;
