import { ArticleItem, CertificationItem, ExperienceItem, Project, SkillItem, StatItem } from '../types';

export const personalInfo = {
  name: 'Đức Phát',
  fullName: 'Nguyễn Đức Phát',
  title: {
    vi: 'Senior Software Engineer · Cloud & AI Architect',
    en: 'Senior Software Engineer · Cloud & AI Architect',
  },
  tagline: 'DEV · AI SYSTEMS · DISTRIBUTED ARCHITECTURE',
  location: {
    vi: 'Hà Nội & TP. Hồ Chí Minh, Việt Nam (Làm việc Remote Toàn cầu)',
    en: 'Hanoi & Ho Chi Minh City, Vietnam (Global Remote)',
  },
  availability: {
    status: 'available',
    vi: 'Sẵn sàng nhận dự án mới & Tư vấn kỹ thuật',
    en: 'Available for new projects & Technical Consulting',
  },
  bio: {
    vi: 'Kỹ sư phần mềm hơn 6 năm kinh nghiệm chuyên sâu trong việc xây dựng hệ thống phân tán quy mô lớn, nền tảng AI Agents thông minh và ứng dụng web hiệu năng cao. Đam mê tối ưu hóa kiến trúc Clean Architecture, Microservices, và trải nghiệm người dùng hiện đại.',
    en: 'Senior Software Engineer with 6+ years of specialized experience building large-scale distributed systems, intelligent AI Agent platforms, and ultra-fast web applications. Passionate about Clean Architecture, Microservices, and cutting-edge user experiences.',
  },
  social: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    email: 'ngducphat.204@gmail.com',
    telegram: 'https://t.me',
    discord: 'ducphat#8899',
    calendar: 'https://cal.com',
  },
};

export const quickStats: StatItem[] = [
  {
    number: '6',
    suffix: '+',
    label: {
      vi: 'Năm kinh nghiệm',
      en: 'Years Experience',
    },
    sublabel: {
      vi: 'Chuyên sâu Full-stack & Cloud',
      en: 'Full-stack & Cloud Focus',
    },
  },
  {
    number: '28',
    suffix: '+',
    label: {
      vi: 'Dự án hoàn thành',
      en: 'Projects Delivered',
    },
    sublabel: {
      vi: 'Enterprise & Startups SaaS',
      en: 'Enterprise & SaaS Startups',
    },
  },
  {
    number: '99.99',
    suffix: '%',
    label: {
      vi: 'Độ tin cậy hệ thống',
      en: 'System Reliability',
    },
    sublabel: {
      vi: 'Kiến trúc chịu tải cao HA',
      en: 'High Availability (HA)',
    },
  },
  {
    number: '4.5',
    suffix: 'M+',
    label: {
      vi: 'Lượt requests/ngày',
      en: 'Daily API Requests',
    },
    sublabel: {
      vi: 'Xử lý qua các microservices',
      en: 'Handled Across Services',
    },
  },
];

export const skillCategories = [
  { id: 'all', label: { vi: 'Tất cả', en: 'All Skills' } },
  { id: 'backend', label: { vi: 'Backend & Hệ Thống', en: 'Backend & Systems' } },
  { id: 'frontend', label: { vi: 'Frontend & UI/UX', en: 'Frontend & UI/UX' } },
  { id: 'cloud', label: { vi: 'Cloud & DevOps', en: 'Cloud & DevOps' } },
  { id: 'ai', label: { vi: 'AI & Data Engineering', en: 'AI & Data Eng' } },
  { id: 'database', label: { vi: 'Databases & Cache', en: 'Databases & Cache' } },
];

