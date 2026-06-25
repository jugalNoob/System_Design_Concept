import { kafka } from "../../../Conifg/Kafka.Client/client.js";
import redis from "../../../Conifg/redis.connect/connect.js";
import { inbox } from "../../../Command/Model/inbox.js";
import {connectMongo } from '../../../Conifg/Mongodb.connect/db.js'
let consumer;

async function initConsumer() {
  consumer = kafka.consumer({
    groupId: "signup-group",
  });

  await consumer.connect();

  console.log("✅ Consumer connected");

  await consumer.subscribe({
    topic: "signUp_user",
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const value = message.value?.toString();
      if (!value) return;

      const data = JSON.parse(value);

      console.log("📥 Received:", data);

      const eventId = data.eventId;
      if (!eventId) return;

      const redisKey = `processed:${eventId}`;

      const redisHit = await redis.get(redisKey);
      if (redisHit) {
        console.log("⚡ Duplicate skipped (Redis)");
        return;
      }

try {
  await inbox.create({ eventId });
} catch (err) {
  console.error("DB insert failed:", err.message);
  return; // prevent Kafka crash
}

      await redis.setEx(redisKey, 3600, "processed");

      console.log("✅ Processed:", eventId);
    },
  });
}



(async () => {
  await connectMongo();
  await initConsumer();
})();