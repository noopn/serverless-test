// https://github.com/awsdocs/aws-doc-sdk-examples/blob/main/javascriptv3/example_code/sns/hello.js

// https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/Package/-aws-sdk-client-sns/Interface/SetSMSAttributesCommandInput/

import { fileURLToPath } from "node:url";

// snippet-start:[sns.JavaScript.SMS.publishV3]
import { PublishCommand } from "@aws-sdk/client-sns";
import { snsClient } from "../../common/sns";

export const handler = async (event) => {
  const { phoneNumber, message } = JSON.parse(event.body);

  if (!phoneNumber || !message) return { statusCode: 404 };

  const response = await snsClient.send(
    new PublishCommand({
      Message: message,
      PhoneNumber: phoneNumber,
    })
  );

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: response }),
  };
};
