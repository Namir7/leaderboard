async function main({ apiKey, envKey, newVersion, stackId }) {
  const { StackFileContent: content } = await fetch(
    `http://portainer:9000/api/stacks/${stackId}/file`,
    { headers: { "X-Api-Key": apiKey } }
  ).then((res) => res.json());

  const { Env, EndpointId } = await fetch(
    `http://portainer:9000/api/stacks/${stackId}`,
    { headers: { "X-Api-Key": apiKey } }
  ).then((res) => res.json());

  const result = await fetch(
    `http://portainer:9000/api/stacks/${stackId}?endpointId=${EndpointId}`,
    {
      method: "PUT",
      headers: { "X-API-Key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        StackFileContent: content,
        Env: Env.map((pair) => {
          if (pair.name === envKey) {
            return {
              name: pair.name,
              value: newVersion,
            };
          }
          return pair;
        }),
        Prune: false,
        PullImage: true,
      }),
    }
  ).then((res) => res.json());
  console.log(result);
}

main({
  apiKey: process.env.API_KEY,
  envKey: process.env.ENV_KEY,
  newVersion: process.env.APP_VERSION,
  stackId: process.env.STACK_ID,
}).then(() => process.exit(0));
