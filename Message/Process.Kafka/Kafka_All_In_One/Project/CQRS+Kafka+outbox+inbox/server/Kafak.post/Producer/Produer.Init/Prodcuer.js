
import  kafka  from "../../../Conifg/Kafka.Client/client.js";
import { CompressionTypes } from "kafkajs";

let producerInstance = null;

export const initProducer = async () => {
  if (producerInstance) return producerInstance;

  producerInstance = kafka.producer({
    allowAutoTopicCreation: false,
    idempotent: true,
    retry: { retries: 10 },
    compression: CompressionTypes.ZSTD,
  });

  await producerInstance.connect();

  console.log("✅ Kafka Producer Connected");

  return producerInstance;
};

export const getProducer = () => {
  if (!producerInstance) {
    throw new Error("Producer not initialized. Call initProducer first.");
  }
  return producerInstance;
};