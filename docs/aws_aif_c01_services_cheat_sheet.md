# AWS Certified AI Practitioner (AIF-C01) — Complete Services Cheat Sheet

> **How to use:** Scan by category, cover the **One-Line Purpose** column, and test yourself using the **Exam Clue Words**. Covers all core AWS AI/ML/GenAI, vector, compute, security, and governance services tested across the official AIF-C01 exam guide and 368-question bank.

---

## 1. Managed GenAI & Foundation Models (Amazon Bedrock)

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon Bedrock** | Serverless managed API to access multiple FMs (Claude, Amazon Nova/Titan, Llama, Mistral, Cohere, AI21, Stability AI). | *build GenAI quickly*, *no infra to manage*, *single API across providers* |
| **Bedrock Converse / ConverseStream** | Unified multi-turn conversation API that standardizes requests across different Bedrock model providers. | *unified API across models*, *portable chat interface* |
| **Knowledge Bases for Amazon Bedrock** | Fully managed **RAG** pipeline: chunks docs, creates embeddings, and retrieves context from a vector DB. | *ground responses in company docs*, *reduce hallucinations without retraining* |
| **Agents for Amazon Bedrock** | Lets an FM plan and execute **multi-step tasks** by calling Lambda functions and internal APIs (“action groups”). | *take actions*, *call internal APIs*, *multi-step workflow automation* |
| **Guardrails for Amazon Bedrock** | Configurable runtime safety policies: denied topics, PII redaction, profanity/content filters, word filters, grounding checks. | *prevent discussing topic X*, *filter toxic output*, *redact PII in responses* |
| **Bedrock Model Evaluation** | Compare candidate FMs using automatic benchmark metrics or human workforce review before choosing one. | *compare models before selecting*, *evaluate custom prompts with humans* |
| **Bedrock Provisioned Throughput** | Reserved model inference capacity (Model Units) for guaranteed throughput or serving custom fine-tuned models. | *steady high-volume traffic*, *host fine-tuned custom Bedrock model* |
| **Bedrock Batch Inference** | Asynchronous, lower-cost inference across large prompt files stored in S3 when immediate answers aren’t needed. | *bulk offline FM prompts*, *process large S3 files asynchronously* |
| **Bedrock Custom Model Import** | Import your own externally fine-tuned compatible model weights to serve through Bedrock’s managed API. | *bring already fine-tuned model weights into Bedrock* |
| **Bedrock Prompt Caching & Model Distillation** | **Prompt Caching** reuses repeated long prompt prefixes to cut cost/latency; **Model Distillation** transfers a large teacher FM’s skill to a smaller, faster student model. | *lower repeated-context latency/cost*, *distill large model into faster smaller FM* |
| **Bedrock AgentCore & Strands Agents** | Managed runtime/tooling and open SDK patterns for deploying and orchestrating production agentic AI workflows. | *agentic AI runtime*, *tool orchestration at scale* |
| **PartyRock (Amazon Bedrock Playground)** | No-code web playground for experimenting with Bedrock FMs, building mini GenAI apps, and testing prompts. | *no-code GenAI sandbox*, *experiment with prompts visually* |

---

## 2. AWS GenAI Assistants & Coding Tools

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon Q Business** | Managed enterprise GenAI assistant grounded in company data sources (wikis, S3, Jira, SharePoint) with permissions. | *internal company Q&A assistant*, *enterprise knowledge chat built on Bedrock* |
| **Amazon Q Developer** | AI coding companion (formerly CodeWhisperer) for code completion, security scans, debugging, and language upgrades. | *IDE code suggestions*, *Java version upgrade*, *code vulnerability scan* |
| **Amazon Q in QuickSight** | Natural-language BI assistant for generating dashboards, executive summaries, and Q&A over business metrics. | *natural-language BI queries*, *summarize dashboards* |
| **Kiro** | Agentic AI IDE and spec-driven development environment for planning, writing, and verifying software tasks. | *spec-driven AI coding*, *agentic IDE* |

---

