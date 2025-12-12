import { ddb, GetCommand, QueryCommand } from "../../common/dynamodb";
import { withHooks, hooksWithValidation } from "../../common/hooks";
import * as z from "zod";

const USERS_TABLE = process.env.USERS_TABLE;

const pathSchema = z.object({});

export const handler = hooksWithValidation({
  pathSchema,
})(async (event) => {
  const { email } = event.queryStringParameters;
  console.log(email);
  if (!email) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "email 查询参数没有" }),
    };
  }

  const command = new QueryCommand({
    TableName: USERS_TABLE,
    IndexName: "emailIndex",
    KeyConditionExpression: `email = :email`,
    ExpressionAttributeValues: {
      ":email": email,
    },
  });

  const response = await ddb.send(command);

  console.log(response);

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  };
});
