import { ddb, PutCommand } from "../../common/dynamodb";

const wsTestTable = process.env.wsTestTable;

export const handler = async (event) => {
  const { connectionId } = event.requestContext;
  const command = new PutCommand({
    TableName: wsTestTable,
    Item: {
      message: [],
      id: connectionId,
    },
  });
  const response = await ddb.send(command);
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: response }),
  };
};
