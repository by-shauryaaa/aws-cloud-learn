# AWS Certified Cloud Practitioner (CLF-C02) — Official Complete Study Guide (2026)

> **Verified against the Official AWS CLF-C02 Exam Guide:**
> * **Format:** 65 questions (50 scored + 15 unscored) · Multiple choice & multiple response (*Choose two+*)
> * **Duration:** 90 minutes · **Pass mark:** **700 / 1,000** (scaled score) · **No negative marking**
> * **Out-of-scope tasks:** No coding, no deep troubleshooting, no architecture design, no implementation, no load testing.
> * **2025–2026 Updates Reflected:** `SageMaker` → **Amazon SageMaker AI** · `AWS SSO` → **AWS IAM Identity Center** · `AWS Free Tier` updated July 2025 to Free/Paid account-plan credits & always-free offers · Root-user MFA enforced across account types · `AWS Chatbot` is out of scope · `X-Ray` remains in scope (OpenTelemetry noted for new instrumentation).

| Domain | Official Weight | Task Statements | Approx. Questions (out of 65) |
|---|---|---|---|
| **1. Cloud Concepts** | **24%** | Tasks 1.1 – 1.4 | ~16 |
| **2. Security & Compliance** | **30%** | Tasks 2.1 – 2.4 | ~19 |
| **3. Cloud Technology & Services** | **34%** | Tasks 3.1 – 3.8 | ~22 |
| **4. Billing, Pricing & Support** | **12%** | Tasks 4.1 – 4.3 | ~8 |

---

# DOMAIN 1 — Cloud Concepts (24%)

## Task 1.1: Define the Benefits of the AWS Cloud

### The 6 Advantages of Cloud Computing

| # | Advantage | Plain English | Exam Clue Words |
|---|---|---|---|
| **1** | **Trade fixed (CapEx) for variable (OpEx) expense** | Pay only when you consume computing resources instead of buying servers upfront. | *pay-as-you-go*, *no upfront cost*, *variable expense* |
| **2** | **Massive economies of scale** | AWS aggregates usage across millions of customers to lower costs and continuously reduce prices. | *lower variable costs*, *continually reduced prices* |
| **3** | **Stop guessing capacity** | Scale up/down automatically on demand; no over-provisioning or running out. | *scale on demand*, *avoid unused capacity* |
| **4** | **Increase speed and agility** | Spin up resources in minutes instead of weeks so teams experiment and launch faster. | *provision in minutes*, *experiment quickly* |
| **5** | **Stop spending money running data centers** | No racks, cooling, power, or hardware maintenance—focus on your product. | *undifferentiated heavy lifting* |
| **6** | **Go global in minutes** | Deploy apps in multiple Regions worldwide with a few clicks for low latency. | *global reach*, *low latency worldwide* |

> **Trap:** *"Trade **variable** expense for **fixed** expense"* is **WRONG**—it is always **fixed → variable**.

### Core Terms
* **High Availability (HA):** Stays up with minimal downtime even when a component fails (e.g., Multi-AZ).
* **Scalability:** Ability to **grow** capacity to handle more load.
* **Elasticity:** Ability to **automatically grow AND shrink** resources dynamically as demand changes.
* **Agility:** Speed at which you can provision resources, test, and innovate.

---

## Task 1.2: Identify Design Principles of the AWS Cloud

### AWS Well-Architected Framework (6 Pillars) — `O-S-R-P-C-S`

| Pillar | Core Focus | Key Exam Clue Words |
|---|---|---|
| **Operational Excellence** | Run, monitor, and continuously improve processes. | *small, frequent, reversible changes*, *operations as code*, *learn from failure* |
| **Security** | Protect data, systems, and assets; manage risk. | *risk assessment*, *least privilege*, *traceability* |
| **Reliability** | Recover from failures and scale dynamically. | *automatic recovery*, *recover from disruptions*, *scale to meet demand* |
| **Performance Efficiency** | Use computing resources efficiently as demand changes. | *structured allocation*, *right resource type* |
| **Cost Optimization** | Avoid unnecessary spend. | *rightsizing*, *most cost-effective* |
| **Sustainability** | Minimize environmental impact of cloud workloads. | *maximize EC2 utilization*, *reduce reinstallation*, *Customer Carbon Footprint Tool* |

**Not pillars (common distractors):** *Availability, Scalability, Elasticity, Agile development, Responsive design.*

---

