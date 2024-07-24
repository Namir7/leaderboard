async function main({ apiUrl, apiKey, envKey, newVersion, stackId }) {
    const { StackFileContent: content } = await fetch(
        `${apiUrl}/api/stacks/${stackId}/file`,
        { headers: { 'X-Api-Key': apiKey } },
    ).then(res => res.json())

    const { Env, EndpointId } = await fetch(
        `${apiUrl}/api/stacks/${stackId}`,
        { headers: { 'X-Api-Key': apiKey } },
    ).then(res => res.json())

    try {
        const result = await fetch(
            `${apiUrl}/api/stacks/${stackId}?endpointId=${EndpointId}`,
            {
                method: 'PUT',
                headers: { 'X-API-Key': apiKey },
                body: JSON.stringify({
                    StackFileContent: content,
                    Env: Env.map(pair => {
                        if (pair.name === envKey) {
                            return {
                                name: pair.name,
                                value: newVersion,
                            }
                        }
                        return pair
                    }),
                    Prune: false,
                    PullImage: true,
                }),
            },
        ).then(res => res.json())
        console.log(result)

        if (result.message && result.details) {
            throw new Error(result.details)
        }
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}

main({
    apiUrl: process.env.API_URL,
    apiKey: process.env.API_KEY,
    envKey: process.env.ENV_KEY,
    newVersion: process.env.APP_VERSION,
    stackId: process.env.STACK_ID,
}).then(() => process.exit(0))
