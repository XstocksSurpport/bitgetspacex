export const APP_LOCALE = 'en-US' as const

export function formatNumber(value: number): string {
  return value.toLocaleString(APP_LOCALE)
}

/** Normalize wallet / RPC errors that may arrive in Chinese into English UI copy */
export function isUserRejectedMessage(message: string): boolean {
  const lower = message.toLowerCase()
  return (
    lower.includes('user rejected') ||
    lower.includes('user denied') ||
    message.includes('用户拒绝') ||
    message.includes('拒绝了请求') ||
    message.includes('请求被拒绝')
  )
}

export function toEnglishErrorMessage(message: string): string {
  if (isUserRejectedMessage(message)) {
    return 'Transaction rejected. Please approve the request in your wallet.'
  }
  return message
}
