import { Droplets, Thermometer, Zap } from 'lucide-react'

export interface SensorData {
  temperature: number
  humidity: number
  light: number
}

export const SensorPanel = ({ data }: { data: SensorData }) => {
  return (
    <div className="flex flex-1 flex-col gap-3">
      {/* Temp */}
      <div className="flex flex-1 items-center justify-between rounded-2xl border border-orange-500/20 bg-slate-800/40 p-3">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-orange-500/10 p-2 text-orange-400">
            <Thermometer className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Nhiệt độ</p>
            <p className="text-3xl font-bold">
              {data.temperature}
              <span className="ml-1 text-base font-normal text-slate-500">
                °C
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Humidity */}
      <div className="flex flex-1 items-center justify-between rounded-2xl border border-blue-500/20 bg-slate-800/40 p-3">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
            <Droplets className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Độ ẩm</p>
            <p className="text-3xl font-bold">
              {data.humidity}
              <span className="ml-1 text-base font-normal text-slate-500">
                %
              </span>
            </p>
          </div>
        </div>
        <div className="flex h-10 w-1 items-end rounded-full bg-slate-700/50">
          <div
            className="w-full rounded-full bg-blue-400"
            style={{ height: `${data.humidity}%` }}></div>
        </div>
      </div>

      {/* Light */}
      <div className="flex flex-1 items-center justify-between rounded-2xl border border-yellow-500/20 bg-slate-800/40 p-3">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-yellow-500/10 p-2 text-yellow-400">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Ánh sáng</p>
            <p className="text-3xl font-bold">
              {data.light}
              <span className="ml-1 text-base font-normal text-slate-500">
                Lux
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
