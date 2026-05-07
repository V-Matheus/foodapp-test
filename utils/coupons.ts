import { Coupon } from '@/types'

export function calculateDiscount(coupon: Coupon, subtotal: number): number {
  if (coupon.type === 'percent') return Math.round(subtotal * coupon.value)
  return coupon.value
}
