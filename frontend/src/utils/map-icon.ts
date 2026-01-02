import clearDay from '../assets/clear-day.svg'
import clearNight from '../assets/clear-night.svg'
import cloudy from '../assets/cloudy.svg'
import fogDay from '../assets/fog-day.svg'
import fogNight from '../assets/fog-night.svg'
import overcastDay from '../assets/overcast-day.svg'
import overcastNight from '../assets/overcast-night.svg'
import partlyCloudyDayRain from '../assets/partly-cloudy-day-rain.svg'
import partlyCloudyNightRain from '../assets/partly-cloudy-night-rain.svg'
import partlyCloudyDay from '../assets/partly-cloudy-day.svg'
import partlyCloudyNight from '../assets/partly-cloudy-night.svg'
import rain from '../assets/rain.svg'
import snow from '../assets/snow.svg'
import thunderstormsDay from '../assets/thunderstorms-day.svg'
import thunderstormsNight from '../assets/thunderstorms-night.svg'

export const weatherIconMap: Record<string, string> = {
  '01d': clearDay,
  '01n': clearNight,
  '02d': partlyCloudyDay,
  '02n': partlyCloudyNight,
  '03d': cloudy,
  '03n': cloudy,
  '04d': overcastDay,
  '04n': overcastNight,
  '09d': rain,
  '09n': rain,
  '10d': partlyCloudyDayRain,
  '10n': partlyCloudyNightRain,
  '11d': thunderstormsDay,
  '11n': thunderstormsNight,
  '13d': snow,
  '13n': snow,
  '50d': fogDay,
  '50n': fogNight,
}
