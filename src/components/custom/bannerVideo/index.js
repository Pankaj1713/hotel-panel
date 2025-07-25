import React, { useState, useEffect } from "react";
import { AdaptableCard, DoubleSidedImage } from "components/shared";
import { Upload } from "components/ui";
import axios from "axios";

const LIBRARY_ID = process.env.REACT_APP_BUNNY_LIBRARY_ID;
const ACCESS_KEY = process.env.REACT_APP_BUNNY_ACCESS_KEY;
const DASH_BUNNY_PULL_ZONE = process.env.REACT_APP_BUNNY_STREAM_ZONE;

const BannerVideo = ({
  touched,
  errors,
  title,
  values,
  setFieldValue,
  video,
}) => {
  const [fileName, setFileName] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  console.log({ video });

  useEffect(() => {
    if (video?.name) {
      setFileName(video.name);
    } else {
      setFileName("");
    }
  }, [video]);

  const createVideo = async (title) => {
    const response = await axios.post(
      `https://video.bunnycdn.com/library/${LIBRARY_ID}/videos`,
      { title },
      {
        headers: {
          AccessKey: ACCESS_KEY,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data.guid;
  };

  console.log({ fileName });

  const uploadWithProgress = (file, url, setProgress) => {
    return axios.put(url, file, {
      headers: {
        AccessKey: ACCESS_KEY,
        "Content-Type": "application/octet-stream",
      },
      onUploadProgress: (evt) => {
        if (evt.total) {
          const percent = Math.round((evt.loaded * 100) / evt.total);
          setProgress(percent);
        }
      },
    });
  };

  const handleFile = async (e) => {
    const file = e[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const videoId = await createVideo(file.name);
      const uploadUrl = `https://video.bunnycdn.com/library/${LIBRARY_ID}/videos/${videoId}`;
      await uploadWithProgress(file, uploadUrl, setUploadProgress);

      const hlsUrl = `https://${DASH_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;

      setFieldValue("video", {
        file,
        videoId,
        hlsUrl,
        name: file.name,
        type: "video",
      });
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AdaptableCard className="mb-4" divider>
      <h5>{title}</h5>

      <Upload
        draggable
        name="video"
        uploadLimit={1}
        accept="video/*"
        showList={false}
        disabled={isUploading}
        onChange={(e) => handleFile(e)}
      >
        <div className="text-center">
          <DoubleSidedImage
            className="mx-auto"
            src="/img/others/upload.png"
            darkModeSrc="/img/others/upload-dark.png"
          />
          {fileName && (
            <div className="my-4 text-sm font-medium text-green-700 dark:text-green-400">
              Uploaded: <span className="font-semibold">{fileName}</span>
            </div>
          )}

          {isUploading && (
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mt-2 mb-4">
              <div
                className="bg-blue-600 h-2.5 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          )}
          <p className="font-semibold">
            <span className="text-gray-800 dark:text-white">
              Drop your video here, or{" "}
            </span>
            <span className="text-blue-500">browse</span>
          </p>
          <p className="mt-1 opacity-60 dark:text-white">
            Support: mp4, webm, mov
          </p>
        </div>
      </Upload>
    </AdaptableCard>
  );
};

export default BannerVideo;
