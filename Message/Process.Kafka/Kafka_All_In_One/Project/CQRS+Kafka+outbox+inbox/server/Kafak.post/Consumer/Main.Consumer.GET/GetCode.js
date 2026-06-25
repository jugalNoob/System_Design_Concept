import {kafka} from "../../../server/Command/Conifg/Kafka.Client/client.js";

import { retryConnect } from "../../../server/Command/Utils/Retry/Commuser.Retry.js";

import { initDLQProducer, sendToDLQ } from "../Consumer.DQL/dlq.js";

import {createUserService} from '../Consumer.DataSave/Mongodb.data.js'
import {inBox} from './'
import redis from './'


let consumer;

async function initConsumer() {
  consumer = kafka.consumer({ groupId: "signup-group" });

  await consumer.connect();
  console.log("✅ Consumer connected");

  await consumer.subscribe({
    topic: "signUp_user",
    fromBeginning: false,
  });

  await initDLQProducer();

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const key = message.key?.toString();
      const value = message.value?.toString();


        const idempotencyKey =
    req.headers["idempotency-key"];

  const cacheKey =
    `idempotency:${idempotencyKey}`;

  const processed =
    await client.get(cacheKey);



      try {
        if (!value) throw new Error("Empty message");

        const data = JSON.parse(value);

        if (!data.email) {
          throw new Error("Email missing");
        }

        // const result= await createUserService({data})

        console.log("📥 Received:", data);
        // consumer.log(result)


            await client.setEx(
      cacheKey,
      60,
      JSON.stringify({
        userId: result._id
      })
    );


      } catch (err) {
        console.error("❌ Processing failed:", err.message);

        await sendToDLQ(topic, key, value, err);
      }
    },
  });
}

retryConnect(initConsumer);

// graceful shutdown
process.on("SIGINT", async () => {
  if (consumer) {
    await consumer.disconnect();
    console.log("🛑 Consumer disconnected");
  }
  process.exit(0);
});
