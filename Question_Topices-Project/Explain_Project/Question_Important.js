Good — this is exactly what interviewers will hit you with. I’ll give you real interview questions based on YOUR 4 projects, not generic ones.

Use this like a mock interview checklist.

⚡ 1. REST API + Cache System (100k RPM)


🧠 Basic Questions
Why did you use caching in your system?
What problem does cache solve in your architecture?
What is cache-aside pattern?
🏗 System Design Questions
How will you handle 100k requests per minute?
Where is the bottleneck in your system?
How will you scale your API layer?
What happens if your database goes down?
What happens if Redis crashes?


🔥 Deep Technical Questions
How do you handle cache invalidation?
How do you avoid stale data in cache?
What is TTL and how did you use it?
What data should NOT go to cache?




⚠️ Real Interview Trap

“If data is updated in DB, how do you ensure cache consistency?”

🔐 2. Login System (Kafka + Cache + Outbox Pattern)
🧠 Basic Questions
Why did you use Kafka in login system?
What is the use of cache in authentication?
What is outbox pattern?
🏗 System Design Questions
Why not directly write to Kafka instead of using outbox?
How does your system ensure no message loss?
What happens if Kafka is down?
How do you handle retry mechanism?
🔥 Deep Questions
What problem does dual-write problem solve?
How does consumer update Redis?
How do you ensure idempotency in Kafka consumers?
How do you handle duplicate events?
⚠️ Real Interview Trap

“If DB commit succeeds but Kafka publish fails, what happens?”

💬 3. 1-to-1 Chat App (Kafka + Socket.io + Cache)
🧠 Basic Questions
Why did you use Kafka in chat system?
Why not only Socket.io?
🏗 System Design Questions
How does message flow from sender to receiver?
How do you ensure message delivery?
What happens if receiver is offline?
How do you store chat history?
🔥 Deep Questions
How do you ensure message ordering?
How do you handle duplicate messages?
What is your strategy for offline messages?
How do you scale chat to millions of users?
⚠️ Real Interview Trap

“What if Kafka delays message delivery?”

📊 4. Real-Time Analytics Dashboard
🧠 Basic Questions
What does your analytics system track?
Why Kafka is used here?
🏗 System Design Questions
How do events flow in your system?
How do you process high-volume events?
Where do you store real-time vs historical data?
How do you update dashboard in real time?
🔥 Deep Questions
How do you handle event spikes (traffic bursts)?
What happens if consumer lags behind Kafka?
How do you aggregate data efficiently?
How do you avoid duplicate counting of events?
⚠️ Real Interview Trap

“If 1 million events come in 1 minute, how will your system handle it?”

🧠 CROSS-PROJECT MASTER QUESTIONS (VERY IMPORTANT)

These are asked in GOOD companies:

🔥 System Thinking
Why did you choose Kafka in multiple projects?
When would you NOT use Kafka?
Why Redis instead of DB for caching?
🔥 Scaling Questions
How will you scale all 4 systems to 10 million users?
Where will you add load balancers?
What will you optimize first: DB, API, or cache?
🔥 Failure Handling
What if Redis + Kafka both go down?
How do you recover system after crash?
What is your backup strategy?
🔥 Architecture Comparison
Difference between chat system and analytics system design?
Which is more write-heavy and why?
Which system is real-time and why?
🚀 FINAL INTERVIEW TRUTH

If interviewer sees your projects, they are NOT testing:
❌ Coding only
❌ Tools only

They are testing:

🧠 “Can you think like a system designer?”