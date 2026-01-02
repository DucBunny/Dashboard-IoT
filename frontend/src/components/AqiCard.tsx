import { Wind } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useCurrentPosition } from '@/hooks/useCurrentPosition'
import { weatherApi } from '@/api/weather.api'
import { aqiLevelMap } from '@/utils/map-aqi'

export const AqiCard = () => {
  const {
    data: position,
    isLoading: posLoading,
    error: posError,
  } = useCurrentPosition()

  const { data: airQuality, isLoading: aqiLoading } = useQuery({
    queryKey: ['aqi', position],
    queryFn: () =>
      weatherApi.getAirQuality({
        lat: position!.latitude,
        lon: position!.longitude,
      }),
    enabled: !!position,
  })

  const aqiInfo = aqiLevelMap[airQuality?.list[0].main.aqi]

  if (posLoading || aqiLoading) return <div>Loading...</div>
  if (posError) return <div>Error loading position</div>

  return (
    <div
      className={`overflow-hidden rounded-3xl bg-linear-to-br p-5 ${aqiInfo.from} ${aqiInfo.to} flex shrink-0 items-start justify-between text-white shadow-lg`}>
      <div>
        <div className="flex items-center gap-2">
          <Wind className="h-5 w-5 text-white/90" />
          <span className="font-bold text-white/90">AQI</span>
        </div>

        <div className="flex items-end gap-2">
          <span className="text-6xl leading-none font-bold tracking-tighter">
            {airQuality?.list[0].main.aqi || '--'}
          </span>
          <div className="mb-1">
            <p className="text-lg leading-tight font-bold">{aqiInfo.text}</p>
            <p className="text-xs leading-tight text-white/80">
              {aqiInfo.desc}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white/20 px-2 py-2 font-bold backdrop-blur-sm">
        PM2.5: {airQuality?.list[0].components.pm2_5.toFixed(1)} μg/m³
      </div>
    </div>
  )
}
