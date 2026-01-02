interface AqiLevel {
  text: string
  color: string
  bg: string
  from: string
  to: string
  desc: string
}

export const aqiLevelMap: Record<number, AqiLevel> = {
  1: {
    text: 'Tốt',
    color: 'text-green-400',
    bg: 'bg-green-500',
    from: 'from-green-500',
    to: 'to-green-600',
    desc: 'Trong lành',
  },
  2: {
    text: 'Khá',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500',
    from: 'from-yellow-500',
    to: 'to-yellow-600',
    desc: 'Chấp nhận được',
  },
  3: {
    text: 'TB',
    color: 'text-orange-400',
    bg: 'bg-orange-500',
    from: 'from-orange-500',
    to: 'to-orange-600',
    desc: 'Nhạy cảm hạn chế',
  },
  4: {
    text: 'Kém',
    color: 'text-red-400',
    bg: 'bg-red-500',
    from: 'from-red-500',
    to: 'to-red-600',
    desc: 'Có hại sức khỏe',
  },
  5: {
    text: 'Rất kém',
    color: 'text-purple-400',
    bg: 'bg-purple-500',
    from: 'from-purple-500',
    to: 'to-purple-600',
    desc: 'Rất có hại',
  },
}
