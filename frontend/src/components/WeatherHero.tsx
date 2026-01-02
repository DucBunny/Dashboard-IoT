import { Droplets, Wind } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useCurrentPosition } from '../hooks/useCurrentPosition'
import { upperFirst } from '../utils/upper-first'
import { weatherApi } from '@/api/weather.api'
import { weatherIconMap } from '@/utils/map-icon'

export const WeatherHero = () => {
  const {
    data: position,
    isLoading: posLoading,
    error: posError,
  } = useCurrentPosition()

  const { data: todayWeather, isLoading: wxLoading } = useQuery({
    queryKey: ['weather', position],
    queryFn: () =>
      weatherApi.getCurrentWeather({
        lat: position!.latitude,
        lon: position!.longitude,
      }),
    enabled: !!position,
  })

  if (posLoading || wxLoading) return <div>Loading...</div>
  if (posError) return <div>Error loading position</div>

  return (
    <div className="relative shrink-0 overflow-hidden rounded-3xl bg-linear-to-br from-blue-600 to-indigo-700 p-5 shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium text-blue-100 backdrop-blur-sm">
            {todayWeather?.name || 'Không xác định'}
          </span>
          <h2 className="mt-2 text-5xl font-bold text-white">
            {todayWeather?.main?.temp?.toFixed(0) || '--'}°C
          </h2>
          <p className="text-sm font-medium text-blue-100">
            {upperFirst(todayWeather?.weather[0]?.description || '')}
          </p>
        </div>
        <div className="size-24">
          {todayWeather?.weather[0]?.icon && (
            <img
              src={weatherIconMap[todayWeather.weather[0].icon]}
              alt={todayWeather.weather[0].description}
              className="h-full w-full object-contain"
            />
          )}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white/10 p-2 text-center backdrop-blur-sm">
          <Wind className="mx-auto h-4 w-4 text-blue-200" />
          <span className="text-xs text-blue-100">
            {todayWeather?.wind?.speed || '--'} km/h
          </span>
        </div>
        <div className="rounded-xl bg-white/10 p-2 text-center backdrop-blur-sm">
          <Droplets className="mx-auto h-4 w-4 text-blue-200" />
          <span className="text-xs text-blue-100">
            {todayWeather?.main?.humidity || '--'} %
          </span>
        </div>
      </div>
    </div>
  )
}