## 3. SageMaker AI — Data Preparation & Human Review

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon SageMaker AI** | End-to-end managed ML platform for building, training, tuning, deploying, and monitoring custom ML/DL/FM models. | *full ML lifecycle*, *custom algorithms*, *labeled dataset training* |
| **SageMaker Unified Studio / Studio** | Unified web IDE integrating data prep, notebooks, training experiments, registries, and deployments. | *single IDE for ML workflow*, *collaborative notebooks* |
| **SageMaker Data Wrangler** | Visual, low-code tool to import, clean, transform, and detect pre-training bias in tabular/time-series data. | *visual data cleaning*, *transform features before training* |
| **SageMaker Ground Truth / Plus** | Managed data-labeling service using human labelers (plus active learning) or turnkey **Plus** workflows for high accuracy. | *human data annotation*, *reduce labeling mistakes with humans* |
| **SageMaker Feature Store** | Centralized online (low-latency) and offline (training/batch) repository to share and reuse engineered ML features. | *share variables across ML teams*, *avoid training-serving skew* |
| **Amazon A2I (Augmented AI)** | Human-in-the-loop review workflow that routes **low-confidence** live predictions to human reviewers. | *human review when confidence is low*, *human-in-the-loop validation* |

---

## 4. SageMaker AI — Build, Train & Deploy

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **SageMaker Autopilot** | AutoML engine that inspects data, picks algorithms, trains/tunes models, and outputs notebooks + a leaderboard. | *no ML expertise*, *automatically select & tune best model* |
| **SageMaker JumpStart** | Hub of pre-trained open-source FMs (Llama, Mistral, Stable Diffusion) and prebuilt ML solutions deployed inside your VPC. | *deploy open-source FM in VPC*, *one-click prebuilt fraud solution* |
| **SageMaker Canvas** | Visual **no-code** ML workspace for business analysts to build predictive/forecasting models without writing code. | *no coding experience*, *visual demand forecasting by analyst* |
| **SageMaker Studio Lab** | Free, standalone ML learning and prototyping notebook environment with no AWS account required. | *free ML experimentation*, *no AWS billing setup* |
| **SageMaker Built-in Algorithms** | Ready-to-use optimized algorithms (XGBoost, Linear Learner, BlazingText, K-Means) without writing training code. | *traditional tabular ML*, *regression/classification without custom code* |
| **SageMaker Experiments & Debugger** | **Experiments** compares training runs/metrics; **Debugger** monitors jobs *mid-run* for vanishing gradients or overfitting. | *compare training trials*, *catch vanishing gradients during training* |
| **Automatic Model Tuning (HPO) & Distributed Training** | **HPO** searches hyperparameters automatically; **Distributed Training** splits huge models/datasets across GPUs (`HyperPod`). | *auto hyperparameter optimization*, *model too big for one GPU* |
| **Real-Time Inference** | Persistent, auto-scaling endpoint for consistent traffic needing millisecond latency. | *steady interactive traffic*, *minimal latency chatbot/API* |
| **Serverless Inference** | Endpoint with zero server management that scales to zero during idle periods (has cold starts). | *intermittent/unpredictable traffic*, *no idle infra cost* |
| **Batch Transform** | Offline inference over multi-GB archived datasets without keeping a persistent endpoint running. | *gigabytes of archived data*, *daily/weekend bulk scoring* |
| **Asynchronous Inference** | Queue-based inference supporting **large payloads (up to 1 GB)** and **long processing times (up to 1 hr)** with scale-to-zero. | *large video/document payload*, *up to 1 GB / 1 hour*, *near real-time* |
| **Multi-Model Endpoints & SageMaker Neo** | **Multi-Model** hosts many low-traffic models on one endpoint; **Neo** compiles models for edge hardware/devices. | *host dozens of small models cheaply*, *optimize for edge devices* |

---

