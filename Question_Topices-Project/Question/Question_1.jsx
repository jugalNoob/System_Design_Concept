🟢 LEVEL 1: BASIC (Foundation Questions)

👉 Focus: Core concepts (very important for freshers / early rounds)

1. What is System Design?
Designing scalable, reliable, maintainable systems.
2. What is Scalability?
Ability to handle increasing traffic.
Types:
Vertical (scale up)
Horizontal (scale out)
3. What is Load Balancing?
Distributes traffic across servers
Examples:
Round Robin
Least Connections
4. What is Caching?
Store frequently accessed data (Redis, Memory)
5. What is Database Indexing?
Faster query using indexes (like book index)
6. SQL vs NoSQL?


| SQL            | NoSQL    |
| -------------- | -------- |
| Structured     | Flexible |
| ACID           | BASE     |
| Example: MySQL | MongoDB  |


7. What is CDN?
Content Delivery Network (serve content faster globally)
🟡 LEVEL 2: INTERMEDIATE (Real Concepts)

👉 Focus: How real systems behave

8. What is CAP Theorem?

𝐶
+
𝐴
+
𝑃
 (choose any 2 in distributed systems)
C+A+P (choose any 2 in distributed systems)

C = Consistency
A = Availability
P = Partition tolerance
9. What is Consistency vs Availability?
Consistency → same data everywhere
Availability → system always responds
10. What is Replication?
Copy data across multiple DBs
Types:
Master-Slave
Multi-master
11. What is Sharding?
Split DB into parts (horizontal partitioning)
12. What is Rate Limiting?
Control requests (e.g., 100 req/min)
13. What is API Gateway?
Single entry point (auth, routing, logging)
14. What is Message Queue?
Async processing (Kafka, RabbitMQ)
🟠 LEVEL 3: ADVANCED (Interview-Level)

👉 Focus: Design trade-offs + real architecture

15. Design URL Shortener (like bit.ly)

Key components:

Hashing
DB (NoSQL)
Cache (Redis)
16. Design WhatsApp Chat System
WebSocket / Socket.io
Message Queue
DB (messages)
Read receipts
17. Design YouTube / Video Streaming
CDN
Chunk upload
Transcoding
Storage (S3)
18. Design Instagram Feed
Fan-out on write vs read
Cache timeline
19. Design Notification System
Push + Email + SMS
Kafka queue
Retry system
20. Design Search System (like Google)
Indexing
Ranking
Distributed search
🔴 LEVEL 4: MIND LEVEL (TOP 1% ENGINEER)

👉 Focus: Production-level thinking (this is where you shine)

21. How do you design a system handling:
1M requests/sec?

Key ideas:

Load balancer
Microservices
Auto-scaling
Caching layers
22. How do you handle failures?

Patterns:

Retry
Circuit Breaker
Timeout
Bulkhead
23. How do you ensure Exactly-Once Processing?
Idempotency keys
Kafka offsets
Deduplication
24. How to prevent cache inconsistency?
Write-through
Write-back
Cache invalidation
25. How to design high-throughput Kafka system?

(Your favorite topic 😉)

Partitioning
Consumer groups
Offset management
26. How to avoid database bottlenecks?
Read replicas
Sharding
Caching
27. How to design real-time analytics system?
Kafka → Stream processing → DB
28. How to handle distributed transactions?
Saga pattern
Two-phase commit (avoid if possible)
29. How to design fault-tolerant system?
Multi-region
Failover
Health checks
30. How to design low-latency system (<50ms)?
In-memory cache
CDN
Optimize DB queries
🧠 BONUS: INTERVIEW KILLER QUESTIONS

These are asked in top companies:

How would you design Uber?
How would you design Netflix?
How would you scale Node.js API to 1M req/sec?
How would you handle hot keys in Redis?
How to design rate limiter using Redis?
How to design chat system with ordering guarantee?
🚀 HOW TO MASTER (Important for you)

Since you're already doing:

Kafka ✅
Redis ✅
Node.js ✅

👉 Next step:

Combine all:
API → Kafka → Consumer → DB → Cache
Practice:
Draw architecture
Explain trade-offs
Add failure handling
💥 If you want next level:

I can give you:

✅ Real FAANG interview answers (step-by-step)
✅ Node.js production architecture (your stack)
✅ 1M req/sec system design (your level 🔥)
✅ Kafka + Redis combined architecture (advanced)