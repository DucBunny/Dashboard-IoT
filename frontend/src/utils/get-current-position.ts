type Position = {
  latitude: number
  longitude: number
}

/**
 * Gets the current geographical position of the user.
 * @returns A promise that resolves to the current position.
 */
export const getCurrentPosition = (): Promise<Position> => {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined') {
      reject(new Error('Navigator is not available'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        resolve({
          latitude: coords.latitude,
          longitude: coords.longitude,
        })
      },
      reject,
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    )
  })
}
