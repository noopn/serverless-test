// import { readFile } from "node:fs/promises";
// import path from "node:path";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import { withHooks } from "../../common/hooks";
import { s3client, PutObjectCommand } from "../../common/s3";
import { v4 as uuidv4 } from "uuid";
const bucketName = process.env.S3_BUCKET;

export const handler = withHooks(async (event) => {
  const { filename } = event.pathParameters;

  const fileId = uuidv4() + "_" + filename;
  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: fileId,
    // ContentType: filename.split(".").pop,
  });

  const url = await getSignedUrl(s3client, command, { expiresIn: 3600 });

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Credentials": true,
    },

    body: JSON.stringify({ url, fileId }),
  };
});
// snippet-end:[s3.JavaScript.buckets.getobjectV3]

// Call function if run directly
// import { parseArgs } from "node:util";
// import {
//   isMain,
//   validateArgs,
// } from "@aws-doc-sdk-examples/lib/utils/util-node.js";

// const loadArgs = () => {
//   const options = {
//     bucketName: {
//       type: "string",
//       required: true,
//     },
//     key: {
//       type: "string",
//       required: true,
//     },
//   };
//   const results = parseArgs({ options });
//   const { errors } = validateArgs({ options }, results);
//   return { errors, results };
// };

// if (isMain(import.meta.url)) {
//   const { errors, results } = loadArgs();
//   if (!errors) {
//     main(results.values);
//   } else {
//     console.error(errors.join("\n"));
//   }
// }
