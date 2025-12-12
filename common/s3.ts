// https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/Package/-aws-sdk-client-s3/

import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  S3ServiceException,
  NoSuchKey,
} from "@aws-sdk/client-s3";

import path from "node:path";
// This relies on a Region being set up in your local AWS config.
// https://github.com/awsdocs/aws-doc-sdk-examples/blob/main/javascriptv3/example_code/s3/client.js
const s3client = new S3Client({});

// https://github.com/awsdocs/aws-doc-sdk-examples/blob/main/javascriptv3/example_code/s3/actions/get-object.js
const s3get = async ({ filename, bucketName }) => {
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: filename,
  });

  try {
    const response = await s3client.send(command);
    // The Body object also has 'transformToByteArray' and 'transformToWebStream' methods.

    let data: any;
    if (path.extname(filename) === ".json") {
      data = await response.Body?.transformToString();
    }

    return data;
  } catch (caught) {
    if (caught instanceof NoSuchKey) {
      console.error(
        `Error from S3 while getting object "${filename}" from "${bucketName}". No such key exists.`
      );
    } else if (caught instanceof S3ServiceException) {
      console.error(
        `Error from S3 while getting object from ${bucketName}.  ${caught.name}: ${caught.message}`
      );
    } else {
      throw caught;
    }
  }
};

// https://github.com/awsdocs/aws-doc-sdk-examples/blob/main/javascriptv3/example_code/s3/actions/put-object.js
const s3put = async ({ filename, data, bucketName }) => {
  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: filename,
    Body: JSON.stringify(data),
  });

  try {
    const response = await s3client.send(command);
    console.log(response);
    return response;
  } catch (caught) {
    if (
      caught instanceof S3ServiceException &&
      caught.name === "EntityTooLarge"
    ) {
      console.error(
        `Error from S3 while uploading object to ${bucketName}. \
The object was too large. To upload objects larger than 5GB, use the S3 console (160GB max) \
or the multipart upload API (5TB max).`
      );
    } else if (caught instanceof S3ServiceException) {
      console.error(
        `Error from S3 while uploading object to ${bucketName}.  ${caught.name}: ${caught.message}`
      );
    } else {
      throw caught;
    }
  }
};

export { s3client, s3put, s3get };
export * from "@aws-sdk/client-s3";