export const skillsList: SkillItem[] = [
  // Backend
  { name: 'Node.js / TypeScript', level: 'Expert', years: '6+ yrs', category: 'backend', popular: true },
  { name: 'Go (Golang)', level: 'Advanced', years: '4+ yrs', category: 'backend', popular: true },
  { name: 'NestJS / Express', level: 'Expert', years: '5+ yrs', category: 'backend', popular: true },
  { name: 'Python / FastAPI', level: 'Advanced', years: '4+ yrs', category: 'backend' },
  { name: 'gRPC & Protocol Buffers', level: 'Advanced', years: '3+ yrs', category: 'backend' },
  { name: 'Kafka & RabbitMQ', level: 'Advanced', years: '4+ yrs', category: 'backend', popular: true },
  { name: 'GraphQL & REST APIs', level: 'Expert', years: '5+ yrs', category: 'backend' },

  // Frontend
  { name: 'React 19 / Next.js 15', level: 'Expert', years: '6+ yrs', category: 'frontend', popular: true },
  { name: 'TypeScript', level: 'Expert', years: '6+ yrs', category: 'frontend', popular: true },
  { name: 'Tailwind CSS v4', level: 'Expert', years: '5+ yrs', category: 'frontend', popular: true },
  { name: 'Zustand / Redux Toolkit', level: 'Expert', years: '5+ yrs', category: 'frontend' },
  { name: 'Motion / Framer Motion', level: 'Advanced', years: '4+ yrs', category: 'frontend' },
  { name: 'Vite & Webpack', level: 'Advanced', years: '5+ yrs', category: 'frontend' },
  { name: 'TanStack Query', level: 'Expert', years: '4+ yrs', category: 'frontend' },

  // Cloud & DevOps
  { name: 'Kubernetes & Docker', level: 'Advanced', years: '5+ yrs', category: 'cloud', popular: true },
  { name: 'AWS (ECS, EKS, Lambda, S3)', level: 'Advanced', years: '5+ yrs', category: 'cloud', popular: true },
  { name: 'Google Cloud Platform (GCP)', level: 'Advanced', years: '4+ yrs', category: 'cloud' },
  { name: 'Terraform (IaC)', level: 'Proficient', years: '3+ yrs', category: 'cloud' },
  { name: 'CI/CD (GitHub Actions, ArgoCD)', level: 'Expert', years: '5+ yrs', category: 'cloud' },
  { name: 'Prometheus & Grafana', level: 'Advanced', years: '4+ yrs', category: 'cloud' },

  // AI & Data
  { name: 'Gemini API & LLM Agents', level: 'Expert', years: '2+ yrs', category: 'ai', popular: true },
  { name: 'RAG & Vector Databases', level: 'Advanced', years: '2+ yrs', category: 'ai', popular: true },
  { name: 'Pinecone / Qdrant / PgVector', level: 'Advanced', years: '2+ yrs', category: 'ai' },
  { name: 'LangChain & LlamaIndex', level: 'Advanced', years: '2+ yrs', category: 'ai' },
  { name: 'OpenAI & Claude SDKs', level: 'Advanced', years: '3+ yrs', category: 'ai' },

  // Databases
  { name: 'PostgreSQL & TimescaleDB', level: 'Expert', years: '6+ yrs', category: 'database', popular: true },
  { name: 'Redis (Cache & Pub/Sub)', level: 'Expert', years: '5+ yrs', category: 'database', popular: true },
  { name: 'MongoDB', level: 'Advanced', years: '5+ yrs', category: 'database' },
  { name: 'Elasticsearch', level: 'Advanced', years: '4+ yrs', category: 'database' },
  { name: 'ClickHouse', level: 'Proficient', years: '2+ yrs', category: 'database' },
];

export const projectCategories = [
  { id: 'all', label: { vi: 'Tất cả dự án', en: 'All Projects' } },
  { id: 'ai', label: { vi: 'AI & Trí tuệ nhân tạo', en: 'AI & LLM Systems' } },
  { id: 'fullstack', label: { vi: 'Full-Stack SaaS', en: 'Full-Stack SaaS' } },
  { id: 'cloud', label: { vi: 'Hệ Thống Phân Tán', en: 'Distributed & Cloud' } },
  { id: 'fintech', label: { vi: 'Fintech & Thanh Toán', en: 'Fintech & Payment' } },
];