## Task 1.3: Benefits of and Strategies for Migration to the AWS Cloud

### AWS Cloud Adoption Framework (CAF) — `B-P-G-P-S-O`

| Perspective | Group | Focus & Key Capabilities |
|---|---|---|
| **Business** | Business | Value & strategy (*Data monetization*, *Data science*, *Business insights*) |
| **People** | Business | Culture & workforce (*Cloud fluency*, *Culture evolution*, *Organization design*, *Organizational alignment*) |
| **Governance** | Business | Policies, risk, finances (*Benefits management*, *Cloud financial management*, *Application portfolio management*, *Risk management*, *Program/project management*) |
| **Platform** | Technical | Cloud architecture (*Data architecture*, *Platform architecture*) |
| **Security** | Technical | Risk & protection (*IAM*, *Threat detection*, *Incident response*, *Infrastructure protection*) |
| **Operations** | Technical | Day-to-day running (*Event management*, *Configuration & patch management*) |

**4 Transformation Journey Phases (`E-A-L-S`):**

```mermaid
flowchart LR
    E[1. Envision\nDemonstrate business\nvalue & outcomes] --> A[2. Align\nIdentify capability\ngaps across teams]
    A --> L[3. Launch\nDeliver pilot\ninitiatives]
    L --> S[4. Scale\nExpand production\n& realize benefits]
```

### The 7 Rs of Migration

| Strategy | Meaning | Exam Trigger |
|---|---|---|
| **Rehost** *(Lift & shift)* | Move as-is with no code changes. | *"no changes to workload"* |
| **Replatform** *(Lift, tinker & shift)* | Small optimizations, same core architecture. | *"self-managed MySQL to RDS"* |
| **Refactor** *(Re-architect)* | Rebuild cloud-native. | *"monolith to microservices"* |
| **Repurchase** *(Drop & shop)* | Replace with SaaS/different product. | incompatible CMS |
| **Retire** | Decommission unused apps. | legacy systems no longer needed |
| **Retain** | Keep on-premises for now. | regulatory/timing constraint |
| **Relocate** | Hypervisor-level VM lift-and-shift. | VMware Cloud on AWS |

---

## Task 1.4: Concepts of Cloud Economics

* **CapEx vs. OpEx:** Upfront fixed hardware cost (*CapEx*) vs. pay-as-you-go variable cost (*OpEx*).
* **TCO (Total Cost of Ownership):** Compares full on-premises cost (hardware, power, cooling, space, ops staff) vs. AWS.
* **Licensing:** **Included license** (bundled in instance price) vs. **BYOL** (*Bring Your Own License* — per-socket/core/VM licenses require **Dedicated Hosts**).
* **Rightsizing:** Matching instance type/size to actual workload utilization.
* **Economies of Scale:** Lower variable prices due to AWS's bulk purchasing power.

---

# DOMAIN 2 — Security & Compliance (30%)

## Task 2.1: AWS Shared Responsibility Model

**Golden rule:** **AWS = Security OF the cloud** · **Customer = Security IN the cloud**

| Layer | Responsibility |
|---|---|
| Customer data, classification & encryption options | **Customer** (always) |
| IAM users, roles, MFA, policies, app code & licenses | **Customer** |
| Guest OS patching & firewall rules (SG / NACL) on **EC2** | **Customer** |
| **Shared controls** (*Patch mgmt, Config mgmt, Awareness & training*) | **Both** |
| Hypervisor / Nitro virtualization & managed-service OS (**RDS, DynamoDB, S3, Lambda, WorkSpaces**) | **AWS** |
| Physical servers, cabling, data centers, Regions, AZs, Edge Locations, power/cooling | **AWS** |

```mermaid
flowchart TB
    subgraph C[Customer — Security IN the Cloud]
        C1[Customer Data & Classification]
        C2[IAM / MFA / Policies / App Code]
        C3[EC2 Guest OS, SG, NACL, Encryption Choices]
    end
    subgraph A[AWS — Security OF the Cloud]
        A1[Hypervisor & Managed-Service OS]
        A2[Compute / Storage / DB / Network Hardware]
        A3[Data Centers, Regions, AZs, Edge Locations]
    end
    C --- A
```

---

## Task 2.2: Cloud Security, Governance & Compliance

