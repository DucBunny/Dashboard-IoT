import { Calendar } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useCurrentPosition } from '@/hooks/useCurrentPosition'
import { weatherApi } from '@/api/weather.api'
import { weatherIconMap } from '@/utils/map-icon'
import { upperFirst } from '@/utils/upper-first'
import { convertDateNumber } from '@/utils/convert-date'

interface DailyApiItem {
  dt: number
  temp: {
    min?: number
    max?: number
  }
  weather: Array<{
    icon?: string
    description?: string
  }>
}

interface DailyForecastResponse {
  list: Array<DailyApiItem>
}

export const DailyForecast = () => {
  const {
    data: position,
    isLoading: posLoading,
    error: posError,
  } = useCurrentPosition()

  const { data: dailyForecast, isLoading: dfLoading } =
    useQuery<DailyForecastResponse>({
      queryKey: ['dailyForecast', position?.latitude, position?.longitude],
      queryFn: () =>
        weatherApi.getDailyForecast({
          lat: position!.latitude,
          lon: position!.longitude,
        }),
      enabled: !!position,
    })

  if (posLoading || dfLoading) return <div>Loading...</div>
  if (posError) return <div>Error loading position</div>

  return (
    <div className="flex flex-1 flex-col rounded-3xl border border-slate-700/50 bg-slate-800/40 p-5 backdrop-blur-md">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-300">
        <Calendar className="h-4 w-4 text-green-400" /> Dự báo 7 ngày tới
      </h3>
      <div className="flex flex-1 flex-col justify-between gap-2 overflow-y-auto">
        {dailyForecast?.list.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-xl bg-slate-700/30 p-3 transition-colors hover:bg-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="text-slate-300">
                {weatherIconMap[item.weather[0].icon || ''] && (
                  <img
                    src={weatherIconMap[item.weather[0].icon || '']}
                    alt={item.weather[0].description}
                    className="size-8 object-contain"
                  />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {convertDateNumber(item.dt)}
                </p>
                <p className="text-[10px] text-slate-400">
                  {upperFirst(item.weather[0].description || '')}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="font-bold">{item.temp.max?.toFixed(0)}°</span>
              <span className="ml-1 text-xs text-slate-500">
                {item.temp.min?.toFixed(0)}°
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