export const projectsList: Project[] = [
  {
    id: 'nexus-ai-orchestrator',
    title: 'Nexus AI - Enterprise Multi-Agent Hub',
    tagline: {
      vi: 'Nền tảng điều phối đa Agent AI với khả năng tự động hóa quy trình nghiệp vụ phức tạp',
      en: 'Enterprise multi-agent orchestration platform automating complex business workflows',
    },
    description: {
      vi: 'Hệ thống tự động hóa doanh nghiệp tích hợp Gemini 2.5 Pro và Vector Search, hỗ trợ streaming real-time qua WebSocket, phân tích dữ liệu đa nguồn và bảo mật theo chuẩn Enterprise RBAC.',
      en: 'Enterprise workflow automation engine powered by Gemini 2.5 Pro and Vector Search, with real-time streaming WebSockets, multi-source ingestion, and enterprise-grade RBAC security.',
    },
    category: 'ai',
    categoryLabel: { vi: 'AI & LLM Platform', en: 'AI & LLM Platform' },
    tags: ['React 19', 'TypeScript', 'Gemini SDK', 'Node.js', 'PgVector', 'Redis Streams', 'Tailwind'],
    metrics: [
      { label: { vi: 'Tốc độ phản hồi trung bình', en: 'Avg Response Latency' }, value: '380ms' },
      { label: { vi: 'Tài liệu vector hóa', en: 'Indexed Documents' }, value: '2.5M+' },
      { label: { vi: 'Độ chính xác RAG', en: 'RAG Retrieval Accuracy' }, value: '98.4%' },
    ],
    highlights: {
      vi: [
        'Xây dựng kiến trúc Multi-Agent phối hợp song song với fallback thông minh',
        'Tối ưu hóa pipeline RAG Hybrid Search (Semantic + BM25) giảm 45% token cost',
        'Giao diện Dark Tech trực quan với canvas tương tác node-based thời gian thực',
      ],
      en: [
        'Architected parallel Multi-Agent consensus workflow with graceful fallbacks',
        'Engineered Hybrid RAG search (Semantic + BM25) slashing LLM token costs by 45%',
        'Built interactive Dark Tech node-canvas visualizer with 60fps rendering',
      ],
    },
    architecture: {
      vi: 'Kiến trúc Microservices hướng sự kiện (Event-driven) với Redis Streams message broker, PostgreSQL kết hợp pgvector lưu trữ embeddings, và Node.js clustering phục vụ hàng nghìn kết nối WebSocket song song.',
      en: 'Event-driven microservices architecture using Redis Streams as message broker, PostgreSQL with pgvector for embeddings, and Node.js clustering handling thousands of concurrent WebSockets.',
    },
    liveUrl: 'https://example.com/nexus-ai',
    githubUrl: 'https://github.com/example/nexus-ai-orchestrator',
    featured: true,
    image: 'ai-platform',
  },
  {
    id: 'kubepulse-observability',
    title: 'KubePulse - Cloud Microservice Observability',
    tagline: {
      vi: 'Hệ thống giám sát và cảnh báo thời gian thực cho hạ tầng Kubernetes đa cụm',
      en: 'Real-time multi-cluster Kubernetes monitoring and anomaly detection telemetry suite',
    },
    description: {
      vi: 'Nền tảng APM thu thập logs, metrics, traces từ hơn 100+ microservices, cung cấp dashboard biểu đồ phân tán với độ trễ dưới 1 giây và phát hiện bất thường bằng thuật toán ML.',
      en: 'APM telemetry platform aggregating logs, metrics, and traces across 100+ microservices, offering sub-second interactive dashboards and ML-powered anomaly detection.',
    },
    category: 'cloud',
    categoryLabel: { vi: 'Cloud Infrastructure', en: 'Cloud Infrastructure' },
    tags: ['Go (Golang)', 'React', 'Kubernetes', 'Prometheus', 'TimescaleDB', 'ClickHouse', 'Docker'],
    metrics: [
      { label: { vi: 'Data Ingestion Rate', en: 'Data Ingestion Rate' }, value: '45k events/s' },
      { label: { vi: 'Cảnh báo chính xác', en: 'Alert Accuracy' }, value: '99.7%' },
      { label: { vi: 'Tiết kiệm tài nguyên cụm', en: 'Infra Cost Savings' }, value: '30%' },
    ],
    highlights: {
      vi: [
        'Thu thập telemetry hiệu năng cao viết bằng Go với zero-allocation memory pool',
        'Lưu trữ và truy vấn hàng tỷ bản ghi metric siêu tốc trên ClickHouse cluster',
        'Tự động đồng bộ cấu hình qua Kubernetes Custom Resource Definitions (CRDs)',
      ],
      en: [
        'Engineered high-performance telemetry agent in Go with zero-allocation memory pooling',
        'Accelerated analytical queries across billions of telemetry rows using ClickHouse',
        'Automated configuration synchronization via Kubernetes Custom Resource Definitions (CRDs)',
      ],
    },
    architecture: {
      vi: 'Agent thu thập dữ liệu phân tán (DaemonSet) gửi data qua gRPC đến cụm Ingestion Go. Dữ liệu metric lưu trên ClickHouse, trạng thái cấu hình lưu trên etcd.',
      en: 'Distributed DaemonSet telemetry agents shipping via gRPC to high-throughput Go Ingestion pipelines backed by ClickHouse analytical storage.',
    },
    liveUrl: 'https://example.com/kubepulse',
    githubUrl: 'https://github.com/example/kubepulse-observability',
    featured: true,
    image: 'observability',
  },
  {
    id: 'novapay-ledger',
    title: 'NovaPay - High-Throughput Fintech Ledger',
    tagline: {
      vi: 'Hệ thống sổ cái giao dịch tài chính đối soát kép, chuẩn ACID với độ trễ cực thấp',
      en: 'Ultra-low-latency double-entry financial ledger engine with strict ACID guarantees',
    },
    description: {
      vi: 'Hệ thống thanh toán cốt lõi xử lý hàng triệu giao dịch mỗi ngày với cơ chế ghi nhận bất biến (immutable audit trail), hỗ trợ tích hợp cổng ngân hàng quốc tế và webhook bảo mật cao.',
      en: 'Core financial settlement ledger engine processing millions of daily transactions with immutable audit trails, multi-currency support, and hardened banking integrations.',
    },
    category: 'fintech',
    categoryLabel: { vi: 'Fintech & Payments', en: 'Fintech & Payments' },
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis Distributed Lock', 'Kafka', 'Docker'],
    metrics: [
      { label: { vi: 'Khả năng xử lý tối đa', en: 'Peak Settlement TPS' }, value: '8,500 TPS' },
      { label: { vi: 'Tỷ lệ sai sót đối soát', en: 'Reconciliation Error' }, value: '0.000%' },
      { label: { vi: 'Thời gian hoàn tất giao dịch', en: 'Transaction Latency' }, value: '< 25ms' },
    ],
    highlights: {
      vi: [
        'Thiết kế mô hình sổ cái kép kế toán (Double-entry) đảm bảo tính toàn vẹn tuyệt đối',
        'Sử dụng Redis Redlock và Postgres Row-level locking triệt tiêu race-condition số dư',
        'Pipeline đối soát tự động hàng đêm đối chiếu dữ liệu giữa 12 cổng thanh toán',
      ],
      en: [
        'Designed mathematical double-entry accounting ledger with strict immutability checks',
        'Implemented distributed locking and PostgreSQL row-level locks preventing race conditions',
        'Automated reconciliation pipelines reconciling data across 12 banking gateways nightly',
      ],
    },
    architecture: {
      vi: 'Kiến trúc CQRS tách biệt Command và Query, Kafka phân phối sự kiện thanh toán, cơ chế idempotency key bảo vệ từng transaction.',
      en: 'CQRS architecture isolating read/write paths, Kafka event distribution, with idempotency key mechanisms guaranteeing exactly-once transaction processing.',
    },
    liveUrl: 'https://example.com/novapay',
    githubUrl: 'https://github.com/example/novapay-core',
    featured: true,
    image: 'fintech',
  },
  {
    id: 'hyperflow-collab',
    title: 'HyperFlow - Real-time Collaborative Canvas',
    tagline: {
      vi: 'Không gian làm việc cộng tác trực quan thời gian thực với đồng bộ CRDT không xung đột',
      en: 'Sub-millisecond real-time visual collaboration whiteboard powered by CRDTs',
    },
    description: {
      vi: 'Ứng dụng bảng vẽ và sơ đồ kỹ thuật trực quan cho nhóm kỹ sư, hỗ trợ hàng trăm người dùng vẽ cùng lúc với con trỏ chuột mượt mà, phân quyền theo thời gian thực và export vector chất lượng cao.',
      en: 'Interactive visual engineering canvas and whiteboard engine supporting concurrent edits from hundreds of engineers with multiplayer cursors and conflict-free sync.',
    },
    category: 'fullstack',
    categoryLabel: { vi: 'Full-Stack SaaS', en: 'Full-Stack SaaS' },
    tags: ['React 19', 'TypeScript', 'WebSockets', 'Yjs / CRDT', 'Canvas API', 'Tailwind CSS'],
    metrics: [
      { label: { vi: 'Độ trễ đồng bộ con trỏ', en: 'Cursor Sync Latency' }, value: '< 16ms' },
      { label: { vi: 'Người dùng đồng thời / phòng', en: 'Concurrent Users/Room' }, value: '250+' },
      { label: { vi: 'Tốc độ khung hình Render', en: 'Render Frame Rate' }, value: '60 FPS' },
    ],
    highlights: {
      vi: [
        'Đồng bộ dữ liệu phân tán bằng Yjs CRDTs loại bỏ hoàn toàn tình trạng mất dữ liệu do conflict',
        'Tối ưu hóa thuật toán render Canvas với Quadtree culling cho hàng vạn node đối tượng',
        'Giao diện Dark Mode lấy cảm hứng từ Linear & Figma với phím tắt chuyên nghiệp',
      ],
      en: [
        'Implemented Yjs CRDT algorithms ensuring zero data-loss during simultaneous offline/online edits',
        'Optimized custom HTML5 Canvas rendering engine using Quadtree spatial partitioning for 50,000+ objects',
        'Sleek Dark Mode interface inspired by Linear and Figma with extensive keyboard command palettes',
      ],
    },
    architecture: {
      vi: 'Websocket cluster kết hợp Redis Pub/Sub broadcast trạng thái phòng. Client-side state quản lý bởi Yjs và React với zero layout thrashing.',
      en: 'Clustered WebSocket servers with Redis Pub/Sub room broadcasting. Local client state orchestrated with Yjs for zero-lag optimistic updates.',
    },
    liveUrl: 'https://example.com/hyperflow',
    githubUrl: 'https://github.com/example/hyperflow-collab',
    featured: false,
    image: 'canvas',
  },
  {
    id: 'sentio-rag-search',
    title: 'Sentio - Neural Semantic Search & RAG',
    tagline: {
      vi: 'Công cụ tìm kiếm ngữ nghĩa và tra cứu tài liệu kỹ thuật bằng mô hình Embedding thế hệ mới',
      en: 'Neural semantic search and conversational document RAG engine for technical codebases',
    },
    description: {
      vi: 'Hệ thống tìm kiếm thông minh hiểu ngữ cảnh cho các kho tài liệu kỹ thuật khổng lồ, hỗ trợ hybrid search, re-ranking bằng cross-encoder và tạo câu trả lời trích dẫn nguồn chính xác.',
      en: 'Context-aware semantic retrieval engine for massive technical documentations, featuring hybrid search, cross-encoder re-ranking, and cited source synthesis.',
    },
    category: 'ai',
    categoryLabel: { vi: 'AI & Data Search', en: 'AI & Data Search' },
    tags: ['Python', 'FastAPI', 'Gemini AI', 'Qdrant Vector DB', 'React', 'TypeScript'],
    metrics: [
      { label: { vi: 'Thời gian tìm kiếm trung bình', en: 'Avg Search Time' }, value: '65ms' },
      { label: { vi: 'Recall@10 Điểm chuẩn', en: 'Recall@10 Benchmark' }, value: '94.2%' },
      { label: { vi: 'Độ giảm chi phí tính toán', en: 'Compute Cost Reduction' }, value: '50%' },
    ],
    highlights: {
      vi: [
        'Tích hợp pipeline Re-ranking hai tầng giúp nâng cao độ chính xác truy xuất tài liệu',
        'Tự động phân đoạn (chunking) thông minh theo cấu trúc cú pháp AST mã nguồn',
        'Cung cấp API RESTful & SDK TypeScript với tài liệu OpenAPI Swagger đầy đủ',
      ],
      en: [
        'Engineered two-tier cross-encoder re-ranking pipeline dramatically elevating top-1 precision',
        'Developed AST-aware syntax-based code chunker preserving logical boundary integrity',
        'Shipped full-featured RESTful API and TypeScript SDK with complete OpenAPI specifications',
      ],
    },
    architecture: {
      vi: 'FastAPI backend bất đồng bộ kết nối Qdrant Vector database cluster, tích hợp Gemini Embeddings và cache truy vấn thường gặp trên Redis.',
      en: 'Async FastAPI backend interfacing with clustered Qdrant vector database, utilizing Gemini Embeddings and tiered Redis query caching.',
    },
    liveUrl: 'https://example.com/sentio-search',
    githubUrl: 'https://github.com/example/sentio-rag-search',
    featured: false,
    image: 'rag-search',
  },
  {
    id: 'aerostream-iot-gateway',
    title: 'AeroStream - Event-Driven Telematics Gateway',
    tagline: {
      vi: 'Gateway thu thập và xử lý luồng dữ liệu IoT viễn thông với thông lượng 100k+ msg/s',
      en: 'High-throughput telematics and IoT event ingestion streaming gateway',
    },
    description: {
      vi: 'Cổng tiếp nhận dữ liệu cảm biến định vị và tình trạng thiết bị phần cứng, mã hóa an toàn TLS, giải mã nhị phân Protobuf và chuyển tiếp tức thời vào Apache Kafka cluster.',
      en: 'Industrial IoT telematics gateway processing geolocation sensors and hardware diagnostics, featuring end-to-end TLS encryption, Protobuf decoding, and Kafka stream ingestion.',
    },
    category: 'cloud',
    categoryLabel: { vi: 'IoT & Event Streaming', en: 'IoT & Event Streaming' },
    tags: ['Go (Golang)', 'Apache Kafka', 'MQTT', 'Protobuf', 'PostgreSQL', 'Docker'],
    metrics: [
      { label: { vi: 'Bản tin xử lý đồng thời', en: 'Concurrent Stream Msg' }, value: '120k/s' },
      { label: { vi: 'Tỷ lệ rơi rớt gói tin', en: 'Packet Drop Rate' }, value: '< 0.001%' },
      { label: { vi: 'Uptime dịch vụ liên tục', en: 'Production Uptime' }, value: '99.99%' },
    ],
    highlights: {
      vi: [
        'Tối ưu hóa bộ nhớ đệm socket TCP trên Linux phục vụ hàng trăm ngàn thiết bị kết nối liên tục',
        'Xử lý song song bằng Go Goroutines và worker pools phân bổ tải linh hoạt',
        'Tích hợp pipeline cảnh báo khẩn cấp khi phát hiện nhiệt độ hoặc vị trí bất thường',
      ],
      en: [
        'Tuned Linux TCP socket buffers handling hundreds of thousands of persistent IoT connections',
        'Implemented dynamic worker pool concurrency leveraging lightweight Go goroutines',
        'Embedded emergency real-time rule engine detecting geofencing and sensor anomalies',
      ],
    },
    architecture: {
      vi: 'Hạ tầng microservices containerized triển khai trên AWS EKS với Auto-scaling dựa trên độ dài hàng đợi Kafka Lag.',
      en: 'Containerized microservices topology running on AWS EKS with horizontal pod autoscaling driven by Kafka consumer lag metrics.',
    },
    liveUrl: 'https://example.com/aerostream',
    githubUrl: 'https://github.com/example/aerostream-gateway',
    featured: false,
    image: 'iot-gateway',
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2023 — HIỆN TẠI (PRESENT)',
    role: {
      vi: 'Lead Software Architect & Senior Full-Stack Engineer',
      en: 'Lead Software Architect & Senior Full-Stack Engineer',
    },
    company: 'TechCorp Innovation Labs',
    location: {
      vi: 'Hà Nội / Remote',
      en: 'Hanoi / Remote',
    },
    type: {
      vi: 'Toàn thời gian (Full-time)',
      en: 'Full-time',
    },
    summary: {
      vi: 'Chịu trách nhiệm thiết kế kiến trúc hệ thống phân tán, định hình nền tảng AI SaaS thế hệ mới và dẫn dắt đội ngũ kỹ sư 12 thành viên trong các dự án công nghệ cốt lõi.',
      en: 'Leading distributed system architecture design, orchestrating next-gen AI SaaS platforms, and mentoring a high-performing engineering team of 12 developers.',
    },
    achievements: {
      vi: [
        'Dẫn dắt chuyển đổi thành công kiến trúc Monolith sang Microservices trên Kubernetes, giảm 40% chi phí hạ tầng AWS hàng tháng.',
        'Thiết kế và triển khai nền tảng AI Agent tích hợp Gemini API, tăng 300% hiệu suất xử lý tài liệu tự động cho khách hàng doanh nghiệp.',
        'Xây dựng hệ thống CI/CD chuẩn hóa với GitHub Actions & ArgoCD, rút ngắn thời gian deploy từ 45 phút xuống dưới 4 phút.',
      ],
      en: [
        'Spearheaded successful Monolith-to-Microservices transformation on Kubernetes, cutting AWS monthly infrastructure expenditure by 40%.',
        'Designed and rolled out enterprise AI Agent platform with Gemini API, boosting automated document processing speed by 300%.',
        'Standardized automated CI/CD pipelines with GitHub Actions & ArgoCD, reducing release cycle deployment time from 45 mins to under 4 mins.',
      ],
    },
    technologies: ['TypeScript', 'Go', 'React 19', 'Kubernetes', 'Gemini SDK', 'AWS', 'Kafka', 'PostgreSQL'],
  },
  {
    id: 'exp-2',
    period: '2021 — 2023',
    role: {
      vi: 'Senior Full-Stack Developer',
      en: 'Senior Full-Stack Developer',
    },
    company: 'Nexus Global Software',
    location: {
      vi: 'TP. Hồ Chí Minh / Singapore Remote',
      en: 'HCMC / Singapore Remote',
    },
    type: {
      vi: 'Toàn thời gian (Full-time)',
      en: 'Full-time',
    },
    summary: {
      vi: 'Phát triển các module cốt lõi cho nền tảng Fintech và E-commerce quốc tế với lưu lượng truy cập hàng triệu người dùng hoạt động mỗi ngày.',
      en: 'Engineered core modules for international Fintech and high-volume E-commerce platforms serving millions of active daily users.',
    },
    achievements: {
      vi: [
        'Tối ưu hóa Database Query và triển khai chiến lược Multi-tier Caching với Redis, cải thiện 65% thời gian phản hồi API (p99 latency < 80ms).',
        'Xây dựng hệ thống thanh toán phân tán chịu lỗi cao kết nối 8 cổng thanh toán ngân hàng quốc tế.',
        'Trực tiếp hướng dẫn và nâng cao năng lực cho 6 kỹ sư Junior và Mid-level trong nhóm.',
      ],
      en: [
        'Optimized PostgreSQL queries and implemented multi-tier Redis caching strategies, slashing p99 API latency by 65% (p99 < 80ms).',
        'Engineered fault-tolerant distributed checkout and payments settlement services integrating 8 international gateways.',
        'Mentored 6 junior and mid-level engineers in software design patterns, testing strategies, and clean code practices.',
      ],
    },
    technologies: ['Node.js', 'NestJS', 'React', 'Next.js', 'Redis', 'PostgreSQL', 'Docker', 'GCP'],
  },
  {
    id: 'exp-3',
    period: '2019 — 2021',
    role: {
      vi: 'Software Engineer',
      en: 'Software Engineer',
    },
    company: 'Vanguard Digital Solutions',
    location: {
      vi: 'Hà Nội, Việt Nam',
      en: 'Hanoi, Vietnam',
    },
    type: {
      vi: 'Toàn thời gian (Full-time)',
      en: 'Full-time',
    },
    summary: {
      vi: 'Tham gia phát triển các ứng dụng web và mobile chất lượng cao cho các đối tác startup công nghệ tại thị trường Mỹ và Châu Âu.',
      en: 'Developed high-quality web and mobile applications for international tech startup clients across US and EU markets.',
    },
    achievements: {
      vi: [
        'Xây dựng hoàn chỉnh 4 sản phẩm web application chuẩn responsive với React và TypeScript từ giai đoạn prototype đến production.',
        'Tích hợp các hệ thống xác thực OAuth2, JWT bảo mật cao và API RESTful chuẩn mực.',
        'Đạt tỷ lệ code coverage kiểm thử tự động (Unit & Integration tests) trên 85%.',
      ],
      en: [
        'Delivered 4 responsive web application products with React and TypeScript from early MVP prototyping to production release.',
        'Implemented hardened OAuth2/JWT authentication workflows and compliant RESTful API endpoints.',
        'Achieved 85%+ test code coverage through Jest, React Testing Library, and Supertest automated test suites.',
      ],
    },
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Git'],
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: 'cert-1',
    title: 'AWS Certified Solutions Architect – Professional (SAP-C02)',
    issuer: 'Amazon Web Services',
    date: '2024',
    credentialId: 'AWS-SAP-8924102',
    verifyUrl: 'https://aws.amazon.com/verification',
    badgeType: 'aws',
  },
  {
    id: 'cert-2',
    title: 'Google Cloud Certified Professional Cloud Architect',
    issuer: 'Google Cloud',
    date: '2024',
    credentialId: 'GCP-PCA-4519283',
    verifyUrl: 'https://cloud.google.com/certification',
    badgeType: 'gcp',
  },
  {
    id: 'cert-3',
    title: 'CKA: Certified Kubernetes Administrator',
    issuer: 'Cloud Native Computing Foundation (CNCF)',
    date: '2023',
    credentialId: 'CKA-8219401',
    verifyUrl: 'https://www.cncf.io/certification/cka/',
    badgeType: 'k8s',
  },
  {
    id: 'cert-4',
    title: 'Generative AI & LLM Systems Specialist',
    issuer: 'DeepLearning.AI / Google Cloud',
    date: '2024',
    credentialId: 'GENAI-772910',
    verifyUrl: 'https://www.deeplearning.ai',
    badgeType: 'ai',
  },
];

