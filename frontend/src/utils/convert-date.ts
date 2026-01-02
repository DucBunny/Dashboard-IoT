/**
 * Convert date number (UNIX timestamp) to formatted date string in 'vi-VN' locale.
 * @param dateNum
 * @returns Formatted date string (e.g., ' Thứ hai, 23/06')
 */
export const convertDateNumber = (dateNum: number): string => {
  return new Date(dateNum * 1000).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    weekday: 'long',
  })
}
