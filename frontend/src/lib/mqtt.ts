export const MQTT_CONFIG = {
  host: import.meta.env.VITE_MQTT_BROKER_URL,
  options: {
    keepalive: 60,
    clean: true,
    reconnectPeriod: 1000,
    connectTimeout: 30 * 1000,
  },
  topics: {
    telemetry: import.meta.env.VITE_TOPIC_PUB,
    control: import.meta.env.VITE_TOPIC_SUB,
  },
}