export const articlesList: ArticleItem[] = [
  {
    id: 'art-1',
    title: {
      vi: 'Kiến Trúc Multi-Agent với Gemini 2.5: Xây Dựng Hệ Thống Tự Động Hóa Thực Tế',
      en: 'Multi-Agent Architecture with Gemini 2.5: Building Practical Enterprise Automations',
    },
    summary: {
      vi: 'Phân tích chi tiết cách phân rã tác vụ phức tạp, điều phối luồng thực thi song song và xử lý token limit hiệu quả khi xây dựng AI Agents trong môi trường production.',
      en: 'A deep-dive analysis on decomposing complex enterprise tasks, orchestrating parallel agent execution loops, and optimizing token quotas in production systems.',
    },
    date: '2025-01-15',
    readTime: '8 min read',
    tags: ['AI Agents', 'Gemini SDK', 'Architecture', 'TypeScript'],
    contentSnippet: {
      vi: 'Khi thiết kế các hệ thống AI Agents doanh nghiệp, thách thức lớn nhất không nằm ở việc gọi một API LLM đơn lẻ, mà là cách phối hợp nhiều Agent chuyên biệt (Research Agent, Code Generator, Reviewer) để cùng giải quyết bài toán lớn với cơ chế fallback tin cậy...',
      en: 'When engineering enterprise AI Agent systems, the core challenge is not simply invoking an LLM endpoint, but orchestrating specialized agents (Researcher, Generator, Validator) with deterministic guardrails and resilient fallback mechanisms...',
    },
  },
  {
    id: 'art-2',
    title: {
      vi: 'Tối Ưu Hóa PostgreSQL & pgvector: Xử Lý 10 Triệu Embeddings với Độ Trễ Dưới 50ms',
      en: 'PostgreSQL & pgvector Optimization: Querying 10M+ Embeddings with Sub-50ms Latency',
    },
    summary: {
      vi: 'Kinh nghiệm thực chiến tinh chỉnh HNSW index, cấu hình memory pool, kết hợp Partitioning và chiến lược caching hai tầng cho hệ thống Vector Search quy mô lớn.',
      en: 'Practical lessons on HNSW indexing parameters, memory tuning, table partitioning, and multi-tier caching strategies for production-scale vector search engines.',
    },
    date: '2024-11-20',
    readTime: '10 min read',
    tags: ['PostgreSQL', 'pgvector', 'Database', 'Performance'],
    contentSnippet: {
      vi: 'Việc mở rộng Vector Database từ hàng trăm nghìn lên hàng chục triệu vector thường gặp nút thắt cổ chai về I/O và RAM. Bằng cách kết hợp HNSW indexing với tham số m=16, ef_construction=64 cùng cấu hình shared_buffers hợp lý...',
      en: 'Scaling vector databases from thousands to tens of millions of records often bottlenecks on memory bandwidth and index thrashing. By tuning HNSW indexing parameters alongside intelligent cache warming...',
    },
  },
  {
    id: 'art-3',
    title: {
      vi: 'Thiết Kế Hệ Thống Real-Time Với Yjs CRDT & WebSockets: Giải Quyết Xung Đột Dữ Liệu',
      en: 'Designing Real-Time Collaborative Apps with Yjs CRDTs & WebSockets',
    },
    summary: {
      vi: 'Làm thế nào để xây dựng trải nghiệm cộng tác đa người dùng mượt mà như Figma/Notion mà không bao giờ bị mất dữ liệu hay xung đột trạng thái khi mất kết nối mạng.',
      en: 'How to build collaborative multiplayer editing environments with zero state collision and seamless offline-online transition using conflict-free replicated data types.',
    },
    date: '2024-09-08',
    readTime: '7 min read',
    tags: ['CRDT', 'Yjs', 'WebSockets', 'Frontend'],
    contentSnippet: {
      vi: 'Thuật toán CRDT (Conflict-free Replicated Data Type) mang lại một cuộc cách mạng trong xử lý dữ liệu phân tán. Không giống như OT (Operational Transformation) đòi hỏi server trung tâm phức tạp, CRDT cho phép các client tự hội tụ trạng thái một cách toán học...',
      en: 'CRDTs revolutionize collaborative real-time architectures. Unlike centralized Operational Transformation algorithms, CRDT structures guarantee mathematical convergence across distributed clients...',
    },
  },
];
