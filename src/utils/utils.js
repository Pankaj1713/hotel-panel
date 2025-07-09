import dayjs from "dayjs";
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
