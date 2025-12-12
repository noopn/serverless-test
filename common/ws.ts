import { ApiGatewayManagementApi } from "@aws-sdk/client-apigatewaymanagementapi";

const create = async (url) => {
  return new ApiGatewayManagementApi({
    apiVersion: "2018-11-29",
    endpoint: url,
  });
};

const send = (url, connectionId, payload) =>
  new Promise(async (resolve, reject) => {
    const ws = await create(url);
    ws.postToConnection(
      {
        ConnectionId: connectionId, // connectionId of the receiving ws-client
        Data: JSON.stringify(payload),
      },
      (err, data) => {
        if (err) {
          console.log("err is", err);
          reject(err);
        }
        resolve(data);
      }
    );
  });

export { send };
