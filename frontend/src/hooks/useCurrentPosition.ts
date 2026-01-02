import { useQuery } from '@tanstack/react-query'
import { getCurrentPosition } from '@/utils/get-current-position'

export const useCurrentPosition = () =>
  useQuery({
    queryKey: ['geolocation'],
    queryFn: getCurrentPosition,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: false,
  })
