import { Static, Type } from '@sinclair/typebox'

export const Currency = Type.Object({ currency: Type.String() })

export type TCurrency = Static<typeof Currency>
