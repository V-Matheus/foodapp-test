import { Coupon } from '@/types'

export const COUPONS: Record<string, Coupon> = {
  BEMVINDO10: { type: 'percent', value: 0.1 },
  FRETE20: { type: 'fixed', value: 2000 },
}
