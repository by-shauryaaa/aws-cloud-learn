# AWS Certified Cloud Practitioner (CLF-C02) — Complete Services Cheat Sheet

> **How to use:** Scan by category, cover the **One-Line Purpose** column, and test yourself using the **Exam Clue Words**. Every service in scope across all 4 domains (including official extras beyond older question banks) is listed below.

---

## 1. Compute, Containers & Serverless

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon EC2** | Virtual servers in the cloud with full OS control. | *full control*, *custom OS*, *CPU-intensive (Compute Optimized)* |
| **EC2 Auto Scaling** | Automatically adds/removes EC2 instances and replaces impaired ones. | *scale out/in*, *varying demand*, *replace unhealthy* |
| **Elastic Load Balancing (ELB)** | Distributes incoming traffic across multiple targets/AZs. | **ALB** = HTTP/HTTPS (+ WAF) · **NLB** = TCP/UDP · **GWLB** = firewalls |
| **AWS Lambda** | Serverless event-driven functions; **max 15-min runtime**. | *serverless*, *no servers to manage*, *run code on events* |
| **Amazon ECS** | AWS-native container orchestration (Docker). | *run containers at scale* |
| **Amazon EKS** | Managed Kubernetes on AWS. | *Kubernetes* |
| **AWS Fargate** | Serverless compute engine for ECS/EKS containers. | *serverless containers*, *no cluster management* |
| **AWS Elastic Beanstalk** | Upload app code; AWS provisions capacity, ELB, Auto Scaling & health. | *deploy quickly without creating resources*, *limited AWS knowledge* |
| **Amazon Lightsail** | Simple VPS with pre-configured app stacks & fixed monthly pricing. | *pre-configured instances*, *application stacks* |
| **AWS Batch** | Plans, schedules, and runs hundreds of thousands of batch jobs. | *batch jobs*, *simulations*, *pairs with Spot* |
| **EC2 Image Builder** | Automates creation, testing & management of custom AMIs. | *custom EC2 images* |

---

## 2. Storage, Backup & Data Transfer

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon S3** | Unlimited, highly durable (**11 nines**) object storage. | *static content*, *public URL*, *logs*, *cheapest* |
| **S3 Classes** | Tiered storage from hot to cold archive. | **Intelligent-Tiering** (unknown pattern) · **Glacier Instant** (ms) · **Flexible** (<12h) · **Deep Archive** (12–48h) |
| **Amazon EBS** | Persistent block storage attached to **one EC2 instance**. | *virtual hard disk*, *snapshots*, *encrypt with KMS* |
| **EC2 Instance Store** | Ephemeral local block storage (**lost on stop/terminate**). | *temporary storage*, *deleted when stopped* |
| **Amazon EFS** | Shared managed Linux file system (NFS) across **multiple EC2s**. | *shared file access*, *multiple EC2 instances* |
| **Amazon FSx** | Fully managed third-party file systems. | **Windows File Server** (SMB/AD) · **Lustre** (HPC) |
| **AWS Storage Gateway** | Hybrid local cache connecting on-prem to cloud storage. | **S3 File** (NFS) · **FSx File** (Windows) · **Tape** (backup) · **Volume** |
| **AWS DataSync** | Fast **online** data transfer with encryption & validation. | *move data online*, *between AWS storage services* |
| **AWS Snowball Edge** | Portable offline device (**10 free days**, ingress to S3 free). | *intermittent/no internet*, *edge processing*, *TB–PB offline* |
| **AWS Snowmobile** | Exabyte-scale data transfer truck *(legacy)*. | *50–75+ petabytes offline* |
| **AWS Backup** | Centralized policy-driven backup across AWS services. | *central backup policy* |

---

