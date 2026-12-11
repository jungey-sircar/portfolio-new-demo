export type ProjectCategory =
  | 'llm-agents'
  | 'ml-data'
  | 'developer-tools'
  | 'systems-infra'
  | 'web-mobile'
  | 'research';

export type ResearchArtKind =
  | 'federated'
  | 'forecasting'
  | 'provenance'
  | 'arm'
  | 'swarm'
  | 'flight';

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  contain?: boolean;
  upperCrop?: boolean;
}

export interface ProjectItem {
  slug: string;
  domId?: string;
  featured?: boolean;
  category?: ProjectCategory;
  subgroupBefore?: string;
  title: string;
  description: string;
  tags: readonly string[];
  image?: ProjectImage;
  researchArt?: ResearchArtKind;
  githubUrl?: string;
  githubAriaLabel?: string;
  publicationSlug?: string;
  overviewAriaLabel?: string;
  isPrivate?: boolean;
}

export const PROJECT_CATEGORIES: readonly { key: ProjectCategory; label: string }[] = [
  { key: 'llm-agents', label: 'LLM & Agents' },
  { key: 'ml-data', label: 'ML & Data' },
  { key: 'developer-tools', label: 'Developer Tools' },
  { key: 'systems-infra', label: 'Systems & Infra' },
  { key: 'web-mobile', label: 'Web & Mobile' },
  { key: 'research', label: 'Research' },
];

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    slug: 'localvision',
    featured: true,
    title: 'localVision: Real-Time Offline Retail Shelf Analysis',
    description:
      'Built an Android app that identifies and counts retail shelf products + Point of Sales Materials (POSM) in real time entirely on-device, running quantized YOLO26 models through LiteRT; fully offline.',
    tags: ['Kotlin', 'CameraX', 'LiteRT', 'Python', 'NumPy', 'OpenCV', 'YOLO26'],
    image: {
      src: '/assets/images/localvision.gif',
      alt: 'localVision detecting and labelling Horlicks jars on a retail shelf in real time',
      width: 296,
      height: 337,
      contain: true,
    },
    githubUrl: 'https://github.com/atikulmunna/localvision',
    githubAriaLabel: 'Open localVision Real-Time Offline Retail Shelf Analysis GitHub repository',
  },
  {
    slug: 'CVSight',
    featured: true,
    title: 'CVSight: Model-Assisted Retail Shelf Annotation Platform',
    description:
      'Built a self-hosted annotation platform for dense retail shelves that pre-labels products with a detector, suggests SKUs by embedding search and exports signed-off dataset versions with leak-free train/test splits.',
    tags: [
      'Python',
      'FastAPI',
      'PostgreSQL (pgvector)',
      'React',
      'TypeScript',
      'PyTorch',
      'RF-DETR',
      'CLIP',
      'Docker',
    ],
    image: {
      src: '/assets/images/cvsight.png',
      alt: 'CVSight retail shelf annotation platform projects dashboard preview',
      width: 2533,
      height: 1323,
    },
    githubUrl: 'https://github.com/atikulmunna/CVSight',
    githubAriaLabel:
      'Open CVSight Model-Assisted Retail Shelf Annotation Platform GitHub repository',
  },
  {
    slug: 'sagrag',
    featured: true,
    title: 'SAG-RAG: Speculative Agentic Graph RAG Platform',
    description:
      'Built a RAG system combining speculative query planning, hybrid retrieval, reranking and evidence-grounded synthesis with provenance tracking for reliable answers.',
    tags: ['FastAPI', 'Qdrant', 'Elasticsearch', 'Neo4j', 'Redis', 'spaCy'],
    image: {
      src: '/assets/images/sagrag-ui.png',
      alt: 'SAG-RAG answer view showing the six-step pipeline and a cited answer with its confidence score',
      width: 1440,
      height: 1360,
      upperCrop: true,
    },
    githubUrl: 'https://github.com/atikulmunna/sagrag',
    githubAriaLabel: 'Open SAG-RAG GitHub repository',
  },
  {
    slug: 'SmartForm',
    featured: true,
    title: 'SmartForm: AI-Based Exercise Form & Rep Tracking',
    description:
      'Built an on-device Android app for real-time pose and hand tracking to analyze form, count reps and provide posture feedback. Added gesture-based controls and per-user calibration with robust rep quality scoring.',
    tags: ['Kotlin', 'Jetpack Compose', 'CameraX', 'ML Kit', 'MediaPipe'],
    image: {
      src: '/assets/images/smartform.jpg',
      alt: 'SmartForm app exercise tracking interface preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/SmartForm',
    githubAriaLabel: 'Open SmartForm GitHub repository',
  },
];

