/**
 * Converts the first character of a string to uppercase.
 * @param str - The input string.
 * @returns The string with the first character in uppercase.
 */
export const upperFirst = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
