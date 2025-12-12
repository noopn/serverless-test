// snippet-start:[dynamodb.JavaScript.item.putItemV3]

import { ddb, UpdateCommand } from "../../common/dynamodb";
import { withHooks } from "../../common/hooks";

const USERS_TABLE = process.env.USERS_TABLE;

export const handler = withHooks(async (event) => {
  const { email } = event.body;
  const { id: userId } = event.pathParameters;

  const command = new UpdateCommand({
    TableName: USERS_TABLE,
    Key: {
      userId,
    },
    //     指定更新操作的表达式。
    // 语法：
    // set → 设置字段的值
    // remove → 删除字段
    // add → 增加数值/集合
    // delete → 删除集合元素
    // 这里 "set Color = :color" 表示把字段 Color 更新为 :color 对应的值。
    // set email = :email, color = :color, age = :age
    UpdateExpression: `set email = :email`,
    ExpressionAttributeValues: {
      ":email": email,
    },
    //     指定返回值的类型。常用选项：
    // "NONE" → 默认，不返回任何内容
    // "ALL_OLD" → 返回更新前的完整 Item
    // "UPDATED_OLD" → 返回更新前被修改的字段
    // "ALL_NEW" → 返回更新后的完整 Item
    // "UPDATED_NEW" → 返回更新后被修改的字段
    // 这里 "ALL_NEW" 表示返回更新完成后的完整对象。
    ReturnValues: "ALL_NEW",
  });
  const response = await ddb.send(command);

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  };
});