export const ADDITIONAL_PROJECTS: readonly ProjectItem[] = [
  {
    slug: 'research-pilot',
    domId: 'project-research-pilot',
    category: 'llm-agents',
    title: 'Research Pilot',
    description:
      'Built a closed-loop research agent platform in which 12 specialised agents take a research idea through literature review, hypothesis and experiment design, statistical analysis and peer-review simulation to an evidence-mapped manuscript, with model calls routed by task difficulty.',
    tags: [
      'Python',
      'Anthropic Claude API',
      'FastAPI',
      'Pydantic',
      'Typer',
      'OpenAlex/arXiv APIs',
      'pytest',
      'GitHub Actions',
    ],
    image: {
      src: '/assets/images/research-pilot.png',
      alt: 'Research Pilot dashboard preview showing the 12-agent research pipeline and claim-evidence map',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/research-pilot',
    githubAriaLabel: 'Open Research Pilot GitHub repository',
  },
  {
    slug: 'Agentoscopy',
    category: 'llm-agents',
    title: 'Agentoscopy',
    description:
      'Built an evaluation harness for LLM agents with sandboxed trials, a budget-enforcing model gateway and statistically sound run comparisons.',
    tags: ['Python', 'uv', 'Docker', 'SQLite', 'Prometheus', 'GitHub Actions'],
    image: {
      src: '/assets/images/agentoscopy.png',
      alt: 'Agentoscopy run summary dashboard preview with pass rate, cost and per-task trial results',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/Agentoscopy',
    githubAriaLabel: 'Open Agentoscopy GitHub repository',
  },
  {
    slug: 'common-ground-faceoff',
    category: 'llm-agents',
    title: 'Common Ground: AI-Mediated Deliberation Platform',
    description:
      'Built and deployed a full-stack AI-assisted deliberation platform that transforms multi-participant positions into grounded steelmans, shared foundations, and clearly classified disagreements. Implemented secure authentication, moderation, privacy-aware exports, and email notifications.',
    tags: [
      'TypeScript',
      'Next.js',
      'React',
      'Express.js',
      'PostgreSQL',
      'Prisma ORM',
      'NextAuth',
      'Zod',
      'Docker',
      'AWS',
    ],
    image: {
      src: '/assets/images/common-ground.png',
      alt: 'Common Ground AI-mediated deliberation platform interface preview',
      width: 2182,
      height: 1330,
    },
    githubUrl: 'https://github.com/atikulmunna/common-ground-faceoff',
    githubAriaLabel: 'Open Common Ground AI-Mediated Deliberation Platform GitHub repository',
  },
  {
    slug: 'SourceCast',
    category: 'llm-agents',
    title: 'SourceCast: Evidence-Grounded Media Research Workspace',
    description:
      'Built and designed an AI-powered research workspace that turns long-form audio and video sources into timestamped transcripts, searchable evidence and citation-backed answers.',
    tags: [
      'Next.js',
      'TypeScript',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'Redis',
      'ARQ',
      'Qdrant',
      'Groq Whisper',
      'SQLAlchemy',
      'Alembic',
      'Docker',
      'Vercel',
      'Render',
      'Supabase',
      'Upstash',
    ],
    image: {
      src: '/assets/images/sourcecast.png',
      alt: 'SourceCast evidence-grounded media research workspace interface preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/SourceCast',
    githubAriaLabel:
      'Open SourceCast Evidence-Grounded Media Research Workspace GitHub repository',
  },
  {
    slug: 'realtime-fraud-detection-pipeline',
    category: 'ml-data',
    title: 'Realtime Fraud Detection Pipeline',
    description:
      'Built an end-to-end fraud detection pipeline with offline training, stream-style scoring, analyst feedback ingestion, online model updates and Prometheus/Grafana observability for latency, anomaly flow and update health.',
    tags: ['Python', 'FastAPI', 'Kafka', 'Prometheus', 'Grafana'],
    image: {
      src: '/assets/images/fraud_detection_dashboard.png',
      alt: 'Realtime Fraud Detection Pipeline dashboard preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/realtime-fraud-detection-pipeline',
    githubAriaLabel: 'Open Realtime Fraud Detection Pipeline GitHub repository',
  },
  {
    slug: 'encrypted-file-vault-cli',
    category: 'systems-infra',
    title: 'VaultCLI',
    description:
      'Built a security-focused Python CLI for encrypted file vaults with outer and hidden-volume workflows, including authenticated encryption, passphrase-based key derivation, integrity verification and streaming file handling.',
    tags: [
      'Python',
      'Typer',
      'Rich',
      'Poetry',
      'MyPy',
      'Ruff',
      'Argon2id',
      'AES-256-GCM',
      'MsgPack',
    ],
    image: {
      src: '/assets/images/vaultcli.jpg',
      alt: 'VaultCLI encrypted file vault command-line interface preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/encrypted-file-vault-cli',
    githubAriaLabel: 'Open VaultCLI GitHub repository',
  },
  {
    slug: 'devlens-fullstack',
    category: 'llm-agents',
    title: 'DevLens: GitHub Repository Intelligence',
    description:
      'Built a full-stack AI-powered repository intelligence platform that analyzes GitHub codebases and delivers architecture dashboards plus retrieval-augmented chat over indexed code.',
    tags: [
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Qdrant',
      'RQ Workers',
      'Docker Compose',
      'JavaScript',
      'Node.js',
      'GitHub Actions',
      'Railway',
    ],
    image: {
      src: '/assets/images/devlens.png',
      alt: 'DevLens repository intelligence dashboard preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/devlens-fullstack',
    githubAriaLabel: 'Open DevLens GitHub Repository Intelligence GitHub repository',
  },
  {
    slug: 'workspace-management-beta',
    category: 'web-mobile',
    title: 'Townhall API',
    description:
      'Built a production-ready multi-tenant workspace management REST API with passwordless auth, role-based access control and real-time email invitations, deployed live on Railway.',
    tags: [
      'Node.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Zod',
      'JWT',
      'Nodemailer',
      'OpenAPI 3.1',
      'Docker',
      'Railway',
      'Jest',
      'GitHub Actions',
    ],
    image: {
      src: '/assets/images/workspace-management.png',
      alt: 'Townhall API workspace management interface preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/workspace-management-beta',
    githubAriaLabel: 'Open Townhall API GitHub repository',
  },
  {
    slug: 'decision-archaeology',
    category: 'web-mobile',
    title: 'Decision Archaeology',
    description:
      'Built a full-stack decision intelligence platform for capturing time-locked decisions, tracking outcomes and surfacing reasoning patterns through AI-powered analysis.',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
      'Clerk',
      'Cloudflare R2',
      'Upstash QStash',
      'Resend',
      'Vitest',
      'ESLint',
      'Vercel',
    ],
    image: {
      src: '/assets/images/decision-arch.png',
      alt: 'Decision Archaeology decision intelligence platform preview',
      width: 1938,
      height: 1336,
    },
    githubUrl: 'https://github.com/atikulmunna/decision-archaeology',
    githubAriaLabel: 'Open Decision Archaeology GitHub repository',
  },
  {
    slug: 'civicfix',
    category: 'web-mobile',
    title: 'CivicFix: Community Issue Reporting Platform',
    description:
      'Built a full-stack civic-issue reporting platform with map-based reporting, community verification and a role-gated admin workflow that tracks each report from submission to resolution.',
    tags: [
      'TypeScript',
      'Node.js',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Express',
      'PostgreSQL',
      'PostGIS',
      'Docker',
    ],
    image: {
      src: '/assets/images/civicfix.png',
      alt: 'CivicFix community issue reporting platform interface preview',
      width: 2273,
      height: 1226,
    },
    githubUrl: 'https://github.com/atikulmunna/civicfix',
    githubAriaLabel: 'Open CivicFix Community Issue Reporting Platform GitHub repository',
  },
  {
    slug: 'webtorrent-p2p-stream-app',
    category: 'web-mobile',
    title: 'WebTorrent P2P Stream App',
    description:
      'Built a browser-based P2P watch-party streaming app with WebTorrent/WebRTC that supports room signaling, synchronized playback, chat, reconnect recovery, tracker failover, subtitle upload (.vtt/.srt) and validation reporting.',
    tags: [
      'React',
      'Vite',
      'Node.js',
      'Express',
      'Socket.io',
      'WebTorrent',
      'WebRTC',
      'bittorrent-tracker',
    ],
    image: {
      src: '/assets/images/webtorrent.png',
      alt: 'WebTorrent P2P Stream App watch-party streaming interface preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/webtorrent-p2p-stream-app',
    githubAriaLabel: 'Open WebTorrent P2P Stream App GitHub repository',
  },
  {
    slug: 'COW-Filesystem',
    category: 'systems-infra',
    title: 'COWFS: Copy-on-Write Filesystem',
    description:
      'Built a userspace copy-on-write filesystem with FUSE that versions every write, supports snapshots/restore/GC/diff and ships with tested CI/CD and automated PyPI releases.',
    tags: [
      'pyfuse3 (FUSE)',
      'SQLite',
      'Typer',
      'Rich',
      'Pytest',
      'Ruff',
      'MyPy',
      'GitHub Actions',
    ],
    image: {
      src: '/assets/images/cowfs.png',
      alt: 'COWFS Copy-on-Write Filesystem interface preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/COW-Filesystem',
    githubAriaLabel: 'Open COWFS Copy-on-Write Filesystem GitHub repository',
  },
  {
    slug: 'traceback',
    category: 'systems-infra',
    title: 'TraceBack: Explainable Backup & Restore Tool',
    description:
      'Built a Rust-based explainable backup and restore tool with deduplicated snapshots, a guided terminal UI, integrity checks, restore rehearsal, storage analysis and filesystem remote sync.',
    tags: ['Rust', 'Cargo', 'Ratatui', 'Crossterm', 'Clap', 'Serde', 'BLAKE3'],
    image: {
      src: '/assets/images/traceback.png',
      alt: 'TraceBack explainable backup and restore tool interface preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/traceback',
    githubAriaLabel: 'Open TraceBack Explainable Backup and Restore Tool GitHub repository',
  },
  {
    slug: 'unuMCP',
    category: 'developer-tools',
    title: 'unuMCP',
    description:
      'Built a full-stack platform that turns any OpenAPI specification into a tested, ready-to-ship TypeScript MCP server, using deterministic code generation with a human approval gate, isolated Docker-sandbox testing, and an LLM-powered self-repair loop.',
    tags: ['TypeScript', 'React', 'Next.js', 'NestJS', 'PostgreSQL', 'Docker', 'AWS'],
    image: {
      src: '/assets/images/unumcp.png',
      alt: 'unuMCP OpenAPI to MCP server build pipeline preview',
      width: 1794,
      height: 1272,
    },
    githubUrl: 'https://github.com/atikulmunna/unuMCP',
    githubAriaLabel: 'Open unuMCP GitHub repository',
  },
  {
    slug: 'dataset-quality-analyzer',
    category: 'ml-data',
    title: 'Dataset Quality Analyzer (DQA)',
    description:
      'Built and deployed a secure computer-vision dataset auditing platform for YOLO and COCO, with asynchronous cloud audits, integrity and leakage detection, actionable reports, and automated CI/CD on AWS.',
    tags: ['Python', 'AWS', 'Docker', 'Terraform', 'GitHub Actions', 'Pytest'],
    image: {
      src: '/assets/images/dqa_web_dashboard.png',
      alt: 'Dataset Quality Analyzer web dashboard preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/dataset-quality-analyzer',
    githubAriaLabel: 'Open Dataset Quality Analyzer GitHub repository',
  },
  {
    slug: 'predictive-maintenance-mlops',
    category: 'ml-data',
    title: 'Predictive Maintenance MLOps Platform',
    description:
      'Built an end-to-end predictive maintenance platform with validation-gated ensemble selection, production inference APIs and a dashboard for model decisions and live checks.',
    tags: ['XGBoost', 'TensorFlow', 'FastAPI', 'Streamlit', 'MLflow'],
    image: {
      src: '/assets/images/streamlit_overview.png',
      alt: 'Predictive Maintenance MLOps Streamlit overview preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/predictive-maintenance-mlops',
    githubAriaLabel: 'Open Predictive Maintenance MLOps Platform GitHub repository',
  },
  {
    slug: 'visual-invoice-processor',
    category: 'llm-agents',
    title: 'Ledgerly Invoice Processor',
    description:
      'Built a serverless AI invoice processing platform with direct uploads, structured extraction, validation, human review and monitoring.',
    tags: [
      'AWS (Lambda, S3)',
      'FastAPI',
      'PostgreSQL',
      'Pydantic',
      'Boto3',
      'Docker',
      'GitHub Actions',
    ],
    image: {
      src: '/assets/images/invoice_operations.png',
      alt: 'Ledgerly Invoice Processor workflow preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/visual-invoice-processor',
    githubAriaLabel: 'Open Ledgerly Invoice Processor GitHub repository',
  },
  {
    slug: 'distributed-file-service',
    domId: 'project-dfs',
    category: 'systems-infra',
    title: 'High-Throughput Distributed File Service',
    description:
      'Built a distributed file service with resumable chunk uploads, HTTP range downloads, checksum validation and reliable state transitions with auth and audit logging.',
    tags: ['FastAPI', 'PostgreSQL', 'AWS S3/R2', 'Redis', 'AWS SQS'],
    image: {
      src: '/assets/images/dfs.png',
      alt: 'High-Throughput Distributed File Service interface preview',
      width: 1396,
      height: 1141,
    },
    githubUrl: 'https://github.com/atikulmunna/distributed-file-service',
    githubAriaLabel: 'Open High-Throughput Distributed File Service GitHub repository',
  },
  {
    slug: 'loom',
    domId: 'project-loom',
    category: 'developer-tools',
    title: 'Loom: Log-Observer & Monitor',
    description:
      'Built a high-performance real-time log aggregation CLI with multi-source tailing, structured parsing, resilient rotation handling and a live WebSocket dashboard for throughput, severity trends and health metrics.',
    tags: ['Go', 'Gin', 'WebSocket', 'fsnotify', 'Cobra'],
    image: {
      src: '/assets/images/loom_dashboard.png',
      alt: 'Loom log observer and monitor dashboard preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/loom',
    githubAriaLabel: 'Open Loom GitHub repository',
  },
  {
    slug: 'dependency-visualizer',
    category: 'developer-tools',
    title: 'dgvis: Dependency Graph Visualizer',
    description:
      'Built a Python CLI that parses dependencies across 7 ecosystems (npm, pip, Go, Rust, Ruby, Maven, YAML) and builds directed graphs from scratch. Detects cycles, ranks critical packages via PageRank, computes blast-radius impact, and runs offline security (OSV) and license (SPDX) audits, all visualized in an interactive D3.js dashboard.',
    tags: ['Python', 'Click', 'D3.js', 'PyYAML', 'GitHub Actions', 'HTML/CSS/JS'],
    image: {
      src: '/assets/images/dependency-biz.png',
      alt: 'dgvis dependency graph visualizer interface preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/dependency-visualizer',
    githubAriaLabel: 'Open dgvis Dependency Graph Visualizer GitHub repository',
  },
  {
    slug: 'offline-ai-notepad',
    domId: 'project-nativenote',
    category: 'web-mobile',
    title: 'NativeNote: Offline AI Notepad',
    description:
      'Built an offline-first AI note-taking app in Flutter with rich-text editing, local persistence and on-device summarization using an ONNX-based runtime pipeline.',
    tags: [
      'Flutter',
      'Dart',
      'Riverpod',
      'SQLite',
      'Flutter Quill',
      'ONNX Runtime Android',
      'Android Studio',
      'Gradle',
    ],
    image: {
      src: '/assets/images/nativenoteicon.png',
      alt: 'NativeNote offline AI notepad app preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/offline-ai-notepad',
    githubAriaLabel: 'Open NativeNote Offline AI Notepad GitHub repository',
  },
  {
    slug: 'resolve',
    category: 'web-mobile',
    title: 'Resolve: Habit Streak Timer',
    description:
      'Built an offline Android app in Flutter to track habit streaks with a panic mode, relapse insights, milestone notifications and a native Kotlin home-screen widget.',
    tags: ['Flutter', 'Dart', 'Kotlin'],
    image: {
      src: '/assets/images/resolve.jpg',
      alt: 'Resolve habit streak timer Android app preview',
      width: 1080,
      height: 1242,
    },
    githubUrl: 'https://github.com/atikulmunna/resolve',
    githubAriaLabel: 'Open Resolve Habit Streak Timer GitHub repository',
  },
  {
    slug: 'complexity-lens',
    category: 'developer-tools',
    title: 'Complexity Lens',
    description:
      'Built a VS Code extension that displays inline cyclomatic complexity via CodeLens with a sortable sidebar report and JSON/CSV export across JavaScript, TypeScript, Python, Java and C# codebases.',
    tags: ['TypeScript', 'VS Code API', 'CodeLens', 'Static Analysis', 'JSON/CSV Export'],
    image: {
      src: '/assets/images/complexity_lens.png',
      alt: 'Complexity Lens VS Code extension report and CodeLens preview',
      width: 1280,
      height: 720,
    },
    githubUrl: 'https://github.com/atikulmunna/complexity-lens',
    githubAriaLabel: 'Open Complexity Lens GitHub repository',
  },
  {
    slug: 'dp-federated-learning-framework',
    category: 'research',
    title: 'Federated Learning with Differential Privacy',
    description:
      'Built a research framework for comparing FedAvg, client-level DP-FedAvg and sample-level DP-SGD across synthetic, MNIST and CIFAR-10 datasets. The project includes configurable federated simulations, RDP privacy accounting, IID/non-IID partitioning, experiment sweeps, report generation and a dashboard for privacy-utility analysis.',
    tags: [
      'Federated Learning',
      'Differential Privacy',
      'RDP Accounting',
      'MNIST',
      'CIFAR-10',
      'Experiment Sweeps',
    ],
    researchArt: 'federated',
    githubUrl: 'https://github.com/atikulmunna/dp-federated-learning-framework',
    githubAriaLabel: 'Open Federated Learning with Differential Privacy GitHub repository',
  },
  {
    slug: 'anomaly-aware-forecasting',
    category: 'research',
    title: 'Anomaly-Aware Probabilistic Forecasting for Multivariate Time Series',
    description:
      'Built a research framework for joint probabilistic forecasting and anomaly detection on multivariate time series. The project implements MDN-LSTM and regime-aware joint models, full SMD benchmark evaluation, calibrated thresholding, persistence-based false-alarm reduction, CRPS/Energy Score metrics and reproducible experiment reporting with tested pipelines.',
    tags: [
      'MDN-LSTM',
      'Time Series',
      'Anomaly Detection',
      'SMD Benchmark',
      'CRPS',
      'Energy Score',
    ],
    researchArt: 'forecasting',
    githubUrl: 'https://github.com/atikulmunna/anomaly-aware-forecasting',
    githubAriaLabel: 'Open Anomaly-Aware Probabilistic Forecasting GitHub repository',
  },
  {
    slug: 'chainattest',
    category: 'research',
    title: 'Cross-Chain AI Provenance Verification',
    description:
      'Designed and implemented a blockchain protocol for carrying privacy-preserving AI model attestations across chains, combining zero-knowledge verification, permissioned-to-public relay flows and automated end-to-end orchestration.',
    tags: ['Blockchain', 'Zero Knowledge', 'AI Provenance', 'Cross-Chain', 'Attestations'],
    researchArt: 'provenance',
    isPrivate: true,
    publicationSlug: 'chainattest',
    overviewAriaLabel: 'Read the Cross-Chain AI Provenance Verification research summary',
  },
  {
    slug: 'ArmCortex',
    category: 'research',
    subgroupBefore: 'Robotics & Edge AI',
    title: 'ArmCortex: Language-Guided Robotic Arm',
    description:
      'Built a low-cost robotic arm that follows spoken commands, finds objects with a depth camera and learns from human demonstrations, running fully on a Raspberry Pi 5.',
    tags: ['Python', 'PyTorch', 'Stable-Baselines3', 'RT-DETR', 'Ollama', 'Arduino'],
    researchArt: 'arm',
    githubUrl: 'https://github.com/atikulmunna/ArmCortex',
    githubAriaLabel: 'Open ArmCortex GitHub repository',
  },
  {
    slug: 'resqswarm',
    category: 'research',
    title: 'resQswarm: Secure Search & Rescue Drone Swarm',
    description:
      'Building a simulated five-drone search and rescue swarm trained with multi-agent RL, where a backup drone takes command if the mother drone is lost or attacked.',
    tags: ['Python', 'PyTorch', 'Multi-Agent RL', 'VMAS', 'PyBullet', 'Ed25519'],
    researchArt: 'swarm',
    isPrivate: true,
    publicationSlug: 'resqswarm',
    overviewAriaLabel: 'Read the resQswarm research summary',
  },
  {
    slug: 'flightmight',
    category: 'research',
    title: 'flightMight: Custom Flight Controller',
    description:
      'Brought up ArduPilot on a custom STM32H743 flight controller and built an onboard GPS spoofing detector, validated in simulation.',
    tags: ['ArduPilot', 'STM32H743', 'Lua', 'MuJoCo', 'SITL', 'Python'],
    researchArt: 'flight',
    isPrivate: true,
    publicationSlug: 'flightmight',
    overviewAriaLabel: 'Read the flightMight research summary',
  },
];

export const ALL_PROJECTS: readonly ProjectItem[] = [
  ...FEATURED_PROJECTS,
  ...ADDITIONAL_PROJECTS,
];

export function findProjectBySlug(slug: string): ProjectItem | undefined {
  const normalized = slug.toLowerCase();
  return ALL_PROJECTS.find((project) => project.slug.toLowerCase() === normalized);
}
