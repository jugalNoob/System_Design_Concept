import {outbox} from "../../../Model/OutBox_2.js";
import { processEvent } from  './outbox.service.js';


let isProcessing = false;

export const processOutbox = async () => {

  if (isProcessing) return;

  isProcessing = true;

  try {

    while (true) {

      const event = await outbox.findOneAndUpdate(
        { status: "PENDING" },
        {
          $set: {
            status: "PROCESSING"
          }
        },
        {
          new: true,
          sort: {
            createdAt: 1
          }
        }
      );

      if (!event) break;

      try {

        await processEvent(event);

        await outbox.updateOne(
          { _id: event._id },
          {
            $set: {
              status: "SENT"
            }
          }
        );

      } catch (err) {

        await outbox.updateOne(
          { _id: event._id },
          {
            $set: {
              status: "PENDING"
            },
            $inc: {
              retryCount: 1
            }
          }
        );

      }

    }

  } finally {

    isProcessing = false;

  }

};