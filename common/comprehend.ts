// https://github.com/awsdocs/aws-doc-sdk-examples/blob/73ede0ea670a1f94a595bba6a1664ae3244c40c9/javascriptv3/example_code/cross-services/lex-bot/src/libs/comprehendClient.js

import { ComprehendClient } from "@aws-sdk/client-comprehend";

const comprehendClient = new ComprehendClient({
    region: "us-west-1",
});

export { comprehendClient };
