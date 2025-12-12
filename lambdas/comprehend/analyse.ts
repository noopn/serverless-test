import { ddb, GetCommand } from "../../common/dynamodb";

import { BatchDetectEntitiesCommand } from "@aws-sdk/client-comprehend";
import { comprehendClient } from "../../common/comprehend";

export const handler = async (event) => {
  const { text, lang } = JSON.parse(event.body);
  const response = await comprehendClient.send(
    new BatchDetectEntitiesCommand({
      TextList: [text],
      /**
       * <p>The language of the input documents. You can specify any of the primary languages
       *       supported by Amazon Comprehend. All documents must be in the same language.</p>
       * @public
       */
      LanguageCode: lang,
    })
  );

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  };
};