| Service | Purpose | Exam Clue Words |
|---|---|---|
| **AWS Artifact** | Download AWS compliance reports (SOC, ISO, PCI) & agreements on demand. | *"reports for external auditor"* |
| **AWS Audit Manager** | Continuously collect evidence to prepare for audits. | *"automate audit evidence"* |
| **AWS CloudTrail** | Records **API calls & account activity** (**who did what, when**). | *"audit API calls"*, *"who terminated EC2?"* |
| **Amazon CloudWatch** | Monitors **metrics, logs & alarms** in real time. | *"CPU alarm"*, *"billing alarm"*, *"performance"* |
| **AWS Config** | Records **configuration history** & checks compliance rules. | *"track config changes"*, *"compliance drift"* |
| **Encryption at Rest vs. In Transit** | At rest = stored data (SSE-S3, SSE-KMS, EBS encryption); In transit = TLS/SSL (**ACM**). | *"encrypt data stored vs. moving"* |

---

## Task 2.3: AWS Access Management Capabilities

| Service / Feature | Purpose & Exam Clue |
|---|---|
| **Root User** | First sign-in identity; unrestricted. **MFA is enforced.** Never use for daily work or create root access keys. Needed for root-only tasks (e.g., closing account). |
| **IAM User** | Person/app with long-term credentials (password for Console; **access keys** for CLI/API). |
| **IAM Group** | Collection of users sharing attached policies. |
| **IAM Role** | Temporary, assumable identity (**no long-term keys**). Use for **EC2 → S3**, **Lambda**, **cross-account access**. |
| **AWS STS** | Issues **temporary, limited-privilege credentials**. |
| **Least Privilege** | Grant only the minimum permissions required. |
| **IAM Credential Report** | Lists all IAM users + status of **passwords, access keys & MFA**. |
| **IAM Access Analyzer** | Identifies resources (S3, IAM roles) **shared externally**. |
| **IAM Access Advisor** | Shows services **last accessed** by a user (date range). |
| **AWS IAM Identity Center** *(formerly AWS SSO)* | Central **workforce SSO** across multiple AWS accounts & SAML 2.0 apps. |
| **Amazon Cognito** | **Customer / app end-user** sign-up/sign-in & social IdPs (Google, Facebook, Apple). |
| **AWS Directory Service** | Managed Microsoft Active Directory on AWS. |
| **AWS Organizations** *(Free)* | Multi-account grouping, **SCPs**, automated account creation, **consolidated billing**. |
| **AWS Control Tower** | Automated secure multi-account **landing zone** with guardrails. |

---

## Task 2.4: Components & Resources for Security

| Service | Protects Against / Does | Exam Clue Words |
|---|---|---|
| **AWS Shield** | **DDoS** protection (Standard free, always-on; Advanced paid). | *"DDoS"* |
| **AWS WAF** | Layer-7 web firewall: blocks **SQL injection, XSS** on CloudFront, ALB, API Gateway. | *"SQLi / XSS / HTTP requests"* |
| **AWS Firewall Manager** | Centrally manage **WAF, Shield & VPC Security Groups** across Organizations. | *"multi-account firewall rules"* |
| **Amazon GuardDuty** | ML-based **threat detection** (monitors CloudTrail, VPC Flow Logs, DNS). | *"active threats / malicious IPs"* |
| **Amazon Inspector** | Automated **vulnerability scanning** (EC2, ECR containers, Lambda). | *"scan vulnerabilities"* |
| **Amazon Macie** | Discovers & protects **sensitive data (PII) in S3** using ML. | *"sensitive data in S3"* |
| **Amazon Detective** | ML-based **root-cause investigation** of security findings. | *"investigate security findings"* |
| **AWS Security Hub** | **CSPM** dashboard aggregating alerts from AWS & partners. | *"central security posture"* |
| **AWS KMS** | Managed **encryption keys** (EBS, S3 SSE-KMS, RDS). | *"managed key encryption"* |
| **AWS CloudHSM** | Dedicated single-tenant **hardware security module**. | *"dedicated HSM / own key hardware"* |
| **AWS Secrets Manager** | Stores & **automatically rotates** DB credentials/API keys. | *"rotate credentials automatically"* |
| **SSM Parameter Store** | Cheap/free centralized **config values & passwords**. | *"MOST cost-effective config store"* |
| **AWS Certificate Manager (ACM)** | Provisions & renews **SSL/TLS certificates**. | *"HTTPS certificates"* |
| **Security Group vs. NACL** | **SG:** Instance level, stateful, allow-only · **NACL:** Subnet level, stateless, allow + deny. | *"instance vs. subnet firewall"* |
| **AWS Marketplace** | Buy **third-party security appliances/software** (SaaS/AMIs). | *"third-party intrusion detection"* |
| **AWS Trusted Advisor** | Best-practice checks (cost, performance, security, fault tolerance, service limits). | *"open port 22/3389"*, *"unrotated keys"* |
| **AWS Trust & Safety Team** | Report abuse of AWS resources. | *"report abuse"* |

