import { ddb, DeleteCommand } from "../../common/dynamodb";

const wsTestTable = process.env.wsTestTable;

export const handler = async (event) => {
  const { connectionId } = event.requestContext;
  const command = new DeleteCommand({
    TableName: wsTestTable,
    Key: {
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