## 5. SageMaker AI — Monitor, Explain & Govern

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **SageMaker Model Monitor** | Continuously detects **drift after deployment** (data quality, model quality, bias drift, feature attribution drift). | *production model quality degraded over time*, *detect drift* |
| **SageMaker Clarify** | Detects **pre-training & post-training bias** and computes **SHAP feature-importance explainability**. | *detect bias in data/model*, *explain why a model predicted X* |
| **SageMaker Model Registry** | Catalog tracking model versions, lineage, metrics, and **approval gates** before production rollout. | *manage model versions*, *require approval before deployment* |
| **SageMaker Pipelines** | Managed CI/CD orchestration for repeatable end-to-end MLOps workflows (prep → train → evaluate → register). | *automate MLOps CI/CD*, *repeatable ML workflow* |
| **SageMaker Model Cards** | Standardized governance docs capturing a model’s intended use, training details, evaluations, and limitations. | *audit documentation for custom model*, *intended use & limitations* |
| **AWS AI Service Cards** | AWS-published transparency documents explaining intended uses, limitations, and responsible AI design of **AWS AI services**. | *transparency docs for Rekognition/Textract/etc.* *(not custom models)* |

---

## 6. Pre-Built AWS AI Services (Task-Specific APIs)

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon Comprehend** | Managed NLP *understanding* service: sentiment, entities, key phrases, language detection, and PII detection. | *analyze customer feedback sentiment*, *extract entities/PII from text* |
| **Amazon Transcribe** | Automatic speech-to-text (ASR) converting audio/video speech into transcripts with speaker diarization. | *call center audio to text*, *subtitle audio* |
| **Amazon Polly** | Text-to-speech (TTS) converting written text into lifelike spoken audio. | *convert text to natural speech*, *voice narration* |
| **Amazon Translate** | Neural machine translation supporting real-time and batch localization across dozens of languages. | *translate content into multiple languages* |
| **Amazon Rekognition** | Managed computer vision for image/video labeling, face analysis, celebrity recognition, and content moderation. | *detect objects/faces in images*, *moderate inappropriate images* |
| **Amazon Textract** | OCR+ service that extracts text, key-value pairs, tables, and handwriting from scanned PDFs and forms. | *extract tables/fields from scanned invoices/forms* |
| **Amazon Lex** | Conversational NLU/intent bot builder (same engine as Alexa) for classic slot-filling voice/chat flows. | *intent-based call center bot*, *traditional slot-filling bot* |
| **Amazon Personalize** | Real-time recommendation engine trained on your interaction/catalog data (e.g., *Trending-Now*, user-personalization). | *e-commerce product recommendations*, *personalized media feed* |
| **Amazon Forecast** | Managed time-series forecasting service *(note: legacy/closed to new accounts; still tested conceptually)*. | *predict future retail demand/inventory* |
| **Amazon Kendra** | Intelligent enterprise semantic search engine over unstructured silos; frequently acts as a RAG retriever. | *enterprise search across internal silos*, *high-accuracy RAG retriever* |
| **Amazon Fraud Detector** | Fully managed fraud prediction service trained on your historical fraud + AWS patterns. | *detect online payment/account fraud* |
| **AWS HealthScribe** | HIPAA-eligible GenAI service that transcribes clinical consultations and drafts preliminary clinical notes. | *doctor-patient consultation notes*, *clinical speech-to-notes* |

---

## 7. Vector Databases & Retrieval

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **Amazon OpenSearch Service / Serverless** | Search & analytics engine with **k-NN vector search**; default vector store for Bedrock Knowledge Bases. | *k-NN similarity search*, *hybrid keyword + vector search* |
| **Amazon Aurora PostgreSQL (`pgvector`)** | Serverless/managed relational DB extended with **`pgvector`** to store embeddings alongside transactional SQL data. | *store embeddings in existing PostgreSQL/Aurora* |
| **Amazon RDS for PostgreSQL (`pgvector`)** | Managed PostgreSQL supporting `pgvector` similarity queries for smaller/standard relational workloads. | *Postgres vector similarity search* |
| **Amazon Neptune Analytics** | Graph analytics engine with built-in vector indexing combining graph traversals and similarity search. | *knowledge graph + vector search* |
| **Amazon MemoryDB** | Redis-compatible in-memory database supporting ultra-fast vector search for sub-millisecond RAG/caching. | *in-memory vector lookup*, *ultra-low latency embeddings* |
| **Amazon DynamoDB** | Serverless NoSQL key-value/document store used for agent session state, chat history, and metadata. | *store chatbot session state/chat logs* |

