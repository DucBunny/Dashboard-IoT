import { apiClient } from '../lib/axios'

interface WeatherRequest {
  lat: number
  lon: number
}

export const weatherApi = {
  getCurrentWeather: async (params: WeatherRequest) => {
    const res = await apiClient.get('/weather', { params })

    return res.data
  },

  getDailyForecast: async (params: WeatherRequest) => {
    const res = await apiClient.get('/forecast/daily', { params })

    return res.data
  },

  getHourlyForecast: async (params: WeatherRequest) => {
    const res = await apiClient.get('/forecast/hourly', { params })

    return res.data
  },

  getAirQuality: async (params: WeatherRequest) => {
    const res = await apiClient.get('/air_pollution', { params })

    return res.data
  },
}
