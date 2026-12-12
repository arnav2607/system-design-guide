import type { ComponentType } from 'react';
import OpeningUrl from './open-url.mdx';
import SystemDesign from './foundations/system-design.mdx';
import ClientServer from './foundations/client-server.mdx';
import IpAndDns from './foundations/ip-and-dns.mdx';
import HttpHttps from './foundations/http-https.mdx';
import TcpUdp from './foundations/tcp-udp.mdx';
import RestApis from './foundations/rest-apis.mdx';
import LatencyThroughput from './foundations/latency-throughput.mdx';
import AvailabilityReliability from './foundations/availability-reliability.mdx';
import Estimation from './foundations/estimation.mdx';
import L2_verticalAndHorizontalScaling from './building-blocks/vertical-and-horizontal-scaling.mdx';
import L2_loadBalancers from './building-blocks/load-balancers.mdx';
import L2_reverseProxy from './building-blocks/reverse-proxy.mdx';
import L2_apiGateway from './building-blocks/api-gateway.mdx';
import L2_caching from './building-blocks/caching.mdx';
import L2_contentDeliveryNetworks from './building-blocks/content-delivery-networks.mdx';
import L2_sqlAndNosql from './building-blocks/sql-and-nosql.mdx';
import L2_databaseIndexing from './building-blocks/database-indexing.mdx';
import L2_replication from './building-blocks/replication.mdx';
import L2_sharding from './building-blocks/sharding.mdx';
import L2_objectStorage from './building-blocks/object-storage.mdx';
import L2_apiDataModeling from './building-blocks/api-and-data-modeling.mdx';
import L2_transactionsConcurrency from './building-blocks/transactions-and-concurrency.mdx';
import L3_capAndPacelc from './distributed-systems/cap-and-pacelc.mdx';
import L3_consistencyModels from './distributed-systems/consistency-models.mdx';
import L3_consistentHashing from './distributed-systems/consistent-hashing.mdx';
import L3_messageQueues from './distributed-systems/message-queues.mdx';
import L3_publishAndSubscribe from './distributed-systems/publish-and-subscribe.mdx';
import L3_eventDrivenDesign from './distributed-systems/event-driven-design.mdx';
import L3_microservices from './distributed-systems/microservices.mdx';
import L3_serviceDiscovery from './distributed-systems/service-discovery.mdx';
import L3_raftConsensus from './distributed-systems/raft-consensus.mdx';
import L3_distributedTransactions from './distributed-systems/distributed-transactions.mdx';
import L3_sagaPattern from './distributed-systems/saga-pattern.mdx';
import L3_idempotency from './distributed-systems/idempotency.mdx';
import L3_backpressure from './distributed-systems/backpressure-and-load-shedding.mdx';
import L3_multiRegion from './distributed-systems/multi-region-architecture.mdx';
import L4_authenticationAndAuthorization from './production/authentication-and-authorization.mdx';
import L4_rateLimiting from './production/rate-limiting.mdx';
import L4_circuitBreakers from './production/circuit-breakers.mdx';
import L4_retriesAndBackoff from './production/retries-and-backoff.mdx';
import L4_loggingMetricsAndTracing from './production/logging-metrics-and-tracing.mdx';
import L4_deploymentStrategies from './production/deployment-strategies.mdx';
import L4_disasterRecovery from './production/disaster-recovery.mdx';
import L4_securityFundamentals from './production/security-fundamentals.mdx';
import L4_costAndCapacity from './production/cost-and-capacity.mdx';
import L4_slos from './production/slis-slos-and-error-budgets.mdx';
import L4_loadTesting from './production/load-testing-and-capacity-planning.mdx';
import L5_urlShortener from './case-studies/url-shortener.mdx';
import L5_rateLimiterDesign from './case-studies/rate-limiter-design.mdx';
import L5_chatApplication from './case-studies/chat-application.mdx';
import L5_notificationSystem from './case-studies/notification-system.mdx';
import L5_newsFeed from './case-studies/news-feed.mdx';
import L5_videoStreaming from './case-studies/video-streaming.mdx';
import L5_rideSharing from './case-studies/ride-sharing.mdx';
import L5_fileStorageAndSharing from './case-studies/file-storage-and-sharing.mdx';
import L5_paymentSystem from './case-studies/payment-system.mdx';
import L5_systemDesignInterviewFramework from './case-studies/system-design-interview-framework.mdx';

