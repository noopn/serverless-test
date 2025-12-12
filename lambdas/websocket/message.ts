import { ddb, PutCommand, GetCommand } from "../../common/dynamodb";
import { send } from "../../common/ws";

const wsTestTable = process.env.wsTestTable;

export const handler = async (event) => {
  const { connectionId,domainName,stage } = event.requestContext;
  const { message } = JSON.parse(event.body);

  const getCommand = new GetCommand({
    TableName: wsTestTable,
    Key: {
      id: connectionId,
    },
  });
  const { Item } = await ddb.send(getCommand);

  Item?.message.push(message);


  const command = new PutCommand({
    TableName: wsTestTable,
    Item,
  });
  const response = await ddb.send(command);

  //  广播消息
  await send( `https://${domainName}/${stage}`, connectionId, event);
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: "消息发布成功" }),
  };
};
