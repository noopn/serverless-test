import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import { s3client } from "../../common/s3";

const bucketName = process.env.S3_BUCKET;


export const handler = async (event) => {
  const { filename } = event.pathParameters;

  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: filename,
  });

  const downloadUrl = await getSignedUrl(s3client, command, { expiresIn: 300 }); // 5 分钟有效

  return {
    statusCode: 200,
    headers: { "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify({ downloadUrl }),
  };
};
