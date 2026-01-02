import { Calendar, Clock } from 'lucide-react'
import { useEffect, useState } from 'react'

export const Header = () => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('vi-VN', {
      weekday: 'long',
      day: 'numeric',
      month: 'numeric',
    }).format(date)
  }

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  const [currentTime, setCurrentTime] = useState<Date>(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header className="flex justify-between items-center mb-4 shrink-0">
      <div>
        <h1 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Smart Home
        </h1>
        <p className="text-slate-400 text-sm flex items-center gap-2 mt-1">
          <Calendar className="w-3 h-3" /> {formatDate(currentTime)}
        </p>
      </div>

      <div className="flex items-center gap-3 bg-slate-800/50 px-4 py-2 rounded-xl backdrop-blur-md border border-slate-700/50">
        <Clock className="w-4 h-4 text-blue-400" />
        <span className="text-xl font-mono font-semibold tracking-widest">
          {formatTime(currentTime)}
        </span>
      </div>
    </header>
  )
}
