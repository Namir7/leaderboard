export const memoize = <TKey, TVal>(callback: (key: TKey) => Promise<TVal>) => {
    const cache = new Map<TKey, TVal>()
    return async (key: TKey): Promise<TVal> => {
        if (cache.has(key)) {
            return cache.get(key)
        }
        const result = await callback(key)
        cache.set(key, result)
        return result
    }
}