## 3. Databases

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon RDS** | Managed relational DB (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server). | *OLTP*, **Multi-AZ** = HA failover · **Read Replica** = read scaling |
| **Amazon Aurora** | AWS cloud-native relational DB (MySQL/PostgreSQL compatible). | *high-performance managed relational*, **Serverless** = infrequent use |
| **Amazon DynamoDB** | Serverless **NoSQL** key-value/document database. | *sub-millisecond latency*, *auto-scale throughput*, *unstructured* |
| **Amazon ElastiCache** | In-memory caching (Redis / Memcached). | *speed up reads*, *microsecond latency* |
| **Amazon Redshift** | Petabyte-scale cloud **data warehouse** (OLAP). | *analytics warehouse*, **Serverless** = no infra management |
| **Amazon Neptune** | Managed **graph** database. | *relationships*, *fraud detection* |
| **Amazon Timestream** | Managed **time-series** database. | *trillions of events/day*, *IoT telemetry* |
| **Amazon DocumentDB** | MongoDB-compatible **document** database. | *JSON / MongoDB* |

---

## 4. Networking & Content Delivery

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon VPC** | Logically isolated virtual network in AWS. | *subnets*, *route tables*, *isolated network* |
| **Internet Gateway (IGW)** | Two-way internet access for **public subnets**. | *connect VPC to internet* |
| **NAT Gateway** | **Outbound-only** internet access for **private subnets**. | *pull updates from private subnet; block inbound* |
| **VPC Flow Logs** | Captures IP traffic logs on VPC network interfaces. | *log inbound/outbound VPC traffic* |
| **VPC Peering** | Private 1-to-1 connection between **two VPCs**. | *connect 2 VPCs* |
| **AWS Transit Gateway** | Central **hub / cloud router** linking many VPCs + on-prem. | *hundreds of VPCs*, *cloud router* |
| **AWS Direct Connect (DX)** | **Dedicated private** fiber line on-prem ↔ AWS. | *consistent low latency*, *ISP/colocation*, *not internet* |
| **AWS Site-to-Site VPN** | Encrypted tunnel over the **public internet**. | *quick encrypted on-prem link* |
| **AWS PrivateLink** | Private access to AWS/partner services without internet. | *private VPC endpoint* |
| **Amazon Route 53** | Highly available & scalable **DNS** service. | *domain name*, *routing policies*, *cross-Region failover* |
| **Amazon CloudFront** | Global **CDN** using edge locations. | *low-latency images/videos/APIs worldwide* |
| **AWS Global Accelerator** | Routes traffic via AWS backbone for fast failover. | *multi-Region failover*, *global network performance* |

---

## 5. Security, Identity & Compliance

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **AWS IAM** *(Free)* | Users, groups, roles, policies, MFA & least privilege. | *root user*, *IAM roles (EC2 → S3)*, *access keys* |
| **IAM Credential Report** | Lists users + password, access key & MFA status. | *audit rotation/MFA status* |
| **IAM Access Analyzer** | Finds resources (S3, roles) **shared externally**. | *shared with another account/public* |
| **IAM Access Advisor** | Shows services **last accessed** by a user (date range). | *unused permissions / last accessed* |
| **AWS STS** | Issues **temporary, limited-privilege credentials**. | *temporary tokens* |
| **IAM Identity Center** | **Workforce SSO** across AWS accounts & SAML 2.0 apps. | *employees*, *central user portal* |
| **Amazon Cognito** | **Customer/app user** auth + social media logins. | *mobile/web app users*, *social IdPs* |
| **AWS Directory Service** | Managed Microsoft Active Directory on AWS. | *managed AD* |
| **AWS Organizations** *(Free)* | Multi-account grouping, **SCPs** & consolidated billing. | *multiple accounts*, *SCPs*, *one bill* |
| **AWS Control Tower** | Automated secure multi-account **landing zone**. | *landing zone*, *guardrails* |
| **AWS Shield** | **DDoS** protection (Standard free; Advanced paid). | *network/transport DDoS* |
| **AWS WAF** | Web firewall blocking **SQLi / XSS** on CloudFront, ALB, API GW. | *SQL injection*, *cross-site scripting* |
| **AWS Firewall Manager** | Central management of WAF, Shield & SGs across accounts. | *multi-account security groups* |
| **Amazon GuardDuty** | ML-based **active threat detection**. | *malicious IPs*, *unusual API calls* |
| **Amazon Inspector** | Automated **vulnerability scanning** (EC2, ECR, Lambda). | *scan vulnerabilities* |
| **Amazon Macie** | Discovers **sensitive data (PII) in S3** via ML. | *sensitive data / IP in S3* |
| **Amazon Detective** | ML-based **root-cause security investigation**. | *investigate security findings* |
| **AWS Security Hub** | **CSPM** dashboard aggregating security alerts. | *aggregate alerts*, *standardized format* |
| **AWS KMS** | Managed **encryption keys** (EBS, S3 SSE-KMS, RDS). | *encrypt EBS*, *managed keys* |
| **AWS CloudHSM** | Dedicated single-tenant **hardware key management**. | *dedicated HSM* |
| **AWS Secrets Manager** | Stores & **auto-rotates** DB credentials/secrets. | *rotate credentials automatically* |
| **SSM Parameter Store** | Cheap/free centralized config values & passwords. | *MOST cost-effective config store* |
| **AWS ACM** | Provisions & renews **SSL/TLS certificates**. | *HTTPS certificates* |
| **AWS Artifact** | On-demand AWS **compliance reports** (SOC/ISO/PCI). | *reports for auditors* |
| **AWS Audit Manager** | Continuously collects audit evidence. | *automate audit evidence* |
| **Security Group / NACL** | **SG** = instance, stateful, allow-only · **NACL** = subnet, stateless, allow/deny. | *instance vs. subnet firewall* |