---

# DOMAIN 3 — Cloud Technology & Services (34%)

## Task 3.1: Methods of Deploying & Operating in the AWS Cloud

* **AWS Management Console:** Web browser GUI (manual, one-off tasks).
* **AWS CLI:** Unified command-line/scripting tool.
* **AWS SDK:** Language libraries (Python, Java, JS) to call AWS **from application code**.
* **AWS CloudShell:** Pre-authenticated browser-based terminal inside the Console.
* **AWS CloudFormation:** **Infrastructure as Code (IaC)** using JSON/YAML templates for repeatable multi-Region stacks.
* **AWS CDK:** Define infrastructure in programming languages (generates CloudFormation).
* **AWS Elastic Beanstalk:** Upload app code; AWS provisions compute, ELB, Auto Scaling, and monitoring.
* **AWS Service Catalog:** Govern approved IaC products that users can deploy.
* **Deployment Models:** **Cloud** (all-in AWS) · **Hybrid** (AWS + on-prem) · **On-premises** (own data center).

---

## Task 3.2: AWS Global Infrastructure

```mermaid
flowchart TB
    R[AWS Region\nIndependent geographic area]
    R --> AZ1[Availability Zone 1\n1+ data centers]
    R --> AZ2[Availability Zone 2\n1+ data centers]
    R --> AZ3[Availability Zone 3\n1+ data centers]
    E[Edge Locations\nCloudFront / Global Accelerator] -.-> R
```

* **AWS Region:** Independent geographic area. Pick by **data sovereignty/compliance**, **latency**, **service availability**, **price**.
* **Availability Zone (AZ):** 1+ discrete data centers with redundant power & networking.
* **Edge Locations:** Global cache/entry points for **CloudFront** and **Global Accelerator**.
* **AWS Outposts:** AWS hardware installed **in your own data center** (data residency + low latency).
* **AWS Local Zones:** AWS extension near large metro cities.
* **AWS Wavelength:** AWS compute inside **5G telecom** networks.

---

## Task 3.3: AWS Compute Services

| Service | Category | Key Exam Facts |
|---|---|---|
| **Amazon EC2** | Virtual servers | Full OS control; families: General, **Compute optimized** (CPU), Memory, Storage, Accelerated (GPU). Linux connect: SSH, EC2 Instance Connect, SSM Session Manager. |
| **EC2 Auto Scaling** | Elastic scaling | Adds/removes instances (**scale out/in**) via CloudWatch alarms; replaces impaired instances. |
| **Elastic Load Balancing (ELB)** | Traffic distribution | **ALB** (HTTP/HTTPS, supports WAF) · **NLB** (TCP/UDP, ultra-fast) · **GWLB** (3rd-party virtual appliances). |
| **AWS Lambda** | Serverless functions | Event-driven, pay per request/duration, **max 15-minute runtime**. |
| **Amazon ECS** | Container orchestration | AWS-native Docker containers at scale. |
| **Amazon EKS** | Managed Kubernetes | Kubernetes on AWS. |
| **AWS Fargate** | Serverless containers | Compute engine for ECS/EKS with **no servers to manage**. |
| **Amazon Lightsail** | Simple VPS | Pre-configured app stacks, fixed monthly pricing. |
| **AWS Batch** | Batch jobs | Plans & runs hundreds of thousands of batch jobs (pairs with Spot). |
| **EC2 Image Builder** | Image pipeline | Automates creation/testing of custom AMIs. |

---

## Task 3.4: AWS Database Services

