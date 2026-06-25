
import { CompressionTypes } from "kafkajs";
import { getProducer } from "../Produer.Init/Prodcuer.js";



export async function sendMessage(topic, messageObj) {
  const producer = getProducer(); // 🔥 IMPORTANT FIX

  await producer.send({
    topic,
    messages: [
      {
        key: messageObj.payload.email,
        value: JSON.stringify({
          ...messageObj,
          processAt: Date.now() + 10000,
        }),
      },
    ],
    compression: CompressionTypes.GZIP,
  });

  console.log(`📩 Sent to ${topic}:`, messageObj.eventId);
}