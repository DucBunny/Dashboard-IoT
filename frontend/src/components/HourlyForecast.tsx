import { Clock } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useCurrentPosition } from '@/hooks/useCurrentPosition'
import { weatherApi } from '@/api/weather.api'
import { weatherIconMap } from '@/utils/map-icon'

interface HourlyApiItem {
  dt_txt: string
  weather: Array<{
    icon?: string
    description?: string
  }>
  main: {
    temp?: number
  }
}

interface HourlyForecastResponse {
  list: Array<HourlyApiItem>
}

export const HourlyForecast = () => {
  const {
    data: position,
    isLoading: posLoading,
    error: posError,
  } = useCurrentPosition()

  const { data: hourlyForecast, isLoading: hfLoading } =
    useQuery<HourlyForecastResponse>({
      queryKey: ['hourlyForecast', position?.latitude, position?.longitude],
      queryFn: () =>
        weatherApi.getHourlyForecast({
          lat: position!.latitude,
          lon: position!.longitude,
        }),
      enabled: !!position,
    })

  const allHourlyForecast = hourlyForecast?.list || []
  const nextHourlyForecast = allHourlyForecast
    .filter((item: HourlyApiItem) => {
      const itemDate = new Date(item.dt_txt)
      const now = new Date()
      return itemDate > now
    })
    .slice(0, 7)

  if (posLoading || hfLoading) return <div>Loading...</div>
  if (posError) return <div>Error loading position</div>

  return (
    <div className="flex h-52 shrink-0 flex-col justify-center rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 backdrop-blur-md">
      <h3 className="mb-3 flex items-center gap-1 text-xs font-semibold text-slate-400">
        <Clock className="h-4 w-4" /> DỰ BÁO CÁC GIỜ TIẾP THEO
      </h3>
      <div className="scrollbar-hide flex h-full items-center justify-between gap-3 overflow-x-auto pb-1">
        {nextHourlyForecast.map((item: HourlyApiItem, index: number) => (
          <div
            key={index}
            className="group flex h-full min-w-17.5 flex-col items-center justify-center gap-2 rounded-xl p-2 transition-colors hover:bg-slate-700/50">
            <span className="text-xs text-slate-400">
              {item.dt_txt.split(' ')[1].slice(0, 5)}
            </span>
            <div className="transform transition-transform group-hover:scale-115">
              {item.weather[0]?.icon && (
                <img
                  src={weatherIconMap[item.weather[0].icon]}
                  alt={item.weather[0].description}
                  className="h-10 w-10 object-contain"
                />
              )}
            </div>
            <span className="text-xl font-bold">
              {item.main.temp?.toFixed(0)}°
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