| Service | Model | Key Exam Facts |
|---|---|---|
| **Amazon RDS** | Managed Relational (OLTP) | MySQL, PostgreSQL, MariaDB, Oracle, SQL Server. **Multi-AZ** = HA failover (synchronous). **Read Replica** = scale reads. |
| **Amazon Aurora** | Cloud-native Relational | MySQL/PostgreSQL compatible; high performance. **Aurora Serverless** = infrequent/variable use. |
| **Amazon DynamoDB** | Serverless **NoSQL** | Key-value/document, sub-millisecond latency at scale, auto scaling. |
| **Amazon ElastiCache** | In-memory cache | Redis/Memcached to speed up reads. |
| **Amazon Redshift** | **Data Warehouse** (OLAP) | Petabyte analytics. **Redshift Serverless** = no infrastructure management. |
| **Amazon Neptune** | **Graph** database | Connected relationships, fraud detection. |
| **Amazon Timestream** | **Time-series** database | Trillions of time-stamped events/day. |
| **Amazon DocumentDB** | Document database | MongoDB-compatible JSON storage. |
| **AWS DMS (+ SCT)** | Database Migration | Moves databases to AWS managed services (SCT converts commercial schemas). |

---

## Task 3.5: AWS Network Services

| Component / Service | Purpose |
|---|---|
| **Amazon VPC** | Logically isolated virtual network (subnets, route tables, gateways, SGs, NACLs). |
| **Internet Gateway (IGW)** | Two-way internet access for **public subnets**. |
| **NAT Gateway** | **Outbound-only** internet for **private subnets** (blocks inbound). |
| **VPC Flow Logs** | Captures IP traffic info on VPC network interfaces. |
| **VPC Peering** | Private 1-to-1 link between **2 VPCs**. |
| **AWS Transit Gateway** | Central **hub / cloud router** linking many VPCs + on-premises. |
| **AWS Direct Connect (DX)** | **Dedicated private** fiber connection on-prem ↔ AWS (consistent low latency; needs ISP/colocation). |
| **AWS Site-to-Site VPN** | Encrypted tunnel over the **public internet**. |
| **AWS PrivateLink / VPC Endpoints** | Private access to AWS/partner services without internet. |
| **Amazon Route 53** | Highly available DNS service & routing/failover. |
| **Amazon CloudFront** | Global **CDN** using edge locations. |
| **AWS Global Accelerator** | Routes traffic over AWS global backbone for fast multi-Region failover. |

---

## Task 3.6: AWS Storage Services

| Service | Type | Key Exam Facts |
|---|---|---|
| **Amazon S3** | **Object** (11 nines) | Unlimited, static sites, logs, public URLs. Classes: **Standard** → **Intelligent-Tiering** → **Standard-IA** → **One Zone-IA** → **Glacier Instant** → **Glacier Flexible** (<12 h) → **Deep Archive** (12–48 h). Features: **Versioning, Lifecycle, Transfer Acceleration, Inventory, SSE-S3/SSE-KMS**. |
| **Amazon EBS** | **Block** | Persistent disk for **1 EC2 instance** (encrypt with KMS; snapshots to S3). |
| **EC2 Instance Store** | **Ephemeral block** | Temporary host disk; **lost on stop/terminate**. |
| **Amazon EFS** | **File (NFS)** | Shared Linux file system across **multiple EC2 instances**. |
| **Amazon FSx** | **File** | **FSx for Windows File Server** (SMB/AD) · **FSx for Lustre** (HPC). |
| **AWS Storage Gateway** | **Hybrid** | Local cache + cloud: **S3 File**, **FSx File**, **Volume**, **Tape**. |
| **AWS DataSync** | **Online transfer** | Fast encrypted & validated transfer (on-prem ↔ AWS or AWS ↔ AWS). |
| **AWS Snow Family** | **Offline transfer** | *Exam bank:* **Snowball Edge** (TB–PB, 10 free days, ingress free), **Snowmobile** (50–75 PB). *(Legacy/closed to new customers.)* |
| **AWS Backup** | **Central backup** | Policy-driven backups across compute, storage, and DB services. |

---

## Task 3.7: AI/ML & Analytics Services

| Service | Category | One-Line Purpose |
|---|---|---|
| **Amazon Athena** | Analytics | Serverless **SQL queries directly on S3** (pay per query). |
| **AWS Glue** | Analytics | Serverless **ETL** (discover, prepare, integrate data). |
| **Amazon QuickSight** | Analytics / BI | Interactive dashboards & ML insights (*QuickSight Q* = NLP questions). |
| **Amazon Kinesis** | Analytics | Real-time streaming data ingestion & processing. |
| **Amazon EMR** | Analytics | Managed big data (Hadoop / Spark). |
| **Amazon OpenSearch** | Analytics | Search and log analytics. |
| **Amazon SageMaker AI** | AI/ML | Build, train, and deploy custom ML models. |
| **Amazon Rekognition** | AI/ML | Analyze **images and videos** (faces, objects). |
| **Amazon Polly / Transcribe** | AI/ML | **Text → speech** / **Speech → text**. |
| **Amazon Comprehend** | AI/ML | **NLP** — classify text, sentiment, entities. |
| **Amazon Kendra** | AI/ML | Intelligent enterprise **document search**. |
| **Amazon Lex** | AI/ML | Conversational **chatbots** (voice/text). |
| **Amazon Personalize** | AI/ML | Real-time **product recommendations**. |
| **Amazon Textract / Translate** | AI/ML | Extract text from scanned forms / language translation. |

