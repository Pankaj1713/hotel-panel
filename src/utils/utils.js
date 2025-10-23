import dayjs from "dayjs";
import { S3Client, ChecksumAlgorithm } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";
export const randomColors = () => {
  const letters = "123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * letters.length)];
  }
  return color;
};

// Function to convert minutes to dayjs time object
export const convertMinutesToTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return dayjs().set("hour", hours).set("minute", mins).format("hh:mm a");
};

export const minutesToTime = (totalMinutes) => {
  if (totalMinutes != null) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}`;
  }
  return "";
};

export const formatDate = (sendTime = false) => {
  return sendTime ? `DD MMM YYYY hh:mm a` : `DD MMM YYYY`;
};

export const languageOptions = [
  { value: "english", label: "English" },
  { value: "mandarin", label: "Mandarin Chinese" },
  { value: "hindi", label: "Hindi" },
  { value: "spanish", label: "Spanish" },
  { value: "french", label: "French" },
  { value: "arabic", label: "Arabic" },
  { value: "bengali", label: "Bengali" },
  { value: "russian", label: "Russian" },
  { value: "portuguese", label: "Portuguese" },
  { value: "urdu", label: "Urdu" },
  { value: "indonesian", label: "Indonesian" },
  { value: "german", label: "German" },
  { value: "japanese", label: "Japanese" },
  { value: "swahili", label: "Swahili" },
  { value: "marathi", label: "Marathi" },
  { value: "telugu", label: "Telugu" },
  { value: "punjabi", label: "Punjabi" },
  { value: "tamil", label: "Tamil" },
  { value: "turkish", label: "Turkish" },
  { value: "korean", label: "Korean" },
  { value: "italian", label: "Italian" },
  { value: "thai", label: "Thai" },
];

export const projectTypeOptions = [
  { value: "animation", label: "Animation" },
  { value: "documentary", label: "Documentary" },
  { value: "experimental", label: "Experimental" },
  { value: "feature", label: "Feature" },
  { value: "musicVedio", label: "Music Vedio" },
  { value: "short", label: "Short" },
  { value: "student", label: "Student" },
  { value: "television", label: "Television" },
  { value: "webNewMedia", label: "Web / New Media" },
  { value: "other", label: "Other" },
];

export const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

export const FLAG_OPTIONS = [
  { value: "drugUse", label: "Drug Use" },
  { value: "sexualContent", label: "Sexual Content" },
  { value: "violence", label: "Violence" },
  { value: "language", label: "Language (Mild/Strong)" },
  { value: "sexualViolence", label: "Sexual Violence" },
  { value: "selfHarm", label: "Self-Harm" },
  { value: "triggerWarning", label: "Trigger Warning" },
  { value: "flashingImages", label: "Flashing Images" },
  { value: "smoking", label: "Smoking" },
  { value: "alcoholUse", label: "Alcohol Use" },
  { value: "mildNudity", label: "Mild Nudity" },
  { value: "distressingScenes", label: "Distressing Scenes" },
];

export const FILM_COLOR_OPTIONS = [
  { value: "color", label: "Color" },
  { value: "blackAndWhiteAndColor", label: "Black & White and Color" },
  { value: "blackAndWhite", label: "Black & White" },
];

export const notificationOptions = [
  { label: "Push Notification", value: "pushNotification" },
  { label: "Email", value: "email" },
];

const REGION = process.env.REACT_APP_AWS_REGION;
const BUCKET_NAME = process.env.REACT_APP_AWS_BUCKET_NAME;
const IDENTITY_POOL_ID = process.env.REACT_APP_AWS_IDENTITY_POOL_ID;
const CDN_URL = process.env.REACT_APP_AWS_CDN_URL?.replace(/\/$/, "");

const s3Client = new S3Client({
  region: REGION,
  credentials: fromCognitoIdentityPool({
    clientConfig: { region: REGION },
    identityPoolId: IDENTITY_POOL_ID,
  }),
});

// Utility: sanitize file name for S3 keys
function sanitize(str) {
  return str.replace(/[^\w.\-]/g, "_");
}

// Convert .srt to .vtt
async function convertSrtToVtt(file) {
  const text = await file.text();
  const vttContent =
    "WEBVTT\n\n" + text.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");
  return new File([vttContent], file.name.replace(/\.srt$/i, ".vtt"), {
    type: "text/vtt",
  });
}

export async function uploadFileToS3(file, onProgress, onError) {
  try {
    let uploadFile = file;
    let s3Key = `uploads/${sanitize(file.name)}`;

    // Handle .srt conversion to .vtt
    if (file.name.toLowerCase().endsWith(".srt")) {
      uploadFile = await convertSrtToVtt(file);
      s3Key = `uploads/${sanitize(uploadFile.name)}`;
    }

    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: BUCKET_NAME,
        Key: s3Key,
        Body: uploadFile,
        ContentType: uploadFile.type || "application/octet-stream",
        ChecksumAlgorithm: ChecksumAlgorithm.CRC32,
      },
      partSize: 5 * 1024 * 1024,
      queueSize: 1,
      leavePartsOnError: true,
    });

    upload.on("httpUploadProgress", (progress) => {
      if (typeof onProgress === "function" && progress.total) {
        const percent = Math.round((progress.loaded / progress.total) * 100);
        onProgress(percent);
      }
    });

    await upload.done();

    return {
      success: true,
      url: `${CDN_URL}/${s3Key}`,
      key: s3Key,
    };
  } catch (err) {
    console.error("Upload failed:", err);
    if (typeof onError === "function") onError(err);
    return {
      success: false,
      error: err?.message || "Unknown error during upload",
    };
  }
}
