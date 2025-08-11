import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-providers";

export const uploadToS3 = async (file) => {
  if (!file) throw new Error("No file provided");
  const region = process.env.REACT_APP_AWS_REGION;
  const identityPoolId = process.env.REACT_APP_AWS_IDENTITY_POOL_ID;
  const bucketName = process.env.REACT_APP_AWS_BUCKET_NAME;
  const cdnUrl = process.env.REACT_APP_AWS_CDN_URL;

  const s3 = new S3Client({
    region,
    credentials: fromCognitoIdentityPool({
      identityPoolId,
      clientConfig: { region },
    }),
  });

  const fileBuffer = await file.arrayBuffer();
  const key = `uploads/${Date.now()}-${file.name}`;

  const uploadParams = {
    Bucket: bucketName,
    Key: key,
    Body: fileBuffer,
    ContentType: file.type,
  };

  const command = new PutObjectCommand(uploadParams);
  const result = await s3.send(command);

  // const fileUrl = `https://${bucketName}.s3.${region}.amazonaws.com/${key}`;
  const fileUrl = `${cdnUrl}/${key}`;
  return { fileUrl, ETag: result.ETag };
};
