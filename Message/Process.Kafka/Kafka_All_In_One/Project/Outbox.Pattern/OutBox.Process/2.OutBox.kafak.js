const processOutbox = async () => {
  try {
    // 1️⃣ Fetch batch
    const events = await Outbox.find({
      status: "PENDING"
    })
    .sort({ createdAt: 1 })   // oldest first
    .limit(50);               // batch size

    if (events.length === 0) return;

    for (const event of events) {

      // 2️⃣ Atomically lock each event
      const lockedEvent = await Outbox.findOneAndUpdate(
        { _id: event._id, status: "PENDING" },
        { status: "PROCESSING", processingAt: new Date() },
        { new: true }
      );

      if (!lockedEvent) continue; // already picked by another worker

      try {
        await sendMessage("signUp_user", lockedEvent.payload);

        lockedEvent.status = "SENT";
        await lockedEvent.save();

      } catch (err) {
        lockedEvent.status = "FAILED";
        lockedEvent.retryCount = (lockedEvent.retryCount || 0) + 1;
        await lockedEvent.save();
      }
    }

  } catch (err) {
    console.error("Outbox batch error:", err.message);
  }
};

// setInterval(processOutbox, 5000);



// 🧠 Why Batch Instead of while(true)?

// Imagine:

// 10,000 pending events

// 3 Node instances running

// With while(true)

// One instance may:

// Process everything

// Block CPU

// Starve others

// Hammer DB continuously

// With Batch (limit 50)

// Each 5 seconds:

// Every instance processes 50

// Natural load distribution

// Controlled DB pressure

// Predictable throughput

// 🔥 Real Production Pattern

// In serious systems (like those built at companies using Apache Kafka), we do:

// Batch size = 100
// Poll interval = 2–5 seconds
// Retry with exponential backoff
// DLQ after 5 failures


// This keeps the system stable under high load.

// 🧠 Even More Senior Thinking

// Instead of setInterval, in high-scale systems we use:

// BullMQ (Redis-based worker)

// Dedicated worker microservice

// Or MongoDB Change Streams (real-time)

// But your current approach is perfectly valid for:

// Interview project

// Mid-scale system

// 5k–20k events/minute

// 🎯 Final Answer To Your Question

// 👉 You use batch .limit(50) inside your Outbox Worker, replacing infinite loop, to control throughput and protect database.