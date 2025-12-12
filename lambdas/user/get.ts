import { ddb, GetCommand } from "../../common/dynamodb";
import { withHooks, hooksWithValidation } from "../../common/hooks";
import * as z from "zod";

const USERS_TABLE = process.env.USERS_TABLE;

const pathSchema = z.object({
  id: z.string(),
});

export const handler = hooksWithValidation({
  pathSchema,
})(async (event) => {
  const { id } = event.pathParameters;

  const command = new GetCommand({
    ConsistentRead: true,
    TableName: USERS_TABLE,
    Key: {
      userId: id,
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