---

## 6. Monitoring, Management & Hybrid Edge

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **AWS CloudTrail** | Audits **API calls & user activity** (*who did what?*). | *who terminated EC2?*, *API audit* |
| **Amazon CloudWatch** | Real-time **metrics, logs & alarms** (*how is it performing?*). | *CPU alarm*, *billing alarm*, *Auto Scaling trigger* |
| **AWS Config** | Records **configuration history** & compliance drift. | *track config changes*, *auditors* |
| **AWS Trusted Advisor** | Best-practice checks (cost, performance, security, limits, fault tolerance). | *open ports*, *unrotated keys*, *underutilized* |
| **AWS Health Dashboard** | Service outages & account-specific health events. | *AWS service availability* |
| **AWS Systems Manager** | Operational hub (**Session Manager**, **Parameter Store**, patching). | *connect to EC2 without SSH* |
| **AWS Outposts** | AWS hardware installed **inside your data center**. | *data residency*, *on-premises hybrid* |
| **AWS Local Zones** | AWS extension near a large metro city. | *single-digit-ms to metro area* |
| **AWS Wavelength** | AWS compute inside **5G telecom** networks. | *5G / mobile edge latency* |

---

## 7. Analytics & AI/ML

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon Athena** | Serverless **SQL queries directly on S3**. | *query CSV/logs in S3*, *occasional* |
| **AWS Glue** | Serverless **ETL** (discover, transform, integrate data). | *prepare/transform data* |
| **Amazon QuickSight** | Interactive **BI dashboards** & ML insights (*Q* = NLP). | *dashboards*, *visualizations* |
| **Amazon Kinesis** | Real-time streaming data ingestion & processing. | *real-time streams* |
| **Amazon EMR** | Managed big data processing (Hadoop / Spark). | *Hadoop / Spark* |
| **Amazon OpenSearch** | Search and log analytics engine. | *log search* |
| **Amazon SageMaker AI** | Build, train, and deploy custom ML models. | *custom ML*, *covered by Savings Plans* |
| **Amazon Rekognition** | Analyze **images and videos**. | *detect objects/faces* |
| **Amazon Polly / Transcribe** | **Text → speech** / **Speech → text**. | *lifelike voice* / *audio transcription* |
| **Amazon Comprehend** | **NLP** — text classification, sentiment, entities. | *classify books/text* |
| **Amazon Kendra** | Intelligent enterprise **document search**. | *search text in S3 documents* |
| **Amazon Lex** | Conversational **chatbots** (voice & text). | *chatbot* |
| **Amazon Personalize** | Real-time **product recommendations**. | *recommendations* |
| **Textract / Translate** | Extract form text / translate languages. | *scanned PDFs* / *translation* |