---

## 8. AI Compute, Silicon & Infrastructure

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **AWS Trainium (`Trn1` / `Trn2`)** | Purpose-built AWS ML **training** chips delivering high performance-per-watt and lower LLM training cost. | *train LLMs most sustainably*, *lowest training cost/environmental impact* |
| **AWS Inferentia (`Inf1` / `Inf2`)** | Purpose-built AWS ML **inference** accelerators reducing per-prediction cost and latency at scale. | *optimize DL/FM inference cost & energy* |
| **Amazon EC2 `P`-series & `G`-series** | GPU instances: **`P`-series** (`P4d`/`P5`) for heavy DL/LLM training; **`G`-series** (`G5`/`G6`) for graphics & medium inference/tuning. | *GPU training (`P`)*, *graphics/cost-effective GPU inference (`G`)* |
| **Amazon EC2 `C`-series** | Compute-optimized CPU instances for traditional ML or lightweight inference without GPU cost. | *CPU-bound traditional ML/preprocessing* |
| **Managed Spot Training** | Runs SageMaker training jobs on spare EC2 Spot capacity with checkpointing to save up to ~90%. | *reduce training cost*, *checkpointed interruptible training* |

---

## 9. Security, Privacy & Encryption

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **AWS IAM** | Identities, roles, and least-privilege policies — can scope Bedrock permissions down to **specific model ARNs**. | *least privilege*, *restrict employee access to specific FM ARNs* |
| **AWS STS** | Issues short-lived temporary security credentials for federated users or cross-account AI workloads. | *temporary credentials for ML access* |
| **AWS KMS** | Manages customer-managed keys (CMKs) to encrypt S3 training sets, Bedrock custom model artifacts, and logs at rest. | *encrypt custom model artifacts with company key* |
| **AWS PrivateLink (VPC Endpoints)** | Connects VPCs privately to Bedrock/SageMaker over AWS’s backbone with **zero public internet exposure**. | *regulatory rule: no internet traffic*, *private FM access from VPC* |
| **Amazon Macie** | Automatically discovers and alerts on **PII/sensitive data inside Amazon S3 buckets** before training. | *auto-detect PII in S3 datasets with least effort* |
| **Amazon Inspector** | Automated vulnerability scanning for EC2 instances, container images (ECR), and Lambda functions. | *scan ML container/EC2 vulnerabilities* |
| **AWS Secrets Manager** | Securely stores, injects, and rotates API keys and database credentials used by AI agents/pipelines. | *store & rotate DB/third-party API credentials* |

---

## 10. Auditing, Compliance & Observability

| Service | One-Line Purpose | Exam Clue Words |
|---|---|---|
| **AWS CloudTrail** | Records **who called which AWS API** (e.g., `InvokeModel`), from where, and when — including denied access attempts. | *identify unauthorized Bedrock API calls*, *API audit trail* |
| **Amazon CloudWatch** | Collects runtime **metrics, logs, and alarms** (`InvocationLatency`, Guardrail interventions, GPU utilization). | *alert when latency spikes or Guardrail triggers* |
| **Bedrock Model Invocation Logging** | Captures full **input prompts and model outputs** (text/image/embeddings) into S3 or CloudWatch Logs for audit. | *store prompt + response payloads for compliance review* |
| **AWS Config** | Evaluates resource configurations continuously against compliance rules (e.g., bucket encryption, VPC isolation). | *track config drift against compliance rules* |
| **AWS Audit Manager** | Continuously maps AWS usage and logs into audit-ready evidence reports for frameworks (HIPAA, SOC, GDPR). | *automate audit evidence collection* |
| **AWS Artifact** | Self-service portal to download AWS and ISV third-party **compliance certifications and reports**. | *download AWS SOC/ISO/HIPAA reports & ISV notifications* |
| **AWS Trusted Advisor** | Account-level best-practice advisor checking cost, security, fault tolerance, performance, and service quotas. | *account best-practice checks* *(does NOT detect ML bias)* |
