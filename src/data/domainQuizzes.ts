export interface DomainQuizSection {
  title: string;
  questionIds: number[];
}

export interface DomainQuizConfig {
  domainId: string; // "domain-1" | "domain-2" | "domain-3" | "domain-4"
  domainNumber: number;
  title: string;
  weight: string;
  endBlockId: string; // "task-1-4" | "task-2-4" | "task-3-8" | "task-4-3"
  nextBlockId: string | null;
  nextLabel: string;
  sections: DomainQuizSection[];
  questionIds: number[];
  topicByQuestion: Record<number, string>;
}

const RAW_DOMAINS: Array<Omit<DomainQuizConfig, 'questionIds' | 'topicByQuestion'>> = [
  {
    domainId: 'domain-1',
    domainNumber: 1,
    title: 'Domain 1 — Cloud Concepts',
    weight: '24%',
    endBlockId: 'task-1-4',
    nextBlockId: 'task-2-1',
    nextLabel: 'Continue to Domain 2',
    sections: [
      { title: 'Fundamentals & Economics', questionIds: [34, 77, 89, 133, 310, 406] },
      { title: 'Global Infrastructure', questionIds: [47, 272, 311, 392, 423] },
      { title: 'Well-Architected Framework', questionIds: [25, 30, 93, 185, 309, 337, 375] },
      { title: 'CAF & Migration', questionIds: [45, 148, 176, 224, 286, 429, 450] },
    ],
  },
  {
    domainId: 'domain-2',
    domainNumber: 2,
    title: 'Domain 2 — Security & Compliance',
    weight: '30%',
    endBlockId: 'task-2-4',
    nextBlockId: 'task-3-1',
    nextLabel: 'Continue to Domain 3',
    sections: [
      {
        title: 'Shared Responsibility Model',
        questionIds: [5, 8, 29, 42, 130, 132, 173, 200, 249, 448, 449],
      },
      {
        title: 'IAM, Identity & Encryption',
        questionIds: [4, 26, 32, 36, 39, 72, 74, 94, 120, 122, 160, 170, 202, 220, 290],
      },
      {
        title: 'Defense, Compliance & Network Security',
        questionIds: [35, 37, 53, 58, 95, 117, 184, 211, 344],
      },
    ],
  },
  {
    domainId: 'domain-3',
    domainNumber: 3,
    title: 'Domain 3 — Cloud Technology & Services',
    weight: '34%',
    endBlockId: 'task-3-8',
    nextBlockId: 'task-4-1',
    nextLabel: 'Continue to Domain 4',
    sections: [
      {
        title: 'Compute & Containers',
        questionIds: [7, 17, 116, 118, 121, 157, 207, 280, 312, 393],
      },
      {
        title: 'Storage & Data Transfer',
        questionIds: [3, 18, 78, 151, 191, 196, 201, 255, 262, 300, 424],
      },
      {
        title: 'Databases & Analytics',
        questionIds: [14, 43, 55, 61, 96, 161, 227, 248, 259, 269, 283],
      },
      {
        title: 'Networking, Integration, IaC & AI/ML',
        questionIds: [19, 21, 24, 31, 49, 51, 70, 80, 81, 113, 188, 199, 242, 271, 279, 284, 436],
      },
    ],
  },
  {
    domainId: 'domain-4',
    domainNumber: 4,
    title: 'Domain 4 — Billing, Pricing & Support',
    weight: '12%',
    endBlockId: 'task-4-3',
    nextBlockId: 'final-boss',
    nextLabel: 'Continue to Final Boss',
    sections: [
      { title: 'Pricing Models', questionIds: [16, 20, 33, 46, 112, 129, 213, 313] },
      { title: 'Cost Tools & Free Services', questionIds: [9, 13, 44, 48, 54, 82, 104, 126, 204, 206] },
      { title: 'Support Plans & Resources', questionIds: [15, 71, 135, 236, 246, 358] },
    ],
  },
];

