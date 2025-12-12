// import { readFile } from "node:fs/promises";
// import path from "node:path";

import { s3put } from "../../common/s3";

const bucketName = process.env.S3_BUCKET;

export const handler = async (event) => {
  const data = JSON.parse(event.body);
  const filename = event.pathParameters.filename;

  console.log(data);
  const response = await s3put({
    bucketName,
    filename,
    data,
  });

  if (!response) {
    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: "上传失败" }),
    };
  }
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  };
};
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
