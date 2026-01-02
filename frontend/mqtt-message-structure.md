Message Publish:

```json
{
  "type": "telemetry",
  "data": {
    "lux": 60,
    "temp": 24,
    "humi": 69
  }
}
```

Message Subscribe:

```json
{
  "type": "control",
  "data": {
    "plug": "plug_1",
    "status": "on"
  }
}
```