---

## 8. Integration, Developer Tools, IaC & Access

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon SQS** | Pull **message queue** for decoupling (**FIFO** option). | *queue*, *FIFO*, *loose coupling* |
| **Amazon SNS** | **Pub/Sub** push notifications (email, SMS, alarms). | *publishers & subscribers*, *CloudWatch alert* |
| **Amazon EventBridge** | Serverless **event bus** routing events. | *event-driven routing* |
| **AWS Step Functions** | Orchestrate multi-step serverless workflows. | *workflow orchestration* |
| **AWS CloudFormation** | **IaC** templates (JSON/YAML) for repeatable stacks. | *reusable templates*, *multi-Region stacks* |
| **AWS CDK** | Define IaC using **programming languages**. | *code-based IaC* |
| **AWS Service Catalog** | Govern approved IaC templates / IT services. | *enforce deployment standards* |
| **CodePipeline / Build / Deploy** | CI/CD orchestration / compile & test / automated deploy. | *automated release pipeline* |
| **AWS X-Ray** | Distributed tracing for apps *(OpenTelemetry for new apps)*. | *request tracing* |
| **Console / CLI / SDK / CloudShell** | GUI / scripts / app code / browser terminal. | *web interface* / *scripts* / *code* / *browser CLI* |
| **AWS Amplify / AppSync** | Full-stack web/mobile hosting / GraphQL APIs. | *frontend hosting* / *GraphQL* |

---

## 9. Migration, End-User, Business & IoT

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **AWS Application Discovery** | Gathers on-prem server specs (IP, MAC, hostname). | *plan migration inventory* |
| **AWS Migration Hub** | Single dashboard to track migration progress. | *track migration* |
| **AWS DMS (+ SCT)** | Migrates databases (**SCT** converts commercial schemas). | *DB migration*, *NoSQL to DynamoDB* |
| **AWS MGN** | Migrates physical/virtual **servers** (Rehost). | *lift-and-shift servers* |
| **Migration Evaluator** | Free data-driven **business case** for migration. | *on-prem vs. AWS business case* |
| **Amazon WorkSpaces** | Managed **virtual desktops**. | *remote employee desktops* |
| **Amazon AppStream 2.0** | Streams heavy desktop apps to lightweight laptops. | *low-cost laptops* |
| **Amazon Connect** | Cloud **contact center** (voice calls & web chat). | *customer service / call center* |
| **Amazon SES** | Bulk **email** sending service. | *transactional/marketing email* |
| **AWS IoT Core / Greengrass** | Connect IoT devices / run local edge compute. | *IoT sensors* |

---

## 10. Billing, Cost & Support

| Service / Tool | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **AWS Pricing Calculator** | **Estimate** monthly cost **before** deploying. | *future estimate*, *pre-deployment* |
| **AWS Cost Explorer** | **Visualize** past spend & forecasts; free EC2 rightsizing. | *spend over time* |
| **AWS Budgets** | Custom **spending limits & threshold alerts**. | *notify when exceeded* |
| **Cost & Usage Report (CUR)** | Most detailed raw billing data (**QuickSight** source). | *granular billing data* |
| **Cost Allocation Tags** | Categorize costs by department, env, or app. | *activate tags to track costs* |
| **Consolidated Billing** | One bill + pooled volume discounts (*Organizations*). | *multiple accounts, one bill* |
| **AWS Compute Optimizer** | ML-based **rightsizing** recommendations. | *low-usage EC2* |
| **Customer Carbon Footprint Tool** | Track & forecast AWS **carbon emissions**. | *sustainability / emissions* |
| **AWS Support Plans** | **Basic** (free) · **Dev** · **Business** (24/7 + full TA) · **Ent. On-Ramp** (pool TAM) · **Enterprise** (designated TAM + Concierge + IEM). | *TAM*, *concierge*, *IEM launch readiness* |
| **re:Post / Marketplace / APN / AMS / ProServe** | Community Q&A / 3rd-party software / consultants / managed ops / AWS experts. | *third-party IDS*, *consultants*, *landing zone ops* |