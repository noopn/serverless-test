
import got from 'got';
export const handler = async (event) => {
  const proxypath = event.pathParameters?.proxypath;
  console.log(proxypath)
  const data = await got.get(`https://fakestoreapi.com/${proxypath}`).json()
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };
};
