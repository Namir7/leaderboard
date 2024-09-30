import { intervals } from '../common/intervals.js'

type Interval = 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second'

export const parseIntervalLabel = (
    value: string,
    available: Interval[],
    defaultValue: Interval,
): number => {
    if (value && !available.includes(value as Interval)) {
        throw new Error(`ParseError: env "TOP_ACTUAL_WINS_RETENTION_LABEL" should be enum: ${available.join(',')}`)
    }

    return value ? intervals[value] : intervals[defaultValue]
}
