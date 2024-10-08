import { intervals } from '../common/intervals.js'

type Interval = 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second'

export const parseIntervalLabel = (
    value: string,
    available: Interval[],
    label: string,
    defaultValue: Interval = 'day',
): number => {
    if (value && !available.includes(value as Interval)) {
        throw new Error(`ParseError: env "${label}" should be enum: ${available.join(', ')}`)
    }

    return value ? intervals[value] : intervals[defaultValue]
}
