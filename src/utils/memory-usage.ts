export type MemUsage = {
    rss: string
    heapTotal: string
    heapUsed: string
    external: string
}

const format = data => `${Math.round(data / 1024 / 1024 * 100) / 100} MB`

export const memoryUsage = () => {
    const memoryData = process.memoryUsage()

    return {
        // Resident Set Size - total memory allocated for the process execution
        rss: format(memoryData.rss),
        // Total size of the allocated heap
        heapTotal: format(memoryData.heapTotal),
        // Actual memory used during the execution
        heapUsed: format(memoryData.heapUsed),
        //  V8 external memory
        external: format(memoryData.external),
    }
}