---

## Task 3.8: Other Official In-Scope AWS Services

*(Includes services from the official exam guide that are easy to miss if you only read the 450 PDFs.)*

| Category | Service | One-Line Purpose |
|---|---|---|
| **Application Integration** | **Amazon SQS** | Pull **message queue** (decoupling; **FIFO** option). |
| | **Amazon SNS** | **Pub/Sub** push notifications (email, SMS, CloudWatch alarms). |
| | **Amazon EventBridge** | Serverless **event bus** routing events from AWS/SaaS. |
| | **AWS Step Functions** | Orchestrate multi-step serverless workflows. |
| **Business Apps** | **Amazon Connect** | Cloud **contact center** (voice & chat). |
| | **Amazon SES** | Bulk **email** sending service. |
| **Developer Tools** | **CodePipeline / CodeBuild / CodeDeploy / CodeArtifact** | CI/CD orchestration / compile & test / automated deploy / package repository. |
| | **AWS AppConfig / AWS X-Ray** | Dynamic app config / distributed tracing *(OpenTelemetry recommended for new apps)*. |
| **End-User Computing** | **Amazon WorkSpaces** | Managed virtual desktops. |
| | **Amazon AppStream 2.0** | Stream heavy desktop apps to thin laptops. |
| | **Amazon WorkSpaces Web** | Secure browser access to internal web apps. |
| **Frontend / Mobile** | **AWS Amplify** | Build & host full-stack web/mobile apps quickly. |
| | **AWS AppSync** | Managed GraphQL APIs with real-time sync. |
| **IoT** | **AWS IoT Core / IoT Greengrass** | Connect IoT devices to AWS / run local edge compute on devices. |
| **Customer Engagement** | **AWS Activate / AWS IQ** | Startup credits & support / hire vetted freelance AWS experts. |

---

# DOMAIN 4 — Billing, Pricing & Support (12%)

## Task 4.1: Compare AWS Pricing Models

| Model | Discount | Commitment | Best For |
|---|---|---|---|
| **Spot Instances** | Up to **90%** | None (interruptible) | Stateless, fault-tolerant, batch, ML, dev/test. |
| **Savings Plans / Reserved Instances (RI)** | Up to **~72%** | **1 or 3 years** | Steady, predictable, uninterruptible production workloads. *(Savings Plans cover EC2, Fargate, Lambda, **SageMaker AI**.)* |
| **On-Demand Instances** | 0% | None (per-second on Linux) | Short, spiky, experimental, or unpredictable uninterruptible workloads. |
| **Dedicated Hosts** | — | Dedicated physical server | **BYOL** (per-socket/core/VM) & strict compliance. |

* **Data Transfer Rule:** **Inbound** data transfer from the internet into AWS is **FREE**. Outbound to the internet is charged.
* **AWS Free Tier (Updated July 2025):** Newer accounts use the **Free/Paid account-plan model** with credits and always-free offers (legacy accounts may still have the older 12-month structure).

---

## Task 4.2: Billing, Budget & Cost Management Resources

| Tool | Timeframe | Purpose |
|---|---|---|
| **AWS Pricing Calculator** | **Future** | Estimate monthly cost **before** deploying. |
| **Migration Evaluator** | **Future** | Data-driven business case for on-prem → AWS. |
| **AWS Cost Explorer** | **Past + Forecast** | Visualize spending over time; free EC2 rightsizing recommendations. |
| **AWS Budgets** | **Present / Alerts** | Set custom spending thresholds & get **alerts** when exceeded. |
| **AWS Cost & Usage Report (CUR)** | **Granular Raw** | Most detailed billing data; feeds **QuickSight** dashboards. |
| **Cost Allocation Tags** | Categorize | Track costs by department, environment, or app. |
| **Consolidated Billing** *(Organizations)* | Multi-account | Single bill + pooled **volume discounts**. |
| **AWS Compute Optimizer** | Optimization | ML-based **rightsizing** recommendations for EC2, EBS, Lambda. |
| **AWS Trusted Advisor** | Best practices | Checks cost, performance, security, fault tolerance, service limits. |
| **AWS Customer Carbon Footprint Tool** | Sustainability | Track & forecast AWS emissions. |

