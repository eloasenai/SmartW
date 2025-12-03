import { connect } from "mqtt";

const MQTT_URL = "ws://broker.hivemq.com:8000/mqtt";

export const MQTT_TOPIC = "elo/carros/bateria";

export const client = connect(MQTT_URL, {
  protocol: "ws",
  timeout: 5,
  reconnectPeriod: 2000,
});
