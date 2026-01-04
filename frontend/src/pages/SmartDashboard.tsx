import { useEffect, useRef, useState } from 'react'
import mqtt from 'mqtt'
import type { Light } from '@/components/LightsControl'
import type { SensorData } from '@/components/SensorPanel'
import { SensorPanel } from '@/components/SensorPanel'
import { AqiCard } from '@/components/AqiCard'
import { LightsControl } from '@/components/LightsControl'
import { HourlyForecast } from '@/components/HourlyForecast'
import { DailyForecast } from '@/components/DailyForecast'
import { Header } from '@/components/Header'
import { WeatherHero } from '@/components/WeatherHero'
import { MQTT_CONFIG } from '@/lib/mqtt'

const initialLights = [
  {
    id: 1,
    plugId: 'plug_1',
    name: 'Đèn 1',
    isOn: false,
    color: 'bg-yellow-400',
  },
  {
    id: 2,
    plugId: 'plug_2',
    name: 'Đèn 2',
    isOn: false,
    color: 'bg-purple-400',
  },
  {
    id: 3,
    plugId: 'plug_3',
    name: 'Đèn 3',
    isOn: false,
    color: 'bg-orange-400',
  },
  {
    id: 4,
    plugId: 'plug_4',
    name: 'Đèn 4',
    isOn: false,
    color: 'bg-blue-400',
  },
  {
    id: 5,
    plugId: 'plug_5',
    name: 'Đèn 5',
    isOn: false,
    color: 'bg-green-400',
  },
]

const initialSensorData: SensorData = {
  temperature: 0,
  humidity: 0,
  light: 0,
}

export const SmartDashboard = () => {
  const [sensorData, setSensorData] = useState<SensorData>(initialSensorData)
  const [lights, setLights] = useState<Array<Light>>(initialLights)
  const clientRef = useRef<any>(null)

  // MQTT Connection and Message Handling
  useEffect(() => {
    const mqttClient = mqtt.connect(MQTT_CONFIG.host, MQTT_CONFIG.options)

    mqttClient.on('connect', () => {
      console.log('Connected to MQTT Broker')
      mqttClient.subscribe(MQTT_CONFIG.topics.telemetry)
    })

    mqttClient.on('message', (topic: string, message: Buffer) => {
      if (topic === MQTT_CONFIG.topics.telemetry) {
        try {
          const payload = JSON.parse(message.toString())

          if (payload.type === 'telemetry' && payload.data) {
            setSensorData({
              temperature: payload.data.temp,
              humidity: payload.data.humi,
              light: payload.data.lux,
            })
          }

          if (payload.type === 'control' && payload.data) {
            setLights((prev) =>
              prev.map((light) =>
                light.plugId === payload.data.plug
                  ? { ...light, isOn: payload.data.status === 'on' }
                  : light,
              ),
            )
          }
        } catch (error) {
          console.error('Error parsing MQTT JSON:', error)
        }
      }
    })

    clientRef.current = mqttClient

    return () => {
      mqttClient.end()
    }
  }, [])

  // Toggle Light Status and Publish MQTT Message
  const toggleLight = (id: number) => {
    const targetLight = lights.find((l) => l.id === id)
    if (!targetLight) return

    const newStatus = !targetLight.isOn

    setLights((prev) =>
      prev.map((light) =>
        light.id === id ? { ...light, isOn: newStatus } : light,
      ),
    )

    if (clientRef.current) {
      const payload = {
        type: 'control',
        data: {
          plug: targetLight.plugId,
          status: newStatus ? 'on' : 'off',
        },
      }

      clientRef.current.publish(
        MQTT_CONFIG.topics.control,
        JSON.stringify(payload),
      )
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-900 p-4 font-sans text-white selection:bg-blue-500 selection:text-white md:p-6">
      <Header />

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-12">
        <div className="flex flex-col gap-4 overflow-y-auto md:col-span-3">
          <WeatherHero />
          <SensorPanel data={sensorData} />
        </div>

        <div className="flex min-h-0 flex-col gap-4 md:col-span-6">
          <LightsControl lights={lights} onToggle={toggleLight} />
          <HourlyForecast />
        </div>

        <div className="flex flex-1 flex-col gap-4 md:col-span-3">
          <AqiCard />
          <DailyForecast />
        </div>
      </div>
    </div>
  )
}
