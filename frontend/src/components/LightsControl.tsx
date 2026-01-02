import { Lightbulb } from 'lucide-react'

export interface Light {
  id: number
  plugId: string
  name: string
  isOn: boolean
  color: string
}

export const LightsControl = ({
  lights,
  onToggle,
}: {
  lights: Array<Light>
  onToggle: (id: number) => void
}) => {
  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-3xl border border-slate-700/50 bg-slate-800/40 p-5 backdrop-blur-md">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-300">
        <Lightbulb className="h-4 w-4 text-yellow-400" /> Điều khiển (
        {lights.filter((l) => l.isOn).length} ON)
      </h3>

      <div className="grid flex-1 grid-cols-3 gap-3 overflow-y-auto md:grid-cols-4">
        {lights.map((light) => {
          return (
            <button
              key={light.id}
              onClick={() => onToggle(light.id)}
              className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-3 transition-all duration-300 ${
                light.isOn
                  ? 'border-slate-600 bg-slate-700 shadow-lg hover:bg-slate-700/70'
                  : 'border-slate-700/50 bg-slate-800/50 hover:bg-slate-800'
              }`}>
              <div className="z-10 flex w-full items-start justify-between">
                <div
                  className={`rounded-full p-2 transition-colors ${light.isOn ? light.color + ' text-white' : 'bg-slate-700 text-slate-400'}`}>
                  <Lightbulb className="h-4 w-4" />
                </div>
                <div
                  className={`h-2 w-2 rounded-full transition-colors ${light.isOn ? 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]' : 'bg-slate-600'}`}></div>
              </div>

              <div className="z-10 mt-2 text-left">
                <p
                  className={`truncate text-sm leading-tight font-medium ${light.isOn ? 'text-white' : 'text-slate-400'}`}>
                  {light.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {light.isOn ? 'Bật' : 'Tắt'}
                </p>
              </div>

              {light.isOn && (
                <div
                  className={`absolute -right-4 -bottom-4 h-20 w-20 rounded-full ${light.color} opacity-20 blur-xl transition-opacity`}></div>
              )}
            </button>
          )
        })}

        {/* Add Button Placeholder */}
        <button className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 text-slate-600 transition-all hover:border-slate-500 hover:bg-slate-800/30 hover:text-slate-400">
          <div className="text-2xl">+</div>
        </button>
      </div>
    </div>
  )
}