export const DOMAIN_QUIZZES: DomainQuizConfig[] = RAW_DOMAINS.map((d) => {
  const questionIds: number[] = [];
  const topicByQuestion: Record<number, string> = {};
  for (const s of d.sections) {
    for (const qId of s.questionIds) {
      questionIds.push(qId);
      topicByQuestion[qId] = s.title;
    }
  }
  return { ...d, questionIds, topicByQuestion };
});

export const DOMAIN_QUIZ_BY_END_BLOCK: Record<string, DomainQuizConfig> = Object.fromEntries(
  DOMAIN_QUIZZES.map((d) => [d.endBlockId, d])
);

export const DOMAIN_QUIZ_BY_ID: Record<string, DomainQuizConfig> = Object.fromEntries(
  DOMAIN_QUIZZES.map((d) => [d.domainId, d])
);

/**
 * Concise, exam-keyword-focused explanations for all 133 mapped domain quiz questions.
 * Overrides for Q29, Q126, Q170, Q202, and Q249 match the official AWS docs corrections verbatim.
 */
export const QUESTION_EXPLANATIONS: Record<number, string> = {
  // ===== DOMAIN 1: Cloud Concepts (25) =====
  34: 'Agility in AWS means how fast teams can implement resources (A) and experiment quickly (C) with low risk—spinning up servers in minutes instead of weeks.',
  77: 'High availability describes an architecture that stays operational with minimal downtime even when components fail (for example, Multi-AZ deployments).',
  89: 'Two core Advantages of Cloud Computing are pay-as-you-go pricing (B) — trading CapEx for OpEx — and stopping capacity guesswork (D) by scaling on demand.',
  133: 'Pay-as-you-go pricing is a primary benefit of AWS: you pay only for the compute, storage, and services you consume instead of buying hardware upfront.',
  310: 'AWS lowers TCO by replacing upfront capital expenditure (CapEx) with variable pay-as-you-go costs (A) and passing savings from massive economies of scale to customers (D).',
  406: 'A workload split between a local on-premises data center and the AWS Cloud is a hybrid architecture, so moving into that setup is an on-premises to hybrid migration.',
  47: 'AWS Regions are independent geographic areas around the world. You pick a Region closest to your users or current data center for low latency and data residency.',
  272: 'Both Amazon CloudFront (CDN) and AWS Global Accelerator route traffic using AWS global edge locations to reduce latency and improve performance.',
  311: 'AWS Outposts installs AWS-managed hardware racks directly inside your own on-premises data center for strict local data residency and low latency.',
  392: 'Multiple Availability Zones (AZs) inside the same AWS Region are geographically distinct facilities with independent power grids and redundant networking.',
  423: 'Availability Zones protect against single-facility outages, while deploying across multiple AWS Regions protects against a regional natural disaster.',
  25: 'Breaking a tightly coupled monolith into microservices follows the Well-Architected best practice of implementing loosely coupled dependencies.',
  30: 'The 6 Well-Architected Framework pillars are Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability (O-S-R-P-C-S).',
  93: 'Learning to improve from operational failures is a core design principle of the Operational Excellence pillar. AWS encourages blameless reviews and continuous improvement.',
  185: 'The Reliability pillar emphasizes automatically scaling to meet demand (C) and automatically recovering from failure (E) so workloads stay resilient without manual intervention.',
  309: 'The Sustainability pillar focuses on maximizing compute utilization (A) so fewer servers run idle and reducing redundant work like reinstalling applications (E).',
  337: 'Performance Efficiency focuses on using computing resources efficiently — including structured and streamlined allocation of the right resource types.',
  375: 'Making frequent, small, reversible changes is a signature design principle of Operational Excellence so teams can roll back safely if an update causes issues.',
  45: 'Cloud fluency sits under the AWS CAF People perspective, which focuses on culture, skills, and workforce readiness. (Sustainability/Reliability are WAF pillars.)',
  148: 'Rebuilding a monolithic app into cloud-native microservices is Refactoring (Re-architecting) — changing how the application is architected to gain cloud benefits.',
  176: 'AWS Application Discovery Service gathers on-premises server inventory details (hostnames, IP/MAC addresses, utilization) to help plan migrations.',
  224: 'Migration Evaluator builds a free, data-driven business case comparing projected AWS running costs against your current on-premises environment.',
  286: 'The 4 AWS CAF cloud transformation journey phases are Envision → Align → Launch → Scale (E-A-L-S).',
  429: 'AWS DMS migrates the database data (A) while the AWS Schema Conversion Tool (SCT) converts commercial database schemas (e.g., Oracle/SQL Server) to open-source engines (C).',
  450: 'Moving self-managed on-premises MySQL to managed Amazon RDS without rewriting app logic is Replatforming ("lift, tinker, and shift").',

  // ===== DOMAIN 2: Security & Compliance (35) =====
  5: 'DynamoDB is fully managed, so AWS handles physical security, patching, and default encryption at rest. Controlling access to your DynamoDB tables (IAM) is the customer responsibility.',
  8: 'When running a DB on EC2, AWS patches the physical infrastructure (C). Updating the guest OS, configuring Security Groups, and DB high availability belong to the customer.',
  29: 'Both configuring security groups (A) and classifying company assets (B) are customer responsibilities under the Shared Responsibility Model.',
  42: 'AWS manages the servers, runtime, and scaling behind AWS Lambda. Managing the function code you deploy (and its IAM permissions) is the customer responsibility.',
  130: 'Patch management is a shared control: AWS patches the host infrastructure and managed services, while customers patch their EC2 guest OS and application libraries.',
  132: 'Applying updates to the Nitro Hypervisor is part of "Security OF the cloud," so it is strictly AWS’s responsibility.',
  173: 'Under the AWS Shared Responsibility Model, customers are ALWAYS responsible for managing their own customer data (classification, encryption choices, and access).',
  200: 'AWS secures the virtualization/hypervisor layer (A) and patches the underlying OS on managed Amazon RDS instances (D).',
  249: 'Raw key mistakenly says IAM. Configuration management (along with patch management & awareness/training) is a shared control; IAM is customer responsibility.',
  448: 'On Amazon EC2, updating/patching the guest operating system is always the customer’s responsibility (AWS patches only the physical host and hypervisor).',
  449: 'For Amazon EC2, customers must patch the guest OS (B) and manage encryption of data at rest on attached storage (C). Physical/host layers remain with AWS.',
  4: 'Best practice for EC2 → S3 access is assuming an IAM role (temporary credentials via STS) — never hard-coding or storing long-term access keys on an instance.',
  26: 'An IAM credential report lists every IAM user in the account along with password, access key rotation, and MFA status — ideal for compliance audits.',
  32: 'Programmatic access via the AWS CLI or AWS API requires access keys (access key ID + secret access key), or temporary keys from STS.',
  36: 'AWS IAM Access Analyzer continuously identifies resources (like S3 buckets or IAM roles) that are shared with external accounts or the public.',
  39: 'Enabling multi-factor authentication (MFA) adds a vital second verification factor to logins and is a foundational IAM security best practice.',
  72: 'AWS Secrets Manager stores sensitive credentials and automatically rotates database passwords on a schedule with minimal operational overhead.',
  74: 'AWS KMS (Key Management Service) creates and manages the encryption keys used to encrypt Amazon EBS volumes, S3 objects (SSE-KMS), and RDS databases.',
  94: 'Granting only the minimum permissions required to perform a task is the principle of least privilege.',
  120: 'AWS Systems Manager Parameter Store is the MOST cost-effective (free standard tier) centralized store for application configuration values and passwords.',
  122: 'AWS Organizations lets you create new AWS accounts, group them into OUs, enforce Service Control Policies (SCPs), and consolidate billing.',
  160: 'Root-user best practices: enable MFA immediately (C) and create an IAM admin user for daily work instead of using the root user (D).',
  170: 'Raw key mistakenly says Cognito. A central portal for workforce SAML 2.0 SSO is IAM Identity Center (Cognito is for app customers).',
  202: 'Raw key says Access Analyzer. IAM Access Advisor shows services last accessed by a user; Access Analyzer checks external resource sharing.',
  220: 'Amazon Cognito handles authentication, sign-up, and social identity provider logins (Google, Facebook, Apple) for customer-facing web and mobile apps.',
  290: 'AWS IAM Identity Center (formerly AWS SSO) gives employees a single set of credentials to access multiple AWS accounts and business applications.',
  35: 'AWS WAF is a Layer-7 web application firewall that blocks HTTP exploits like SQL injection (SQLi) and cross-site scripting (XSS) on CloudFront, ALB, and API Gateway.',
  37: 'AWS Artifact is the self-service portal to download AWS compliance reports (SOC, ISO, PCI) and agreements on demand for auditors.',
  53: 'AWS Security Hub is AWS’s Cloud Security Posture Management (CSPM) service — it aggregates and normalizes alerts from AWS services and partners.',
  58: 'Amazon Macie uses machine learning to discover, classify, and protect sensitive data (such as PII) stored inside Amazon S3 buckets.',
  95: 'A Network ACL (NACL) is a stateless subnet-level firewall supporting both allow and deny rules for traffic entering and leaving a VPC subnet.',
  117: 'Amazon Inspector runs automated, continuous vulnerability scanning on EC2 instances, ECR container images, and AWS Lambda functions.',
  184: 'Security groups act as stateful, allow-only firewalls applied directly to specific Amazon EC2 instances (at the network interface level).',
  211: 'AWS Shield provides always-on DDoS protection with automatic inline mitigations (Standard is free for all customers; Advanced adds enhanced protection).',
  344: 'Amazon Detective uses ML to analyze logs (CloudTrail, VPC Flow Logs, GuardDuty findings) for rapid root-cause security investigations.',

  // ===== DOMAIN 3: Cloud Technology & Services (49) =====
  7: 'AWS Fargate is a serverless compute engine for ECS/EKS containers — it removes the need to manage EC2 clusters, scheduling, or host maintenance.',
  17: 'AWS Elastic Beanstalk lets developers upload application code and automatically provisions the servers, load balancer, Auto Scaling, and monitoring.',
  116: 'EC2 Image Builder automates the creation, testing, patching, and distribution of custom Amazon Machine Images (AMIs).',
  118: 'A predictable 5-hour weekly batch/data processing job exceeds Lambda’s 15-minute maximum runtime, making Amazon EC2 the right compute choice among the options.',
  121: 'When you need full OS and compute-resource control while hosting containers, running them directly on Amazon EC2 gives maximum control.',
  157: 'Amazon EC2 Auto Scaling dynamically adds or removes EC2 instances in response to varying demand and replaces unhealthy instances.',
  207: 'AWS Batch plans, schedules, and executes hundreds of thousands of batch computing jobs (and pairs seamlessly with Spot Instances).',
  280: 'Amazon Lightsail offers simple, pre-configured virtual private server (VPS) application stacks with predictable fixed monthly pricing.',
  312: 'Both AWS Fargate (serverless containers) and AWS Lambda (serverless functions) let you run code with zero server management.',
  393: 'Application Load Balancer (ALB) operates at Layer 7 to distribute HTTP/HTTPS web traffic evenly across healthy EC2 instances.',
  3: 'AWS Storage Gateway (S3 File Gateway) extends on-premises file storage to S3 while caching frequently accessed files locally for high performance.',
  18: 'S3 Versioning keeps multiple variants of an object in the same bucket, protecting data from accidental deletion or overwriting.',
  78: 'AWS CloudFormation uses JSON/YAML templates to deploy and maintain development and production environments repeatably as Infrastructure as Code (IaC).',
  151: 'AWS Snowmobile is the legacy exabyte-scale offline transfer option designed for massive moves (50+ PB). (Note: Snowball/Snowmobile are legacy/closed to new customers.)',
  191: 'AWS Snowball Edge works offline in harsh/intermittent-connectivity environments (like ships at sea) to collect, process locally, and ship TB–PB back to AWS.',
  196: 'Amazon FSx for Windows File Server provides fully managed, AD-integrated file storage accessible over the native SMB protocol.',
  201: 'S3 Glacier Flexible Retrieval delivers low-cost archival storage with retrieval times under 12 hours (compared to 12–48 hours for Deep Archive).',
  255: 'AWS DataSync handles fast online transfers of unstructured data with built-in encryption in transit and end-to-end validation.',
  262: 'EC2 instance store provides fast ephemeral block storage physically attached to the host — data is lost when the instance stops or terminates.',
  300: 'S3 Intelligent-Tiering automatically monitors access patterns and moves objects between frequent and infrequent access tiers with zero retrieval fees.',
  424: 'Amazon EFS provides a managed, elastic NFS file system that can be mounted and shared simultaneously by multiple Linux EC2 instances.',
  14: 'AWS Glue handles serverless ETL (discover and transform data, A) and Amazon QuickSight creates interactive dashboards to visualize it (D).',
  43: 'Amazon Athena runs serverless SQL queries directly on data stored in Amazon S3 (pay per query) — ideal for occasional analysis without provisioning servers.',
  55: 'Amazon DynamoDB is a fully managed serverless NoSQL database that automatically scales throughput capacity to match workload demand.',
  61: 'Amazon Aurora is AWS’s cloud-native, fully managed MySQL- and PostgreSQL-compatible relational database.',
  96: 'Amazon Redshift Serverless runs a petabyte-scale cloud data warehouse without requiring you to manage or provision cluster infrastructure.',
  161: 'Amazon RDS Multi-AZ synchronously replicates data to a standby instance in another AZ for automatic high-availability failover (typically well under 5 minutes).',
  227: 'AWS Database Migration Service (DMS) migrates databases (like on-premises PostgreSQL) to managed AWS services like Amazon RDS with minimal downtime.',
  248: 'Amazon Timestream is a purpose-built time-series database designed to store and analyze trillions of time-stamped events per day.',
  259: 'Amazon Neptune is AWS’s fully managed graph database service, ideal for connected datasets, recommendation graphs, and fraud detection.',
  269: 'Amazon Athena lets you query CSV files directly inside S3 using standard SQL with zero infrastructure management.',
  283: 'Amazon Redshift is AWS’s fully managed petabyte-scale data warehouse for OLAP analytics.',
  19: 'AWS CloudFormation lets you model and provision AWS resources repeatably using JSON or YAML Infrastructure as Code templates.',
  21: 'AWS Direct Connect establishes a dedicated, private physical fiber link between your on-premises data center and the AWS Cloud (not over the public internet).',
  24: 'An Internet Gateway (IGW) enables two-way communication between resources in a VPC’s public subnets and the internet.',
  31: 'Amazon SNS is a pub/sub push messaging service that sends email, SMS (text), and HTTP notifications from distributed applications.',
  49: 'Amazon CloudFront caches images, videos, and APIs at global edge locations to deliver content worldwide with minimal latency.',
  51: 'AWS CDK (Cloud Development Kit) lets you define cloud infrastructure using familiar programming languages and synthesizes it into CloudFormation.',
  70: 'AWS Transit Gateway acts as a central hub / cloud router that simplifies connecting hundreds of VPCs and on-premises networks (unlike 1-to-1 VPC peering).',
  80: 'AWS Global Accelerator routes user traffic over the AWS global backbone network for fast multi-Region and Multi-AZ failover.',
  81: 'Amazon SQS decouples application components by letting them send, store, and retrieve messages reliably via managed queues.',
  113: 'Amazon Personalize uses machine learning to generate real-time, individualized product and content recommendations.',
  188: 'Amazon SQS FIFO (First-In, First-Out) queues guarantee exact message ordering and exactly-once processing between components.',
  199: 'A NAT gateway allows instances in a private subnet to initiate outbound internet requests (like OS updates) while blocking unsolicited inbound traffic.',
  242: 'Amazon Route 53 is AWS’s highly available and scalable DNS web service that translates domain names to endpoints and routes global traffic.',
  271: 'Amazon Kendra is an ML-powered intelligent enterprise search service that finds answers inside unstructured documents stored in S3 and other sources.',
  279: 'Amazon Polly converts written text into lifelike spoken audio. (Transcribe does the reverse: speech → text.)',
  284: 'Amazon Comprehend applies natural language processing (NLP) to analyze, classify, and extract entities or sentiment from text.',
  436: 'Amazon Rekognition analyzes images and videos using machine learning to detect objects, faces, text, and scenes.',

  // ===== DOMAIN 4: Billing, Pricing & Support (24) =====
  16: 'For a short 2-month annual workload that cannot tolerate downtime, On-Demand Instances are most cost-effective — no 1-year commitment and no Spot interruption risk.',
  20: 'Consistent, predictable 1-year EC2 usage with zero disruption makes Reserved Instances (up to ~72% off vs. On-Demand) the most cost-effective option.',
  33: 'Stateless, fault-tolerant AWS Batch simulations are the textbook use case for Spot Instances (up to 90% discount).',
  46: 'Both Reserved Instances (C) and Savings Plans (D) exchange a 1- or 3-year commitment for deep discounts (up to ~72%) on continuous EC2 production usage.',
  112: 'An uninterruptible, always-on EC2 workload expected to run and grow for years is best served by Savings Plans for maximum commitment flexibility and savings.',
  129: 'A 24-hour once-a-year uninterruptible job has minimal runtime and no interruption tolerance, making On-Demand Instances cheaper than committing for 1–3 years.',
  213: 'Spot Instances can save up to 90% compared to On-Demand pricing by leveraging unused AWS EC2 capacity (interruptible with a 2-minute notice).',
  313: 'Dedicated Hosts give you visibility into physical sockets and cores, which is required for BYOL per-socket, per-core, or per-VM licenses (like Windows Server).',
  9: 'Both AWS Cost Explorer (A) and AWS Compute Optimizer (E) identify EC2 rightsizing opportunities based on historical utilization.',
  13: 'AWS Cost Explorer helps you visualize, understand, and forecast your AWS spending and usage trends over time.',
  44: 'AWS Organizations is available at no additional cost — you only pay for the AWS resources used inside the member accounts.',
  48: 'AWS Pricing Calculator lets you estimate monthly costs for a planned architecture before deploying any resources.',
  54: 'AWS IAM (Identity and Access Management) is always provided at no extra charge across all AWS accounts.',
  82: 'Consolidated Billing combines multiple AWS accounts into one bill (C) and pools usage across accounts to unlock higher volume discounts (A).',
  104: 'AWS Budgets lets you set custom cost, usage, and reservation thresholds and sends alerts before or when spend exceeds your budget.',
  126: 'Raw key mistakenly says Shield. The 5 categories (cost, performance, service limits, fault tolerance, security) are AWS Trusted Advisor.',
  204: 'AWS Cost and Usage Report (CUR) provides the most granular raw billing dataset and feeds directly into Amazon QuickSight dashboards.',
  206: 'Tagging resources and activating cost allocation tags lets you categorize and track detailed AWS spend by department, environment, or app.',
  15: 'AWS Professional Services is a global team of AWS experts that helps enterprises migrate and modernize faster using AWS internal best practices.',
  71: 'AWS Enterprise Support includes Infrastructure Event Management (IEM) at no additional charge to assess operational readiness before major launches.',
  135: 'A designated Technical Account Manager (TAM) is exclusive to AWS Enterprise Support and guides ongoing monitoring and optimization.',
  236: 'Support Concierge (dedicated billing/account specialist) is included with AWS Enterprise Support.',
  246: 'AWS Infrastructure Event Management (IEM) helps Enterprise Support customers prepare scaling and risk mitigation plans ahead of major product launches.',
  358: 'Both Enterprise On-Ramp (pool of TAMs, D) and Enterprise Support (designated TAM, E) provide access to AWS Technical Account Managers.',
};
