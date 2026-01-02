import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_OPENWEATHER_API_URL,
  timeout: 30000,
  params: {
    appid: import.meta.env.VITE_OPENWEATHER_API_KEY,
    units: 'metric',
    lang: 'vi',
  },
})
