import { createFileRoute } from '@tanstack/react-router'
import { SmartDashboard } from '../pages/SmartDashboard'

export const Route = createFileRoute('/')({
  component: SmartDashboard,
})