export type Lesson = {
  id: string;
  title: string;
  pageTitle: string;
  subtitle: string;
  minutes: number;
  level: number;
  content: ComponentType;
};

export const lessons: Lesson[] = [
  { level: 1, id: 'system-design-interview-framework', title: 'System design interview framework', pageTitle: 'A repeatable system design interview method', subtitle: 'Turn an open-ended prompt into a clear, testable design and explain your choices under follow-up questions.', minutes: 18, content: L5_systemDesignInterviewFramework },
  { level: 1, id: 'open-url', title: 'Opening a URL', pageTitle: 'How the web works', subtitle: 'Start with a journey you make every day: opening a website.', minutes: 8, content: OpeningUrl },
  { level: 1, id: 'system-design', title: 'What is system design?', pageTitle: 'What is system design?', subtitle: 'Learn to turn product needs into a thoughtful software plan.', minutes: 7, content: SystemDesign },
  { level: 1, id: 'client-server', title: 'Client and server', pageTitle: 'Client and server', subtitle: 'See how a request leaves an app and comes back with an answer.', minutes: 7, content: ClientServer },
  { level: 1, id: 'ip-dns', title: 'IP addresses and DNS', pageTitle: 'IP addresses and DNS', subtitle: 'Follow a friendly name to a network destination.', minutes: 8, content: IpAndDns },
  { level: 1, id: 'http-https', title: 'HTTP and HTTPS', pageTitle: 'HTTP and HTTPS', subtitle: 'Read the request and response language of the web.', minutes: 8, content: HttpHttps },
  { level: 1, id: 'tcp-udp', title: 'TCP and UDP', pageTitle: 'TCP and UDP', subtitle: 'Compare reliable streams with lightweight datagrams.', minutes: 8, content: TcpUdp },
  { level: 1, id: 'rest-apis', title: 'REST APIs', pageTitle: 'REST APIs', subtitle: 'Model a clean contract around the things your app manages.', minutes: 8, content: RestApis },
  { level: 1, id: 'latency-throughput', title: 'Latency and throughput', pageTitle: 'Latency and throughput', subtitle: 'Tell response time apart from how much work a system completes.', minutes: 8, content: LatencyThroughput },
  { level: 1, id: 'availability-reliability', title: 'Availability and reliability', pageTitle: 'Availability and reliability', subtitle: 'Understand whether a service is up and whether it keeps doing the right thing.', minutes: 8, content: AvailabilityReliability },
  { level: 1, id: 'estimation', title: 'Back-of-the-envelope estimation', pageTitle: 'Back-of-the-envelope estimation', subtitle: 'Use simple assumptions to discover the scale of a design.', minutes: 9, content: Estimation },
  { id: 'vertical-and-horizontal-scaling', title: 'Vertical and horizontal scaling', pageTitle: 'Vertical and horizontal scaling', subtitle: 'Vertical scaling adds CPU, memory, or storage to one machine; horizontal scaling adds machines and spreads work across them.', minutes: 8, level: 2, content: L2_verticalAndHorizontalScaling },
  { id: 'load-balancers', title: 'Load balancers', pageTitle: 'Load balancers', subtitle: 'A load balancer accepts client traffic and selects a healthy backend using a policy such as round robin, least connections, or a hash.', minutes: 8, level: 2, content: L2_loadBalancers },
  { id: 'reverse-proxy', title: 'Reverse proxy', pageTitle: 'Reverse proxy', subtitle: 'A reverse proxy sits in front of servers, terminates client connections, and forwards requests while hiding backend addresses.', minutes: 8, level: 2, content: L2_reverseProxy },
  { id: 'api-gateway', title: 'API gateway', pageTitle: 'API gateway', subtitle: 'An API gateway is a managed entry point for API clients that can route to services and apply shared policies such as authentication, quotas, and versioning.', minutes: 8, level: 2, content: L2_apiGateway },
  { id: 'caching', title: 'Caching', pageTitle: 'Caching', subtitle: 'A cache stores a reusable copy of data near the reader to reduce response time and load on the source of truth.', minutes: 8, level: 2, content: L2_caching },
  { id: 'content-delivery-networks', title: 'Content delivery networks', pageTitle: 'Content delivery networks', subtitle: 'A CDN serves cacheable files from edge locations near users and fetches a missing object from an origin.', minutes: 8, level: 2, content: L2_contentDeliveryNetworks },
  { id: 'sql-and-nosql', title: 'SQL and NoSQL', pageTitle: 'SQL and NoSQL', subtitle: 'Relational SQL databases model data in tables with constraints and joins; NoSQL is a family of stores optimized for different access patterns and data shapes.', minutes: 8, level: 2, content: L2_sqlAndNosql },
  { id: 'api-and-data-modeling', title: 'API and data modeling', pageTitle: 'Design APIs and data around use cases', subtitle: 'Start with client-visible operations and query patterns, then shape contracts and storage to meet them.', minutes: 15, level: 2, content: L2_apiDataModeling },
  { id: 'transactions-and-concurrency', title: 'Transactions and concurrency', pageTitle: 'Transactions, isolation, and concurrent writes', subtitle: 'Understand what a database guarantees when multiple requests read and change related records at the same time.', minutes: 16, level: 2, content: L2_transactionsConcurrency },
  { id: 'database-indexing', title: 'Database indexing', pageTitle: 'Database indexing', subtitle: 'An index is an auxiliary data structure that maps selected column values to rows so the database can avoid a full table scan.', minutes: 8, level: 2, content: L2_databaseIndexing },
  { id: 'replication', title: 'Replication', pageTitle: 'Replication', subtitle: 'Replication copies data from a leader or peer to other nodes to improve read capacity, locality, and recovery options.', minutes: 8, level: 2, content: L2_replication },
  { id: 'sharding', title: 'Sharding', pageTitle: 'Sharding', subtitle: 'Sharding partitions one logical dataset across multiple database nodes using a shard key.', minutes: 8, level: 2, content: L2_sharding },
  { id: 'object-storage', title: 'Object storage', pageTitle: 'Object storage', subtitle: 'Object storage keeps immutable or replaceable blobs in buckets under keys, with metadata and APIs for retrieval rather than database-style row queries.', minutes: 8, level: 2, content: L2_objectStorage },
  { id: 'cap-and-pacelc', title: 'CAP and PACELC', pageTitle: 'CAP and PACELC', subtitle: 'CAP describes the trade-off between consistency and availability when a network partition occurs. PACELC adds that without a partition, systems still trade latency against consistency.', minutes: 8, level: 3, content: L3_capAndPacelc },
  { id: 'consistency-models', title: 'Consistency models', pageTitle: 'Consistency models', subtitle: 'A consistency model defines what values reads may observe relative to completed writes across replicas.', minutes: 8, level: 3, content: L3_consistencyModels },
  { id: 'consistent-hashing', title: 'Consistent hashing', pageTitle: 'Consistent hashing', subtitle: 'Consistent hashing maps both keys and nodes onto a ring so adding or removing a node moves only a fraction of keys.', minutes: 8, level: 3, content: L3_consistentHashing },
  { id: 'message-queues', title: 'Message queues', pageTitle: 'Message queues', subtitle: 'A queue stores messages until consumers process them, decoupling producers from the timing and capacity of downstream work.', minutes: 8, level: 3, content: L3_messageQueues },
  { id: 'publish-and-subscribe', title: 'Publish and subscribe', pageTitle: 'Publish and subscribe', subtitle: 'Pub/sub lets publishers emit events to a topic or broker that fans them out to independent subscribers.', minutes: 8, level: 3, content: L3_publishAndSubscribe },
  { id: 'event-driven-design', title: 'Event-driven design', pageTitle: 'Event-driven design', subtitle: 'Event-driven systems communicate meaningful facts about completed changes so downstream components can react asynchronously.', minutes: 8, level: 3, content: L3_eventDrivenDesign },
  { id: 'microservices', title: 'Microservices', pageTitle: 'Microservices', subtitle: 'Microservices split a system into independently deployable services organized around business capabilities and explicit network contracts.', minutes: 8, level: 3, content: L3_microservices },
  { id: 'service-discovery', title: 'Service discovery', pageTitle: 'Service discovery', subtitle: 'Service discovery maps a logical service name to healthy network endpoints as instances start, stop, or move.', minutes: 8, level: 3, content: L3_serviceDiscovery },
  { id: 'raft-consensus', title: 'Raft consensus', pageTitle: 'Raft consensus', subtitle: 'Raft lets a cluster agree on an ordered log by electing a leader and replicating entries to a majority before committing them.', minutes: 8, level: 3, content: L3_raftConsensus },
  { id: 'distributed-transactions', title: 'Distributed transactions', pageTitle: 'Distributed transactions', subtitle: 'A distributed transaction coordinates changes across independent data stores so partial completion does not violate a business invariant.', minutes: 8, level: 3, content: L3_distributedTransactions },
  { id: 'saga-pattern', title: 'Saga pattern', pageTitle: 'Saga pattern', subtitle: 'A saga breaks a distributed business transaction into local transactions with compensating actions for completed steps.', minutes: 8, level: 3, content: L3_sagaPattern },
  { id: 'idempotency', title: 'Idempotency', pageTitle: 'Idempotency', subtitle: 'An idempotent operation can be safely repeated with the same effect, which is essential when clients retry after uncertain network outcomes.', minutes: 8, level: 3, content: L3_idempotency },
  { id: 'backpressure-and-load-shedding', title: 'Backpressure and load shedding', pageTitle: 'Keep overload from becoming an outage', subtitle: 'Bound queues, protect scarce capacity, and reject work deliberately before latency and failure cascade through a system.', minutes: 15, level: 3, content: L3_backpressure },
  { id: 'multi-region-architecture', title: 'Multi-region architecture', pageTitle: 'Designing across regions', subtitle: 'Choose how requests route, data replicates, and service recovers when a whole geographic region is slow or unavailable.', minutes: 16, level: 3, content: L3_multiRegion },
  { id: 'authentication-and-authorization', title: 'Authentication and authorization', pageTitle: 'Authentication and authorization', subtitle: 'Authentication verifies an identity; authorization decides whether that identity may perform a specific action on a resource.', minutes: 8, level: 4, content: L4_authenticationAndAuthorization },
  { id: 'rate-limiting', title: 'Rate limiting', pageTitle: 'Rate limiting', subtitle: 'A rate limiter tracks requests per identity or resource over time and rejects or delays traffic beyond a defined budget.', minutes: 8, level: 4, content: L4_rateLimiting },
  { id: 'circuit-breakers', title: 'Circuit breakers', pageTitle: 'Circuit breakers', subtitle: 'A circuit breaker stops calls to a failing dependency after a threshold, waits, then permits a probe to test recovery.', minutes: 8, level: 4, content: L4_circuitBreakers },
  { id: 'retries-and-backoff', title: 'Retries and backoff', pageTitle: 'Retries and backoff', subtitle: 'A retry repeats a failed operation when the failure may be transient; exponential backoff and jitter spread attempts over time.', minutes: 8, level: 4, content: L4_retriesAndBackoff },
  { id: 'logging-metrics-and-tracing', title: 'Logging, metrics, and tracing', pageTitle: 'Logging, metrics, and tracing', subtitle: 'Observability uses structured logs, numeric time-series metrics, and distributed traces to infer a system’s internal behavior from its outputs.', minutes: 8, level: 4, content: L4_loggingMetricsAndTracing },
  { id: 'deployment-strategies', title: 'Deployment strategies', pageTitle: 'Deployment strategies', subtitle: 'Deployment strategies control how a new version receives traffic, including rolling, blue-green, and canary releases.', minutes: 8, level: 4, content: L4_deploymentStrategies },
  { id: 'disaster-recovery', title: 'Disaster recovery', pageTitle: 'Disaster recovery', subtitle: 'Disaster recovery plans restore service and data after a major outage using backups, replicas, runbooks, and tested failover.', minutes: 8, level: 4, content: L4_disasterRecovery },
  { id: 'security-fundamentals', title: 'Security fundamentals', pageTitle: 'Security fundamentals', subtitle: 'System security reduces risk through threat modeling, least privilege, encryption, patching, input validation, and layered controls.', minutes: 8, level: 4, content: L4_securityFundamentals },
  { id: 'cost-and-capacity', title: 'Cost and capacity', pageTitle: 'Cost and capacity', subtitle: 'Cost design estimates resource use and maps it to pricing drivers such as compute time, storage, requests, data transfer, and support effort.', minutes: 8, level: 4, content: L4_costAndCapacity },
  { id: 'slis-slos-and-error-budgets', title: 'SLIs, SLOs, and error budgets', pageTitle: 'Reliability goals teams can operate', subtitle: 'Translate user expectations into indicators, objectives, and a policy for spending reliability risk on change.', minutes: 15, level: 4, content: L4_slos },
  { id: 'load-testing-and-capacity-planning', title: 'Load testing and capacity planning', pageTitle: 'Measure capacity before production does', subtitle: 'Use representative tests, saturation signals, and headroom to connect an estimate to a safe capacity decision.', minutes: 15, level: 4, content: L4_loadTesting },
  { id: 'url-shortener', title: 'URL shortener', pageTitle: 'URL shortener', subtitle: 'A URL shortener accepts a long URL, creates a unique short code, stores the mapping, and redirects visitors after a lookup.', minutes: 8, level: 5, content: L5_urlShortener },
  { id: 'rate-limiter-design', title: 'Rate limiter design', pageTitle: 'Rate limiter design', subtitle: 'A distributed rate limiter checks a request key against a time-based allowance and makes the allow-or-reject decision quickly across many app servers.', minutes: 8, level: 5, content: L5_rateLimiterDesign },
  { id: 'chat-application', title: 'Chat application', pageTitle: 'Chat application', subtitle: 'A chat system stores ordered conversation messages and pushes new messages to connected participants while tracking delivery and presence.', minutes: 8, level: 5, content: L5_chatApplication },
  { id: 'notification-system', title: 'Notification system', pageTitle: 'Notification system', subtitle: 'A notification system accepts a notification intent, applies preferences and templates, queues channel-specific work, and tracks delivery outcomes.', minutes: 8, level: 5, content: L5_notificationSystem },
  { id: 'news-feed', title: 'News feed', pageTitle: 'News feed', subtitle: 'A news feed combines followed authors’ posts and ranks them for a reader, using fan-out-on-read, fan-out-on-write, or a hybrid.', minutes: 8, level: 5, content: L5_newsFeed },
  { id: 'video-streaming', title: 'Video streaming', pageTitle: 'Video streaming', subtitle: 'A streaming system ingests video, transcodes it into multiple bitrates, stores segments, and delivers them through a CDN using adaptive playback.', minutes: 8, level: 5, content: L5_videoStreaming },
  { id: 'ride-sharing', title: 'Ride sharing', pageTitle: 'Ride sharing', subtitle: 'A ride-sharing backend accepts trip requests, finds eligible nearby drivers, manages trip state, and coordinates location updates and payment.', minutes: 8, level: 5, content: L5_rideSharing },
  { id: 'file-storage-and-sharing', title: 'File storage and sharing', pageTitle: 'File storage and sharing', subtitle: 'A file service stores bytes in object storage, keeps ownership and metadata in a database, and grants scoped access through authenticated APIs or temporary URLs.', minutes: 8, level: 5, content: L5_fileStorageAndSharing },
  { id: 'payment-system', title: 'Payment system', pageTitle: 'Payment system', subtitle: 'A payment service creates a durable payment intent, calls a payment provider safely, handles asynchronous outcomes, and reconciles ledger state.', minutes: 8, level: 5, content: L5_paymentSystem },
];
