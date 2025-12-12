// snippet-start:[dynamodb.JavaScript.item.putItemV3]
import { v4 as uuidv4 } from "uuid";

import { ddb, PutCommand } from "../../common/dynamodb";
import { withHooks } from "../../common/hooks";
const USERS_TABLE = process.env.USERS_TABLE;

export const handler = withHooks(async (event) => {
  // body 会做为input 传入到函数中
  const email = event.email;

  const userId = uuidv4();

  const command = new PutCommand({
    TableName: USERS_TABLE,
    Item: {
      userId,
      email,
      played: false,
    },
  });

  const response = await ddb.send(command);

  // 上一个函数的输出，是下一个函数的输入
  return { id: userId };
});
