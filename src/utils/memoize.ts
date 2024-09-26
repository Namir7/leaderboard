interface AsyncCallBack<T> {
    (...args:any): Promise<T>
}

export const memoize = <T>(fn:AsyncCallBack<T>):AsyncCallBack<T> => {
    const cache = new Map()
    return async n => {
        if (cache.has(n)) {
            const { date, result } = cache.get(n)
            if (Date.now() - 86400000 < date) {
                return result
            }
        }
        const result = await fn(n)
        cache.set(n, { result, date: Date.now() })
        return result
    }
}
