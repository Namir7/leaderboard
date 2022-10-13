export const obfuscare = (str: string) : string => {
    const { length } = str
    if (length <= 12) {
        // eslint-disable-next-line max-len
        return str.replace(/./ig, (match, offset, string) => ((offset >= string.length / 3 && offset < (string.length * 2) / 3) ? '*' : match))
    }
    return `${str.slice(0, 3)}...${str.slice(-3)}`
}

interface AsyncCallBack<T> {
     (...args:any): Promise<T>
}
// type Wrapper<T> = (cb:AsyncCallBack<T>)=>AsyncCallBack<T>

export const memoize = <T>(fn:AsyncCallBack<T>):AsyncCallBack<T> => {
    // if (typeof fn !== 'function') {
    //     throw new TypeError('not a function')
    // }
    const cache = new Map()
    return async n => {
        // const n = args[0]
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
