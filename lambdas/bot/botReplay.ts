// https://github.com/awsdocs/aws-doc-sdk-examples/blob/5917bdc57debb8cd3f2d030ad12c873237acaaf2/javascriptv3/example_code/cross-services/lex-bot/src/libs/lexClient.js#L19
import { v4 as uuid } from "uuid";

import { withHooks } from "../../common/hooks";
import { lexClient, RecognizeTextCommand } from "../../common/lex";

export const handler = withHooks(async (event) => {
  const data = event.body;
  console.log(data);
  //  https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/Package/-aws-sdk-client-lex-runtime-v2/Class/RecognizeTextCommand/
  const response = await lexClient.send(
    new RecognizeTextCommand({
      botAliasId: "TSTALIASID",
      botId: "CJZ2UAH7M8",
      localeId: "zh_CN",
      text: "hi",
      sessionId: uuid(),
    })
  );
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  };
});
