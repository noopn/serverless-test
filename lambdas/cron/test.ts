

export const handler = async () => {
  console.log("我执行了么");
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
    },
    body: "{}",
  };
};
