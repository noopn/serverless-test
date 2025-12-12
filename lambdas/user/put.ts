// snippet-start:[dynamodb.JavaScript.item.putItemV3]

import { ddb, PutCommand } from "../../common/dynamodb";
const USERS_TABLE = process.env.USERS_TABLE;

export const handler = async (event) => {
  const data = JSON.parse(event.body);

  const command = new PutCommand({
    TableName: USERS_TABLE,
    Item: data,
  });

  const response = await ddb.send(command);

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  };
};

