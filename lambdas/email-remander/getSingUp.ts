// snippet-start:[dynamodb.JavaScript.item.putItemV3]
import { v4 as uuidv4 } from "uuid";

import { ddb, GetCommand } from "../../common/dynamodb";
import { withHooks } from "../../common/hooks";
const USERS_TABLE = process.env.USERS_TABLE;

export const handler = withHooks(async (event) => {
  const id = event.Payload.id;

  const command = new GetCommand({
    ConsistentRead: true,
    TableName: USERS_TABLE,
    Key: {
      userId: id,
    },
  });

  const response = await ddb.send(command);
  console.log("response", response);

  // 上一个函数的输出，是下一个函数的输入
  return response.Item;
});
