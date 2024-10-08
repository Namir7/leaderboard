export const obfuscate = (str: string) : string => {
    const { length } = str
    if (length <= 12) {
        // eslint-disable-next-line max-len
        return str.replace(/./ig, (match, offset, string) => ((offset >= string.length / 3 && offset < (string.length * 2) / 3) ? '*' : match))
    }
    return `${str.slice(0, 3)}...${str.slice(-3)}`
}
