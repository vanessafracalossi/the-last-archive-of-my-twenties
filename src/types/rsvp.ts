import type { YesNo } from './common'

export type Rsvp = {
  name: string
  attendance: YesNo
  children: YesNo | ''
}