---

## Task 4.3: Technical Resources & AWS Support Options

### AWS Support Plans Ladder

| Plan | Highlights |
|---|---|
| **Basic** *(Free)* | Docs, whitepapers, Health Dashboard, core Trusted Advisor checks, customer service. |
| **Developer** | Business-hours email support (testing/development). |
| **Business** | 24/7 phone/email/chat with cloud support engineers; **full** Trusted Advisor checks. |
| **Enterprise On-Ramp** | Pool of TAMs; business-critical workloads. |
| **Enterprise** | **Designated TAM**, **Concierge support**, Well-Architected reviews, **Infrastructure Event Management (IEM)**. |

*(Note: AWS updated classic Support plans in late 2025 to Business Support+ / Enterprise Support / Unified Operations; know both the classic ladder above for legacy questions and TAM/IEM mapping.)*

### Help & Ecosystem Resources
* **AWS Health Dashboard** (+ Health API): Service outages & account-specific events.
* **AWS re:Post:** Free community Q&A and best-practice articles.
* **AWS Architecture Center:** Reference solution designs.
* **AWS Professional Services:** Global AWS experts for complex migrations.
* **AWS Managed Services (AMS):** AWS operates your environment (landing zone, network mgmt).
* **AWS Partner Network (APN):** Third-party consultants.
* **AWS Marketplace:** Buy third-party software & security appliances.

---

# FINAL BOSS: Confusing Pairs, Numbers & Question-Bank Corrections

## 1. High-Frequency Confusing Pairs

| Pair | Fast Difference |
|---|---|
| **CloudTrail vs. CloudWatch vs. Config** | Who did it (API) vs. Metrics/alarms vs. Config history |
| **GuardDuty vs. Inspector vs. Macie** | Active threats vs. Vulnerabilities vs. Sensitive S3 data |
| **Shield vs. WAF** | DDoS vs. Web exploits (SQLi / XSS) |
| **Security Group vs. NACL** | Instance / stateful / allow-only vs. Subnet / stateless / allow + deny |
| **Identity Center vs. Cognito** | Employees (workforce SSO) vs. App customers (social logins) |
| **Secrets Manager vs. Parameter Store vs. KMS** | Auto-rotating secrets vs. Cheap config store vs. Encryption keys |
| **Direct Connect vs. VPN** | Dedicated private line vs. Encrypted over internet |
| **VPC Peering vs. Transit Gateway** | 2 VPCs vs. Central hub for many VPCs + on-prem |
| **IGW vs. NAT Gateway** | Public 2-way vs. Private outbound-only |
| **EBS vs. EFS vs. S3 vs. Instance Store** | 1-EC2 disk vs. Shared NFS vs. Objects vs. Ephemeral disk |
| **Multi-AZ vs. Read Replica** | HA failover (synchronous) vs. Read scaling |
| **SQS vs. SNS vs. EventBridge** | Pull queue (FIFO) vs. Push pub/sub vs. Event bus |
| **Pricing Calculator vs. Cost Explorer vs. Budgets** | Future estimate vs. Past visual analysis vs. Threshold alerts |
| **Outposts vs. Local Zones vs. Wavelength** | Your data center vs. Metro city vs. 5G telecom edge |

## 2. Raw PDF Answer-Key Corrections (Trust Official AWS Docs)

| Q# | Summary | Raw PDF Key | **Correct Answer** |
|---|---|---|---|
| **Q29** | Customer responsibilities (Choose two) | `B` (incomplete) | **A & B** (Configure SGs + Classify assets) |
| **Q126** | Best-practice checks (5 categories) | `A` (Shield) | **C — AWS Trusted Advisor** |
| **Q170** | Central SAML 2.0 portal for business apps | `B` (Cognito) | **C — AWS IAM Identity Center** |
| **Q202** | Services used by a user in a date range | `D` (Access Analyzer) | **IAM Access Advisor** *(Access Analyzer = external sharing)* |
| **Q249** | Shared control between AWS and customer | `D` (IAM) | **A — Configuration management** |