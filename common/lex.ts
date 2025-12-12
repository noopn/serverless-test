import { CognitoIdentityClient } from "@aws-sdk/client-cognito-identity";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";
import { LexRuntimeV2Client } from "@aws-sdk/client-lex-runtime-v2";

const REGION = process.env.AWS_REGION;
const IDENTITY_POOL_ID = process.env.COGNITO_IDENTITY_POOL_ID!; // An Amazon Cognito Identity Pool ID.


console.log(REGION, IDENTITY_POOL_ID)
// Create an Amazon Lex service client object.
const lexClient = new LexRuntimeV2Client({
  region: REGION,
  credentials: fromCognitoIdentityPool({
    client: new CognitoIdentityClient({ region: REGION }),
    identityPoolId: IDENTITY_POOL_ID,
  }),
});

export { lexClient };
export * from "@aws-sdk/client-lex-runtime-v2";
