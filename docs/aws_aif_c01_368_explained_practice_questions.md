# AWS Certified AI Practitioner (AIF-C01) — 368 Explained Practice Questions (415 Quiz Items)

> **Three-Source Explained Collection:** 60 Practice Questions + 75 Essential Questions + 233 Final Practice Questions (= 368 numbered source questions, expanded to 415 standalone multiple-choice items with matching subparts split cleanly for quiz compatibility). Each question preserves its answer key, domain, source reference, and option-by-option explanation.

---

## Part 1: Practice Collection — 60 Questions (`Q1–Q60`, Source: `60 Practice Questions Explained`)

### Q1
An e-commerce company wants to predict whether customers will purchase a product using historical browsing and purchase data with labeled purchase outcomes. Which ML approach should it use?
- A. Unsupervised learning
- B. Supervised learning – classification
- C. Reinforcement learning
- D. Supervised learning – regression

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 1 Q01 (Theory PDF: p. 4-5)
**Explanation:**
A — Incorrect: Unsupervised learning finds patterns in unlabeled data; outcomes here are labeled.
B — Correct: Classification predicts a discrete purchase outcome (yes/no) from labeled examples.
C — Incorrect: Reinforcement learning learns actions through rewards, not labeled purchase records.
D — Incorrect: Regression predicts a numerical quantity rather than a yes/no class.

### Q2
A retailer wants to group customers by purchasing behavior without predefined categories or labeled data. Which technique should it use?
- A. Linear regression
- B. Logistic regression
- C. Clustering
- D. Reinforcement learning

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 1 Q02 (Theory PDF: p. 4-5)
**Explanation:**
A — Incorrect: Linear regression predicts a continuous numerical value.
B — Incorrect: Logistic regression is usually supervised classification and needs labeled outcomes.
C — Correct: Clustering groups similar customers without predefined labels.
D — Incorrect: Reinforcement learning learns a policy from rewards, not customer groups.

### Q3
A healthcare organization needs to extract printed text, tables and key-value pairs from scanned documents with minimal development. Which AWS service should it use?
- A. Amazon Rekognition
- B. Amazon Comprehend
- C. Amazon Textract
- D. Amazon Transcribe

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 1 Q04 (Theory PDF: p. 7)
**Explanation:**
A — Incorrect: Rekognition analyzes images and video; it is not specialized for scanned forms and tables.
B — Incorrect: Comprehend analyzes existing text for meaning, sentiment and entities.
C — Correct: Textract extracts printed or handwritten text, tables and form fields from scanned documents.
D — Incorrect: Transcribe converts speech recordings to text, not scanned documents.

### Q4
A model achieves 99% training accuracy but only 65% accuracy on unseen test data. What problem is it experiencing?
- A. Underfitting
- B. Overfitting
- C. Data encryption
- D. Inference latency

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 1 Q05 (Theory PDF: p. 5)
**Explanation:**
A — Incorrect: Underfitting normally produces poor results on both training and test data.
B — Correct: The large train-test accuracy gap indicates memorization and weak generalization: overfitting.
C — Incorrect: Encryption protects data; it does not describe the observed accuracy gap.
D — Incorrect: Inference latency measures response time, not generalization.

### Q5
A manufacturer wants to train a custom image classifier to identify defective products with limited ML expertise. Which service is most appropriate?
- A. Amazon Polly
- B. Amazon Rekognition Custom Labels
- C. Amazon Translate
- D. Amazon Comprehend

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 1 Q06 (Theory PDF: p. 7 | Supplementary concept)
**Explanation:**
A — Incorrect: Polly generates speech from text, not image classifications.
B — Correct: Rekognition Custom Labels trains a custom image analysis model using labeled images with less ML development effort.
C — Incorrect: Translate converts text between languages.
D — Incorrect: Comprehend processes text, not visual defects.

### Q6
An insurance company wants to predict claim amounts using historical customer information, accident details and actual claim amounts. Which technique should it use?
- A. Binary classification
- B. Clustering
- C. Regression
- D. Reinforcement learning

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 2 Q01 (Theory PDF: p. 4-5 | Supplementary concept)
**Explanation:**
A — Incorrect: Binary classification returns one of two categories, not a monetary amount.
B — Incorrect: Clustering groups similar records without predicting a known amount.
C — Correct: Regression predicts continuous numeric targets such as historical insurance claim amounts.
D — Incorrect: Reinforcement learning requires reward-based actions rather than supervised numeric outcomes.

### Q7
A cybersecurity company has unlabeled network traffic and wants to identify unusual activity. Which approach is MOST appropriate?
- A. Supervised classification
- B. Unsupervised anomaly detection
- C. Supervised regression
- D. Transfer learning

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 2 Q02 (Theory PDF: p. 4-5)
**Explanation:**
A — Incorrect: Supervised classification needs labeled examples of normal and suspicious traffic.
B — Correct: Unsupervised anomaly detection identifies unusual patterns in unlabeled traffic.
C — Incorrect: Supervised regression predicts a labeled numerical target, which is not provided.
D — Incorrect: Transfer learning adapts a pre-trained model; no existing model is specified and it does not inherently detect anomalies.

### Q8
A logistics system receives rewards for reducing delivery time and penalties for increasing fuel consumption. Which learning technique should it use?
- A. Supervised learning
- B. Unsupervised learning
- C. Deep clustering
- D. Reinforcement learning

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 2 Q03 (Theory PDF: p. 4)
**Explanation:**
A — Incorrect: Supervised learning learns from input-output labels rather than reward feedback.
B — Incorrect: Unsupervised learning finds structure in unlabeled data, not reward-maximizing actions.
C — Incorrect: Deep clustering groups similar data using learned representations, not reward-based control.
D — Correct: Reinforcement learning learns a policy by receiving rewards and penalties for actions.

### Q9
A department wants to adapt an existing image classification model to a related product category with limited labeled data. Which approach reduces training time?
- A. Transfer learning
- B. Training from scratch
- C. Increasing learning rate indefinitely
- D. Removing pretrained weights

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 2 Q04 (Theory PDF: p. 9-10 | Supplementary concept)
**Explanation:**
A — Correct: Transfer learning reuses learned representations or weights from an existing model, reducing training effort on related tasks.
B — Incorrect: Training from scratch discards prior knowledge and generally needs more data and compute.
C — Incorrect: Increasing learning rate indefinitely can destabilize training rather than accelerate useful adaptation.
D — Incorrect: Removing pretrained weights loses the knowledge that makes adaptation efficient.

### Q10
A company wants to classify customer reviews as positive, negative, neutral or mixed without developing a custom NLP model. Which service should it use?
- A. Amazon Textract
- B. Amazon Comprehend
- C. Amazon Polly
- D. Amazon Rekognition

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 2 Q27 (Theory PDF: p. 6-7)
**Explanation:**
A — Incorrect: Textract extracts text and structured fields from documents; it does not classify text sentiment.
B — Correct: Comprehend provides managed NLP sentiment analysis, including positive, negative, neutral and mixed labels.
C — Incorrect: Polly converts written text to speech, not sentiment categories.
D — Incorrect: Rekognition analyzes images and videos, not customer review text sentiment.

### Q11
A company wants to convert recorded customer service calls into text and then determine sentiment. Which services should it use?
- A. Amazon Polly and Amazon Rekognition
- B. Amazon Textract and Amazon Translate
- C. Amazon Lex and Amazon Polly
- D. Amazon Transcribe and Amazon Comprehend

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 60 Questions Explained · Set 2 Q28 (Theory PDF: p. 6-7)
**Explanation:**
A — Incorrect: Polly generates speech and Rekognition analyzes images; neither performs the required transcription-plus-sentiment pipeline.
B — Incorrect: Textract extracts document text and Translate changes language; neither is the appropriate audio transcription and sentiment pair.
C — Incorrect: Lex builds chatbots and Polly produces speech; neither supplies the full pipeline.
D — Correct: Transcribe converts the call audio into text; Comprehend analyzes the resulting text for sentiment.

### Q12
A language model generates convincing but factually incorrect answers. What is this behavior called?
- A. Tokenization
- B. Embedding
- C. Hallucination
- D. Model distillation

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 1 Q08 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: Tokenization splits input into model-processable units.
B — Incorrect: An embedding is a numerical representation of semantic meaning.
C — Correct: Hallucination describes plausible but fabricated or factually incorrect output.
D — Incorrect: Distillation transfers knowledge from a larger teacher to a smaller student model; it is not fabricated output.

### Q13
A legal organization wants less creative and more consistent document summaries. Which inference adjustment is most appropriate?
- A. Increase temperature
- B. Decrease temperature
- C. Increase maximum output tokens
- D. Increase context window

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 1 Q09 (Theory PDF: p. 11)
**Explanation:**
A — Incorrect: Increasing temperature generally makes sampling more varied.
B — Correct: Lower temperature reduces randomness and usually improves consistency; it does not guarantee factual correctness.
C — Incorrect: Maximum output tokens limit answer length, not sampling randomness.
D — Incorrect: The context window controls how much input and output can fit, not creativity.

### Q14
A company wants semantic search based on meaning rather than exact keywords. Which capability should it use?
- A. Embeddings
- B. Image segmentation
- C. Speech synthesis
- D. Reinforcement learning

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 1 Q10 (Theory PDF: p. 9)
**Explanation:**
A — Correct: Embeddings represent semantic meaning as vectors, enabling similarity search beyond exact words.
B — Incorrect: Image segmentation divides images into regions or objects.
C — Incorrect: Speech synthesis converts text to spoken audio.
D — Incorrect: Reinforcement learning optimizes actions using rewards rather than encoding text meaning.

### Q15
A media company wants to generate product images from natural language without training a model from scratch. Which solution should it use?
- A. Text-to-image foundation model through Amazon Bedrock
- B. Amazon Transcribe
- C. Amazon Comprehend sentiment analysis
- D. Amazon Textract

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 1 Q13 (Theory PDF: p. 9, 16)
**Explanation:**
A — Correct: A text-to-image foundation model in Bedrock generates images from prompts without training from scratch.
B — Incorrect: Transcribe turns audio into text.
C — Incorrect: Comprehend sentiment analysis labels the emotional tone of text.
D — Incorrect: Textract extracts document content rather than creating product images.

### Q16
An internal chatbot must answer questions using frequently updated HR policies without retraining its foundation model after every update. Which approach should it use?
- A. Train from scratch
- B. Retrieval-Augmented Generation (RAG)
- C. Increase temperature
- D. Unsupervised learning

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 1 Q14 (Theory PDF: p. 10-11)
**Explanation:**
A — Incorrect: Training from scratch is expensive and unnecessary for frequently updated policies.
B — Correct: RAG retrieves current HR documents at query time and supplies them as context without changing model weights.
C — Incorrect: Higher temperature increases randomness; it does not add current HR information.
D — Incorrect: Unsupervised learning discovers patterns; it does not provide current policy documents at inference.

### Q17
A prompt includes three examples of customer feedback labeled Positive, Negative and Neutral before asking the model to classify new feedback. Which technique is this?
- A. Zero-shot prompting
- B. Few-shot prompting
- C. Fine-tuning
- D. Reinforcement learning

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 1 Q17 (Theory PDF: p. 10)
**Explanation:**
A — Incorrect: Zero-shot prompting provides instructions without examples.
B — Correct: Few-shot prompting includes several labeled examples directly in the prompt.
C — Incorrect: Fine-tuning updates model parameters using training data; examples here are only prompt context.
D — Incorrect: Reinforcement learning trains with reward signals, which are absent here.

### Q18
A financial company has thousands of example reports and wants a model to consistently adopt its specialized writing style and format. Prompt engineering alone is insufficient. Which approach is most appropriate?
- A. Increase temperature
- B. Fine-tune the foundation model
- C. Remove training examples
- D. Increase maximum output tokens

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 1 Q18 (Theory PDF: p. 10-11)
**Explanation:**
A — Incorrect: Higher temperature changes randomness rather than teaching a specialized format.
B — Correct: Fine-tuning uses the example reports to adapt model weights to the desired style and format.
C — Incorrect: Removing examples reduces available learning evidence and does not adapt the model.
D — Incorrect: Increasing output tokens only permits longer answers; it does not teach a writing style.

### Q19
A RAG application needs to store document embeddings and retrieve semantically similar chunks. Which solution is most appropriate?
- A. Amazon OpenSearch Service with vector search
- B. Amazon SNS
- C. Amazon Route 53
- D. AWS CloudFormation

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 1 Q19 (Theory PDF: p. 9, 16)
**Explanation:**
A — Correct: OpenSearch vector search stores embeddings and finds semantically close chunks using similarity search.
B — Incorrect: SNS publishes notifications and messages; it is not a vector index.
C — Incorrect: Route 53 is a DNS service, not a semantic search engine.
D — Incorrect: CloudFormation provisions infrastructure rather than storing or searching embeddings.

### Q20
A company wants pretrained models for summarization, question answering, translation and content generation. Which model type should it use?
- A. Foundation model
- B. Linear regression
- C. K-Means clustering
- D. Decision tree

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 2 Q19 (Theory PDF: p. 9)
**Explanation:**
A — Correct: Foundation models are broadly pretrained and adaptable to many language and generation tasks.
B — Incorrect: Linear regression predicts numerical values, not general language tasks.
C — Incorrect: K-means groups similar records and does not generate text.
D — Incorrect: Decision trees handle structured prediction tasks, not broad language generation.

### Q21
A healthcare organization wants answers based on medical guidelines updated weekly without retraining its foundation model. Which solution is MOST appropriate?
- A. Fine-tune every week
- B. Increase temperature
- C. Train from scratch
- D. RAG with Amazon Bedrock Knowledge Bases

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 2 Q21 (Theory PDF: p. 10-11, 16)
**Explanation:**
A — Incorrect: Weekly fine-tuning repeatedly changes weights and increases training cost; it is unnecessary for fresh facts.
B — Incorrect: Higher temperature affects sampling randomness, not access to updated guidelines.
C — Incorrect: Training from scratch is excessive and does not automatically ensure weekly freshness.
D — Correct: RAG with Bedrock Knowledge Bases retrieves current guideline content without model retraining.

### Q22
A legal company wants standardized summaries with reduced randomness and creativity. Which inference parameter should it modify?
- A. Increase temperature
- B. Decrease temperature
- C. Increase embedding dimension
- D. Increase training batch size

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 2 Q22 (Theory PDF: p. 11)
**Explanation:**
A — Incorrect: Higher temperature usually increases creativity and variability.
B — Correct: Lower temperature typically makes summaries more focused and consistent.
C — Incorrect: Embedding dimension determines vector representation size, not generation randomness.
D — Incorrect: Training batch size affects training, not the inference sampling parameter.

### Q23
A semantic search application must convert text into numerical vectors representing meaning. Which model type should it use?
- A. Image generation model
- B. Speech synthesis model
- C. Embedding model
- D. Object detection model

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 2 Q23 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: Image generation models create images rather than semantic text vectors.
B — Incorrect: Speech synthesis models convert text to audio.
C — Correct: Embedding models map text into numerical vectors that encode meaning for similarity search.
D — Incorrect: Object detection models identify and locate objects in images, not encode text meaning.

### Q24
A company has thousands of input-output examples and wants specialized terminology and writing style after prompt engineering proved insufficient. Which approach should it use?
- A. Fine-tuning
- B. Increasing temperature
- C. Reducing context window
- D. Clustering training documents

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 60 Questions Explained · Set 2 Q24 (Theory PDF: p. 10-11)
**Explanation:**
A — Correct: Fine-tuning adapts a pre-trained model using input-output examples, teaching specialized terminology and style.
B — Incorrect: Increasing temperature changes sampling diversity without teaching domain style.
C — Incorrect: Reducing context window limits available input context, not model learning.
D — Incorrect: Clustering documents groups similar content without updating the language model for the target style.

### Q25
A bank wants to minimize missed fraudulent transactions. Which evaluation metric should it prioritize?
- A. Precision
- B. Recall
- C. Mean squared error
- D. R-squared

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 1 Q03 (Theory PDF: p. 18)
**Explanation:**
A — Incorrect: Precision measures the reliability of flagged fraud; it addresses false alarms.
B — Correct: Recall measures how many actual fraud cases are caught, so it targets missed fraud (false negatives).
C — Incorrect: MSE measures squared numerical prediction error, not missed positive cases.
D — Incorrect: R-squared measures regression fit, not fraud detection sensitivity.

### Q26
A marketing company wants to generate promotional content using multiple foundation models without managing infrastructure. Which service should it use?
- A. Amazon EC2
- B. Amazon Bedrock
- C. Amazon Textract
- D. Amazon Redshift

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 1 Q07 (Theory PDF: p. 13, 16)
**Explanation:**
A — Incorrect: EC2 requires managing compute and the model deployment stack.
B — Correct: Bedrock supplies foundation models from multiple providers through a managed API.
C — Incorrect: Textract extracts document content; it is not a general content generator.
D — Incorrect: Redshift is a data warehouse, not a managed foundation-model platform.

### Q27
A development team wants an AWS AI coding assistant to generate and explain code inside its IDE. Which service should it use?
- A. Amazon Q Business
- B. Amazon Q Developer
- C. Amazon Comprehend
- D. Amazon Lex

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 1 Q11 (Theory PDF: p. 17)
**Explanation:**
A — Incorrect: Q Business answers enterprise-data questions; it is not the dedicated coding assistant.
B — Correct: Q Developer supports code generation, explanations and IDE-based developer workflows.
C — Incorrect: Comprehend provides text analytics, not code assistance.
D — Incorrect: Lex builds conversational interfaces, not developer coding tools.

### Q28
A company must select a foundation model that meets strict quality, cost and response-time requirements. Which factors should it evaluate? (Select TWO.)
- A. Model inference latency
- B. Location of the model developer’s office
- C. Model output quality and inference cost
- D. Number of IAM users
- E. Number of S3 buckets

**Answer: AC**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 1 Q12 (Theory PDF: p. 16, 19)
**Explanation:**
A — Correct: Latency directly measures response time and is important for the strict performance requirement.
B — Incorrect: The developer's office location does not measure model suitability.
C — Correct: Output quality and inference cost address the accuracy and budget constraints.
D — Incorrect: IAM user count is an access-management detail, not a model quality measure.
E — Incorrect: S3 bucket count does not determine model response quality, cost or speed.

### Q29
A Bedrock application must retrieve relevant information from S3 documents with minimal development. Which feature should it use?
- A. Amazon Bedrock Knowledge Bases
- B. Amazon Bedrock Guardrails
- C. Amazon CloudWatch
- D. Amazon Inspector

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 1 Q15 (Theory PDF: p. 16)
**Explanation:**
A — Correct: Bedrock Knowledge Bases manages chunking, embeddings and retrieval from supported sources such as S3.
B — Incorrect: Guardrails filters unsafe or prohibited content; it is not the retrieval pipeline.
C — Incorrect: CloudWatch monitors metrics and logs, not document retrieval.
D — Incorrect: Inspector scans supported workloads for vulnerabilities rather than retrieving relevant documents.

### Q30
A travel assistant must check availability, retrieve bookings and call external APIs to complete reservations. Which Bedrock capability should it use?
- A. Knowledge Bases
- B. Agents
- C. Guardrails
- D. Model Evaluation

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 1 Q16 (Theory PDF: p. 16)
**Explanation:**
A — Incorrect: Knowledge Bases retrieves information but does not by itself execute booking APIs.
B — Correct: Agents orchestrate multi-step tasks and invoke backend APIs or Lambda actions.
C — Incorrect: Guardrails enforce content and safety policies, not bookings.
D — Incorrect: Model Evaluation compares model output quality, not task execution.

### Q31
A production Bedrock application has high, predictable demand and requires dedicated model throughput. Which inference option should it evaluate for a supported model?
- A. On-Demand inference
- B. Provisioned Throughput
- C. EC2 Spot Instances
- D. S3 Intelligent-Tiering

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 1 Q20 (Theory PDF: p. 16)
**Explanation:**
A — Incorrect: On-demand is pay-as-you-go and does not reserve dedicated model throughput.
B — Correct: Provisioned Throughput reserves model capacity for predictable, high-volume demand on a supported model.
C — Incorrect: EC2 Spot Instances are interruptible compute capacity, not a Bedrock throughput option.
D — Incorrect: S3 Intelligent-Tiering optimizes object storage costs, not model inference capacity.

### Q32
A company wants to compare foundation models for response accuracy, relevance and overall quality before deployment. Which feature should it use?
- A. Amazon Bedrock Model Evaluation
- B. AWS CloudTrail
- C. Amazon Macie
- D. AWS Config

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 1 Q21 (Theory PDF: p. 16, 18-19)
**Explanation:**
A — Correct: Bedrock Model Evaluation supports automatic and human evaluation to compare foundation model quality before deployment.
B — Incorrect: CloudTrail records API activity, not answer quality.
C — Incorrect: Macie discovers sensitive data in S3 rather than benchmarking model responses.
D — Incorrect: AWS Config tracks resource configuration and compliance, not language-model quality.

### Q33
A hospital wants to minimize cancer patients incorrectly classified as healthy. Which metric should it prioritize?
- A. Precision
- B. Recall
- C. Mean absolute error
- D. R-squared

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q05 (Theory PDF: p. 18)
**Explanation:**
A — Incorrect: Precision measures how many predicted cancer cases are actual cases; it prioritizes fewer false alarms.
B — Correct: Recall measures how many actual cancer cases are detected, minimizing missed diagnoses (false negatives).
C — Incorrect: MAE measures numeric prediction error, not disease-detection sensitivity.
D — Incorrect: R-squared measures regression fit, not missed cancer cases.

### Q34
An email provider wants to minimize legitimate emails incorrectly classified as spam. Which metric should it prioritize for the spam class?
- A. Recall
- B. Mean squared error
- C. Precision
- D. Training loss

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q06 (Theory PDF: p. 18)
**Explanation:**
A — Incorrect: Recall for spam targets missed spam; it does not directly target legitimate emails being flagged.
B — Incorrect: MSE measures squared numerical errors, not the reliability of a spam label.
C — Correct: Precision for spam measures the fraction of flagged messages that truly are spam, addressing false positives.
D — Incorrect: Training loss measures the optimization objective and does not directly quantify false spam alarms.

### Q35
Only 1% of transactions are fraudulent. Predicting every transaction as legitimate achieves 99% accuracy. Which metric balances fraud detection and reliability of fraud predictions?
- A. Accuracy
- B. R-squared
- C. Mean absolute error
- D. F1-score

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q07 (Theory PDF: p. 18)
**Explanation:**
A — Incorrect: Accuracy is misleading here because the majority class accounts for 99% of transactions.
B — Incorrect: R-squared is a regression metric.
C — Incorrect: MAE is a numerical error metric, not a measure of positive-class detection.
D — Correct: F1 is the harmonic mean of precision and recall, balancing missed fraud and false fraud alerts on imbalanced data.

### Q36
A fraud model has TP=80, FN=20, FP=40 and TN=860. What is its precision?
- A. 80%
- B. 66.67%
- C. 90%
- D. 95.56%

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q08 (Theory PDF: p. 18 | Worked calculation)
**Explanation:**
A — Incorrect: 80% is recall: 80/(80+20).
B — Correct: Precision = TP/(TP+FP) = 80/(80+40) = 66.67%.
C — Incorrect: 90% is not the precision obtained from the given counts.
D — Incorrect: 95.56% does not follow from the precision formula; true negatives are not in its denominator.

### Q37
A disease detection model has TP=90, FP=30, FN=10 and TN=870. What is its recall?
- A. 75%
- B. 96%
- C. 90%
- D. 85%

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q09 (Theory PDF: p. 18 | Worked calculation)
**Explanation:**
A — Incorrect: 75% is precision: 90/(90+30).
B — Incorrect: 96% is accuracy: (90+870)/1000.
C — Correct: Recall = TP/(TP+FN) = 90/(90+10) = 90%.
D — Incorrect: 85% is not the recall obtained from the given counts.

### Q38
A fraud model uses a probability threshold of 0.80. The company wants to detect more fraudulent transactions even if false alarms increase. What should it do?
- A. Decrease the classification threshold
- B. Increase the classification threshold
- C. Remove the positive class
- D. Replace classification with linear regression

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q10 (Theory PDF: p. 18 | Supplementary concept)
**Explanation:**
A — Correct: Lowering the threshold flags more cases as fraud, usually increasing recall at the expense of more false positives.
B — Incorrect: Raising the threshold makes positive predictions harder, potentially missing more fraud.
C — Incorrect: Removing the positive class prevents meaningful fraud detection.
D — Incorrect: Linear regression is not the required binary classification solution.

### Q39
A data science team needs an integrated environment for Python-based data preparation, model training, experimentation and deployment. Which AWS capability should it use?
- A. Amazon Bedrock Guardrails
- B. Amazon Comprehend
- C. Amazon SageMaker Studio
- D. Amazon Rekognition

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q11 (Theory PDF: p. 13-14)
**Explanation:**
A — Incorrect: Guardrails filters generative AI inputs and outputs, not Python-based ML development.
B — Incorrect: Comprehend is a managed NLP service, not a full ML IDE.
C — Correct: SageMaker Studio provides an integrated environment for development, experimentation, training and deployment.
D — Incorrect: Rekognition is a specialized image/video analysis service, not a general ML workbench.

### Q40
Business analysts with limited programming experience want to build a customer churn model using a visual no-code interface. Which capability should they use?
- A. SageMaker Clarify
- B. SageMaker Canvas
- C. SageMaker Model Monitor
- D. SageMaker Ground Truth

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q12 (Theory PDF: p. 14 | Supplementary concept)
**Explanation:**
A — Incorrect: Clarify detects bias and explains predictions; it does not supply the no-code model-building interface.
B — Correct: SageMaker Canvas is a visual no-code ML tool for analysts who want to build models and generate predictions.
C — Incorrect: Model Monitor detects production drift after deployment.
D — Incorrect: Ground Truth labels data for training, not no-code model creation.

### Q41
An autonomous vehicle company needs labeled images with pedestrians, vehicles and traffic signs for object detection training. Which capability should it use?
- A. SageMaker Model Registry
- B. SageMaker JumpStart
- C. SageMaker Pipelines
- D. SageMaker Ground Truth

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q13 (Theory PDF: p. 13)
**Explanation:**
A — Incorrect: Model Registry manages model versions and approvals, not image annotations.
B — Incorrect: JumpStart provides pre-trained models and solution templates rather than labeling this dataset.
C — Incorrect: Pipelines automates ML workflow steps, not human annotation itself.
D — Correct: Ground Truth supports data labeling for object detection, including annotation of vehicles, pedestrians and signs.

### Q42
A bank wants to detect changes in production data characteristics that could reduce credit risk model performance. Which capability should it use?
- A. SageMaker Model Monitor
- B. SageMaker Ground Truth
- C. SageMaker Canvas
- D. SageMaker JumpStart

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q14 (Theory PDF: p. 15-16)
**Explanation:**
A — Correct: Model Monitor detects production data and model-quality drift that may degrade predictions.
B — Incorrect: Ground Truth labels training examples, not ongoing production drift.
C — Incorrect: Canvas provides a no-code model-building interface.
D — Incorrect: JumpStart helps access pre-trained models, not continuously monitor changes in production data.

### Q43
A data science team wants to quickly experiment with pretrained foundation models and ML solutions without training from scratch. Which capability should it use?
- A. SageMaker Model Monitor
- B. SageMaker JumpStart
- C. SageMaker Ground Truth
- D. AWS CloudTrail

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q16 (Theory PDF: p. 14)
**Explanation:**
A — Incorrect: Model Monitor detects changes after deployment, not pre-trained model discovery.
B — Correct: JumpStart provides ready-to-use models and ML solutions for rapid experimentation and adaptation.
C — Incorrect: Ground Truth is a labeling service rather than a pre-trained model hub.
D — Incorrect: CloudTrail records API activity, not model experimentation.

### Q44
An organization retrains models monthly and wants to automate preprocessing, training, evaluation and registration. Which capability is MOST appropriate?
- A. SageMaker Canvas
- B. SageMaker Clarify
- C. SageMaker Feature Store
- D. SageMaker Pipelines

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q17 (Theory PDF: p. 15)
**Explanation:**
A — Incorrect: Canvas enables visual model building but is not the primary end-to-end workflow orchestrator.
B — Incorrect: Clarify analyzes bias and explainability, not entire retraining workflows.
C — Incorrect: Feature Store shares reusable features, not training and registration orchestration.
D — Correct: Pipelines coordinates preprocessing, training, evaluation and registration in repeatable ML workflows.

### Q45
A retailer needs offline demand predictions for 10 million products every night without maintaining a continuously running endpoint. Which inference option should it use?
- A. Real-time inference
- B. Batch Transform
- C. Continuously running real-time endpoint
- D. SageMaker Ground Truth

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q18 (Theory PDF: p. 15)
**Explanation:**
A — Incorrect: Real-time inference is designed for immediate responses and typically uses a deployed endpoint.
B — Correct: Batch Transform processes large offline datasets on demand without a persistent endpoint.
C — Incorrect: A continuously running endpoint wastes capacity for this nightly offline job.
D — Incorrect: Ground Truth is used for annotation rather than generating batch predictions.

### Q46
A company wants foundation models from different providers without provisioning GPUs or managing inference servers. Which AWS service should it use?
- A. Amazon EC2
- B. SageMaker Ground Truth
- C. Amazon Bedrock
- D. Amazon EMR

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q20 (Theory PDF: p. 13, 16)
**Explanation:**
A — Incorrect: EC2 requires provisioning and managing compute for the inference stack.
B — Incorrect: Ground Truth labels training data, not managed access to foundation models.
C — Correct: Bedrock provides managed access to models from multiple providers without provisioning GPUs.
D — Incorrect: EMR is a managed big-data processing service, not a managed multi-provider FM API.

### Q47
A customer service chatbot must retrieve orders, initiate refunds and interact with backend APIs. Which Bedrock capability should it use?
- A. Bedrock Guardrails
- B. Bedrock Model Evaluation
- C. Bedrock Knowledge Bases only
- D. Bedrock Agents

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q25 (Theory PDF: p. 16)
**Explanation:**
A — Incorrect: Guardrails filters and constrains content but does not initiate refunds.
B — Incorrect: Model Evaluation assesses model quality, not backend transactions.
C — Incorrect: Knowledge Bases alone retrieves information; it cannot by itself orchestrate refund APIs.
D — Correct: Agents orchestrate tasks and call backend systems, enabling order retrieval and refund actions with suitable permissions.

### Q48
A high-volume customer support application requires accurate responses, low latency and low cost. Which TWO factors should be considered?
- A. Model inference latency and throughput
- B. Number of IAM users
- C. Model response quality and inference pricing
- D. Number of S3 buckets
- E. Availability zones in unrelated regions

**Answer: AC**
**Domain:** Applications of Foundation Models
**Source:** 60 Questions Explained · Set 2 Q26 (Theory PDF: p. 16, 19)
**Explanation:**
A — Correct: Latency and throughput measure response speed and capacity for a high-volume service.
B — Incorrect: IAM user count is not a model performance or pricing criterion.
C — Correct: Quality and inference pricing address the accuracy and budget requirements directly.
D — Incorrect: S3 bucket count is unrelated to these model-selection criteria.
E — Incorrect: Availability zones in unrelated regions do not measure model quality, speed or inference price.

### Q49
A recruitment model favors one demographic group over equally qualified candidates from other groups. Which responsible AI principle is violated?
- A. Availability
- B. Fairness
- C. Scalability
- D. Cost optimization

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 60 Questions Explained · Set 1 Q22 (Theory PDF: p. 21)
**Explanation:**
A — Incorrect: Availability concerns whether the service is accessible.
B — Correct: Fairness requires comparable treatment of similarly qualified people across groups; demographic preference violates it.
C — Incorrect: Scalability concerns handling increased workload.
D — Incorrect: Cost optimization concerns expenditure, not discriminatory outcomes.

### Q50
A bank must explain the factors contributing to its ML-based loan decisions. Which capability should it use?
- A. Amazon SageMaker Clarify
- B. Amazon CloudFront
- C. Amazon SageMaker Ground Truth
- D. AWS Shield

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 60 Questions Explained · Set 1 Q23 (Theory PDF: p. 15, 21)
**Explanation:**
A — Correct: SageMaker Clarify identifies bias and provides feature attribution (for example, SHAP) to explain predictions.
B — Incorrect: CloudFront delivers content through a CDN, not model explanations.
C — Incorrect: Ground Truth labels training data, not feature contributions to decisions.
D — Incorrect: Shield protects against DDoS attacks, not model interpretability.

### Q51
A customer-facing chatbot must block harmful content and restrict prohibited topics. Which solution should it use?
- A. Amazon Bedrock Guardrails
- B. Amazon Bedrock Knowledge Bases
- C. Amazon Route 53
- D. AWS Glue Data Catalog

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 60 Questions Explained · Set 1 Q24 (Theory PDF: p. 16, 21)
**Explanation:**
A — Correct: Bedrock Guardrails can filter harmful content and deny specified topics at inference time.
B — Incorrect: Knowledge Bases retrieves grounding information; it is not a content-policy enforcement tool.
C — Incorrect: Route 53 manages DNS.
D — Incorrect: Glue Data Catalog stores metadata about datasets, not chatbot safety policies.

### Q52
A healthcare company deploys AI-generated treatment suggestions for medical professionals. Which practices promote responsible AI? (Select TWO.)
- A. Require qualified professional review
- B. Automatically accept all recommendations
- C. Evaluate accuracy, bias and safety before deployment
- D. Disable monitoring
- E. Remove limitations documentation

**Answer: AC**
**Domain:** Guidelines for Responsible AI
**Source:** 60 Questions Explained · Set 1 Q25 (Theory PDF: p. 19, 21-22)
**Explanation:**
A — Correct: Qualified professional review supplies human oversight for high-impact medical outputs.
B — Incorrect: Automatic acceptance ignores possible hallucinations or unsafe suggestions.
C — Correct: Pre-deployment evaluation tests accuracy, bias and safety before exposing users to risk.
D — Incorrect: Disabling monitoring makes errors and drift harder to detect.
E — Incorrect: Removing limitations documentation reduces transparency and accountability.

### Q53
A compliance team needs standardized documentation of model intended use, training information, evaluation results, risks and limitations. Which capability should it use?
- A. Amazon SageMaker Model Cards
- B. Amazon SageMaker Ground Truth
- C. Amazon Bedrock Agents
- D. AWS Lambda

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 60 Questions Explained · Set 1 Q30 (Theory PDF: p. 15, 21, 25)
**Explanation:**
A — Correct: Model Cards document intended use, training details, evaluation, risks and limitations for governance.
B — Incorrect: Ground Truth produces labeled training datasets, not standardized model documentation.
C — Incorrect: Bedrock Agents coordinate actions and API calls.
D — Incorrect: Lambda executes serverless code, not model documentation.

### Q54
A bank wants to detect potential bias and understand how individual features influence loan predictions. Which capability meets these requirements?
- A. SageMaker Model Registry
- B. SageMaker Pipelines
- C. SageMaker Clarify
- D. SageMaker Ground Truth

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 60 Questions Explained · Set 2 Q15 (Theory PDF: p. 15, 21)
**Explanation:**
A — Incorrect: Model Registry versions and approves models, not bias or feature attribution.
B — Incorrect: Pipelines automates processing and training workflows, not bias explanation itself.
C — Correct: Clarify detects bias and uses feature attribution to explain how inputs influence predictions.
D — Incorrect: Ground Truth creates labeled data, not explanations of model decisions.

### Q55
A Bedrock chatbot must filter harmful content, block prohibited topics and mask sensitive information. Which capability should it use?
- A. Bedrock Guardrails
- B. SageMaker Ground Truth
- C. Bedrock Knowledge Bases
- D. SageMaker JumpStart

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 60 Questions Explained · Set 2 Q29 (Theory PDF: p. 16, 21)
**Explanation:**
A — Correct: Bedrock Guardrails supports harmful-content filters, denied topics and sensitive-information filters.
B — Incorrect: Ground Truth labels training data rather than filtering chatbot outputs at runtime.
C — Incorrect: Knowledge Bases retrieves data for RAG but does not enforce content restrictions.
D — Incorrect: JumpStart offers pretrained models and solution templates, not chatbot policy enforcement.

### Q56
A financial research assistant must minimize unsupported factual claims and ensure high-impact recommendations are reviewed. Which TWO approaches should it implement?
- A. Maximum temperature
- B. Ground responses using verified information through RAG
- C. Automatically execute all recommendations
- D. Human-in-the-loop review
- E. Disable evaluation and monitoring

**Answer: BD**
**Domain:** Guidelines for Responsible AI
**Source:** 60 Questions Explained · Set 2 Q30 (Theory PDF: p. 9-10, 19, 21)
**Explanation:**
A — Incorrect: Maximum temperature encourages greater variability and does not guarantee factual accuracy.
B — Correct: RAG grounds answers in verified retrieved information, reducing unsupported claims.
C — Incorrect: Automatic execution skips oversight and creates risk for high-impact recommendations.
D — Correct: Human-in-the-loop review provides oversight before consequential recommendations are used.
E — Incorrect: Disabling evaluation and monitoring reduces opportunities to catch errors and safety issues.

### Q57
Only authorized employees should be able to invoke foundation models in Amazon Bedrock. Which service controls access?
- A. AWS Identity and Access Management (IAM)
- B. Amazon CloudWatch
- C. Amazon Inspector
- D. AWS Trusted Advisor

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 60 Questions Explained · Set 1 Q26 (Theory PDF: p. 24-25)
**Explanation:**
A — Correct: IAM roles and policies grant only authorized principals permission to invoke specified models.
B — Incorrect: CloudWatch monitors metrics and logs; it is not the primary authorization mechanism.
C — Incorrect: Inspector detects vulnerabilities, not model invocation permissions.
D — Incorrect: Trusted Advisor provides optimization and best-practice recommendations, not access control.

### Q58
A financial institution wants to automatically discover credit card numbers and PII in S3 documents. Which service should it use?
- A. Amazon GuardDuty
- B. Amazon Macie
- C. AWS Shield
- D. Amazon CloudFront

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 60 Questions Explained · Set 1 Q27 (Theory PDF: p. 24 | Supplementary concept)
**Explanation:**
A — Incorrect: GuardDuty detects suspicious activity and threats; it is not specialized for discovering PII in S3 objects.
B — Correct: Macie uses managed sensitive-data discovery to identify PII and credit card data in S3.
C — Incorrect: Shield protects against DDoS attacks, not sensitive-data discovery.
D — Incorrect: CloudFront distributes content; it does not scan S3 documents for PII.

### Q59
A company requires private connectivity from its VPC to Bedrock without sending traffic over the public internet. Which solution should it implement?
- A. Internet gateway
- B. AWS PrivateLink with an interface VPC endpoint
- C. CloudFront distribution
- D. Public NAT gateway

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 60 Questions Explained · Set 1 Q28 (Theory PDF: p. 24)
**Explanation:**
A — Incorrect: An internet gateway enables public internet connectivity, contrary to the requirement.
B — Correct: PrivateLink through an interface VPC endpoint gives private connectivity to supported Bedrock endpoints.
C — Incorrect: CloudFront is a content delivery network, not a private Bedrock service endpoint.
D — Incorrect: A public NAT gateway enables outbound internet access; it is not the required private connection.

### Q60
A company needs an audit trail of supported Bedrock API activity, including the identity and time of operations. Which service should it use?
- A. AWS CloudTrail
- B. Amazon CloudWatch Metrics
- C. Amazon Route 53
- D. AWS Cost Explorer

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 60 Questions Explained · Set 1 Q29 (Theory PDF: p. 24-25)
**Explanation:**
A — Correct: CloudTrail logs supported API calls, including caller identity and event time, subject to configured event coverage.
B — Incorrect: CloudWatch Metrics reports numerical measurements, not the caller identity audit trail.
C — Incorrect: Route 53 provides DNS and routing.
D — Incorrect: Cost Explorer analyzes spending rather than recording who performed an API call.

---

## Part 2: Essential Practice — 75 Source Questions (`Q61–Q160`, Source: `75 Essential Questions Explained`)

### Q61
A retail company wants a chatbot to assist customers with product recommendations and order inquiries. The chatbot must use the product catalog and order history stored in Amazon S3. The company needs a fully managed service that handles natural language understanding, model selection, and conversation flow with minimal setup and maintenance. Which AWS service would be the MOST suitable choice for this use case?
- A. Amazon Transcribe
- B. Amazon Q Business
- C. Amazon Kendra
- D. Amazon Lex

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · G | Q07 (Theory PDF: p. 7,16-17)
**Explanation:**
A — Incorrect: Transcribe converts speech to text, not conversation management.
B — Incorrect: Q Business is a grounded enterprise assistant; the customer-facing intent/flow clue favors Lex.
C — Incorrect: Kendra retrieves enterprise information, not dialogue flow.
D — Correct: Lex manages intents, slots and conversational interactions; backend fulfillment is needed for catalog and order data.
Caution: Lex does not automatically select foundation models or query S3 order records; the stem overstates the minimal setup. Q Business is plausible for enterprise document Q&A.

### Q62
What term refers to a branch of AI that enables systems to learn and make predictions based on data without being explicitly structured?
- A. Machine Learning
- B. Object-oriented programming
- C. Predictive analytics
- D. Natural Language Processing (NLP)

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q03 (Theory PDF: p. 4-5)
**Explanation:**
A — Correct: ML learns patterns and makes predictions from data without hand-coded rules for every outcome.
B — Incorrect: OOP is a software programming paradigm.
C — Incorrect: Predictive analytics is an application of statistical/ML methods, not the general field described.
D — Incorrect: NLP concerns processing human language, a narrower area.

### Q63
A financial company is using an AI model to identify potential loan defaults. To ensure the model works well in production, they must set up processes for capturing real-time data, comparing it with the training set, detecting performance issues, and generating alerts. Which stage of the model development pipeline should the company focus on?
- A. Data Collection
- B. Model Training
- C. Model Monitoring
- D. Model Evaluation

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q04 (Theory PDF: p. 6,15)
**Explanation:**
A — Incorrect: Data collection gathers input data; it does not by itself track live model performance.
B — Incorrect: Training fits model parameters before use.
C — Correct: Monitoring observes production data/performance, detects drift and issues alerts.
D — Incorrect: Evaluation measures quality at a point in time; continuous production checks are monitoring.

### Q64
A financial expert is building a model to predict the future value of a portfolio based on historical performance, asset allocation, and market trends. The prediction model will help in making investment decisions and optimizing the portfolio allocation strategy. Which machine-learning technique should be considered to meet this objective?
- A. Dimensionality reduction
- B. Anomaly detection
- C. Probability density
- D. Linear regression

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q05 (Theory PDF: p. 4-5,22)
**Explanation:**
A — Incorrect: Dimensionality reduction compresses features rather than directly estimating a numeric target.
B — Incorrect: Anomaly detection flags unusual observations.
C — Incorrect: Probability density estimates a distribution, not the direct portfolio-value target.
D — Correct: Linear regression is a supervised method for continuous numerical prediction; it is the best option listed.

### Q65
A healthcare insurance company manually extracts sensitive information from claims forms and accompanying attachments. This manual process has led to significant delays for customers seeking healthcare benefits. To improve customer service and reduce the manual labor involved, the company wants to automate the extraction process to expedite the handling and processing of claims. Which AWS service will help meet the company's objectives?
- A. Amazon Lex
- B. Amazon Comprehend
- C. Amazon Personalize
- D. Amazon Textract

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q06 (Theory PDF: p. 6-7)
**Explanation:**
A — Incorrect: Lex builds conversational interfaces.
B — Incorrect: Comprehend analyzes text after it is available; it is not a scanned-form extractor.
C — Incorrect: Personalize produces recommendations.
D — Correct: Textract extracts text, tables and form fields from documents.

### Q66
A financial company has collected 2 years of daily transaction data stored in an Amazon S3 bucket. To enhance liquidity management, financial planning, and resource allocation, they plan to develop a machine-learning model to forecast transaction volumes for the next 90 days. Which type of algorithm should the company use?
- A. Clustering algorithm
- B. Forecasting algorithm
- C. Object2Vec algorithm
- D. Linear Learner algorithm

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q07 (Theory PDF: p. 6-7)
**Explanation:**
A — Incorrect: Clustering groups similar records, not future time-series values.
B — Correct: Forecasting predicts future values from time-indexed historical data.
C — Incorrect: Object2Vec learns embeddings, not a dedicated forecasting method.
D — Incorrect: Linear Learner can do regression/classification but is less specific for a time-series horizon.

### Q67
An e-commerce company is developing a model using Amazon SageMaker to forecast the probability of a product being returned after purchase. The company owns a labeled dataset containing product categories, prices, customer reviews, and return status stored in an Amazon S3 bucket. What machine learning approach is most appropriate for this task?
- A. Few-shot learning
- B. Unsupervised learning
- C. Transfer learning
- D. Supervised learning

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q08 (Theory PDF: p. 4-5)
**Explanation:**
A — Incorrect: Few-shot learning uses only a few demonstrations; the stem describes a labeled training dataset.
B — Incorrect: Unsupervised learning does not use known return labels.
C — Incorrect: Transfer learning reuses a pretrained model; none is specified.
D — Correct: Supervised learning uses return-status labels to estimate the probability of return.

### Q68
A legal firm has a large collection of scanned legal documents and case files in PDF format. They need a system to automate text extraction, identify key elements like tables and forms, and analyze image content to minimize manual intervention. Which AWS services will most efficiently meet the firm's needs with LEAST operational management? (Select TWO.)
- A. Amazon Rekognition
- B. Amazon Textract
- C. Amazon Comprehend
- D. Amazon Personalize
- E. Amazon Kendra

**Answer: AB**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q09 (Theory PDF: p. 7)
**Explanation:**
A — Correct: Rekognition analyzes image content and detects objects/scenes.
B — Correct: Textract extracts text, tables and forms from scanned pages.
C — Incorrect: Comprehend analyzes extracted text; it does not directly solve image/form extraction.
D — Incorrect: Personalize recommends items.
E — Incorrect: Kendra searches indexed enterprise documents rather than performing the requested extraction and vision tasks.

### Q69
A streaming service wants to analyze its user data to improve content recommendations. The data science team needs to group users with similar viewing habits, identify common patterns in the types of shows watched together, and estimate how users' preferences are spread across different genres. Match each unsupervised learning approach the data science team must consider with its correct objective: To estimate how users' preferences are spread across different genres.
- A. Linear regression
- B. Neural network
- C. Probability density
- D. Decision tree

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q10 / Part 1 of 3 (Theory PDF: p. 4)
**Explanation:**
A — Incorrect: Linear regression predicts continuous targets from labeled examples.
B — Incorrect: A neural network is a model family; it does not name the required objective.
C — Correct: Probability density describes how values/preferences are distributed.
D — Incorrect: Decision trees commonly predict labels or values, not the distribution as stated.
Supplement: probability density and association rule learning need extra study beyond the notes.

### Q70
A streaming service wants to analyze its user data to improve content recommendations. Match the unsupervised learning approach with its correct objective: To identify common patterns in the types of shows watched together.
- A. Logistic regression
- B. Association rule learning
- C. Decision tree
- D. Linear regression

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q10 / Part 2 of 3 (Theory PDF: p. 4)
**Explanation:**
A — Incorrect: Logistic regression predicts class probabilities using labeled data.
B — Correct: Association rules identify co-occurrence patterns such as shows watched together.
C — Incorrect: Decision trees split features for predictions; not the named co-occurrence technique.
D — Incorrect: Linear regression estimates continuous targets.
Supplement: probability density and association rule learning need extra study beyond the notes.

### Q71
A streaming service wants to analyze its user data to improve content recommendations. Match the unsupervised learning approach with its correct objective: To group users with similar viewing habits.
- A. Probability density
- B. Clustering
- C. Dimensionality reduction
- D. Association rule learning

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q10 / Part 3 of 3 (Theory PDF: p. 4)
**Explanation:**
A — Incorrect: Probability density describes distributions, not groups directly.
B — Correct: Clustering groups similar observations without labels.
C — Incorrect: Dimensionality reduction reduces the number of features.
D — Incorrect: Association rules find co-occurrence, not user segments.
Supplement: probability density and association rule learning need extra study beyond the notes.

### Q72
A technology company is working on multiple cutting-edge projects that require various machine learning models to solve distinct challenges. These projects cover areas such as natural language processing, customer behavior prediction, and content creation for marketing. The team must decide which type of machine learning model best fits each specific project. Choose the most appropriate machine learning model type for: Translate patents from English to French, including embedded images like technical diagrams.
- A. Traditional ML model
- B. Generative AI model

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q14 / Part 1 of 4 (Theory PDF: p. 4,9,11)
**Explanation:**
A — Incorrect: Traditional ML can translate text in specialized systems, but the combined multimodal generation cue favors GenAI.
B — Correct: Generative AI can generate translations and work with images in a multimodal system; supported modalities matter.
Note: these are best-fit choices, not absolute capability boundaries.

### Q73
Choose the most appropriate machine learning model type for: Predict customer subscription cancellations for a telecom provider based on historical usage data.
- A. Traditional ML model
- B. Generative AI model

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q14 / Part 2 of 4 (Theory PDF: p. 4-5)
**Explanation:**
A — Correct: Traditional supervised classification predicts churn from historical usage.
B — Incorrect: A generative model is unnecessary for a standard label/probability prediction.
Note: these are best-fit choices, not absolute capability boundaries.

### Q74
Choose the most appropriate machine learning model type for: Create innovative visual designs from text-based advertising briefs.
- A. Generative AI model
- B. Traditional ML model

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q14 / Part 3 of 4 (Theory PDF: p. 9,11)
**Explanation:**
A — Correct: Generative AI creates new visual artifacts from text prompts.
B — Incorrect: Traditional ML typically predicts or classifies rather than creates visual designs.
Note: these are best-fit choices, not absolute capability boundaries.

### Q75
Choose the most appropriate machine learning model type for: Identify the sentiment behind customer feedback and social media posts.
- A. Generative AI model
- B. Traditional ML model

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · M | Q14 / Part 4 of 4 (Theory PDF: p. 4,6)
**Explanation:**
A — Incorrect: Generative models can classify sentiment, but a specialized traditional classifier is sufficient.
B — Correct: Traditional ML/NLP classifies sentiment labels without requiring content generation.
Note: these are best-fit choices, not absolute capability boundaries.

### Q76
A data scientist uses Amazon SageMaker for a machine learning project to classify images of plant species. The datasets need to be securely stored, easily accessible for training, and efficiently managed throughout the project. Which of the following would you use to store and manage your dataset for this machine learning project?
- A. Amazon S3
- B. AWS Snowcone
- C. Amazon EFS
- D. Amazon Fsx

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · S | Q15 (Theory PDF: p. 5-6,24)
**Explanation:**
A — Correct: S3 is durable, scalable object storage commonly used for training datasets.
B — Incorrect: Snowcone supports edge data transfer/compute, not routine centralized training storage.
C — Incorrect: EFS is shared file storage and can be useful, but S3 is the standard fit here.
D — Incorrect: FSx offers managed file systems, not the most straightforward object dataset repository.

### Q77
An insurance company receives many paper-based claim forms from policyholders. These forms contain handwritten and printed information about accidents, medical treatments, and property damage. The company wants to automate the extraction of relevant data from these scanned documents to streamline its claims processing workflow. Which AWS service should you recommend to achieve this goal?
- A. Amazon Rekognition
- B. Amazon Polly
- C. Amazon Comprehend
- D. Amazon Textract

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · F | Q03 (Theory PDF: p. 7)
**Explanation:**
A — Incorrect: Rekognition analyzes images and can detect text but is less suited to document forms.
B — Incorrect: Polly converts text to speech.
C — Incorrect: Comprehend analyzes text semantics, not scanned form structure.
D — Correct: Textract extracts handwriting, printed text and structured fields from scanned documents.

### Q78
A company is building a mobile application that assists visually impaired users. The app must be able to convert printed text from images into spoken language. Users can take pictures of documents, handwritten notes, or product labels, and the app will read the content aloud. The application needs to be accurate, reliable, and efficient. Which AWS services would you recommend for implementing this functionality? (Select TWO.)
- A. Amazon Polly
- B. Amazon Rekognition
- C. Amazon Textract
- D. Amazon Lex
- E. Amazon Comprehend

**Answer: AC**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · F | Q05 (Theory PDF: p. 6-7)
**Explanation:**
A — Correct: Polly synthesizes speech from the extracted text.
B — Incorrect: Rekognition has image text detection, but Textract is designed for documents and handwriting.
C — Correct: Textract extracts text from the input documents/images for speech synthesis.
D — Incorrect: Lex builds chatbots; it is not the direct OCR-to-speech tool.
E — Incorrect: Comprehend analyzes text meaning, not speech synthesis.

### Q79
A development team is building a social media platform that allows users to upload images. They want to ensure that inappropriate content is filtered out. Which Amazon Rekognition API can detect unsafe content in a specified JPEG or PNG format image?
- A. DetectModerationLabels
- B. DetectLabels
- C. DetectFaces
- D. DetectText

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · F | Q06 (Theory PDF: p. 7)
**Explanation:**
A — Correct: DetectModerationLabels identifies inappropriate/unsafe image content categories.
B — Incorrect: DetectLabels identifies general objects/scenes.
C — Incorrect: DetectFaces detects faces and attributes.
D — Incorrect: DetectText extracts text visible in images.
Supplement: exact Rekognition API names are not covered in the new notes.

### Q80
A data scientist is evaluating a machine learning model and notices that it performs well on the training data but poorly on the test data. Which combination of bias and variance is likely causing this issue?
- A. Low bias and low variance.
- B. Increased bias and increased variability
- C. Increased bias and less variance.
- D. Low bias but higher variability.

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 75 Essential · R | Q08 (Theory PDF: p. 5)
**Explanation:**
A — Incorrect: Low bias/low variance normally indicates good generalization.
B — Incorrect: High bias/high variance does not match the classic overfitting symptom as closely.
C — Incorrect: High bias/low variance is typical of underfitting.
D — Correct: Low bias/high variance fits overfitting: good training fit, poor test generalization.

### Q81
An AI specialist is testing a chatbot that uses an embedding model to provide recommendations based on user input. The specialist types "good Japanese restaurants" into the chatbot. What would the embedding model generate?
- A. A summary of the user's preferences based on the input.
- B. A sentiment score indicating how relevant the request is to the context.
- C. A numerical representation of the phrase.
- D. An array of 1s and 0s indicating how relevant the request is to the context

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q02 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: A summary would be generated text, not an embedding.
B — Incorrect: Sentiment scoring classifies tone rather than encoding meaning.
C — Correct: Embeddings are numerical vectors representing the phrase's semantic meaning.
D — Incorrect: Vectors usually contain real-valued components, not binary relevance flags.

### Q82
A company is developing an application for document summarization using a large language model (LLM). They will use embeddings to help the model understand and process information more effectively. Why are embeddings important for the LLM in generating accurate summaries?
- A. They ensure the output words are in their base or root forms.
- B. They break the text into smaller units, such as words or subwords, to assist in translation.
- C. They compress the entire document into a single text file.
- D. They convert textual content into numerical vectors that represent semantic meaning.

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q03 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: Stemming or lemmatization reduces words to roots.
B — Incorrect: Tokenization splits text into units; it is distinct from embedding.
C — Incorrect: File compression reduces storage size, not semantic representation.
D — Correct: Numerical vectors capture semantic relationships that help models represent meaning.

### Q83
A project involves generating product descriptions for an e-commerce website using a dataset of existing product descriptions from the site. Which fine-tuning approach is most appropriate for adapting a pre-trained language model to generate product descriptions similar to those in the dataset?
- A. Domain adaptation fine-tuning
- B. Instruction-based fine-tuning
- C. Unsupervised pre-training
- D. Transfer learning

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q04 (Theory PDF: p. 10-11)
**Explanation:**
A — Correct: Domain adaptation specializes a pretrained model to the product-description domain.
B — Incorrect: Instruction tuning focuses on following instructions; the stated corpus is existing descriptions.
C — Incorrect: Pretraining from raw data is broader; continued pretraining can also be a domain adaptation method.
D — Incorrect: Transfer learning is the umbrella concept, not the most specific option.

### Q84
A travel agency needs to fine-tune a foundation model (FM) to assist customers by providing detailed trip planning advice, handling multi-turn conversations about travel preferences, and making personalized recommendations. Which method will satisfy these requirements?
- A. Zero-shot learning
- B. Domain adaptation fine-tuning
- C. Instruction-based fine-tuning
- D. Few-shot learning

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q05 (Theory PDF: p. 10-11)
**Explanation:**
A — Incorrect: Zero-shot prompting does not update weights.
B — Incorrect: Domain adaptation alone focuses on domain knowledge, not following conversational instructions.
C — Correct: Instruction tuning on example requests and responses improves task-following and dialogue behavior.
D — Incorrect: Few-shot prompting includes examples at inference, not fine-tuning.

### Q85
A company is considering implementing generative AI models to enhance its customer support system. However, the technical team is concerned about the potential disadvantages and limitations of using such models in production. They need to identify the specific challenges that may arise when working with generative AI. What are some common challenges or drawbacks associated with using generative AI models? (Select TWO.)
- A. Hallucination
- B. Fraud detection
- C. Personalization
- D. Low Recall
- E. Knowledge Cutoff

**Answer: AE**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q08 (Theory PDF: p. 9-11)
**Explanation:**
A — Correct: Hallucinations are plausible but false generated claims.
B — Incorrect: Fraud detection is an application, not a generic limitation.
C — Incorrect: Personalization is a capability/benefit.
D — Incorrect: Low recall can occur in a particular task, but is not an inherent GenAI limitation.
E — Correct: Knowledge cutoff can make pretrained knowledge stale; retrieval may help.
Supplement: knowledge cutoff means the training data has a temporal limit.

### Q86
An ML specialist has created a foundation model for a customer support chatbot. The bot's responses are accurate but don't align with the company's formatting. The specialist wants to adjust the responses to match the company's branding without high costs. Which method will fulfill these requirements in the most cost-efficient manner?
- A. Feature engineering
- B. Data preprocessing
- C. Prompt engineering
- D. Hyperparameter tuning

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q09 (Theory PDF: p. 10-11)
**Explanation:**
A — Incorrect: Feature engineering transforms input variables for ML.
B — Incorrect: Preprocessing cleans or transforms data, not response branding.
C — Correct: Prompt instructions and examples can specify format and tone without retraining.
D — Incorrect: Hyperparameter tuning may affect behavior or training, but is not the direct low-cost formatting solution.

### Q87
A company uses a generative AI model to automate content creation for its social media posts. The model has been trained on various topics, including technology, fashion, and travel. Recently, the company decided to expand its business into the fitness industry. Which capability of generative AI will be crucial for the model to adjust its output and generate relevant fitness-related content?
- A. Creativity and exploration
- B. Adaptability
- C. Responsiveness
- D. Scalability

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q11 (Theory PDF: p. 11)
**Explanation:**
A — Incorrect: Creativity concerns novelty, not adapting to a new topic specifically.
B — Correct: Adaptability lets a model apply learned patterns to a new domain.
C — Incorrect: Responsiveness is speed of response.
D — Incorrect: Scalability is the ability to support growing workloads.

### Q88
An e-commerce company is designing a chatbot to assist customers with product inquiries, order status updates, and troubleshooting. Which capability of AI is most relevant for ensuring that the chatbot provides real-time responses to customer queries?
- A. Adaptability
- B. Simplicity
- C. Responsiveness
- D. Data Efficiency

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q12 (Theory PDF: p. 11,19)
**Explanation:**
A — Incorrect: Adaptability means adjusting to new situations.
B — Incorrect: Simplicity means ease of use or design.
C — Correct: Responsiveness means timely interaction; real-time replies are the clue.
D — Incorrect: Data efficiency means achieving useful results with less data.

### Q89
A company is developing a language model to assist with various text-generation tasks. Match the prompt engineering technique to the appropriate description of its application: Use a prompt that includes several examples of the task to guide the model in producing accurate responses.
- A. Zero-shot prompting
- B. Chain-of-thought prompting
- C. Few-shot prompting
- D. Self-refine prompting

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q13 / Part 1 of 3 (Theory PDF: p. 10)
**Explanation:**
A — Incorrect: Zero-shot provides no examples.
B — Incorrect: Chain-of-thought requests a sequence of reasoning steps.
C — Correct: Few-shot includes several examples of the desired task.
D — Incorrect: Self-refine iteratively critiques and revises an output.
Supplement: self-refine is not defined in the new notes.

### Q90
Match the prompt engineering technique to the appropriate description of its application: Use a prompt that breaks down a complex task into smaller, logical steps for the model to follow.
- A. Chain-of-thought prompting
- B. Self-refine prompting
- C. Zero-shot prompting
- D. Few-shot prompting

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q13 / Part 2 of 3 (Theory PDF: p. 10)
**Explanation:**
A — Correct: Chain-of-thought requests step-by-step reasoning.
B — Incorrect: Self-refine revises an existing response using feedback.
C — Incorrect: Zero-shot is defined by no demonstrations, not by decomposition.
D — Incorrect: Few-shot is defined by examples, not explicit reasoning steps.
Supplement: self-refine is not defined in the new notes.

### Q91
Match the prompt engineering technique to the appropriate description of its application: Use a prompt where the model performs a task based only on its general knowledge, without any examples provided.
- A. Chain-of-thought prompting
- B. Zero-shot prompting
- C. Self-refine prompting
- D. Few-shot prompting

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q13 / Part 3 of 3 (Theory PDF: p. 10)
**Explanation:**
A — Incorrect: Chain-of-thought focuses on reasoning steps, not number of examples.
B — Correct: Zero-shot supplies the instruction without demonstrations.
C — Incorrect: Self-refine focuses on iterative revision.
D — Incorrect: Few-shot includes demonstrations.
Supplement: self-refine is not defined in the new notes.

### Q92
A tech company is integrating various generative AI models to enhance its products and services. Select the correct type of generative AI model to meet each requirement: The company needs a model that can generate detailed and contextually accurate technical documentation based on sparse input data.
- A. Stable Diffusion model
- B. Foundation model
- C. Large language model
- D. Multimodal model

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q14 / Part 1 of 4 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: Stable Diffusion generates images rather than technical text.
B — Incorrect: Foundation model is a broader category; an LLM is more specific.
C — Correct: An LLM specializes in text generation, including technical documentation.
D — Incorrect: Multimodal is unnecessary when the stated input/output is text.

### Q93
Select the correct type of generative AI model to meet each requirement: The design team wants to create photorealistic images from abstract concepts described in text, ensuring high fidelity and detail.
- A. Multimodal model
- B. Stable Diffusion model
- C. Large language model
- D. Foundation model

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q14 / Part 2 of 4 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: Multimodal is a broad category and does not specifically identify the image-generation model.
B — Correct: Stable Diffusion is a diffusion model designed for text-to-image generation.
C — Incorrect: An LLM primarily handles language; it is not the specific image generator.
D — Incorrect: Foundation model is too broad compared with the named image model.

### Q94
Select the correct type of generative AI model to meet each requirement: The company requires a model that can simultaneously analyze and generate content involving text, images, and audio for an immersive virtual assistant.
- A. Stable Diffusion model
- B. Multimodal model
- C. Large language model
- D. Foundation model

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q14 / Part 3 of 4 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: Stable Diffusion focuses on image generation.
B — Correct: A multimodal model handles multiple data modalities, such as text, images and audio.
C — Incorrect: An LLM may be multimodal, but the term alone does not establish this capability.
D — Incorrect: Foundation model is the broader umbrella; not every FM handles multiple modalities.

### Q95
Select the correct type of generative AI model to meet each requirement: The company needs a robust and adaptable model that can be fine-tuned for a wide range of tasks, including natural language understanding, image recognition, and predictive analytics.
- A. Foundation model
- B. Stable Diffusion model
- C. Multimodal model
- D. Large language model

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · G | Q14 / Part 4 of 4 (Theory PDF: p. 9-10)
**Explanation:**
A — Correct: Foundation models are broadly pretrained and adaptable to many downstream tasks.
B — Incorrect: Stable Diffusion is specialized for images.
C — Incorrect: Multimodal refers to supported data types, not general transfer to a wide range of tasks.
D — Incorrect: LLMs specialize in language; the question requests the broader category.

### Q96
A retail company wants to improve its customer engagement by providing personalized recommendations to online shoppers. They decide to leverage generative AI to achieve this goal. Which characteristics of a Generative AI system are relevant for creating personalized product recommendations? (Select THREE.)
- A. Adaptability
- B. Scalability
- C. Data efficiency
- D. Responsiveness
- E. Personalization
- F. Simplicity

**Answer: BCE**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · F | Q01 (Theory PDF: p. 11)
**Explanation:**
A — Not selected: Adaptability can help respond to changing preferences, but the supplied key does not prioritize it.
B — Correct: Scalability supports recommendations across many shoppers.
C — Correct: Data efficiency can reduce data needs for useful recommendations.
D — Not selected: Responsiveness matters to real-time recommendations but is not in the supplied key.
E — Correct: Personalization tailors suggestions to each shopper.
F — Not selected: Simplicity can help implementation but is not the core capability tested.
Caution: A and D are also relevant; the prompt does not uniquely identify B, C and E. Retain the bank's key for practice.

### Q97
A company has a recommender system that generates embeddings from customer interaction data to understand product relationships and user preferences. The goal is to enhance the system with semantic search capabilities to retrieve contextually similar product recommendations more efficiently. Which AWS services are best suited for implementing vector search to optimize and scale the recommendation system? (Select THREE.)
- A. Amazon OpenSearch Service
- B. Amazon Redshift
- C. Amazon DocumentDB (with MongoDB compatibility)
- D. Amazon Quicksight
- E. Amazon Neptune ML
- F. Amazon S3

**Answer: ACE**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · F | Q04 (Theory PDF: p. 9,16)
**Explanation:**
A — Correct: OpenSearch supports vector similarity and nearest-neighbor search.
B — Incorrect: Redshift is mainly an analytics warehouse; it is not the intended vector retrieval solution here.
C — Correct: DocumentDB supports vector search on embeddings.
D — Incorrect: QuickSight is a business intelligence visualization tool.
E — Correct: Neptune ML learns graph-based embeddings and supports recommendations; the key uses it for graph relationships.
F — Incorrect: S3 is object storage; generic S3 alone is not the vector search engine intended by this question.
Caution: the notes list Neptune Analytics, not Neptune ML, as a vector-search option. They are distinct. The source key may conflate graph ML and vector retrieval; AWS service capabilities evolve.

### Q98
An organization is developing a conversational AI assistant using a large language model. The organization wants to incorporate human feedback to improve the model's responses and ensure they are appropriate and helpful. Which steps are part of the RLHF (Reinforcement Learning from Human Feedback) approach? (Select TWO.)
- A. Supervised fine-tuning of the regression model
- B. Evaluating the model's performance using perplexity score
- C. Supervised fine-tuning of the language model
- D. Creating a reward model
- E. Unsupervised pre-training of the language model

**Answer: CD**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · F | Q11 (Theory PDF: p. 4,10-11)
**Explanation:**
A — Incorrect: A regression model is not the language model being aligned.
B — Incorrect: Perplexity measures next-token prediction, not human preference alignment.
C — Correct: Supervised fine-tuning on demonstrations creates an initial instruction-following model.
D — Correct: A reward model learns human preferences to score candidate outputs.
E — Incorrect: Unsupervised pretraining is generally a prior stage, not the human-feedback alignment step.
Supplement: typical RLHF sequence: supervised fine-tune, collect preference rankings/train reward model, optimize policy against reward.

### Q99
An AI specialist is in the process of studying the capabilities of foundational models (FMs) to enhance the company's AI-driven solutions. Select the correct task that FMs can perform to match the description: It has the capability to identify objects, scenes, and other elements within images.
- A. High-resolution image creation and editing
- B. Image classification
- C. Visual comprehension
- D. Hugging Face

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · F | Q14 / Part 1 of 3 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: Image creation/editing generates or changes images rather than understanding them.
B — Incorrect: Image classification can identify categories but is narrower than interpreting objects and scenes.
C — Correct: Visual comprehension describes understanding image content broadly.
D — Incorrect: Hugging Face is a model ecosystem, not a task.

### Q100
Select the correct task that FMs can perform to match the description: It can answer natural language questions and even write short scripts or articles in response to prompts.
- A. Language translation
- B. Language processing
- C. Speech to text
- D. Visual comprehension

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · F | Q14 / Part 2 of 3 (Theory PDF: p. 9,11)
**Explanation:**
A — Incorrect: Translation converts between languages, not general question answering or writing.
B — Correct: Language processing covers natural-language questions and text generation.
C — Incorrect: Speech-to-text converts audio to text.
D — Incorrect: Visual comprehension concerns images.

### Q101
Select the correct task that FMs can perform to match the description: It is designed for tasks like transcription and video captioning in various languages.
- A. Language translation
- B. Document extraction
- C. Speech to text
- D. Language processing

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · F | Q14 / Part 3 of 3 (Theory PDF: p. 9)
**Explanation:**
A — Incorrect: Translation changes language, not necessarily speech modality.
B — Incorrect: Document extraction extracts content from documents.
C — Correct: Speech-to-text transcribes spoken audio, including audio for captions.
D — Incorrect: Language processing is a broad category; speech-to-text is the specific match.

### Q102
A team is working with a Large Language Model (LLM) to generate responses for customer support queries. However, it is observed that the model occasionally provides answers that are factually incorrect or nonsensical. What issue is the model experiencing?
- A. Model drift
- B. Underfitting
- C. Hallucination
- D. Data augmentation

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 75 Essential · R | Q15 (Theory PDF: p. 9-11)
**Explanation:**
A — Incorrect: Model drift refers to changes over time in data or performance.
B — Incorrect: Underfitting is failure to learn patterns adequately from training data.
C — Correct: Hallucination is a plausible but incorrect or nonsensical generated response.
D — Incorrect: Data augmentation creates/transforms training examples, not false answers.

### Q103
A machine learning engineer is evaluating the performance of a generative model system used for customer support. The engineer needs to identify key performance metrics and optimize the model for better response accuracy and efficiency. Which business metric would best evaluate the model's performance?
- A. Average response time
- B. AWS Customer Reviews
- C. Customer satisfaction
- D. Conversion rate

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · G | Q01 (Theory PDF: p. 18-19)
**Explanation:**
A — Incorrect: Response time measures operational speed, not satisfaction.
B — Incorrect: AWS Customer Reviews is not a defined metric of this chatbot's users.
C — Correct: Customer satisfaction directly measures whether customers are happy with support.
D — Incorrect: Conversion rate measures sales or other desired actions; it is less direct for support quality.

### Q104
A small e-commerce company wants to use machine learning to improve its churn prediction. However, the company does not have a dedicated data science team and is looking for a low-code or no-code solution to get started with machine learning. Match the company's requirement to the most suitable Amazon SageMaker feature: Start quickly with pre-built solutions and models to accelerate development.
- A. Amazon SageMaker Clarify
- B. Amazon SageMaker Canvas
- C. Amazon SageMaker JumpStart
- D. Amazon SageMaker Studio Lab

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · G | Q10 / Part 1 of 3 (Theory PDF: p. 13-15)
**Explanation:**
A — Incorrect: Clarify evaluates bias and explainability.
B — Incorrect: Canvas is a no-code ML interface, not primarily a prebuilt solution catalog.
C — Correct: JumpStart offers pretrained models and solution templates for fast starts.
D — Incorrect: Studio Lab provides a notebook environment, not a model solution hub.
Supplement: Canvas and Studio Lab are not adequately covered in the 28-page notes.

### Q105
Match the company's requirement to the most suitable Amazon SageMaker feature: Prepare and transform data for machine learning models using an intuitive interface.
- A. Amazon SageMaker Data Wrangler
- B. Amazon SageMaker JumpStart
- C. Amazon SageMaker Canvas
- D. Amazon SageMaker Model Monitor

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · G | Q10 / Part 2 of 3 (Theory PDF: p. 13)
**Explanation:**
A — Correct: Data Wrangler visually cleans and transforms datasets.
B — Incorrect: JumpStart provides pretrained models/solutions, not dedicated data preparation.
C — Incorrect: Canvas can prepare data, but Data Wrangler is the specialized transformation tool.
D — Incorrect: Model Monitor detects drift after deployment.
Supplement: Canvas and Studio Lab are not adequately covered in the 28-page notes.

### Q106
Match the company's requirement to the most suitable Amazon SageMaker feature: Build ML models with no code by simply interacting with data and obtaining predictions.
- A. Amazon SageMaker Canvas
- B. Amazon SageMaker Data Wrangler
- C. Amazon SageMaker JumpStart
- D. Amazon SageMaker Clarify

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · G | Q10 / Part 3 of 3 (Theory PDF: p. 14)
**Explanation:**
A — Correct: Canvas enables visual no-code model building and predictions.
B — Incorrect: Data Wrangler prepares data rather than being the main no-code model builder.
C — Incorrect: JumpStart deploys pretrained models and templates; Canvas better matches visual model building.
D — Incorrect: Clarify assesses bias and explains predictions.
Supplement: Canvas and Studio Lab are not adequately covered in the 28-page notes.

### Q107
A company wants to implement a generative AI model using Amazon SageMaker to enhance its customer support chatbot. The model needs to be trained on a large dataset of customer interactions to provide real-time responses to customer queries. Which THREE steps from the following list are required to complete the task (in order: C → A → E)? (Select THREE.)
- A. Create a training job in Amazon SageMaker.
- B. Implement the model to the Amazon SageMaker endpoint.
- C. Upload the dataset to Amazon S3.
- D. Create an Amazon SageMaker notebook instance.
- E. Configure the training job to use the dataset from Amazon S3.
- F. Monitor the endpoint for real-time inference performance.

**Answer: ACE**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · G | Q15 (Theory PDF: p. 6,13-15)
**Explanation:**
Required order: C (Upload the dataset to Amazon S3) → A (Create a training job in Amazon SageMaker) → E (Configure the training job to use the dataset from Amazon S3).
A — Selected (2nd): Create the SageMaker training job after the dataset is available.
B — Not selected: Deploying to an endpoint happens after successful training; it is necessary for real-time serving but not in the supplied three-step key.
C — Selected (1st): Upload the dataset to S3 first so the job can access it.
D — Not selected: A notebook instance is optional; training jobs can be submitted by API/SDK.
E — Selected (3rd): Specify the S3 input data in the job configuration before training runs.
F — Not selected: Monitor an endpoint after it is deployed, not during setup.
Caution: the source's order treats job creation and configuration as separate steps; in practice configure the job before submitting it. The three chosen steps do not complete real-time deployment, which also requires hosting.

### Q108
An e-commerce company uses Amazon SageMaker to build an ML model for customer review segmentation. They need a feature for efficient data cleansing and preparation with minimal coding. Which SageMaker feature should they use?
- A. Amazon SageMaker Feature Store
- B. Amazon SageMaker Ground Truth
- C. Amazon SageMaker Data Wrangler
- D. Amazon SageMaker Autopilot

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q01 (Theory PDF: p. 13)
**Explanation:**
A — Incorrect: Feature Store stores/reuses processed features.
B — Incorrect: Ground Truth labels datasets.
C — Correct: Data Wrangler cleans, transforms and prepares data visually.
D — Incorrect: Autopilot automates model building, training and tuning.

### Q109
An AI specialist is working with a deep-learning model in Amazon SageMaker. The model, which includes a softmax layer, is too large to fit into the memory of a single GPU, and the training dataset is also quite extensive. The specialist must choose a SageMaker built-in option to optimize the training process and manage the large model and dataset. Which SageMaker built-in options should the specialist use to handle training of large model sizes?
- A. Pipe Mode
- B. Managed Spot Training
- C. Incremental Training
- D. Model Parallelism

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q02 (Theory PDF: p. 14)
**Explanation:**
A — Incorrect: Pipe Mode streams data to training; it does not partition model weights.
B — Incorrect: Managed Spot Training reduces compute costs; it does not solve single-GPU model memory limits.
C — Incorrect: Incremental training continues from existing model artifacts; it does not distribute the model.
D — Correct: Model parallelism partitions a large model across GPUs to fit memory.
Supplement: data parallelism splits batches across model replicas; model parallelism splits the model itself.

### Q110
Select the correct Amazon SageMaker AI inference option for the job: Use for low-latency workloads with predictable traffic patterns that need consistent latency characteristics and are always available.
- A. Asynchronous Inference
- B. Batch Inference
- C. Serverless Inference
- D. Real-time Inference

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q11 / Part 1 of 3 (Theory PDF: p. 14-15)
**Explanation:**
A — Incorrect: Async queues large or long-running requests, not immediate predictable responses.
B — Incorrect: Batch runs offline without a persistent endpoint.
C — Incorrect: Serverless can have cold-start latency and suits intermittent traffic.
D — Correct: Real-time endpoints stay available for low, consistent latency.

### Q111
Select the correct Amazon SageMaker AI inference option for the job: Ideal for synchronous workloads with spiky traffic patterns that can tolerate latency variations.
- A. Real-time Inference
- B. Serverless Inference
- C. Asynchronous Inference
- D. Batch Inference

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q11 / Part 2 of 3 (Theory PDF: p. 15)
**Explanation:**
A — Incorrect: Real-time endpoints are better for steady low-latency demand and may incur idle cost.
B — Correct: Serverless scales with intermittent traffic and can tolerate cold starts.
C — Incorrect: Async is queued rather than synchronous.
D — Incorrect: Batch processes offline datasets, not interactive requests.

### Q112
Select the correct Amazon SageMaker AI inference option for the job: Choose for processing large sets of data offline without requiring a persistent endpoint.
- A. Batch Inference
- B. Asynchronous Inference
- C. Real-time Inference
- D. Serverless Inference

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q11 / Part 3 of 3 (Theory PDF: p. 15)
**Explanation:**
A — Correct: Batch inference processes large offline data without a permanent endpoint.
B — Incorrect: Async is for queued endpoint requests, not an offline batch job.
C — Incorrect: Real-time uses a persistent low-latency endpoint.
D — Incorrect: Serverless serves intermittent online requests, not the dedicated batch workload.

### Q113
A financial services company is building a machine-learning model to detect fraudulent transactions. The data science team is using Amazon SageMaker Pipelines to automate their machine learning workflows. Choose the appropriate Amazon SageMaker Pipelines step for the task: Deploy the trained model to a hosting environment for inference.
- A. CreateModel
- B. QualityCheck
- C. Training
- D. Processing

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q12 / Part 1 of 4 (Theory PDF: p. 15)
**Explanation:**
A — Correct: CreateModel registers a deployable SageMaker model object from artifacts and an inference image.
B — Incorrect: QualityCheck checks quality constraints or drift, not hosting.
C — Incorrect: Training fits a model.
D — Incorrect: Processing runs preprocessing or evaluation scripts.
Caution: CreateModel is the closest listed step, but creating the model object does not itself deploy an endpoint; endpoint configuration and deployment are separate.

### Q114
Choose the appropriate Amazon SageMaker Pipelines step for the task: Train the machine learning model using the prepared data.
- A. Processing
- B. Training
- C. CreateModel
- D. QualityCheck

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q12 / Part 2 of 4 (Theory PDF: p. 14-15)
**Explanation:**
A — Incorrect: Processing prepares data or runs custom scripts.
B — Correct: Training runs the training job to learn model parameters.
C — Incorrect: CreateModel creates a deployable model object.
D — Incorrect: QualityCheck checks data/model quality.

### Q115
Choose the appropriate Amazon SageMaker Pipelines step for the task: Evaluate the trained model to ensure it meets the required performance standards.
- A. QualityCheck
- B. Processing
- C. Training
- D. CreateModel

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q12 / Part 3 of 4 (Theory PDF: p. 15,18-19)
**Explanation:**
A — Correct: QualityCheck checks quality constraints and can compare against baselines.
B — Incorrect: Processing can also run custom evaluation scripts; QualityCheck is the intended choice here.
C — Incorrect: Training learns parameters rather than independently checking quality.
D — Incorrect: CreateModel prepares a model object for inference.
Caution: custom accuracy evaluation is commonly implemented with a Processing step; QualityCheck is not a universal model evaluation step.

### Q116
Choose the appropriate Amazon SageMaker Pipelines step for the task: Preprocess the dataset, including feature engineering, to make it suitable for training.
- A. Processing
- B. Training
- C. CreateModel
- D. QualityCheck

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q12 / Part 4 of 4 (Theory PDF: p. 13-15)
**Explanation:**
A — Correct: Processing executes data preprocessing and feature engineering.
B — Incorrect: Training fits model weights after preparation.
C — Incorrect: CreateModel creates an inference model resource.
D — Incorrect: QualityCheck assesses quality constraints rather than transforming the dataset.
Supplement: precise SageMaker Pipelines step names are additional detail.

### Q117
A company wants to customize a foundational model using Amazon Bedrock. Which THREE prerequisites from the following list apply to customizing a foundational model (in order: A → F → C)? (Select THREE.)
- A. Prepare the training dataset
- B. Set the maximum tokens for model responses
- C. Purchase Provisioned Throughput
- D. Evaluate the results of model training
- E. Configure AWS KMS keys
- F. Create a fine-tuning or pre-training job

**Answer: ACF**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · M | Q15 (Theory PDF: p. 10-11,16)
**Explanation:**
Required order: A (Prepare the training dataset) → F (Create a fine-tuning or pre-training job) → C (Purchase Provisioned Throughput).
A — Selected (1st): Prepare the customization dataset first.
B — Not selected: Max tokens affects inference output, not customization training.
C — Selected (3rd): Provisioned Throughput may be needed to serve certain customized models; the source selects this last.
D — Not selected: Evaluation is good practice after training but is not one of the source's selected three.
E — Not selected: KMS is for encryption configuration; not always a separate mandatory customization step.
F — Selected (2nd): Create a fine-tuning or continued pretraining job using the prepared data.
Caution: the unbulleted SageMaker training-job line in the source PDF ("Create a training job in Amazon SageMaker.") is not a Bedrock customization requirement. Provisioned Throughput is not universally required; it is model/deployment dependent. The question mixes customization and serving prerequisites.

### Q118
A company is testing a model for generating text summaries and needs a metric to evaluate how well the summaries match human-created references. Which metric is most appropriate for this evaluation?
- A. BLEU (Bilingual Evaluation Understudy)
- B. F1 Score
- C. Recall-Oriented Understudy for Gisting Evaluation (ROUGE)
- D. Cross-Entropy Loss

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · F | Q02 (Theory PDF: p. 18)
**Explanation:**
A — Incorrect: BLEU emphasizes n-gram precision and is commonly used for translation.
B — Incorrect: F1 is primarily a balance of precision/recall; not the specific summarization metric named.
C — Correct: ROUGE compares overlap with reference summaries, especially recall-oriented measures.
D — Incorrect: Cross-entropy measures predictive loss, not reference-summary overlap.

### Q119
A company needs to label a large dataset of images with high accuracy to train a machine learning model. The company requires a solution combining human labeling with machine learning to ensure data quality. Which AWS service or feature will best meet this requirement?
- A. Amazon SageMaker Debugger
- B. Amazon SageMaker Model Monitor
- C. Amazon SageMaker Ground Truth
- D. Amazon SageMaker Autopilot

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · F | Q07 (Theory PDF: p. 13)
**Explanation:**
A — Incorrect: Debugger diagnoses training problems.
B — Incorrect: Model Monitor tracks deployed models.
C — Correct: Ground Truth combines human annotation and ML-assisted labeling.
D — Incorrect: Autopilot automates model training/tuning, not human annotation.

### Q120
An ML engineer is tasked with forecasting the monthly revenue for a subscription-based service. Which evaluation metrics should be used to assess the model's performance? (Select TWO.)
- A. Mean absolute error (MAE)
- B. Mean absolute percentage error (MAPE)
- C. InferenceLatency
- D. Accuracy
- E. F1 score

**Answer: AB**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · F | Q08 (Theory PDF: p. 18-19)
**Explanation:**
A — Correct: MAE is average absolute prediction error, useful for revenue values.
B — Correct: MAPE is average absolute percentage error relative to actual values (undefined if actual is zero).
C — Incorrect: InferenceLatency measures response speed, not forecasting error.
D — Incorrect: Accuracy is generally a classification metric, not continuous revenue error.
E — Incorrect: F1 measures classification precision/recall, not numerical forecast error.
Supplement: MAE = sum of absolute errors / n; MAPE = 100/n times sum of absolute (actual-predicted)/actual ratios for nonzero actuals.

### Q121
An AI specialist is developing a system to detect vehicles in street images using machine learning. The goal is to create labels for a large dataset of street images and utilize Reinforcement Learning from Human Feedback (RLHF) to improve the model over time. Which of the following options would be the most suitable for this task?
- A. Amazon SageMaker built-in algorithms.
- B. Amazon SageMaker Ground Truth
- C. Amazon Rekognition Custom Labels
- D. Amazon Comprehend

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · F | Q09 (Theory PDF: p. 13)
**Explanation:**
A — Incorrect: Built-in algorithms train models but do not primarily create human labels.
B — Correct: Ground Truth supports human annotation and feedback datasets for model development.
C — Incorrect: Rekognition Custom Labels can train a custom detector using labeled examples, but Ground Truth is better for the labeling requirement.
D — Incorrect: Comprehend analyzes text, not vehicle images.
Caution: Ground Truth supports collecting labels/feedback, not automatically running the full RLHF training loop.

### Q122
A marketing team plans to use Amazon Bedrock to generate personalized email content for different customer segments. What should the team do FIRST to get started with Amazon Bedrock?
- A. Configure the output format for the generated content.
- B. Pick a suitable foundation model (FM).
- C. Choose the input token limit for content generation.
- D. Set up API credentials for access.

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · F | Q10 (Theory PDF: p. 16)
**Explanation:**
A — Incorrect: Formatting can be set after selecting a model and its capabilities.
B — Correct: Selecting a suitable foundation model is the first design decision for the use case.
C — Incorrect: Token limits depend on the model and task, so tune them after model selection.
D — Incorrect: Credentials are required for API access, but the question asks the first design decision.
Caution: account permissions/setup may precede model selection in an actual implementation.

### Q123
A retail organization is building a machine-learning model for its customer support chatbot. They need to evaluate how closely the chatbot's responses match those of subject matter experts. The organization also wants to optimize the chatbot's speed of response. What is the most appropriate metric to evaluate the chatbot's response similarity to expert answers?
- A. BERTScore
- B. Metric for Evaluation of Translation with Explicit Ordering (METEOR)
- C. Mean squared error (MSE)
- D. ROUGE-N

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · F | Q12 (Theory PDF: p. 18)
**Explanation:**
A — Correct: BERTScore compares semantic similarity via contextual embeddings, useful when expert wording varies.
B — Incorrect: METEOR uses word matching, stemming and synonyms; less direct for semantic similarity.
C — Incorrect: MSE measures numerical prediction error.
D — Incorrect: ROUGE-N uses n-gram overlap; it can miss valid paraphrases.
Note: Speed would be measured separately using latency.

### Q124
An ML engineer is working on a machine learning project. The engineer has trained several models using different algorithms and hyperparameters. These models need to be efficiently managed for deployment in a production environment. Which service should be used to catalog models, manage model versions, and associate metadata with the models?
- A. AWS Elastic Beanstalk
- B. Amazon SageMaker Model Registry
- C. Amazon Elastic Container Registry
- D. AWS Glue

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 75 Essential · F | Q13 (Theory PDF: p. 15)
**Explanation:**
A — Incorrect: Elastic Beanstalk deploys web applications, not a model version catalog.
B — Correct: Model Registry tracks model versions, metadata and approvals.
C — Incorrect: ECR stores container images rather than model governance metadata.
D — Incorrect: Glue provides data integration/cataloging, not model version management.

### Q125
A company has deployed a machine learning model for fraud detection in its e-commerce platform. The model has been running in production for several months. The company wants to ensure that it continues to perform accurately and reliably. Which AWS services or features should the company use to monitor the model's performance and incorporate human review when necessary? (Select TWO.)
- A. Amazon Bedrock
- B. Amazon SageMaker Ground Truth
- C. Amazon SageMaker Data Wrangler
- D. Amazon A2I (Amazon Augmented AI)
- E. Amazon SageMaker Model Monitor

**Answer: DE**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · S | Q03 (Theory PDF: p. 15,21)
**Explanation:**
A — Incorrect: Bedrock provides managed foundation models, not the specified production ML review loop.
B — Incorrect: Ground Truth labels training data; A2I is the closer human review tool for predictions.
C — Incorrect: Data Wrangler transforms training data.
D — Correct: A2I supports human review of selected predictions.
E — Correct: Model Monitor detects production data/model quality drift.

### Q126
An AI Specialist implements AI models to optimize a company's network operations. To comply with industry standards, the specialist must document the models' training and performance details for auditing purposes. What AWS service can help the company fulfill this need?
- A. Amazon SageMaker Model Monitor
- B. Amazon SageMaker Model Cards
- C. AWS Config
- D. AWS CloudTrail

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · S | Q09 (Theory PDF: p. 15,21,25)
**Explanation:**
A — Incorrect: Model Monitor detects production drift.
B — Correct: Model Cards document intended use, training, evaluation, limitations and risks.
C — Incorrect: Config tracks resource configuration, not ML documentation.
D — Incorrect: CloudTrail records API activity, not model training summaries.

### Q127
A machine learning specialist is developing an ML model to predict customer churn for a subscription-based service using Amazon SageMaker. The specialist is concerned about potential biases in the training data that might affect the model's performance. The specialist must also ensure that the model's predictions are transparent and explainable to stakeholders. Which AWS SageMaker capabilities help to meet these requirements?
- A. Amazon SageMaker JumpStart
- B. Amazon SageMaker Ground Truth
- C. Amazon SageMaker Clarify
- D. Amazon SageMaker Data Wrangler

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q01 (Theory PDF: p. 15,21)
**Explanation:**
A — Incorrect: JumpStart provides pretrained models and solution templates.
B — Incorrect: Ground Truth labels data.
C — Correct: Clarify detects bias and supports model explainability with feature attribution.
D — Incorrect: Data Wrangler prepares/cleans data rather than providing the complete bias/explainability capability.

### Q128
A financial organization is planning to integrate generative artificial intelligence (generative AI) services into its workflow to improve customer support with natural language processing capabilities. The company is keen on ensuring that its AI models are transparent, fair, and accountable. They are looking for resources to understand the ethical implications and responsible use of AI services. Which AWS service would be appropriate for this task?
- A. Amazon Comprehend
- B. AWS AI Service Cards
- C. AWS Marketplace
- D. Amazon Polly

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q02 (Theory PDF: p. 21-22)
**Explanation:**
A — Incorrect: Comprehend analyzes text; it is not responsible-use documentation.
B — Correct: AI Service Cards describe intended uses, limitations and responsible AI considerations of services.
C — Incorrect: Marketplace helps discover and purchase software/services.
D — Incorrect: Polly synthesizes speech.
Supplement: AI Service Cards are not explained in the new notes; distinguish them from customer-specific SageMaker Model Cards.

### Q129
An organization plans to implement an artificial intelligence (AI) system to assess and recommend individuals for eligibility in various public health initiatives and social welfare programs. The system analyzes data from multiple sources, including census data, employment records, and financial information. The organization needs to streamline the application process and ensure that eligible individuals receive the support they need. Which core dimension of responsible AI should the organization prioritize to ensure that the machine learning model aligns with ethical principles and provides clarity on how decisions are made?
- A. Safety
- B. Fairness
- C. Transparency
- D. Privacy and Security

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q03 (Theory PDF: p. 21)
**Explanation:**
A — Incorrect: Safety concerns prevention of harm.
B — Incorrect: Fairness concerns equitable treatment, not disclosure of how decisions are made.
C — Correct: Transparency concerns information and clarity about the system; it is the closest available option.
D — Incorrect: Privacy/security protects sensitive data and access.
Note: explainability is more directly about why a particular prediction was made, but is not an option.

### Q130
An organization plans to implement an artificial intelligence (AI) system to assess and recommend individuals for eligibility in various public health initiatives and social welfare programs. The system analyzes data from multiple sources, including census data, employment records, and financial information. Concerns about data quality and model trustworthiness have been raised. To address these, which TWO core dimensions of responsible AI should the organization focus on? (Select TWO.)
- A. Safety
- B. Veracity and Robustness
- C. Explainability
- D. Privacy and Security
- E. Controllability

**Answer: BC**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q04 (Theory PDF: p. 21)
**Explanation:**
A — Incorrect: Safety prevents harmful outcomes; it is not the most direct pair for data quality and trustworthiness here.
B — Correct: Veracity/robustness addresses factual reliability and stable performance.
C — Correct: Explainability helps stakeholders understand and assess decisions.
D — Incorrect: Privacy/security concerns confidentiality and unauthorized access.
E — Incorrect: Controllability concerns mechanisms for steering and controlling AI.

### Q131
A company is incorporating different generative AI technologies to enhance its internal operations and customer interactions. Select the responsible AI principle that best matches the description: The application ensures that customer support responses are unbiased and fair, avoiding any form of discrimination or prejudice.
- A. Transparency
- B. Controllability
- C. Fairness
- D. Safety

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q05 / Part 1 of 3 (Theory PDF: p. 21)
**Explanation:**
A — Incorrect: Transparency discloses how the system operates.
B — Incorrect: Controllability provides control over behavior.
C — Correct: Fairness avoids discrimination and unjustified differences.
D — Incorrect: Safety prevents harmful outcomes, broader than fairness.

### Q132
Select the responsible AI principle that best matches the description: The company openly shares information about the AI system's overall functioning, data sources, and development process used for generating new product design recommendations.
- A. Transparency
- B. Explainability
- C. Controllability
- D. Privacy and security

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q05 / Part 2 of 3 (Theory PDF: p. 21)
**Explanation:**
A — Correct: Transparency openly communicates system design, data sources and processes.
B — Incorrect: Explainability focuses more on understanding particular outcomes or reasons.
C — Incorrect: Controllability concerns mechanisms for steering systems.
D — Incorrect: Privacy/security protects sensitive information and access.

### Q133
Select the responsible AI principle that best matches the description: The application is designed to prevent unauthorized access to sensitive information while generating personalized customer recommendations.
- A. Explainability
- B. Safety
- C. Controllability
- D. Privacy and security

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q05 / Part 3 of 3 (Theory PDF: p. 21,24)
**Explanation:**
A — Incorrect: Explainability describes why predictions occur.
B — Incorrect: Safety concerns prevention of harms generally.
C — Incorrect: Controllability concerns steering and oversight.
D — Correct: Privacy/security prevents unauthorized access and disclosure of sensitive data.

### Q134
A company is planning to build a chatbot to analyze customer reviews using large language models (LLMs). The company is evaluating various LLMs to find the one that best predicts whether a review is positive, negative, or neutral, using fairness metrics to ensure unbiased predictions. The company also wants to ensure the solution removes sensitive information before processing. This step is crucial for preventing unintended consequences and complying with privacy regulations. Which of the following options will meet the requirements? (Select TWO.)
- A. Amazon Lex
- B. Amazon Bedrock Guardrails
- C. Amazon Comprehend
- D. Amazon SageMaker AI Ground Truth
- E. Amazon Bedrock Model Evaluation

**Answer: BE**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q06 (Theory PDF: p. 16,18-21)
**Explanation:**
A — Incorrect: Lex provides conversational flows, not LLM benchmarking or PII redaction by itself.
B — Correct: Bedrock Guardrails can filter/mask sensitive information in supported inputs and outputs.
C — Incorrect: Comprehend can analyze sentiment/PII, but the question asks to compare LLMs and configure protections.
D — Incorrect: Ground Truth labels datasets, not model selection or runtime sensitive-content controls.
E — Correct: Bedrock Model Evaluation compares model outputs with supported metrics and human judgments.
Caution: fairness evaluation may require a suitable benchmark, dataset and custom metrics; the service does not guarantee unbiased results.

### Q135
A technology company is exploring the use of generative AI models, such as large language models (LLMs), for various applications. However, the company is committed to ensuring that these models are deployed in accordance with the principles of responsible AI. Which of the following are significant challenges of generative AI that need to be considered by the company? (Select THREE.)
- A. Privacy and security
- B. Hallucinations
- C. Explainability and transparency
- D. Intellectual property
- E. Computational resources
- F. Toxicity

**Answer: BDF**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q07 (Theory PDF: p. 9,11,21-22)
**Explanation:**
A — Not selected: Privacy/security is also a genuine GenAI challenge, although not in the key.
B — Correct: Hallucinations produce false or unsupported claims.
C — Not selected: Explainability/transparency is also a recognized challenge, though not selected in the key.
D — Correct: Intellectual property risks include training/output rights and attribution.
E — Not selected: Computational resources are a real cost and sustainability challenge.
F — Correct: Toxicity refers to harmful or offensive outputs.
Caution: all six can be significant challenges; the source's three choices are not uniquely justified by the broad wording.

### Q136
A team is working on a machine learning project. They have developed a model for predicting whether an email is spam or not. Before deploying the model, the team wants to ensure fairness and transparency. Which options would be the most suitable for this use case?
- A. Amazon SageMaker Clarify
- B. Amazon Comprehend
- C. Amazon SageMaker Ground Truth
- D. Amazon Personalize

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q09 (Theory PDF: p. 15,21)
**Explanation:**
A — Correct: Clarify evaluates bias and provides explanations before/after training.
B — Incorrect: Comprehend analyzes text but does not provide the stated custom model fairness/explainability workflow.
C — Incorrect: Ground Truth labels examples.
D — Incorrect: Personalize generates recommendations.

### Q137
A healthcare company is developing an AI-driven system to assist doctors with medical diagnoses based on patient data. The system must comply with HIPAA regulations and follow responsible AI principles to prevent bias and ensure data privacy. Which actions should the company take to align with responsible AI principles while developing the diagnostic system? (Select TWO.)
- A. Obfuscate sensitive patient information before model training
- B. Use third-party pre-trained models without modification
- C. Perform regular audits
- D. Use historical medical records without preprocessing
- E. Exclude patients with rare conditions to improve model accuracy

**Answer: AC**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q10 (Theory PDF: p. 21-22,24)
**Explanation:**
A — Correct: Obfuscating/de-identifying sensitive information reduces privacy exposure (subject to applicable requirements).
B — Incorrect: Using a pretrained model unchanged does not ensure privacy or fairness.
C — Correct: Regular audits help detect bias, privacy issues and compliance gaps.
D — Incorrect: Unprocessed historical records may contain sensitive data and historical bias.
E — Incorrect: Excluding rare conditions can harm representativeness and fairness.

### Q138
An ML engineer is building large language models (LLMs) for a chatbot application. During development, the engineer wants to ensure that the LLMs don't exhibit any unintended bias. Which options would be the most suitable for this use case?
- A. Use Amazon SageMaker Clarify to assess and mitigate bias.
- B. Fine-tune the model using additional labeled data to improve fairness.
- C. Use AWS AI Service Cards to visualize decision boundaries and identify potential bias.
- D. Analyze text data with Amazon Comprehend to identify potential bias.

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q11 (Theory PDF: p. 15,21)
**Explanation:**
A — Correct: Clarify assesses bias and explainability to inform mitigation; further data/model changes may be needed.
B — Incorrect: Additional labeled data can help fairness if deliberately selected, but does not directly measure bias.
C — Incorrect: AI Service Cards document responsible-use information; they do not visualize decision boundaries.
D — Incorrect: Comprehend analyzes text and is not the general ML bias-audit tool.
Caution: Clarify helps identify bias; it does not by itself guarantee or automatically achieve fairness.

### Q139
A content creator uses generative AI to produce marketing material that closely resembles existing text without proper attribution. What challenges of generative AI does this situation highlight?
- A. Disruption of the nature of work
- B. Intellectual Property
- C. Hallucinations
- D. Toxicity

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q12 (Theory PDF: p. 22)
**Explanation:**
A — Incorrect: Work disruption concerns changes to jobs and workflows.
B — Correct: Intellectual property concerns copying, licensing, rights and attribution.
C — Incorrect: Hallucination is a factually false or fabricated output, not necessarily copying.
D — Incorrect: Toxicity concerns harmful/offensive content.

### Q140
A finance company uses Amazon Bedrock to deploy a generative AI-based chatbot that provides personalized financial advice and answers related queries. As part of its governance framework outlined in the AWS Generative AI Security Scoping Matrix, the company needs a solution to control and evaluate the chatbot's generated content to ensure accuracy, appropriateness, and adherence to regulatory standards. Which AWS tool will help ensure that the chatbot's advice meets accuracy and regulatory compliance standards?
- A. Amazon Lex
- B. Bedrock Agents
- C. Amazon Comprehend
- D. Guardrails for Bedrock

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q13 (Theory PDF: p. 16,21)
**Explanation:**
A — Incorrect: Lex manages conversational interfaces.
B — Incorrect: Agents orchestrate tools and multi-step tasks, not content policy enforcement.
C — Incorrect: Comprehend analyzes text, not Bedrock runtime content policies.
D — Correct: Guardrails filters prohibited/harmful content and can check grounding against supplied context.
Caution: Guardrails cannot guarantee factual accuracy, suitability of advice or regulatory compliance; expert review and controls are still needed.

### Q141
Which of the following can Amazon SageMaker Clarify perform? (Select TWO.)
- A. Generate synthetic data to improve model training
- B. Detect bias in pre-training data
- C. Identify bias in post-training data during or after model training
- D. Perform data augmentation to increase the size of the training dataset
- E. Perform automatic hyperparameter optimization to improve model accuracy

**Answer: BC**
**Domain:** Guidelines for Responsible AI
**Source:** 75 Essential · R | Q14 (Theory PDF: p. 15,21)
**Explanation:**
A — Incorrect: Clarify does not generate synthetic training data.
B — Correct: Clarify detects pre-training dataset bias.
C — Correct: Clarify assesses post-training model bias/prediction disparities.
D — Incorrect: Data augmentation increases training data; it is not Clarify's role.
E — Incorrect: Automatic hyperparameter tuning is a separate SageMaker capability.

### Q142
An organization plans to leverage generative AI to craft personalized marketing content for their campaigns. Which foundational AI capability is essential to ensure generative AI's effective and responsible use?
- A. Business Perspective
- B. Security Perspective
- C. Governance Perspective
- D. People Perspective

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · G | Q06 (Theory PDF: p. 24-25)
**Explanation:**
A — Incorrect: Business perspective concerns business value and outcomes.
B — Incorrect: Security protects systems and information, but is narrower than responsible oversight.
C — Correct: Governance establishes policies, oversight, accountability and responsible use.
D — Incorrect: People perspective concerns skills, roles and organizational change.
Supplement: AWS adoption perspectives are not explicitly listed in the notes; this stem is broad, and security also supports responsible use.

### Q143
A fintech company is developing an AI-based system for detecting fraudulent activities. Match the foundational security capability with its relevant strategy for securing the AI-powered fraud detection system: It ensures that visibility, secure access, and control over the data used for AI development and implementation are maintained.
- A. Data protection
- B. Infrastructure protection
- C. Threat detection
- D. Application security

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · M | Q13 / Part 1 of 3 (Theory PDF: p. 24-25)
**Explanation:**
A — Correct: Data protection controls access, confidentiality and visibility of datasets.
B — Incorrect: Infrastructure protection secures networks/hosts.
C — Incorrect: Threat detection identifies suspicious events.
D — Incorrect: Application security addresses vulnerabilities in software.
Supplement: these four security capability labels are not explicitly organized in the notes.

### Q144
Match the foundational security capability with its relevant strategy: Implement real-time monitoring and anomaly detection tools to identify and respond to potential security incidents in AI workloads.
- A. Threat detection
- B. Application security
- C. Infrastructure protection
- D. Data protection

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · M | Q13 / Part 2 of 3 (Theory PDF: p. 24-25)
**Explanation:**
A — Correct: Threat detection identifies anomalies and incidents for response.
B — Incorrect: Application security focuses on secure software development.
C — Incorrect: Infrastructure protection hardens networks/compute, not primarily event detection.
D — Incorrect: Data protection safeguards the data itself.
Supplement: these four security capability labels are not explicitly organized in the notes.

### Q145
Match the foundational security capability with its relevant strategy: It ensure that vulnerabilities are identified and addressed throughout the software development lifecycle for AI workloads.
- A. Data protection
- B. Infrastructure protection
- C. Application security
- D. Threat detection

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · M | Q13 / Part 3 of 3 (Theory PDF: p. 24-25)
**Explanation:**
A — Incorrect: Data protection focuses on confidentiality/integrity/access to data.
B — Incorrect: Infrastructure protection focuses on underlying resources.
C — Correct: Application security finds and remediates software vulnerabilities across development.
D — Incorrect: Threat detection spots suspicious activity, rather than secure development practices.
Supplement: these four security capability labels are not explicitly organized in the notes.

### Q146
A healthcare organization is in the process of migrating its patient management system to AWS. As part of their compliance and due diligence efforts, they must ensure that all AWS services and solutions they plan to use comply with various healthcare regulations, such as HIPAA and HITRUST. The organization also works with independent software vendors (ISVs) who need to verify compliance with the AWS services they intend to integrate. The organization must obtain security and compliance documentation from AWS to meet these regulatory requirements and demonstrate compliance to auditors. Which AWS service can this organization access the necessary security and compliance reports?
- A. Amazon Macie
- B. AWS CloudTrail
- C. AWS Security Hub
- D. AWS Artifact

**Answer: D**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q01 (Theory PDF: p. 24)
**Explanation:**
A — Incorrect: Macie discovers sensitive S3 data.
B — Incorrect: CloudTrail records API activity.
C — Incorrect: Security Hub consolidates security findings, not AWS compliance reports.
D — Correct: Artifact supplies AWS compliance reports and agreements for due diligence.

### Q147
A research institution has deployed a generative AI solution within its system. The compliance team must guarantee that the solution adheres to the necessary standards to protect the confidentiality, integrity, and availability of the data accessed by the AI. This is particularly important as the institution handles sensitive federal research data. Which standards will ensure the solution meets US government regulatory requirements?
- A. Payment card industry data security standard (PCI-DSS)
- B. Health Insurance Portability and Accountability Act (HIPAA)
- C. National Institute of Standards and Technology (NIST)
- D. Federal Risk and Authorization Management Program (FedRAMP)

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q02 (Theory PDF: p. 24)
**Explanation:**
A — Incorrect: PCI-DSS concerns payment card data.
B — Incorrect: HIPAA concerns protected health information in applicable US healthcare contexts.
C — Correct: NIST provides security standards and frameworks for federal information protection.
D — Incorrect: FedRAMP is specifically a US federal cloud service authorization program.
Caution: NIST is the source key; if the scenario specifically required authorization of a cloud service for federal use, FedRAMP would be relevant. Neither choice by itself guarantees compliance.

### Q148
A data science team is working on a computer vision project that involves training a deep learning model using a large dataset of labeled images. Which of the following best practices should the team follow to ensure the security and integrity of its training data? (Select TWO.)
- A. Implement role-based access controls to restrict data access to authorized personnel only.
- B. Conduct exploratory data analysis to identify and remove outliers and anomalies.
- C. Leverage versioning and audit trails to track changes to the dataset.
- D. Perform data normalization to standardize the image formats and dimensions.
- E. Use cryptographic hashing techniques to verify the authenticity of the data.

**Answer: AE**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q04 (Theory PDF: p. 24-25)
**Explanation:**
A — Correct: Role-based access limits who can alter or read the training data.
B — Not selected: EDA improves quality but does not enforce access or verify integrity.
C — Not selected: Versioning and audit trails are also useful integrity/accountability controls; the key prioritizes access and direct verification.
D — Not selected: Normalization standardizes data format, not security.
E — Correct: Cryptographic hashes compared with a trusted digest detect changes.
Caution: C is a valid security practice too; E verifies integrity against a trusted reference, not authenticity on its own.

### Q149
A technology firm is implementing a new generative AI model for customer interactions and needs to ensure the system's security against various vulnerabilities. The ML security team is tasked with identifying the most critical security vulnerabilities that could impact the AI model's performance and integrity. The team also considered configuring AWS Snowball to optimize data transfer speeds during training. Which vulnerabilities should the firm prioritize? (Select THREE.)
- A. Overreliance on AI capabilities
- B. Prompt Injection
- C. Model theft
- D. Training data poisoning
- E. Excessive agency
- F. Model denial of service

**Answer: BDF**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q05 (Theory PDF: p. 10,21,24)
**Explanation:**
A — Not selected: Overreliance is a genuine human/AI risk but not one of the supplied key's three direct attack classes.
B — Correct: Prompt injection attempts to override intended instructions.
C — Not selected: Model theft is a genuine security risk involving unauthorized acquisition of model assets or behavior.
D — Correct: Training data poisoning corrupts training examples and can damage model integrity.
E — Not selected: Excessive agency is a genuine risk from overly broad tool permissions.
F — Correct: Model denial of service targets availability or excessive resource consumption.
Caution: A, C and E are also recognized GenAI risks; the question gives no sufficient criteria to uniquely rank the three. Treat the supplied key as the expected exam-bank answer, not an exhaustive security taxonomy.

### Q150
A cloud security engineer is tasked with securing machine learning (ML) workloads in an AWS environment. The engineer needs to ensure that only specific applications and services can access Amazon SageMaker and Amazon RDS resources. These applications require controlled and limited access to these services to maintain security and minimize the risk of unauthorized access. Which AWS service or feature can the engineer use to grant and manage these permissions effectively?
- A. AWS Security Token Service (STS)
- B. AWS Secrets Manager
- C. AWS Identity and Access Management (IAM)
- D. VPC Endpoint Policy

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q06 (Theory PDF: p. 24-25)
**Explanation:**
A — Incorrect: STS issues temporary credentials, usually based on IAM permissions.
B — Incorrect: Secrets Manager stores/rotates secrets, not broad service authorization policies.
C — Correct: IAM defines roles and least-privilege permissions for applications and services.
D — Incorrect: VPC endpoint policies restrict access through an endpoint only, not all IAM access.

### Q151
A company relies heavily on machine learning models for personalized recommendations and fraud detection. The company stores sensitive data in Amazon S3 buckets and needs a solution that automatically discovers, classifies, and protects this sensitive data. Which of the following is the MOST suitable for this use case?
- A. Amazon Kinesis
- B. Amazon Inspector
- C. Amazon GuardDuty
- D. Amazon Macie

**Answer: D**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q07 (Theory PDF: p. 24)
**Explanation:**
A — Incorrect: Kinesis streams data.
B — Incorrect: Inspector scans for software vulnerabilities and exposure.
C — Incorrect: GuardDuty detects threats from security signals.
D — Correct: Macie discovers and classifies sensitive data in S3; remediation is configured separately.
Supplement: Macie and the distractor services are not explained in the new notes.

### Q152
An AI startup uses generative AI models to create personalized content. The company develops and deploys these models using Amazon SageMaker, Amazon Bedrock, and Amazon Q Business. Following the AWS Generative AI Security Scoping Matrix to strengthen governance and compliance, the team wants to audit AWS Service API activity related to generative AI workloads due to recent concerns about unauthorized access to sensitive training data and model parameters. Which of the following services can help the startup audit AWS Service API activity related to generative AI workloads?
- A. AWS Trusted Advisor
- B. AWS Config
- C. AWS CloudTrail
- D. Amazon Inspector

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q08 (Theory PDF: p. 24-25)
**Explanation:**
A — Incorrect: Trusted Advisor recommends improvements to AWS accounts/resources.
B — Incorrect: Config records resource configurations and compliance state.
C — Correct: CloudTrail records AWS API calls for auditing supported activity.
D — Incorrect: Inspector identifies vulnerabilities, not API call history.
Supplement: the source references the GenAI Security Scoping Matrix (ownership ranges from consuming public apps to self-training models).

### Q153
A financial institution must ensure that data transferred from Amazon S3 to an Amazon SageMaker instance for training machine learning models does not leave the AWS network, adhering to strict compliance requirements. Which AWS Service will meet this requirement most effectively?
- A. Amazon VPC Gateway Endpoint
- B. Amazon CloudFront Distribution
- C. Amazon S3 Transfer Acceleration
- D. Amazon S3 Access Point

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q10 (Theory PDF: p. 24)
**Explanation:**
A — Correct: A gateway VPC endpoint routes S3 traffic privately within AWS without an internet gateway.
B — Incorrect: CloudFront is a content delivery network.
C — Incorrect: Transfer Acceleration speeds long-distance S3 transfers, not the private VPC path.
D — Incorrect: S3 Access Points simplify access policies; they do not themselves establish a private network route.
Supplement: S3 and DynamoDB support gateway endpoints; Bedrock uses interface endpoints via PrivateLink.

### Q154
A biotech company uses machine learning (ML) models on AWS to analyze sensitive genomic data. Before continuing its research, the company must review AWS's adherence to industry data security and regulatory compliance regulations. Which service can provide this information?
- A. Amazon Inspector
- B. AWS Config
- C. AWS Artifact
- D. AWS Trusted Advisor

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q11 (Theory PDF: p. 24)
**Explanation:**
A — Incorrect: Inspector scans vulnerabilities, not AWS compliance certifications.
B — Incorrect: Config evaluates customer resource configurations against rules.
C — Correct: Artifact provides AWS compliance reports.
D — Incorrect: Trusted Advisor provides resource/account best-practice recommendations.

### Q155
A healthcare organization is developing an AI-driven diagnostic application leveraging Amazon Bedrock. The application is deployed within a VPC that must comply with strict data privacy regulations. These regulations prohibit any internet connectivity to or from the VPC. What AWS service or feature will satisfy these objectives?
- A. Internet gateway
- B. AWS PrivateLink
- C. Amazon S3 VPC Endpoint
- D. AWS Direct Connect

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q12 (Theory PDF: p. 24)
**Explanation:**
A — Incorrect: An internet gateway enables internet connectivity, contrary to the requirement.
B — Correct: PrivateLink provides private service access through an interface VPC endpoint.
C — Incorrect: An S3 endpoint connects to S3, not Bedrock APIs.
D — Incorrect: Direct Connect links on-premises networks to AWS; it is not the service endpoint needed here.

### Q156
A company is developing a new AI-driven application that must comply with various industry standards and regulations. To ensure compliance, they need to access and review AWS's compliance documentation and agreements. Which of the following should be used to obtain these documents?
- A. AWS CloudTrail
- B. AWS Audit Manager
- C. AWS Artifact
- D. AWS Config

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q13 (Theory PDF: p. 24-25)
**Explanation:**
A — Incorrect: CloudTrail records API calls.
B — Incorrect: Audit Manager collects audit evidence for the customer's controls.
C — Correct: Artifact provides AWS compliance reports and agreements.
D — Incorrect: Config tracks resource configuration and rule compliance.

### Q157
A company has deployed a generative AI application using Amazon SageMaker. They must log and audit all API activities for compliance and security, including interactions with Amazon S3 and DynamoDB. Which AWS service should the company use to achieve this?
- A. AWS Audit Manager
- B. Amazon CloudWatch Logs
- C. AWS Config
- D. AWS CloudTrail

**Answer: D**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · S | Q14 (Theory PDF: p. 24-25)
**Explanation:**
A — Incorrect: Audit Manager helps collect audit evidence, not directly record all API calls.
B — Incorrect: CloudWatch Logs stores application/service logs, not the primary API audit trail.
C — Incorrect: Config records configuration changes, not all API actions.
D — Correct: CloudTrail records supported API activity; configure data event logging for relevant S3/DynamoDB actions.
Caution: 'all' API activities requires appropriate event selectors and supported event types.

### Q158
Match the appropriate AWS service or feature to each requirement related to building and securing a generative AI application using Amazon Bedrock: Implement role-based access control for your AI application resources.
- A. AWS Key Management Service (KMS)
- B. AWS Identity and Access Management (IAM)
- C. Amazon Bedrock Content Guardrails
- D. AWS CloudTrail

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · F | Q15 / Part 1 of 3 (Theory PDF: p. 24-25)
**Explanation:**
A — Incorrect: KMS manages encryption keys.
B — Correct: IAM defines roles and access permissions.
C — Incorrect: Guardrails filters model inputs/outputs, not AWS access.
D — Incorrect: CloudTrail records API calls.

### Q159
Match the appropriate AWS service or feature to each requirement related to building and securing a generative AI application using Amazon Bedrock: Define policies to prevent the generation of explicit or offensive content.
- A. Amazon Bedrock Content Guardrails
- B. AWS Identity and Access Management (IAM)
- C. AWS Key Management Service (KMS)
- D. AWS CloudTrail

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · F | Q15 / Part 2 of 3 (Theory PDF: p. 16,24)
**Explanation:**
A — Correct: Guardrails applies content policies and filters harmful/offensive material.
B — Incorrect: IAM controls access, not generated language.
C — Incorrect: KMS manages encryption keys.
D — Incorrect: CloudTrail logs API activity, not content filtering.

### Q160
Match the appropriate AWS service or feature to each requirement related to building and securing a generative AI application using Amazon Bedrock: Encrypt data used for training and inference in your AI models.
- A. Amazon Bedrock Content Guardrails
- B. AWS Identity and Access Management (IAM)
- C. AWS Key Management Service (KMS)
- D. AWS CloudTrail

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 75 Essential · F | Q15 / Part 3 of 3 (Theory PDF: p. 24)
**Explanation:**
A — Incorrect: Guardrails filters content; it does not encrypt data.
B — Incorrect: IAM controls permissions rather than cryptography.
C — Correct: KMS manages encryption keys for supported data-at-rest encryption; TLS protects traffic in transit.
D — Incorrect: CloudTrail audits operations rather than encrypting them.

---

## Part 3: Final Practice Collection — 233 Source Questions (`Q161–Q415`, Source: `233 Questions Explained`)

### Q161
A company wants to classify human genes into 20 categories based on gene characteristics. The company needs an ML algorithm to document how the inner mechanism of the model affects the output. Which ML algorithm meets these requirements?
- A. Decision trees
- B. Linear regression
- C. Logistic regression
- D. Neural networks

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q003 (Original p. 1 · Theory pp. 4-6, 8)
**Explanation:**
A (key): Decision trees expose decision paths and support multiclass classification.
B: Linear regression predicts continuous values.
C: Logistic regression can classify, but a tree directly exposes decision paths.
D: Neural networks are typically harder to interpret.

### Q162
A company is using domain-specific models. The company wants to avoid creating new models from the beginning. The company instead wants to adapt pre-trained models to create models for new, related tasks. Which ML strategy meets these requirements?
- A. Increase the number of epochs.
- B. Use transfer learning.
- C. Decrease the number of epochs.
- D. Use unsupervised learning.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q007 (Original p. 2 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
A: More epochs repeat training.
B (key): Transfer learning reuses learned knowledge for related tasks.
C: Fewer epochs do not reuse a model.
D: Unsupervised learning finds patterns without labels, not necessarily transfer.

### Q163
A company wants to develop an educational game where users answer questions such as the following: "A jar contains six red, four green, and three yellow marbles. What is the probability of choosing a green marble from the jar?" Which solution meets these requirements with the LEAST operational overhead?
- A. Use supervised learning to create a regression model that will predict probability.
- B. Use reinforcement learning to train a model to return the probability.
- C. Use code that will calculate probability by using simple rules and computations.
- D. Use unsupervised learning to create a model that will estimate probability density.

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q014 (Original p. 4 · Theory pp. 4-6, 8)
**Explanation:**
A: Regression adds unnecessary training for exact arithmetic.
B: RL learns actions from rewards, unnecessary here.
C (key): Direct calculation is exact: 4/(6+4+3)=4/13.
D: Density estimation adds complexity for a known probability.

### Q164
A company has petabytes of unlabeled customer data to use for an advertisement campaign. The company wants to classify its customers into tiers to advertise and promote the company's products. Which methodology should the company use to meet these requirements?
- A. Supervised learning
- B. Unsupervised learning
- C. Reinforcement learning
- D. Reinforcement learning from human feedback (RLHF)

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q017 (Original p. 4 · Theory pp. 4-6, 8)
**Explanation:**
A: Supervised learning requires labels.
B (key): Unsupervised learning discovers customer groups from unlabeled data.
C: RL requires rewards/actions.
D: RLHF aligns model responses to human preferences.

### Q165
A company wants to use AI to protect its application from threats. The AI solution needs to check if an IP address is from a suspicious source. Which solution meets these requirements?
- A. Build a speech recognition system.
- B. Create a natural language processing (NLP) named entity recognition system.
- C. Develop an anomaly detection system.
- D. Create a fraud forecasting system.

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q020 (Original p. 5 · Theory pp. 4-6, 8)
**Explanation:**
A: Speech recognition processes audio.
B: NER extracts named text entities.
C (key): Anomaly detection flags suspicious deviations in IP activity.
D: Forecasting predicts future values, not immediate anomalies.

### Q166
An AI practitioner has a database of animal photos. The AI practitioner wants to automatically identify and categorize the animals in the photos without manual human effort. Which strategy meets these requirements?
- A. Object detection
- B. Anomaly detection
- C. Named entity recognition
- D. Inpainting

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q031 (Original p. 8 · Theory pp. 4-6, 8)
**Explanation:**
A (key): Object detection identifies and locates animals in photos.
B: Anomaly detection flags unusual observations.
C: NER identifies text entities.
D: Inpainting fills missing image regions.

### Q167
A company built a deep learning model for object detection and deployed the model to production. Which AI process occurs when the model analyzes a new image to identify objects?
- A. Training
- B. Inference
- C. Model deployment
- D. Bias correction

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q036 (Original p. 9 · Theory pp. 4-6, 8)
**Explanation:**
A: Training learns parameters.
B (key): Inference applies the trained model to new input.
C: Deployment makes a model available.
D: Bias correction addresses unfairness.

### Q168
A company is developing a new model to predict the prices of specific items. The model performed well on the training dataset. When the company deployed the model to production, the model's performance decreased significantly. What should the company do to mitigate this problem?
- A. Reduce the volume of data that is used in training.
- B. Add hyperparameters to the model.
- C. Increase the volume of data that is used in training.
- D. Increase the model training time.

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q044 (Original p. 11 · Theory pp. 4-6, 8)
**Explanation:**
A: Less data can worsen generalization.
B: Adding hyperparameters without a specific strategy does not fix overfitting.
C (key): More representative training data can reduce overfitting.
D: Longer training can worsen memorization.

### Q169
A company is building a customer service chatbot. The company wants the chatbot to improve its responses by learning from past interactions and online resources. Which AI learning strategy provides this self-improvement capability?
- A. Supervised learning with a manually curated dataset of good responses and bad responses
- B. Reinforcement learning with rewards for positive customer feedback
- C. Unsupervised learning to find clusters of similar customer inquiries
- D. Supervised learning with a continuously updated FAQ database

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q058 (Original p. 15 · Theory pp. 4-6, 8)
**Explanation:**
A: Static supervised labels do not directly learn via ongoing reward.
B (key): RL uses positive customer feedback as reward.
C: Clustering groups inquiries without optimizing responses.
D: FAQ updates provide facts rather than reward learning.

### Q170
A company is building an ML model. The company collected new data and analyzed the data by creating a correlation matrix, calculating statistics, and visualizing the data. Which stage of the ML pipeline is the company currently in?
- A. Data pre-processing
- B. Feature engineering
- C. Exploratory data analysis
- D. Hyperparameter tuning

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q072 (Original p. 19 · Theory pp. 4-6, 8)
**Explanation:**
A: Preprocessing cleans/transforms data.
B: Feature engineering creates or selects inputs.
C (key): Exploratory data analysis examines distributions, correlations and visualizations.
D: HPO searches model settings.

### Q171
A retail store wants to predict the demand for a specific product for the next few weeks by using the Amazon SageMaker DeepAR forecasting algorithm. Which type of data will meet this requirement?
- A. Text data
- B. Image data
- C. Time series data
- D. Binary data

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q093 (Original p. 24 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
A: Text is language data.
B: Images are visual data.
C (key): DeepAR forecasts from sequential time-series observations.
D: Binary data alone does not represent demand over time.

### Q172
An AI practitioner wants to predict the classification of flowers based on petal length, petal width, sepal length, and sepal width. Which algorithm meets these requirements?
- A. K-nearest neighbors (k-NN)
- B. K-mean
- C. Autoregressive Integrated Moving Average (ARIMA)
- D. Linear regression

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q103 (Original p. 27 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
A (key): k-NN classifies based on nearby labeled flower examples.
B: K-means clusters unlabeled examples.
C: ARIMA forecasts time series.
D: Linear regression predicts numerical values.

### Q173
A company is developing an ML model to predict customer churn. The model performs well on the training dataset but does not accurately predict churn for new data. Which solution will resolve this issue?
- A. Decrease the regularization parameter to increase model complexity.
- B. Increase the regularization parameter to decrease model complexity.
- C. Add more features to the input data.
- D. Train the model for more epochs.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q109 (Original p. 29 · Theory pp. 4-6, 8)
**Explanation:**
A: Lower regularization can increase overfitting.
B (key): Stronger regularization constrains complexity and may improve generalization.
C: More features may worsen overfitting.
D: More epochs may memorize training noise.

### Q174
A company wants to build a lead prioritization application for its employees to contact potential customers. The application must give employees the ability to view and adjust the weights assigned to different variables in the model based on domain knowledge and expertise. Which ML model type meets these requirements?
- A. Logistic regression model
- B. Deep learning model built on principal components
- C. K-nearest neighbors (k-NN) model
- D. Neural network

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q113 (Original p. 30 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
A (key): Logistic regression has interpretable feature coefficients for prioritization.
B: Principal components obscure original feature meanings.
C: k-NN relies on neighbor distances rather than directly adjustable feature coefficients.
D: Neural network weights are harder to interpret.

### Q175
A company wants to build an ML application. Select the correct step to develop a well-architected ML workload: Step 1 (first step).
- A. Deploy model
- B. Develop model
- C. Monitor model
- D. Define business goal and frame ML problem

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q114 / Part 1 of 4 (Original p. 30 · Theory pp. 4-6, 8)
**Explanation:**
D (key): Define the problem first to establish requirements and success metrics. Order is 1: D | 2: B | 3: A | 4: C.

### Q176
A company wants to build an ML application. Select the correct step to develop a well-architected ML workload: Step 2 (second step).
- A. Deploy model
- B. Develop model
- C. Monitor model
- D. Define business goal and frame ML problem

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q114 / Part 2 of 4 (Original p. 30 · Theory pp. 4-6, 8)
**Explanation:**
B (key): Develop/train and evaluate the model before serving. Order is 1: D | 2: B | 3: A | 4: C.

### Q177
A company wants to build an ML application. Select the correct step to develop a well-architected ML workload: Step 3 (third step).
- A. Deploy model
- B. Develop model
- C. Monitor model
- D. Define business goal and frame ML problem

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q114 / Part 3 of 4 (Original p. 30 · Theory pp. 4-6, 8)
**Explanation:**
A (key): Deploy the validated model for predictions. Order is 1: D | 2: B | 3: A | 4: C.

### Q178
A company wants to build an ML application. Select the correct step to develop a well-architected ML workload: Step 4 (fourth step).
- A. Deploy model
- B. Develop model
- C. Monitor model
- D. Define business goal and frame ML problem

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q114 / Part 4 of 4 (Original p. 30 · Theory pp. 4-6, 8)
**Explanation:**
C (key): Monitor production performance and drift after deployment. Any other order places a stage before its prerequisite. Order is 1: D | 2: B | 3: A | 4: C.

### Q179
A company needs to train an ML model to classify images of different types of animals. The company has a large dataset of labeled images and will not label more data. Which type of learning should the company use to train the model?
- A. Supervised learning
- B. Unsupervised learning
- C. Reinforcement learning
- D. Active learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q116 (Original p. 32 · Theory pp. 4-6, 8)
**Explanation:**
A (key): Labeled images enable supervised classification.
B: Unsupervised learning does not require labels.
C: RL uses reward-based actions.
D: Active learning selects examples for labeling and is not needed to characterize this labeled dataset.

### Q180
Which phase of the ML lifecycle determines compliance and regulatory requirements?
- A. Feature engineering
- B. Model training
- C. Data collection
- D. Business goal identification

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q117 (Original p. 32 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
A: Feature engineering prepares inputs.
B: Training learns model parameters.
C: Collection gathers data after requirements are defined.
D (key): Business goal identification establishes regulatory/compliance constraints up front.

### Q181
A food service company wants to develop an ML model to help decrease daily food waste and increase sales revenue. The company needs to continuously improve the model's accuracy. Which solution meets these requirements?
- A. Use Amazon SageMaker and iterate with newer data.
- B. Use Amazon Personalize and iterate with historical data.
- C. Use Amazon CloudWatch to analyze customer orders.
- D. Use Amazon Rekognition to optimize the model.

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q118 (Original p. 32 · Theory pp. 4-6, 8)
**Explanation:**
A (key): SageMaker supports iterative custom ML using newer data.
B: Personalize is for recommendations, not general waste/demand optimization.
C: CloudWatch monitors systems.
D: Rekognition handles image/video analysis.

### Q182
A manufacturing company uses AI to inspect products and find any damages or defects. Which type of AI application is the company using?
- A. Recommendation system
- B. Natural language processing (NLP)
- C. Computer vision
- D. Image processing

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q121 (Original p. 33 · Theory pp. 4-6, 8)
**Explanation:**
A: Recommendation ranks items.
B: NLP analyzes language.
C (key): Computer vision identifies defects from visual input.
D: Image processing transforms images but is not the most specific AI category for detecting defects.

### Q183
A company is building a mobile app for users who have a visual impairment. The app must be able to hear what users say and provide voice responses. Which solution will meet these requirements?
- A. Use a deep learning neural network to perform speech recognition.
- B. Build ML models to search for patterns in numeric data.
- C. Use generative AI summarization to generate human-like text.
- D. Build custom models for image classification and recognition.

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q132 (Original p. 36 · Theory pp. 4-6, 8)
**Explanation:**
A (key): Speech recognition converts spoken input to usable signals/text.
B: Numeric pattern analysis is not speech recognition.
C: Summarization condenses information rather than hearing speech.
D: Image classification handles visual input, not voice.

### Q184
A company wants to develop ML applications to improve business operations and efficiency. Select the correct ML paradigm for the use case: Binary classification.
- A. Supervised learning
- B. Unsupervised learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q135 / Part 1 of 4 (Original p. 37 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
A (key): Binary classification learns two labels. Unsupervised learning lacks target labels for this task.

### Q185
A company wants to develop ML applications to improve business operations and efficiency. Select the correct ML paradigm for the use case: Multi-class classification.
- A. Supervised learning
- B. Unsupervised learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q135 / Part 2 of 4 (Original p. 37 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
A (key): Multiclass classification learns multiple labels. Unsupervised learning lacks target labels for this task.

### Q186
A company wants to develop ML applications to improve business operations and efficiency. Select the correct ML paradigm for the use case: K-means clustering.
- A. Supervised learning
- B. Unsupervised learning

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q135 / Part 3 of 4 (Original p. 37 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
B (key): K-means groups unlabeled points without target labels.

### Q187
A company wants to develop ML applications to improve business operations and efficiency. Select the correct ML paradigm for the use case: Dimensionality reduction.
- A. Supervised learning
- B. Unsupervised learning

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q135 / Part 4 of 4 (Original p. 37 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
B (key): Dimensionality reduction such as PCA finds lower-dimensional structure without labels. Supervised variants exist, but the source is testing common paradigms.

### Q188
A company wants to find groups for its customers based on the customers’ demographics and buying patterns. Which algorithm should the company use to meet this requirement?
- A. K-nearest neighbors (k-NN)
- B. K-means
- C. Decision tree
- D. Support vector machine

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q138 (Original p. 38 · Theory pp. 4-6, 8)
**Explanation:**
A: k-NN predicts from labeled neighbors.
B (key): K-means clusters customers by similar attributes.
C: Decision trees predict labels/numbers.
D: SVMs typically classify or regress.

### Q189
Which option is a benefit of using infrastructure as code (IaC) in machine learning operations (MLOps)?
- A. IaC eliminates the need for hyperparameter tuning.
- B. IaC always provisions powerful compute instances, contributing to the training of more accurate models.
- C. IaC streamlines the deployment of scalable and consistent ML workloads in cloud environments.
- D. IaC minimizes overall expenses by deploying only low-cost instances.

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q182 (Original p. 52 · Theory pp. 4-6, 8 | Supplement)
**Explanation:**
A: IaC does not remove the need to tune models.
B: IaC provisions specified resources, not automatically the most powerful ones.
C (key): Declarative infrastructure supports reproducible, scalable ML deployments.
D: IaC does not guarantee lowest cost.

### Q190
A financial company wants to flag all credit card activity as possibly fraudulent or non-fraudulent based on transaction data. Which type of ML model meets these requirements?
- A. Regression
- B. Diffusion
- C. Binary classification
- D. Multi-class classification

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q187 (Original p. 53 · Theory pp. 4-6, 8)
**Explanation:**
A: Regression predicts numbers.
B: Diffusion generates content.
C (key): Binary classification selects one of two labels: fraudulent or not fraudulent.
D: Multiclass classification is for more than two classes.

### Q191
Which type of AI model makes numeric predictions?
- A. Diffusion
- B. Regression
- C. Transformer
- D. Multi-modal

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q190 (Original p. 55 · Theory pp. 4-6, 8)
**Explanation:**
A: Diffusion models generate new samples.
B (key): Regression predicts continuous numeric targets.
C: Transformers are an architecture that may support many tasks, not the general numeric prediction category.
D: Multimodal describes input/output modalities.

### Q192
In which stage of the generative AI model lifecycle are tests performed to examine the model's accuracy?
- A. Deployment
- B. Data selection
- C. Fine-tuning
- D. Evaluation

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q202 (Original p. 59 · Theory pp. 4-6, 8)
**Explanation:**
A: Deployment makes a model available.
B: Data selection chooses examples.
C: Fine-tuning adapts parameters.
D (key): Evaluation tests accuracy against expected outputs.

### Q193
Which ML technique uses training data that is labeled with the correct output values?
- A. Supervised learning
- B. Unsupervised learning
- C. Reinforcement learning
- D. Transfer learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q213 (Original p. 61 · Theory pp. 4-6, 8)
**Explanation:**
A (key): Supervised learning uses labels as target outputs.
B: Unsupervised learning uses unlabeled data.
C: RL uses reward feedback.
D: Transfer learning reuses pretrained knowledge and does not define the labeling paradigm.

### Q194
An ecommerce company wants to group customers based on their purchase history and preferences to personalize the user experience of the company's application. Which ML technique should the company use?
- A. Classification
- B. Clustering
- C. Regression
- D. Content generation

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q221 (Original p. 63 · Theory pp. 4-6, 8)
**Explanation:**
A: Classification predicts predefined labels.
B (key): Clustering discovers customer groups based on similarity.
C: Regression predicts numbers.
D: Generation creates content rather than groups.

### Q195
A customer service team is developing an application to analyze customer feedback and automatically classify the feedback into different categories. The categories include product quality, customer service, and delivery experience. Which AI concept does this scenario present?
- A. Computer vision
- B. Natural language processing (NLP)
- C. Recommendation systems
- D. Fraud detection

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q233 (Original p. 66 · Theory pp. 4-6, 8)
**Explanation:**
A: Computer vision handles images/video.
B (key): NLP processes text to classify feedback by category.
C: Recommendations rank relevant items.
D: Fraud detection targets suspicious activity.

### Q196
A company wants to use generative AI to increase developer productivity and software development. The company wants to use Amazon Q Developer. What can Amazon Q Developer do to help the company meet these requirements?
- A. Create software snippets, reference tracking, and open-source license tracking.
- B. Run an application without provisioning or managing servers.
- C. Enable voice commands for coding and providing natural language search.
- D. Convert audio files to text documents by using ML models.

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q012 (Original p. 3 · Theory pp. 6-8, 17 | Supplement)
**Explanation:**
A (key): Q Developer supports code suggestions and reference/license tracking.
B: Serverless application hosting is a different function.
C: Voice control is not the described core coding capability.
D: Speech transcription is Transcribe.

### Q197
A company is building a contact center application and wants to gain insights from customer conversations. The company wants to analyze and extract key information from the audio of the customer calls. Which solution meets these requirements?
- A. Build a conversational chatbot by using Amazon Lex.
- B. Transcribe call recordings by using Amazon Transcribe.
- C. Extract information from call recordings by using Amazon SageMaker Model Monitor.
- D. Create classification labels by using Amazon Comprehend.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q016 (Original p. 4 · Theory pp. 6-8, 17)
**Explanation:**
A: Lex builds conversational interfaces.
B (key): Transcribe converts call audio to text for analysis (Call Analytics can extract insights).
C: Model Monitor detects production drift.
D: Comprehend analyzes text, not raw audio directly.

### Q198
An ecommerce company wants to build a solution to determine customer sentiments based on written customer reviews of products. Which AWS services meet these requirements? (Choose two.)
- A. Amazon Lex
- B. Amazon Comprehend
- C. Amazon Polly
- D. Amazon Bedrock
- E. Amazon Rekognition

**Answer: BD**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q045 (Original p. 11 · Theory pp. 6-8, 17)
**Explanation:**
A: Lex builds bots.
B (key): Comprehend has sentiment analysis.
C: Polly synthesizes speech.
D (key): Bedrock FMs can classify review sentiment.
E: Rekognition analyzes images/video.

### Q199
A company manually reviews all submitted resumes in PDF format. As the company grows, the company expects the volume of resumes to exceed the company's review capacity. The company needs an automated system to convert the PDF resumes into plain text format for additional processing. Which AWS service meets this requirement?
- A. Amazon Textract
- B. Amazon Personalize
- C. Amazon Lex
- D. Amazon Transcribe

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q068 (Original p. 18 · Theory pp. 6-8, 17)
**Explanation:**
A (key): Textract extracts text and fields from resumes/PDFs.
B: Personalize recommends items.
C: Lex builds chatbots.
D: Transcribe converts audio to text.

### Q200
A company wants to display the total sales for its top-selling products across various retail locations in the past 12 months. Which AWS solution should the company use to automate the generation of graphs?
- A. Amazon Q in Amazon EC2
- B. Amazon Q Developer
- C. Amazon Q in Amazon QuickSight
- D. Amazon Q in AWS Chatbot

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q074 (Original p. 19 · Theory pp. 6-8, 17 | Supplement)
**Explanation:**
A: EC2 is compute, not BI assistant.
B: Q Developer assists coding.
C (key): Q in QuickSight supports natural-language analytics and visualization.
D: AWS Chatbot supports operational notifications/chat integrations.

### Q201
A software company builds tools for customers. The company wants to use AI to increase software development productivity. Which solution will meet these requirements?
- A. Use a binary classification model to generate code reviews.
- B. Install code recommendation software in the company's developer tools.
- C. Install a code forecasting tool to predict potential code issues.
- D. Use a natural language processing (NLP) tool to generate code.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q092 (Original p. 24 · Theory pp. 6-8, 17)
**Explanation:**
A: Classification assigns labels, not code review generation.
B (key): Code recommendation tools directly assist developers inside their workflow.
C: Forecasting is not the main coding assistant function.
D: NLP can generate code but is a broad technique rather than the direct integrated solution.

### Q202
A company wants to create a new solution by using AWS Glue. The company has minimal programming experience with AWS Glue. Which AWS service can help the company use AWS Glue?
- A. Amazon Q Developer
- B. AWS Config
- C. Amazon Personalize
- D. Amazon Comprehend

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q099 (Original p. 25 · Theory pp. 6-8, 17 | Supplement)
**Explanation:**
A (key): Q Developer can assist with writing and understanding Glue code.
B: Config tracks configuration compliance.
C: Personalize recommends items.
D: Comprehend analyzes text.

### Q203
An ecommerce company wants to improve search engine recommendations by customizing the results for each user of the company’s ecommerce platform. Which AWS service meets these requirements?
- A. Amazon Personalize
- B. Amazon Kendra
- C. Amazon Rekognition
- D. Amazon Transcribe

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q127 (Original p. 35 · Theory pp. 6-8, 17)
**Explanation:**
A (key): Personalize adapts recommendations to each user.
B: Kendra focuses enterprise search.
C: Rekognition handles vision.
D: Transcribe handles speech-to-text.

### Q204
A company wants to identify harmful language in the comments section of social media posts by using an ML model. The company will not use labeled data to train the model. Which strategy should the company use to identify harmful language?
- A. Use Amazon Rekognition moderation.
- B. Use Amazon Comprehend toxicity detection.
- C. Use Amazon SageMaker built-in algorithms to train the model.
- D. Use Amazon Polly to monitor comments.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q151 (Original p. 45 · Theory pp. 6-8, 17 | Supplement)
**Explanation:**
A: Rekognition moderates visual content.
B (key): Comprehend toxicity detection analyzes harmful text.
C: A custom SageMaker model adds training effort.
D: Polly synthesizes speech.

### Q205
A manufacturing company wants to create product descriptions in multiple languages. Which AWS service will automate this task?
- A. Amazon Translate
- B. Amazon Transcribe
- C. Amazon Kendra
- D. Amazon Polly

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q154 (Original p. 45 · Theory pp. 6-8, 17 | Supplement)
**Explanation:**
A (key): Translate converts product descriptions between languages.
B: Transcribe converts audio to text.
C: Kendra searches documents.
D: Polly converts text to speech.

### Q206
A medical company wants to develop an AI application that can access structured patient records, extract relevant information, and generate concise summaries. Which solution will meet these requirements?
- A. Use Amazon Comprehend Medical to extract relevant medical entities and relationships. Apply rule-based logic to structure and format summaries.
- B. Use Amazon Personalize to analyze patient engagement patterns. Integrate the output with a general purpose text summarization tool.
- C. Use Amazon Textract to convert scanned documents into digital text. Design a keyword extraction system to generate summaries.
- D. Implement Amazon Kendra to provide a searchable index for medical records. Use a template-based system to format summaries.

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q158 (Original p. 47 · Theory pp. 6-8, 17 | Supplement)
**Explanation:**
A (key): Comprehend Medical extracts clinical entities/relationships; rules structure the summary.
B: Personalize is for recommendations, not clinical extraction.
C: Textract targets scanned documents, not already structured records.
D: Kendra indexes/searches records, but does not directly extract medical relationships.

### Q207
A hospital wants to use a generative AI solution with speech-to-text functionality to help improve employee skills in dictating clinical notes. Which AWS service meets these requirements?
- A. Amazon Q Developer
- B. Amazon Polly
- C. Amazon Rekognition
- D. AWS HealthScribe

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q189 (Original p. 54 · Theory pp. 6-8, 17 | Supplement)
**Explanation:**
A: Q Developer assists programming.
B: Polly converts text to speech.
C: Rekognition analyzes visuals.
D (key): HealthScribe supports clinical conversation transcription and documentation. Supplement: clinical AI service not detailed in the new notes.

### Q208
An animation company wants to provide subtitles for its content. Which AWS service meets this requirement?
- A. Amazon Comprehend
- B. Amazon Polly
- C. Amazon Transcribe
- D. Amazon Translate

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Source:** 233 Explained · AIF-C01 Q220 (Original p. 62 · Theory pp. 6-8, 17)
**Explanation:**
A: Comprehend analyzes existing text.
B: Polly turns text into audio.
C (key): Transcribe produces speech transcripts/subtitles with timing.
D: Translate converts between languages, but does not create speech transcripts by itself.

### Q209
A law firm wants to build an AI application by using large language models (LLMs). The application will read legal documents and extract key points from the documents. Which solution meets these requirements?
- A. Build an automatic named entity recognition system.
- B. Create a recommendation engine.
- C. Develop a summarization chatbot.
- D. Develop a multi-language translation system.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q002 (Original p. 1 · Theory pp. 9-12)
**Explanation:**
A: NER extracts named entities, not a summary.
B: Recommendations rank items.
C (key): Summarization extracts the key points in concise form.
D: Translation changes language rather than condensing content.

### Q210
A company wants to use language models to create an application for inference on edge devices. The inference must have the lowest latency possible. Which solution will meet these requirements?
- A. Deploy optimized small language models (SLMs) on edge devices.
- B. Deploy optimized large language models (LLMs) on edge devices.
- C. Incorporate a centralized small language model (SLM) API for asynchronous communication with edge devices.
- D. Incorporate a centralized large language model (LLM) API for asynchronous communication with edge devices.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q010 (Original p. 3 · Theory pp. 9-12 | Supplement)
**Explanation:**
A (key): A compact local model reduces compute and network delay.
B: A larger local model generally demands more resources.
C: Centralized small-model calls add network delay.
D: Centralized large-model calls also add network delay.

### Q211
Which option is a use case for generative AI models?
- A. Improving network security by using intrusion detection systems
- B. Creating photorealistic images from text descriptions for digital marketing
- C. Enhancing database performance by using optimized indexing
- D. Analyzing financial data to forecast stock market trends

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q022 (Original p. 6 · Theory pp. 9-12)
**Explanation:**
A: Intrusion detection is typically predictive.
B (key): Generating images from descriptions creates new content.
C: Database indexing is infrastructure optimization.
D: Stock forecasting predicts values.

### Q212
A company wants to build a generative AI application by using Amazon Bedrock and needs to choose a foundation model (FM). The company wants to know how much information can fit into one prompt. Which consideration will inform the company's decision?
- A. Temperature
- B. Context window
- C. Batch size
- D. Model size

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q023 (Original p. 6 · Theory pp. 9-12)
**Explanation:**
A: Temperature controls sampling randomness.
B (key): Context window limits tokens the model can process.
C: Batch size controls examples processed together.
D: Parameter count does not directly define context capacity.

### Q213
A company has terabytes of data in a database that the company can use for business analysis. The company wants to build an AI-based application that can build a SQL query from input text that employees provide. The employees have minimal experience with technology. Which solution meets these requirements?
- A. Generative pre-trained transformers (GPT)
- B. Residual neural network
- C. Support vector machine
- D. WaveNet

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q035 (Original p. 9 · Theory pp. 9-12)
**Explanation:**
A (key): GPT-style generation converts natural-language requests into SQL.
B: Residual networks are commonly used for vision.
C: SVMs classify/regress rather than generate SQL.
D: WaveNet is associated with audio generation.

### Q214
A company is building an application that needs to generate synthetic data that is based on existing data. Which type of model can the company use to meet this requirement?
- A. Generative adversarial network (GAN)
- B. XGBoost
- C. Residual neural network
- D. WaveNet

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q055 (Original p. 14 · Theory pp. 9-12)
**Explanation:**
A (key): GANs generate synthetic samples resembling real training data.
B: XGBoost is predictive boosting.
C: Residual networks are an architecture, not specifically a synthetic-data generator.
D: WaveNet specializes in audio; GAN is general-purpose here.

### Q215
A company has documents that are missing some words because of a database error. The company wants to build an ML model that can suggest potential words to fill in the missing text. Which type of model meets this requirement?
- A. Topic modeling
- B. Clustering models
- C. Prescriptive ML models
- D. BERT-based models

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q073 (Original p. 19 · Theory pp. 9-12)
**Explanation:**
A: Topic modeling discovers themes.
B: Clustering groups observations.
C: Prescriptive models recommend actions.
D (key): BERT's masked-language modeling predicts missing tokens from context.

### Q216
An AI practitioner is using a large language model (LLM) to create content for marketing campaigns. The generated content sounds plausible and factual but is incorrect. Which problem is the LLM having?
- A. Data leakage
- B. Hallucination
- C. Overfitting
- D. Underfitting

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q077 (Original p. 20 · Theory pp. 9-12)
**Explanation:**
A: Data leakage exposes data or contaminates evaluation.
B (key): Plausible fabricated facts are hallucinations.
C: Overfitting is poor generalization from memorization.
D: Underfitting is failure to learn adequate patterns.

### Q217
What are tokens in the context of generative AI models?
- A. Tokens are the basic units of input and output that a generative AI model operates on, representing words, subwords, or other linguistic units.
- B. Tokens are the mathematical representations of words or concepts used in generative AI models.
- C. Tokens are the pre-trained weights of a generative AI model that are fine-tuned for specific tasks.
- D. Tokens are the specific prompts or instructions given to a generative AI model to generate output.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q082 (Original p. 21 · Theory pp. 9-12)
**Explanation:**
A (key): Tokens are units of input/output such as word pieces.
B: Numerical semantic representations are embeddings.
C: Weights are learned parameters.
D: Prompts are instructions made of tokens, not tokens themselves.

### Q218
A company wants to use large language models (LLMs) to produce code from natural language code comments. Which LLM feature meets these requirements?
- A. Text summarization
- B. Text generation
- C. Text completion
- D. Text classification

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q105 (Original p. 28 · Theory pp. 9-12 | Supplement)
**Explanation:**
A: Summarization condenses text.
B (key): Text generation produces code from comments.
C: Text completion could assist coding, but the broader stated task is generation.
D: Classification assigns categories.

### Q219
A pharmaceutical company wants to analyze user reviews of new medications and provide a concise overview for each medication. Which solution meets these requirements?
- A. Create a time-series forecasting model to analyze the medication reviews by using Amazon Personalize.
- B. Create medication review summaries by using Amazon Bedrock large language models (LLMs).
- C. Create a classification model that categorizes medications into different groups by using Amazon SageMaker.
- D. Create medication review summaries by using Amazon Rekognition.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q112 (Original p. 30 · Theory pp. 9-12)
**Explanation:**
A: Personalize recommends items rather than forecasting review summaries.
B (key): Bedrock LLMs summarize text reviews.
C: Classification groups medications, not concise overviews.
D: Rekognition analyzes images/video.

### Q220
A financial company is using ML to help with some of the company’s tasks. Which option is a use of generative AI models?
- A. Summarizing customer complaints
- B. Classifying customers based on product usage
- C. Segmenting customers based on type of investments
- D. Forecasting revenue for certain products

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q157 (Original p. 46 · Theory pp. 9-12)
**Explanation:**
A (key): Summarization generates new condensed text.
B: Classification assigns labels.
C: Segmentation groups customers.
D: Forecasting predicts numerical values.

### Q221
A company is building an AI application to summarize books of varying lengths. During testing, the application fails to summarize some books. Why does the application fail to summarize some books?
- A. The temperature is set too high.
- B. The selected model does not support fine-tuning.
- C. The Top P value is too high.
- D. The input tokens exceed the model’s context size.

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q160 (Original p. 47 · Theory pp. 9-12)
**Explanation:**
A: Temperature affects randomness.
B: Fine-tuning availability is unrelated to maximum prompt length.
C: Top-p controls sampling.
D (key): Long book inputs may exceed the context window.

### Q222
What is tokenization used for in natural language processing (NLP)?
- A. To encrypt text data
- B. To compress text files
- C. To break text into smaller units for processing
- D. To translate text between languages

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q162 (Original p. 47 · Theory pp. 9-12 | Supplement)
**Explanation:**
A: Encryption protects data.
B: Compression reduces file size.
C (key): Tokenization divides text into units a model processes.
D: Translation changes language.

### Q223
Which option is a characteristic of transformer-based language models?
- A. Transformer-based language models use convolutional layers to apply filters across an input to capture local patterns through filtered views.
- B. Transformer-based language models can process only text data.
- C. Transformer-based language models use self-attention mechanisms to capture contextual relationships.
- D. Transformer-based language models process data sequences one element at a time in cyclic iterations.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q163 (Original p. 48 · Theory pp. 9-12)
**Explanation:**
A: Convolution is characteristic of CNNs, not the defining transformer mechanism.
B: Transformers can also handle other modalities.
C (key): Self-attention captures contextual relationships across tokens.
D: Recurrent processing is characteristic of RNNs.

### Q224
A manufacturing company has an application that ingests consumer complaints from publicly available sources. The application uses complex hard-coded logic to process the complaints. The company wants to scale this logic across markets and product lines. Which advantage do generative AI models offer for this scenario?
- A. Predictability of outputs
- B. Adaptability
- C. Less sensitivity to changes in inputs
- D. Explainability

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q186 (Original p. 53 · Theory pp. 9-12)
**Explanation:**
A: GenAI can be nondeterministic, not inherently more predictable.
B (key): Adaptability lets the application handle varied complaints without rigid hand-coded rules.
C: Sensitivity to inputs can remain.
D: FMs can be less explainable than rules.

### Q225
An education company waftion. The application will give users the ability to enter text or provide a picture of a question. The application will respond with a written answer and an explanation of the written answer. Which model type meets these requirements?
- A. Computer vision model
- B. Large multi-modal language model
- C. Diffusion model
- D. Text-to-speech model

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q201 (Original p. 59 · Theory pp. 9-12 | Supplement)
**Explanation:**
A: Computer vision alone does not necessarily understand text and generate written explanations.
B (key): A multimodal language model handles image/text inputs and text output.
C: Diffusion primarily generates images.
D: Text-to-speech produces audio.
Note: Source stem contains a typographical corruption ("waftion"); the remaining requirements are clear.

### Q226
A company is using a pre-trained large language model (LLM) to build a chatbot for product recommendations. The company needs the LLM outputs to be short and written in a specific language. Which solution will align the LLM response quality with the company's expectations?
- A. Adjust the prompt.
- B. Choose an LLM of a different size.
- C. Increase the temperature.
- D. Increase the Top K value.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q005 (Original p. 2 · Theory pp. 10-12)
**Explanation:**
A (key): Specify response language and brevity in the prompt, without retraining.
B: Changing size does not guarantee format.
C: Higher temperature increases randomness.
D: Higher top-k expands candidate tokens.

### Q227
A company wants to make a chatbot to help customers. The chatbot will help solve technical problems without human intervention. The company chose a foundation model (FM) for the chatbot. The chatbot needs to produce responses that adhere to company tone. Which solution meets these requirements?
- A. Set a low limit on the number of tokens the FM can produce.
- B. Use batch inferencing to process detailed responses.
- C. Experiment and refine the prompt until the FM produces the desired responses.
- D. Define a higher number for the temperature parameter.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q024 (Original p. 6 · Theory pp. 10-12)
**Explanation:**
A: Token limit affects length, not tone.
B: Batch inference affects processing schedule.
C (key): Iterative prompt refinement establishes desired tone.
D: Higher temperature increases variation rather than brand consistency.

### Q228
A company wants to use a large language model (LLM) on Amazon Bedrock for sentiment analysis. The company wants to classify the sentiment of text passages as positive or negative. Which prompt engineering strategy meets these requirements?
- A. Provide examples of text passages with corresponding positive or negative labels in the prompt followed by the new text passage to be classified.
- B. Provide a detailed explanation of sentiment analysis and how LLMs work in the prompt.
- C. Provide the new text passage to be classified without any additional context or examples.
- D. Provide the new text passage with a few examples of unrelated tasks, such as text summarization or question answering.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q025 (Original p. 6 · Theory pp. 10-12)
**Explanation:**
A (key): Relevant labeled examples demonstrate the sentiment task (few-shot).
B: Theory alone does not demonstrate the target output.
C: Zero-shot has no examples.
D: Unrelated examples fail to illustrate sentiment labels.

### Q229
A company wants to use a pre-trained generative AI model to generate content for its marketing campaigns. The company needs to ensure that the generated content aligns with the company's brand voice and messaging requirements. Which solution meets these requirements?
- A. Optimize the model's architecture and hyperparameters to improve the model's overall performance.
- B. Increase the model's complexity by adding more layers to the model's architecture.
- C. Create effective prompts that provide clear instructions and context to guide the model's generation.
- D. Select a large, diverse dataset to pre-train a new generative model.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q048 (Original p. 12 · Theory pp. 10-12)
**Explanation:**
A: Architecture optimization is more invasive than instructions.
B: More layers require training.
C (key): Prompts specify voice, context and style without changing weights.
D: Pretraining a new model is unnecessary.

### Q230
A company wants to use a large language model (LLM) on Amazon Bedrock for sentiment analysis. The company needs the LLM to produce more consistent responses to the same input prompt. Which adjustment to an inference parameter should the company make to meet these requirements?
- A. Decrease the temperature value.
- B. Increase the temperature value.
- C. Decrease the length of output tokens.
- D. Increase the maximum generation length.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q065 (Original p. 17 · Theory pp. 10-12)
**Explanation:**
A (key): Lower temperature makes sampling more focused and consistent.
B: Higher temperature increases variation.
C: Shorter output changes length, not sampling.
D: Longer output does not improve consistency.

### Q231
An education provider is building a question and answer application that uses a generative AI model to explain complex concepts. The education provider wants to automatically change the style of the model response depending on who is asking the question. The education provider will give the model the age range of the user who has asked the question. Which solution meets these requirements with the LEAST implementation effort?
- A. Fine-tune the model by using additional training data that is representative of the various age ranges that the application will support.
- B. Add a role description to the prompt context that instructs the model of the age range that the response should target.
- C. Use chain-of-thought reasoning to deduce the correct style and complexity for a response suitable for that user.
- D. Summarize the response text depending on the age of the user so that younger users receive shorter responses.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q069 (Original p. 18 · Theory pp. 10-12)
**Explanation:**
A: Fine-tuning is more expensive than changing context.
B (key): Role/age instructions dynamically tailor explanation style.
C: Reasoning alone need not produce correct age-specific tone.
D: Shortening does not ensure appropriate language.

### Q232
A company is building a chatbot to improve user experience. The company is using a large language model (LLM) from Amazon Bedrock for intent detection. The company wants to use few-shot learning to improve intent detection accuracy. Which additional data does the company need to meet these requirements?
- A. Pairs of chatbot responses and correct user intents
- B. Pairs of user messages and correct chatbot responses
- C. Pairs of user messages and correct user intents
- D. Pairs of user intents and correct chatbot responses

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q075 (Original p. 20 · Theory pp. 10-12)
**Explanation:**
A: Bot responses are not the incoming text being classified.
B: Message-response pairs teach generation.
C (key): User message-intent pairs demonstrate intent classification.
D: Intent-response pairs teach answer generation, not detecting intent from messages.

### Q233
A company is using few-shot prompting on a base model that is hosted on Amazon Bedrock. The model currently uses 10 examples in the prompt. The model is invoked once daily and is performing well. The company wants to lower the monthly cost. Which solution will meet these requirements?
- A. Customize the model by using fine-tuning.
- B. Decrease the number of tokens in the prompt.
- C. Increase the number of tokens in the prompt.
- D. Use Provisioned Throughput.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q076 (Original p. 20 · Theory pp. 10-12)
**Explanation:**
A: Fine-tuning adds training expense for a once-daily workload.
B (key): Remove unnecessary examples/tokens to reduce inference cost while testing quality.
C: More tokens usually increase cost.
D: Reserved capacity is unnecessary at very low usage.

### Q234
A company is using Retrieval Augmented Generation (RAG) with Amazon Bedrock and Stable Diffusion to generate product images based on text descriptions. The results are often random and lack specific details. The company wants to increase the specificity of the generated images. Which solution meets these requirements?
- A. Increase the number of generation steps.
- B. Use the MASK_IMAGE_BLACK mask source option.
- C. Increase the classifier-free guidance (CFG) scale.
- D. Increase the prompt strength.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q097 (Original p. 25 · Theory pp. 10-12 | Supplement)
**Explanation:**
A: More diffusion steps may refine detail but do not directly control prompt adherence.
B: A mask selects image editing regions.
C (key): Higher CFG scale increases adherence to the conditioning prompt.
D: Prompt strength can be model-specific; CFG is the explicit text guidance control. Supplement: diffusion-specific parameter.

### Q235
A company notices that its foundation model (FM) generates images that are unrelated to the prompts. The company wants to modify the prompt techniques to decrease unrelated images. Which solution meets these requirements?
- A. Use zero-shot prompts.
- B. Use negative prompts.
- C. Use positive prompts.
- D. Use ambiguous prompts.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q107 (Original p. 28 · Theory pp. 10-12)
**Explanation:**
A: Zero-shot just omits examples.
B (key): Negative prompts specify unwanted image content to exclude.
C: Positive prompts specify desired content, but the key targets excluding irrelevant output.
D: Ambiguity worsens alignment.

### Q236
A company wants to use a large language model (LLM) to generate concise, feature-specific descriptions for the company’s products. Which prompt engineering technique meets these requirements?
- A. Create one prompt that covers all products. Edit the responses to make the responses more specific, concise, and tailored to each product.
- B. Create prompts for each product category that highlight the key features. Include the desired output format and length for each prompt response.
- C. Include a diverse range of product features in each prompt to generate creative and unique descriptions.
- D. Provide detailed, product-specific prompts to ensure precise and customized descriptions.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q108 (Original p. 28 · Theory pp. 10-12)
**Explanation:**
A: Generic prompt plus editing adds effort.
B (key): Category-specific features plus explicit length/format meet both requirements.
C: Diverse creative features can undermine specificity.
D: Detailed per-product prompts improve specificity but do not explicitly constrain concision/format.

### Q237
An AI practitioner is developing a prompt for an Amazon Titan model. The model is hosted on Amazon Bedrock. The AI practitioner is using the model to solve numerical reasoning challenges. The AI practitioner adds the following phrase to the end of the prompt: “Ask the model to show its work by explaining its reasoning step by step.” Which prompt engineering technique is the AI practitioner using?
- A. Chain-of-thought prompting
- B. Prompt injection
- C. Few-shot prompting
- D. Prompt templating

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q130 (Original p. 36 · Theory pp. 10-12)
**Explanation:**
A (key): Chain-of-thought prompting guides multi-step reasoning.
B: Injection attempts to override instructions.
C: Few-shot provides examples.
D: Templates reuse prompt structure, not necessarily reasoning steps.

### Q238
A company wants to enhance response quality for a large language model (LLM) for complex problem-solving tasks. The tasks require detailed reasoning and a step-by-step explanation process. Which prompt engineering technique meets these requirements?
- A. Few-shot prompting
- B. Zero-shot prompting
- C. Directional stimulus prompting
- D. Chain-of-thought prompting

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q133 (Original p. 36 · Theory pp. 10-12)
**Explanation:**
A: Few-shot offers demonstrations.
B: Zero-shot gives no examples.
C: Directional stimulus provides hints.
D (key): Chain-of-thought guides multi-step problem solving.

### Q239
A company’s large language model (LLM) is experiencing hallucinations. How can the company decrease hallucinations?
- A. Set up Agents for Amazon Bedrock to supervise the model training.
- B. Use data pre-processing and remove any data that causes hallucinations.
- C. Decrease the temperature inference parameter for the model.
- D. Use a foundation model (FM) that is trained to not hallucinate.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q139 (Original p. 39 · Theory pp. 10-12)
**Explanation:**
A: Agents orchestrate tasks, not supervise model training.
B: Removing bad data can help during training but is not a direct inference fix.
C (key): Lower temperature may reduce random unsupported outputs.
D: No FM is guaranteed never to hallucinate. Grounding and validation remain important.

### Q240
A company is using a large language model (LLM) on Amazon Bedrock to build a chatbot. The chatbot processes customer support requests. To resolve a request, the customer and the chatbot must interact a few times. Which solution gives the LLM the ability to use content from previous customer messages?
- A. Turn on model invocation logging to collect messages.
- B. Add messages to the model prompt.
- C. Use Amazon Personalize to save conversation history.
- D. Use Provisioned Throughput for the LLM.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q140 (Original p. 39 · Theory pp. 10-12)
**Explanation:**
A: Logging stores messages for audit, not automatic context.
B (key): Adding conversation messages to the prompt provides history.
C: Personalize is a recommendation service.
D: Provisioned Throughput addresses capacity, not memory.

### Q241
A company is training its employees on how to structure prompts for foundation models. Select the correct prompt engineering technique for the prompt template: "Classify the following text as either sports, politics, or entertainment: [input text]."
- A. Chain-of-thought reasoning
- B. Few-shot learning
- C. Zero-shot learning

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q143 / Part 1 of 3 (Original p. 40 · Theory pp. 10-12)
**Explanation:**
C (key): No examples or reasoning request, so zero-shot.

### Q242
A company is training its employees on how to structure prompts for foundation models. Select the correct prompt engineering technique for the prompt template: "A [image 1], [image 2], and [image 3] are examples of [target class]. Classify the following image as [target class]."
- A. Chain-of-thought reasoning
- B. Few-shot learning
- C. Zero-shot learning

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q143 / Part 2 of 3 (Original p. 40 · Theory pp. 10-12)
**Explanation:**
B (key): Three examples demonstrate the task, so few-shot rather than zero-shot or explicit reasoning.

### Q243
A company is training its employees on how to structure prompts for foundation models. Select the correct prompt engineering technique for the prompt template: "[Question.] [Instructions to follow.] Think step by step and walk me through your thinking."
- A. Chain-of-thought reasoning
- B. Few-shot learning
- C. Zero-shot learning

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q143 / Part 3 of 3 (Original p. 40 · Theory pp. 10-12)
**Explanation:**
A (key): Step-by-step reasoning instruction is chain-of-thought, not an example-count technique.

### Q244
A company wants to improve the accuracy of the responses from a generative AI application. The application uses a foundation model (FM) on Amazon Bedrock. Which solution meets these requirements MOST cost-effectively?
- A. Fine-tune the FM.
- B. Retrain the FM.
- C. Train a new FM.
- D. Use prompt engineering.

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q150 (Original p. 43 · Theory pp. 10-12)
**Explanation:**
A: Fine-tuning needs data and training.
B: Retraining is more expensive.
C: Training a new FM is unnecessary.
D (key): Prompt engineering can improve response quality with minimal overhead and no weight changes.

### Q245
Which technique breaks a complex task into smaller subtasks that are sent sequentially to a large language model (LLM)?
- A. One-shot prompting
- B. Prompt chaining
- C. Tree of thoughts
- D. Retrieval Augmented Generation (RAG)

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q168 (Original p. 49 · Theory pp. 10-12 | Supplement)
**Explanation:**
A: One-shot provides one demonstration.
B (key): Prompt chaining passes sequential subtasks/results through multiple prompts.
C: Tree of thoughts explores alternative reasoning branches.
D: RAG retrieves external context rather than decomposing tasks.

### Q246
A company is creating an agent for its application by using Amazon Bedrock Agents. The agent is performing well, but the company wants to improve the agent’s accuracy by providing some specific examples. Which solution meets these requirements?
- A. Modify the advanced prompts for the agent to include the examples.
- B. Create a guardrail for the agent that includes the examples.
- C. Use Amazon SageMaker Ground Truth to label the examples.
- D. Run a script in AWS Lambda that adds the examples to the training dataset.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q181 (Original p. 52 · Theory pp. 10-12)
**Explanation:**
A (key): Modify the agent's advanced prompts to add examples without changing weights.
B: Guardrails restrict unsafe output, not teach task examples.
C: Ground Truth labels training data.
D: Lambda editing a dataset does not change the agent's prompt behavior unless another process uses it.

### Q247
A company wants to add generative AI functionality to its application by integrating a large language model (LLM). The responses from the LLM must be as deterministic and as stable as possible. Which solution meets these requirements?
- A. Configure the application to automatically set the temperature parameter to 0 when submitting the prompt to the LLM.
- B. Configure the application to automatically add "make your response deterministic" at the end of the prompt before submitting the prompt to the LLM.
- C. Configure the application to automatically add "make your response deterministic" at the beginning of the prompt before submitting the prompt to the LLM.
- D. Configure the application to automatically set the temperature parameter to 1 when submitting the prompt to the LLM.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q204 (Original p. 59 · Theory pp. 10-12)
**Explanation:**
A (key): Temperature zero usually minimizes sampling randomness.
B: A textual request for determinism does not set the sampling algorithm.
C: Repeating such instructions at the end also does not control sampling.
D: Temperature one generally allows more variation.
Caution: zero temperature cannot guarantee bit-for-bit identical results across all runs.

### Q248
Which term refers to the instructions given to foundation models (FMs) so that the FMs provide a more accurate response to a question?
- A. Prompt
- B. Direction
- C. Dialog
- D. Translation

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q206 (Original p. 60 · Theory pp. 10-12)
**Explanation:**
A (key): A prompt is an instruction/input given to the FM.
B: Direction is a generic word, not the standard technical term.
C: Dialog is the conversation.
D: Translation converts languages.

### Q249
Which large language model (LLM) parameter controls the number of possible next words or tokens considered at each step of the text generation process?
- A. Maximum tokens
- B. Top K
- C. Temperature
- D. Batch size

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q214 (Original p. 61 · Theory pp. 10-12)
**Explanation:**
A: Max tokens caps response length.
B (key): Top-k controls the number of candidate next tokens.
C: Temperature changes sampling distribution.
D: Batch size is the number of examples processed together.

### Q250
A company wants to use a large language model (LLM) to generate product descriptions. The company wants to give the model example descriptions that follow a format. Which prompt engineering technique will generate descriptions that match the format?
- A. Zero-shot prompting
- B. Chain-of-thought prompting
- C. One-shot prompting
- D. Few-shot prompting

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q216 (Original p. 62 · Theory pp. 10-12)
**Explanation:**
A: Zero-shot uses no examples.
B: Chain-of-thought guides logical reasoning.
C: One-shot provides one example.
D (key): Few-shot provides multiple example descriptions demonstrating the required format.

### Q251
A grocery store wants to create a chatbot to help customers find products in the store. The chatbot must check the inventory in real time and provide the product location in the store. Which prompt engineering technique should the store use to build the chatbot?
- A. Zero-shot prompting
- B. Few-shot prompting
- C. Least-to-most prompting
- D. Reasoning and acting (ReAct) prompting

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q218 (Original p. 62 · Theory pp. 10-12 | Supplement)
**Explanation:**
A: Zero-shot gives instructions without examples.
B: Few-shot supplies demonstrations.
C: Least-to-most solves progressively smaller parts.
D (key): ReAct combines reasoning and tool actions to consult current inventory and locations.

### Q252
An AI practitioner wants to generate more diverse and more creative outputs from a large language model (LLM). How should the AI practitioner adjust the inference parameter?
- A. Increase the temperature value.
- B. Decrease the Top K value.
- C. Increase the response length.
- D. Decrease the prompt length.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q224 (Original p. 63 · Theory pp. 10-12)
**Explanation:**
A (key): Higher temperature increases sampling diversity and creativity.
B: Lower top-k restricts candidates.
C: Longer output does not necessarily increase randomness.
D: Shorter prompts do not directly adjust sampling diversity.

### Q253
A company uses a foundation model (FM) from Amazon Bedrock for an AI search tool. The company wants to fine-tune the model to be more accurate by using the company's data. Which strategy will successfully fine-tune the model?
- A. Provide labeled data with the prompt field and the completion fielD.
- B. Prepare the training dataset by creating a .txt file that contains multiple lines in .csv format.
- C. Purchase Provisioned Throughput for Amazon Bedrock.
- D. Train the model on journals and textbooks.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q019 (Original p. 5 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
A (key): Labeled prompt/completion pairs provide supervised examples.
B: The stated TXT/CSV format is not the expected format for the described job.
C: Throughput serves models, not training data.
D: Generic books lack the company's task-specific labels. Supplement: use the required model-specific JSONL schema.

### Q254
A research company implemented a chatbot by using a foundation model (FM) from Amazon Bedrock. The chatbot searches for answers to questions from a large database of research papers. After multiple prompt engineering attempts, the company notices that the FM is performing poorly because of the complex scientific terms in the research papers. How can the company improve the performance of the chatbot?
- A. Use few-shot prompting to define how the FM can answer the questions.
- B. Use domain adaptation fine-tuning to adapt the FM to complex scientific terms.
- C. Change the FM inference parameters.
- D. Clean the research paper data to remove complex scientific terms.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q064 (Original p. 17 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
A: Examples can guide output but may not teach specialized terminology sufficiently.
B (key): Domain-adaptation fine-tuning improves specialized language behavior.
C: Inference settings affect sampling, not domain training.
D: Removing scientific terms discards necessary information.

### Q255
Which option is a benefit of ongoing pre-training when fine-tuning a foundation model (FM)?
- A. Helps decrease the model's complexity
- B. Improves model performance over time
- C. Decreases the training time requirement
- D. Optimizes model inference time

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q081 (Original p. 21 · Theory pp. 10-12, 16)
**Explanation:**
A: Continued pretraining does not necessarily reduce model size.
B (key): Additional relevant data can improve domain performance over time.
C: Additional training consumes compute.
D: Inference speed is not necessarily improved.

### Q256
A company has a foundation model (FM) that was customized by using Amazon Bedrock to answer customer queries about products. The company wants to validate the model's responses to new types of queries. The company needs to upload a new dataset that Amazon Bedrock can use for validation. Which AWS service meets these requirements?
- A. Amazon S3
- B. Amazon Elastic Block Store (Amazon EBS)
- C. Amazon Elastic File System (Amazon EFS)
- D. AWS Snowcone

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q085 (Original p. 22 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
A (key): S3 stores the validation dataset for Bedrock customization/evaluation.
B: EBS is attached block storage.
C: EFS is shared file storage.
D: Snowcone is an edge data-transfer device.

### Q257
A company wants to keep its foundation model (FM) relevant by using the most recent data. The company wants to implement a model training strategy that includes regular updates to the FM. Which solution meets these requirements?
- A. Batch learning
- B. Continuous pre-training
- C. Static training
- D. Latent training

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q134 (Original p. 37 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
A: Batch learning trains on fixed datasets.
B (key): Continuous pretraining updates model knowledge through additional data.
C: Static training leaves the model unchanged.
D: Latent training is not the named method for ongoing updates.

### Q258
A company wants more customized responses to its generative AI models’ prompts. Select the correct customization methodology for the use case: The models must be taught a new domain-specific task.
- A. Continued pre-training
- B. Data augmentation
- C. Model fine-tuning

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q155 / Part 1 of 3 (Original p. 45 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
C (key): Fine-tuning adapts the model to a specific task using examples; pretraining is broader, augmentation creates data.

### Q259
A company wants more customized responses to its generative AI models’ prompts. Select the correct customization methodology for the use case: A limited amount of labeled data is available and more data is needed.
- A. Continued pre-training
- B. Data augmentation
- C. Model fine-tuning

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q155 / Part 2 of 3 (Original p. 45 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
B (key): Augmentation expands examples; training alone does not create more labeled data.

### Q260
A company wants more customized responses to its generative AI models’ prompts. Select the correct customization methodology for the use case: Only unlabeled data is available.
- A. Continued pre-training
- B. Data augmentation
- C. Model fine-tuning

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q155 / Part 3 of 3 (Original p. 45 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
A (key): Continued pretraining uses unlabeled domain text, unlike supervised fine-tuning; augmentation alone does not adapt weights.

### Q261
Which technique involves training AI models on labeled datasets to adapt the models to specific industry terminology and requirements?
- A. Data augmentation
- B. Fine-tuning
- C. Model quantization
- D. Continuous pre-training

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q180 (Original p. 51 · Theory pp. 10-12, 16)
**Explanation:**
A: Data augmentation expands the dataset.
B (key): Fine-tuning on labeled task/domain examples adapts a pretrained model.
C: Quantization reduces numerical precision for efficiency.
D: Continued pretraining normally uses domain-specific unlabeled data.

### Q262
A company wants to fine-tune a foundation model (FM) to answer questions for a specific domain. The company wants to use instruction-based fine-tuning. How should the company prepare the training data?
- A. Gather company internal documents and industry-specific materials. Merge the documents and materials into a single file.
- B. Collect external company reviews from various online sources. Manually label each review as either positive or negative.
- C. Create pairs of questions and answers that specifically address topics related to the company's industry domain.
- D. Create few-shot prompts to instruct the model to answer only domain knowledge.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q183 (Original p. 52 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
A: Unlabeled documents fit continued pretraining/RAG rather than instruction-response training.
B: Labeled external reviews teach a different task.
C (key): Domain-specific question-answer pairs demonstrate desired instruction-following behavior.
D: Few-shot prompting does not fine-tune weights.

### Q263
A company needs to customize a base model that is hosted on Amazon Bedrock. Select the correct model customization method for the requirement: The company wants to improve the model's performance on specific tasks and examples.
- A. Continued pre-training
- B. Fine-tuning

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q185 / Part 1 of 3 (Original p. 53 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
B (key): Fine-tuning specializes task behavior with labeled examples; continued pretraining is broader.

### Q264
A company needs to customize a base model that is hosted on Amazon Bedrock. Select the correct model customization method for the requirement: The company wants to improve the model's domain knowledge by providing specific documents.
- A. Continued pre-training
- B. Fine-tuning

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q185 / Part 2 of 3 (Original p. 53 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
A (key): Continued pretraining learns domain knowledge from documents rather than explicit input/output pairs.

### Q265
A company needs to customize a base model that is hosted on Amazon Bedrock. Select the correct model customization method for the requirement: The company wants to retrain the model by using more unlabeled data over time.
- A. Continued pre-training
- B. Fine-tuning

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q185 / Part 3 of 3 (Original p. 53 · Theory pp. 10-12, 16 | Supplement)
**Explanation:**
A (key): Additional unlabeled data over time is continued pretraining, not supervised fine-tuning.

### Q266
What is the benefit of fine-tuning a foundation model (FM)?
- A. Fine-tuning reduces the FM's size and complexity and enables slower inference.
- B. Fine-tuning uses specific training data to retrain the FM from scratch to adapt to a specific use case.
- C. Fine-tuning keeps the FM's knowledge up to date by pre-training the FM on more recent data.
- D. Fine-tuning improves the performance of the FM on a specific task by further training the FM on new labeled data.

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q197 (Original p. 57 · Theory pp. 10-12, 16)
**Explanation:**
A: Fine-tuning does not necessarily reduce size or make inference slower.
B: It adapts an existing model rather than training from scratch.
C: Updating knowledge via further pretraining is distinct from task fine-tuning.
D (key): Additional task-specific training can improve performance on that task.

### Q267
A company wants to improve its chatbot's responses to match the company's desired tone. The company has 100 examples of high-quality conversations between customer service agents and customers. The company wants to use this data to incorporate company tone into the chatbot's responses. Which solution meets these requirements?
- A. Use Amazon Personalize to generate responses.
- B. Create an Amazon SageMaker HyperPod pre-training job.
- C. Host the model by using Amazon SageMaker. Use TensorRT for large language model (LLM) deployment.
- D. Create an Amazon Bedrock fine-tuning job.

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q198 (Original p. 57 · Theory pp. 10-12, 16)
**Explanation:**
A: Personalize provides recommendations, not tone customization.
B: HyperPod pretraining is excessive for 100 examples.
C: TensorRT optimizes inference, not tone.
D (key): A Bedrock fine-tuning job uses high-quality examples to adapt model behavior where supported.

### Q268
An AI practitioner wants to use a foundation model (FM) to design a search application. The search application must handle queries that have text and images. Which type of FM should the AI practitioner use to power the search application?
- A. Multi-modal embedding model
- B. Text embedding model
- C. Multi-modal generation model
- D. Image generation model

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q018 (Original p. 5 · Theory pp. 9-10, 16)
**Explanation:**
A (key): Multimodal embeddings represent both images and text for similarity search.
B: Text-only embeddings cannot directly represent images.
C: Generation produces content, not necessarily search vectors.
D: Image generation creates images.

### Q269
Which feature of Amazon OpenSearch Service gives companies the ability to build vector database applications?
- A. Integration with Amazon S3 for object storage
- B. Support for geospatial indexing and queries
- C. Scalable index management and nearest neighbor search capability
- D. Ability to perform real-time analysis on streaming data

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q021 (Original p. 5 · Theory pp. 9-10, 16 | Supplement)
**Explanation:**
A: S3 integration is storage, not vector retrieval.
B: Geospatial indexing searches locations.
C (key): Nearest-neighbor search over scalable indexes enables similarity retrieval.
D: Streaming analytics does not itself implement vector search.

### Q270
A company is implementing the Amazon Titan foundation model (FM) by using Amazon Bedrock. The company needs to supplement the model by using relevant data from the company's private data sources. Which solution will meet this requirement?
- A. Use a different FM.
- B. Choose a lower temperature value.
- C. Create an Amazon Bedrock knowledge base.
- D. Enable model invocation logging.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q038 (Original p. 10 · Theory pp. 9-10, 16)
**Explanation:**
A: Changing model does not supply private data.
B: Temperature controls randomness.
C (key): A Knowledge Base retrieves relevant company context.
D: Invocation logging records requests/responses.

### Q271
A company wants to use large language models (LLMs) with Amazon Bedrock to develop a chat interface for the company's product manuals. The manuals are stored as PDF files. Which solution meets these requirements MOST cost-effectively?
- A. Use prompt engineering to add one PDF file as context to the user prompt when the prompt is submitted to Amazon Bedrock.
- B. Use prompt engineering to add all the PDF files as context to the user prompt when the prompt is submitted to Amazon Bedrock.
- C. Use all the PDF documents to fine-tune a model with Amazon Bedrock. Use the fine-tuned model to process user prompts.
- D. Upload PDF documents to an Amazon Bedrock knowledge base. Use the knowledge base to provide context when users submit prompts to Amazon Bedrock.

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q046 (Original p. 12 · Theory pp. 9-10, 16)
**Explanation:**
A: One PDF can omit relevant information.
B: All PDFs can exceed context limits and inflate cost.
C: Fine-tuning is not needed to retrieve manual facts.
D (key): Knowledge Bases retrieve relevant chunks from PDFs for each prompt.

### Q272
Which term describes the numerical representations of real-world objects and concepts that AI and natural language processing (NLP) models use to improve understanding of textual information?
- A. Embeddings
- B. Tokens
- C. Models
- D. Binaries

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q063 (Original p. 16 · Theory pp. 9-10, 16)
**Explanation:**
A (key): Embeddings are numerical vectors representing semantic concepts.
B: Tokens are discrete input units.
C: Models are learned systems.
D: Binary is a representation format, not semantic vectors.

### Q273
A company wants to implement a large language model (LLM) based chatbot to provide customer service agents with real-time contextual responses to customers' inquiries. The company will use the company's policies as the knowledge base. Which solution will meet these requirements MOST cost-effectively?
- A. Retrain the LLM on the company policy data.
- B. Fine-tune the LLM on the company policy data.
- C. Implement Retrieval Augmented Generation (RAG) for in-context responses.
- D. Use pre-training and data augmentation on the company policy data.

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q098 (Original p. 25 · Theory pp. 9-10, 16)
**Explanation:**
A: Retraining is expensive for changing policies.
B: Fine-tuning updates weights and can become stale.
C (key): RAG retrieves current policy context at inference.
D: Pretraining/augmentation adds training complexity without live retrieval.

### Q274
A company is implementing intelligent agents to provide conversational search experiences for its customers. The company needs a database service that will support storage and queries of embeddings from a generative AI model as vectors in the database. Which AWS service will meet these requirements?
- A. Amazon Athena
- B. Amazon Aurora PostgreSQL
- C. Amazon Redshift
- D. Amazon EMR

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q110 (Original p. 29 · Theory pp. 9-10, 16 | Supplement)
**Explanation:**
A: Athena queries data with SQL.
B (key): Aurora PostgreSQL supports pgvector similarity search.
C: Redshift is primarily a data warehouse.
D: EMR runs distributed analytics. The key targets a vector-capable database.

### Q275
A company deployed an AI/ML solution to help customer service agents respond to frequently asked questions. The questions can change over time. The company wants to give customer service agents the ability to ask questions and receive automatically generated answers to common customer questions. Which strategy will meet these requirements MOST cost-effectively?
- A. Fine-tune the model regularly.
- B. Train the model by using context data.
- C. Pre-train and benchmark the model by using context data.
- D. Use Retrieval Augmented Generation (RAG) with prompt engineering techniques.

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q147 (Original p. 43 · Theory pp. 9-10, 16)
**Explanation:**
A: Repeated fine-tuning is costly and can become stale.
B: Training with context changes weights.
C: Pretraining and benchmarking do not provide current retrieval.
D (key): RAG retrieves changing FAQ context at inference and prompting guides the answer.

### Q276
Which option describes embeddings in the context of AI?
- A. A method for compressing large datasets
- B. An encryption method for securing sensitive data
- C. A method for visualizing high-dimensional data
- D. A numerical method for data representation in a reduced dimensionality space

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q159 (Original p. 47 · Theory pp. 9-10, 16)
**Explanation:**
A: Compression is not the defining purpose.
B: Encryption protects confidentiality.
C: Visualization may use vectors but is not the definition.
D (key): Embeddings represent data numerically in a vector space, often reducing raw data to semantic features.

### Q277
An airline company wants to build a conversational AI assistant to answer customer questions about flight schedules, booking, and payments. The company wants to use large language models (LLMs) and a knowledge base to create a text-based chatbot interface. Which solution will meet these requirements with the LEAST development effort?
- A. Train models on Amazon SageMaker Autopilot.
- B. Develop a Retrieval Augmented Generation (RAG) agent by using Amazon Bedrock.
- C. Create a Python application by using Amazon Q Developer.
- D. Fine-tune models on Amazon SageMaker Jumpstart.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q161 (Original p. 47 · Theory pp. 9-10, 16)
**Explanation:**
A: Autopilot builds predictive ML models rather than a managed conversational retrieval agent.
B (key): A Bedrock RAG agent can access current schedules and invoke booking/payment systems.
C: A custom application requires more development.
D: Fine-tuning does not by itself retrieve live data or take actions.

### Q278
A publishing company built a Retrieval Augmented Generation (RAG) based solution to give its users the ability to interact with published content. New content is published daily. The company wants to provide a near real-time experience to users. Which steps in the RAG pipeline should the company implement by using offline batch processing to meet these requirements? (Choose two.)
- A. Generation of content embeddings
- B. Generation of embeddings for user queries
- C. Creation of the search index
- D. Retrieval of relevant content
- E. Response generation for the user

**Answer: AC**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q167 (Original p. 49 · Theory pp. 9-10, 16 | Supplement)
**Explanation:**
A (key): Content embeddings can be computed during indexing before any question.
B: Query embeddings require the user's query.
C (key): Creating a search index is an offline preparation step.
D: Retrieving relevant content depends on the query.
E: Response generation occurs after retrieval.

### Q279
An AI practitioner needs to improve the accuracy of a natural language generation model. The model uses rapidly changing inventory data. Which technique will improve the model's accuracy?
- A. Transfer learning
- B. Federated learning
- C. Retrieval Augmented Generation (RAG)
- D. One-shot prompting

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q169 (Original p. 49 · Theory pp. 9-10, 16)
**Explanation:**
A: Transfer learning adapts an existing model.
B: Federated learning trains across decentralized data.
C (key): RAG can retrieve current inventory without weight updates.
D: One-shot demonstrates format but does not provide continuously updated facts.

### Q280
What is the purpose of chunking in Retrieval Augmented Generation (RAG)?
- A. To avoid database storage limitations for large text documents by storing parts or chunks of the text
- B. To improve efficiency by avoiding the need to convert large text into vector embeddings
- C. To improve the contextual relevancy of results retrieved from the vector index
- D. To decrease the cost of storage by storing parts or chunks of the text

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q172 (Original p. 50 · Theory pp. 9-10, 16 | Supplement)
**Explanation:**
A: Storage limits are not the primary rationale.
B: Chunks still need embeddings in a vector-based RAG system.
C (key): Smaller coherent chunks improve retrieval relevance and context selection.
D: Chunking can even add storage overhead; cost reduction is not the defining purpose.

### Q281
Which statement presents an advantage of using Retrieval Augmented Generation (RAG) for natural language processing (NLP) tasks?
- A. RAG can use external knowledge sources to generate more accurate and informative responses.
- B. RAG is designed to improve the speed of language model training.
- C. RAG is primarily used for speech recognition tasks.
- D. RAG is a technique for data augmentation in computer vision tasks.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q178 (Original p. 51 · Theory pp. 9-10, 16)
**Explanation:**
A (key): RAG uses external knowledge at inference to improve grounded responses.
B: It does not primarily accelerate training.
C: RAG is not limited to speech recognition.
D: It is not computer vision data augmentation.

### Q282
What is the purpose of vector embeddings in a large language model (LLM)?
- A. Splitting text into manageable pieces of data
- B. Grouping a set of characters to be treated as a single unit
- C. Providing the ability to mathematically compare texts
- D. Providing the count of every word in the input

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q192 (Original p. 56 · Theory pp. 9-10, 16)
**Explanation:**
A: Splitting text into manageable passages is chunking.
B: Breaking characters into units is tokenization.
C (key): Embeddings enable mathematical similarity comparisons.
D: Word counts are bag-of-words features, not necessarily semantic embeddings.

### Q283
Which statement correctly describes embeddings in generative AI?
- A. Embeddings represent data as high-dimensional vectors that capture semantic relationships.
- B. Embeddings is a technique that searches data to find the most helpful information to answer natural language questions.
- C. Embeddings reduce the hardware requirements of a model by using a less precise data type for the weights and activations.
- D. Embeddings provide the ability to store and retrieve data for generative AI applications.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q203 (Original p. 59 · Theory pp. 9-10, 16)
**Explanation:**
A (key): Embeddings encode semantic relationships as vectors.
B: Retrieval searches for relevant data using representations.
C: Quantization reduces numerical precision.
D: Databases store and retrieve data; embeddings are the representations stored.

### Q284
A company is making a chatbot. The chatbot uses Amazon Lex and Amazon OpenSearch Service. The chatbot uses the company's private data to answer questions. The company needs to convert the data into a vector representation before storing the data in a database. Which type of foundation model (FM) meets these requirements?
- A. Text completion model
- B. Instruction following model
- C. Text embeddings model
- D. Image generation model

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q215 (Original p. 61 · Theory pp. 9-10, 16)
**Explanation:**
A: Completion models generate continuation text.
B: Instruction-following models respond to instructions.
C (key): Text embedding models convert private data into vectors for similarity search.
D: Image generation creates visuals.

### Q285
A company has a generative AI application that uses a pre-trained foundation model (FM) on Amazon Bedrock. The company wants the FM to include more context by using company information. Which solution meets these requirements MOST cost-effectively?
- A. Use Amazon Bedrock Knowledge Bases.
- B. Choose a different FM on Amazon Bedrock.
- C. Use Amazon Bedrock Agents.
- D. Deploy a custom model on Amazon Bedrock.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q228 (Original p. 64 · Theory pp. 9-10, 16)
**Explanation:**
A (key): Knowledge Bases inject relevant company information via retrieval.
B: Another model does not automatically know private facts.
C: Agents orchestrate actions and may use a Knowledge Base, but retrieval is the direct need.
D: A custom model requires additional training/import and is unnecessary for context alone.

### Q286
A company wants to create a chatbot that answers questions about human resources policies. The company is using a large language model (LLM) and has a large digital documentation base. Which technique should the company use to optimize the generated responses?
- A. Use Retrieval Augmented Generation (RAG).
- B. Use few-shot prompting.
- C. Set the temperature to 1.
- D. Decrease the token size.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Source:** 233 Explained · AIF-C01 Q231 (Original p. 65 · Theory pp. 9-10, 16)
**Explanation:**
A (key): RAG retrieves relevant HR policy passages from the large documentation base.
B: Few-shot examples demonstrate behavior but do not retrieve a large corpus.
C: Temperature one increases variation rather than grounding.
D: Smaller tokens do not supply HR facts.

### Q287
A company uses Amazon SageMaker for its ML pipeline in a production environment. The company has large input data sizes up to 1 GB and processing times up to 1 hour. The company needs near real-time latency. Which SageMaker inference option meets these requirements?
- A. Real-time inference
- B. Serverless inference
- C. Asynchronous inference
- D. Batch transform

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q006 (Original p. 2 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
A: Real-time endpoints target short, immediate requests.
B: Serverless suits intermittent shorter requests.
C (key): Asynchronous inference supports large payloads and long processing (up to 1 GB and one hour in the source scenario).
D: Batch Transform is offline rather than near-real-time.

### Q288
A company is building a solution to generate images for protective eyewear. The solution must have high accuracy and must minimize the risk of incorrect annotations. Which solution will meet these requirements?
- A. Human-in-the-loop validation by using Amazon SageMaker Ground Truth Plus
- B. Data augmentation by using an Amazon Bedrock knowledge base
- C. Image recognition by using Amazon Rekognition
- D. Data summarization by using Amazon QuickSight

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q008 (Original p. 2 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
A (key): Ground Truth Plus incorporates human annotation/validation for quality.
B: Knowledge Bases retrieve context, not label validation.
C: Rekognition analyzes images but does not guarantee annotation quality.
D: QuickSight is analytics/visualization.

### Q289
A company wants to build an ML model by using Amazon SageMaker. The company needs to share and manage variables for model development across multiple teams. Which SageMaker feature meets these requirements?
- A. Amazon SageMaker Feature Store
- B. Amazon SageMaker Data Wrangler
- C. Amazon SageMaker Clarify
- D. Amazon SageMaker Model Cards

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q011 (Original p. 3 · Theory pp. 13-17, 19)
**Explanation:**
A (key): Feature Store stores and shares ML features across teams.
B: Data Wrangler prepares/transforms data.
C: Clarify detects bias and explains predictions.
D: Model Cards document models.

### Q290
A company has developed an ML model for image classification. The company wants to deploy the model to production so that a web application can use the model. The company needs to implement a solution to host the model and serve predictions without managing any of the underlying infrastructure. Which solution will meet these requirements?
- A. Use Amazon SageMaker Serverless Inference to deploy the model.
- B. Use Amazon CloudFront to deploy the model.
- C. Use Amazon API Gateway to host the model and serve predictions.
- D. Use AWS Batch to host the model and serve predictions.

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q027 (Original p. 7 · Theory pp. 13-17, 19)
**Explanation:**
A (key): Serverless Inference hosts a model without managing persistent servers.
B: CloudFront caches/delivers content.
C: API Gateway exposes APIs, not model hosting itself.
D: AWS Batch schedules jobs rather than serving interactive predictions.

### Q291
Which AWS service or feature can help an AI development team quickly deploy and consume a foundation model (FM) within the team's VPC?
- A. Amazon Personalize
- B. Amazon SageMaker JumpStart
- C. PartyRock, an Amazon Bedrock Playground
- D. Amazon SageMaker endpoints

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q033 (Original p. 9 · Theory pp. 13-17, 19)
**Explanation:**
A: Personalize generates recommendations.
B (key): JumpStart offers deployable pretrained models within a VPC.
C: PartyRock is a playground.
D: Endpoints host models but JumpStart accelerates model selection and deployment.

### Q292
A company is training a foundation model (FM). The company wants to increase the accuracy of the model up to a specific acceptance level. Which solution will meet these requirements?
- A. Decrease the batch size.
- B. Increase the epochs.
- C. Decrease the epochs.
- D. Increase the temperature parameter.

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q041 (Original p. 11 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
A: Smaller batches may affect training but do not directly target more learning passes.
B (key): More epochs allow further learning toward the acceptance threshold.
C: Fewer epochs may stop too early.
D: Temperature controls inference.
Caution: monitor validation performance to avoid overfitting.

### Q293
A company needs to build its own large language model (LLM) based on only the company's private data. The company is concerned about the environmental effect of the training process. Which Amazon EC2 instance type has the LEAST environmental effect when training LLMs?
- A. Amazon EC2 C series
- B. Amazon EC2 G series
- C. Amazon EC2 P series
- D. Amazon EC2 Trn series

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q053 (Original p. 14 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
A: C-series CPUs are general compute optimized.
B: G-series GPUs are often used for graphics/inference.
C: P-series GPUs support training but can be costlier for this objective.
D (key): Trn instances use Trainium, designed for efficient model training.

### Q294
A digital devices company wants to predict customer demand for memory hardware. The company does not have coding experience or knowledge of ML algorithms and needs to develop a data-driven predictive model. The company needs to perform analysis on internal data and external data. Which solution will meet these requirements?
- A. Store the data in Amazon S3. Create ML models and demand forecast predictions by using Amazon SageMaker built-in algorithms that use the data from Amazon S3.
- B. Import the data into Amazon SageMaker Data Wrangler. Create ML models and demand forecast predictions by using SageMaker built-in algorithms.
- C. Import the data into Amazon SageMaker Data Wrangler. Build ML models and demand forecast predictions by using an Amazon Personalize Trending-Now recipe.
- D. Import the data into Amazon SageMaker Canvas. Build ML models and demand forecast predictions by selecting the values in the data from SageMaker Canvas.

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q056 (Original p. 15 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
A: Built-in algorithms require model workflow decisions.
B: Data Wrangler prepares data, not a complete no-code prediction workflow.
C: Trending-Now is recommendation-oriented.
D (key): Canvas provides visual no-code model building and forecasting. Supplement: Canvas is omitted in the new notes.

### Q295
A company is building an ML model to analyze archived data. The company must perform inference on large datasets that are multiple GBs in size. The company does not need to access the model predictions immediately. Which Amazon SageMaker inference option will meet these requirements?
- A. Batch transform
- B. Real-time inference
- C. Serverless inference
- D. Asynchronous inference

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q062 (Original p. 16 · Theory pp. 13-17, 19)
**Explanation:**
A (key): Batch Transform processes large archived datasets offline without a persistent endpoint.
B: Real-time is interactive.
C: Serverless suits intermittent synchronous traffic.
D: Async targets queued large individual requests, not bulk offline jobs.

### Q296
A company has developed an ML model to predict real estate sale prices. The company wants to deploy the model to make predictions without managing servers or infrastructure. Which solution meets these requirements?
- A. Deploy the model on an Amazon EC2 instance.
- B. Deploy the model on an Amazon Elastic Kubernetes Service (Amazon EKS) cluster.
- C. Deploy the model by using Amazon CloudFront with an Amazon S3 integration.
- D. Deploy the model by using an Amazon SageMaker endpoint.

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q119 (Original p. 32 · Theory pp. 13-17, 19)
**Explanation:**
A: EC2 requires instance management.
B: EKS introduces cluster/container operations.
C: CloudFront/S3 deliver static content, not model inference.
D (key): SageMaker managed endpoints serve predictions with reduced infrastructure overhead.

### Q297
A company wants to create an ML model to predict customer satisfaction. The company needs fully automated model tuning. Which AWS service meets these requirements?
- A. Amazon Personalize
- B. Amazon SageMaker
- C. Amazon Athena
- D. Amazon Comprehend

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q122 (Original p. 33 · Theory pp. 13-17, 19)
**Explanation:**
A: Personalize is targeted recommendation.
B (key): SageMaker offers automatic model tuning/HPO.
C: Athena queries data.
D: Comprehend performs NLP.

### Q298
A company has developed a large language model (LLM) and wants to make the LLM available to multiple internal teams. Select the correct inference mode for the use case: The company's chatbot needs predictions from the LLM to understand users' intent with minimal latency.
- A. Batch transform
- B. Real-time inference

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q125 / Part 1 of 3 (Original p. 34 · Theory pp. 13-17, 19)
**Explanation:**
B (key): Real-time suits interactive intent detection; batch delays responses.

### Q299
A company has developed a large language model (LLM) and wants to make the LLM available to multiple internal teams. Select the correct inference mode for the use case: A data processing job needs to query the LLM to process gigabytes of text files on weekends.
- A. Batch transform
- B. Real-time inference

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q125 / Part 2 of 3 (Original p. 34 · Theory pp. 13-17, 19)
**Explanation:**
A (key): Batch handles scheduled bulk files; a persistent real-time endpoint is unnecessary.

### Q300
A company has developed a large language model (LLM) and wants to make the LLM available to multiple internal teams. Select the correct inference mode for the use case: The company's engineering team needs to create an API that can process small pieces of text content and provide low-latency predictions.
- A. Batch transform
- B. Real-time inference

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q125 / Part 3 of 3 (Original p. 34 · Theory pp. 13-17, 19)
**Explanation:**
B (key): Real-time serves low-latency API calls; batch is offline.

### Q301
A media company wants to analyze viewer behavior and demographics to recommend personalized content. The company wants to deploy a customized ML model in its production environment. The company also wants to observe if the model quality drifts over time. Which AWS service or feature meets these requirements?
- A. Amazon Rekognition
- B. Amazon SageMaker Clarify
- C. Amazon Comprehend
- D. Amazon SageMaker Model Monitor

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q152 (Original p. 45 · Theory pp. 13-17, 19)
**Explanation:**
A: Rekognition analyzes visual data.
B: Clarify detects bias/explains predictions.
C: Comprehend analyzes text.
D (key): Model Monitor detects production data/model quality drift.

### Q302
A company that uses multiple ML models wants to identify changes in original model quality so that the company can resolve any issues. Which AWS service or feature meets these requirements?
- A. Amazon SageMaker JumpStart
- B. Amazon SageMaker HyperPod
- C. Amazon SageMaker Data Wrangler
- D. Amazon SageMaker Model Monitor

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q171 (Original p. 49 · Theory pp. 13-17, 19)
**Explanation:**
A: JumpStart supplies pretrained models.
B: HyperPod supports large-scale training infrastructure.
C: Data Wrangler prepares data.
D (key): Model Monitor detects quality changes in deployed models.

### Q303
A company wants to use Amazon SageMaker features for various use cases. Select the correct SageMaker feature for the use case: Preparing data through a visual interface without using code.
- A. SageMaker Canvas
- B. SageMaker Feature Store
- C. SageMaker Ground Truth
- D. SageMaker JumpStart
- E. SageMaker Model Monitor

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q191 / Part 1 of 3 (Original p. 55 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
A (key): Canvas offers a no-code visual workflow. Feature Store stores/shares engineered features; Model Monitor tracks production drift.

### Q304
A company wants to use Amazon SageMaker features for various use cases. Select the correct SageMaker feature for the use case: Finding and using a prebuilt solution for fraud detection.
- A. SageMaker Canvas
- B. SageMaker Feature Store
- C. SageMaker Ground Truth
- D. SageMaker JumpStart
- E. SageMaker Model Monitor

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q191 / Part 2 of 3 (Original p. 55 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
D (key): JumpStart provides prebuilt solutions. Feature Store stores/shares engineered features; Model Monitor tracks production drift.

### Q305
A company wants to use Amazon SageMaker features for various use cases. Select the correct SageMaker feature for the use case: Create labeled datasets with human intervention.
- A. SageMaker Canvas
- B. SageMaker Feature Store
- C. SageMaker Ground Truth
- D. SageMaker JumpStart
- E. SageMaker Model Monitor

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q191 / Part 3 of 3 (Original p. 55 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
C (key): Ground Truth creates annotated training datasets. Feature Store stores/shares engineered features; Model Monitor tracks production drift.

### Q306
An ecommerce company receives multiple gigabytes of customer data daily. The company uses the data to train an ML model to forecast future product demand. The company needs a solution to perform inferences once each day. Which inference type meets these requirements?
- A. Batch inference
- B. Asynchronous inference
- C. Real-time inference
- D. Serverless inference

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q210 (Original p. 60 · Theory pp. 13-17, 19)
**Explanation:**
A (key): Batch inference handles large scheduled data volumes offline.
B: Asynchronous inference is for queued large/slow requests where a near-real-time response may still matter.
C: Real-time endpoints are for immediate predictions.
D: Serverless inference targets intermittent synchronous traffic.

### Q307
A company has developed a generative AI model for customer segmentation. The model has been deployed in the company's production environment for a long time. The company recently noticed some inconsistency in the model's responses. The company wants to evaluate model bias and drift. Which AWS service or feature meets these requirements?
- A. Amazon SageMaker Model Monitor
- B. Amazon SageMaker Clarify
- C. Amazon SageMaker Model Cards
- D. Amazon SageMaker Feature Store

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q211 (Original p. 61 · Theory pp. 13-17, 19)
**Explanation:**
A (key): Model Monitor detects changes in production data/model performance.
B: Clarify focuses bias and explanations.
C: Model Cards document models.
D: Feature Store stores reusable features.

### Q308
A company wants to control employee access to publicly available foundation models (FMs). Which solution meets these requirements?
- A. Analyze cost and usage reports in AWS Cost Explorer.
- B. Download AWS security and compliance documents from AWS Artifact.
- C. Configure Amazon SageMaker JumpStart to restrict discoverable FMs.
- D. Build a hybrid search solution by using Amazon OpenSearch Service.

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q222 (Original p. 63 · Theory pp. 13-17, 19 | Supplement)
**Explanation:**
A: Cost Explorer analyzes spend.
B: Artifact provides compliance reports.
C (key): JumpStart model discovery/access governance can restrict available FMs.
D: OpenSearch provides search, not FM access control.

### Q309
A company has developed custom computer vision models. The company needs a user-friendly interface for data labeling to minimize model mistakes on new real-world data. Which AWS service, feature, or tool meets these requirements?
- A. Amazon SageMaker Ground Truth
- B. Amazon SageMaker Canvas
- C. Amazon Bedrock playground
- D. Amazon Bedrock Agents

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q225 (Original p. 63 · Theory pp. 13-17, 19)
**Explanation:**
A (key): Ground Truth provides managed data labeling workflows with human annotation.
B: Canvas provides no-code ML model building.
C: Bedrock playground tests FMs.
D: Agents orchestrate actions.

### Q310
A company is using Amazon SageMaker to develop AI models. Select the correct SageMaker feature or resource for the step in the AI model lifecycle workflow: Managing different versions of the model.
- A. SageMaker Clarify
- B. SageMaker Model Registry
- C. SageMaker Serverless Inference

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q229 / Part 1 of 2 (Original p. 64 · Theory pp. 13-17, 19)
**Explanation:**
B (key): Registry manages model versions and approval status. Clarify detects bias and explains predictions; it neither manages versions nor serves predictions.

### Q311
A company is using Amazon SageMaker to develop AI models. Select the correct SageMaker feature or resource for the step in the AI model lifecycle workflow: Using the current model to make predictions.
- A. SageMaker Clarify
- B. SageMaker Model Registry
- C. SageMaker Serverless Inference

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q229 / Part 2 of 2 (Original p. 64 · Theory pp. 13-17, 19)
**Explanation:**
C (key): Serverless Inference runs prediction requests without a persistent provisioned endpoint. Clarify detects bias and explains predictions; it neither manages versions nor serves predictions.

### Q312
A company wants to create an application by using Amazon Bedrock. The company has a limited budget and prefers flexibility without long-term commitment. Which Amazon Bedrock pricing model meets these requirements?
- A. On-Demand
- B. Model customization
- C. Provisioned Throughput
- D. Spot Instance

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q032 (Original p. 8 · Theory pp. 16-17, 19)
**Explanation:**
A (key): On-demand is usage-based without reserved capacity.
B: Customization adapts models, not the flexible pricing choice.
C: Provisioned Throughput reserves capacity.
D: Spot Instances are EC2 purchasing, not this Bedrock pricing mode.

### Q313
A company is using an Amazon Bedrock base model to summarize documents for an internal use case. The company trained a custom model to improve the summarization quality. Which action must the company take to use the custom model through Amazon Bedrock?
- A. Purchase Provisioned Throughput for the custom model.
- B. Deploy the custom model in an Amazon SageMaker endpoint for real-time inference.
- C. Register the model with the Amazon SageMaker Model Registry.
- D. Grant access to the custom model in Amazon Bedrock.

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q050 (Original p. 13 · Theory pp. 16-17, 19)
**Explanation:**
A: Serving capacity may be required for supported models but is model-dependent.
B: SageMaker deployment is outside Bedrock serving.
C: SageMaker Registry is not a Bedrock access requirement.
D (key): The supplied key chooses granting access to the custom model.
Caution: the exact serving/access step depends on model and deployment mode; verify against current Bedrock documentation.

### Q314
A large retailer receives thousands of customer support inquiries about products every day. The customer support inquiries need to be processed and responded to quickly. The company wants to implement Agents for Amazon Bedrock. What are the key benefits of using Amazon Bedrock agents that could help this retailer?
- A. Generation of custom foundation models (FMs) to predict customer needs
- B. Automation of repetitive tasks and orchestration of complex workflows
- C. Automatically calling multiple foundation models (FMs) and consolidating the results
- D. Selecting the foundation model (FM) based on predefined criteria and metrics

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q080 (Original p. 21 · Theory pp. 16-17, 19)
**Explanation:**
A: Agents do not train custom FMs.
B (key): Agents orchestrate workflows and automate repetitive API-driven tasks.
C: Multiple model consolidation is not the defining function.
D: Model selection is an evaluation task.

### Q315
A company wants to assess the costs that are associated with using a large language model (LLM) to generate inferences. The company wants to use Amazon Bedrock to build generative AI applications. Which factor will drive the inference costs?
- A. Number of tokens consumed
- B. Temperature value
- C. Amount of data used to train the LLM
- D. Total training time

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q083 (Original p. 22 · Theory pp. 16-17, 19)
**Explanation:**
A (key): Token consumption drives typical on-demand text inference charges.
B: Temperature is a sampling setting, not a billing unit.
C: Training dataset size is unrelated to inference token pricing.
D: Training time is a training cost.

### Q316
A company wants to develop an AI application to help its employees check open customer claims, identify details for a specific claim, and access documents for a claim. Which solution meets these requirements?
- A. Use Agents for Amazon Bedrock with Amazon Fraud Detector to build the application.
- B. Use Agents for Amazon Bedrock with Amazon Bedrock knowledge bases to build the application.
- C. Use Amazon Personalize with Amazon Bedrock knowledge bases to build the application.
- D. Use Amazon SageMaker to build the application by training a new ML model.

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q120 (Original p. 33 · Theory pp. 16-17, 19)
**Explanation:**
A: Fraud Detector is not the general claim information source.
B (key): Agents orchestrate claim actions and Knowledge Bases provide document context.
C: Personalize recommends items, not claim workflows.
D: Training a new model is unnecessary for retrieval/action tasks.

### Q317
Which AWS service makes foundation models (FMs) available to help users build and scale generative AI applications?
- A. Amazon Q Developer
- B. Amazon Bedrock
- C. Amazon Kendra
- D. Amazon Comprehend

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q131 (Original p. 36 · Theory pp. 16-17, 19)
**Explanation:**
A: Q Developer is a coding assistant.
B (key): Bedrock provides managed access to FMs for GenAI apps.
C: Kendra is enterprise search.
D: Comprehend analyzes text.

### Q318
A company’s employees provide product descriptions and recommendations to customers when customers call the customer service center. These recommendations are based on where the customers are located. The company wants to use foundation models (FMs) to automate this process. Which AWS service meets these requirements?
- A. Amazon Macie
- B. Amazon Transcribe
- C. Amazon Bedrock
- D. Amazon Textract

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q141 (Original p. 39 · Theory pp. 16-17, 19)
**Explanation:**
A: Macie discovers sensitive data.
B: Transcribe converts speech to text, not product advice generation.
C (key): Bedrock FMs generate contextual descriptions and recommendations.
D: Textract extracts document fields.

### Q319
A company is developing an editorial assistant application that uses generative AI. During the pilot phase, usage is low and application performance is not a concern. The company cannot predict application usage after the application is fully deployed and wants to minimize application costs. Which solution will meet these requirements?
- A. Use GPU-powered Amazon EC2 instances.
- B. Use Amazon Bedrock with Provisioned Throughput.
- C. Use Amazon Bedrock with On-Demand Throughput.
- D. Use Amazon SageMaker JumpStart.

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q173 (Original p. 50 · Theory pp. 16-17, 19)
**Explanation:**
A: GPU instances introduce infrastructure expense.
B: Reserved throughput is unnecessary for low, uncertain usage.
C (key): On-demand avoids a long-term capacity commitment and charges by usage.
D: JumpStart requires deployment choices rather than the simplest managed FM API.

### Q320
A company has created a custom model by fine-tuning an existing large language model (LLM) from Amazon Bedrock. The company wants to deploy the model to production and use the model to handle a steady rate of requests each minute. Which solution meets these requirements MOST cost-effectively?
- A. Deploy the model by using an Amazon EC2 compute optimized instance.
- B. Use the model with on-demand throughput on Amazon Bedrock.
- C. Store the model in Amazon S3 and host the model by using AWS Lambda.
- D. Purchase Provisioned Throughput for the model on Amazon Bedrock.

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q179 (Original p. 51 · Theory pp. 16-17, 19 | Supplement)
**Explanation:**
A: EC2 deployment does not use managed Bedrock serving.
B: On-demand support for custom models depends on model and deployment configuration.
C: S3/Lambda are not the stated managed model-serving route.
D (key): The supplied key chooses Provisioned Throughput for the custom Bedrock model.
Caution: this is model/version-dependent; not all current custom models require reserved throughput.

### Q321
A company has built an image classification model to predict plant diseases from photos of plant leaves. The company wants to evaluate how many images the model classified correctly. Which evaluation metric should the company use to measure the model's performance?
- A. R-squared score
- B. Accuracy
- C. Root mean squared error (RMSE)
- D. Learning rate

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q004 (Original p. 1 · Theory pp. 18-20)
**Explanation:**
A: R-squared measures regression fit.
B (key): Accuracy is correct classifications divided by total examples.
C: RMSE measures numerical prediction errors.
D: Learning rate controls training updates.

### Q322
Which metric measures the runtime efficiency of operating AI models?
- A. Customer satisfaction score (CSAT)
- B. Training time for each epoch
- C. Average response time
- D. Number of training instances

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q015 (Original p. 4 · Theory pp. 18-20)
**Explanation:**
A: CSAT measures satisfaction.
B: Epoch time measures training.
C (key): Average response time measures runtime latency.
D: Instance count describes training resources.

### Q323
A company is building a large language model (LLM) question answering chatbot. The company wants to decrease the number of actions call center employees need to take to respond to customer questions. Which business objective should the company use to evaluate the effect of the LLM chatbot?
- A. Website engagement rate
- B. Average call duration
- C. Corporate social responsibility
- D. Regulatory compliance

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q042 (Original p. 11 · Theory pp. 18-20)
**Explanation:**
A: Engagement tracks website activity.
B (key): Average call duration measures agent handling efficiency.
C: Social responsibility is unrelated to call effort.
D: Compliance measures adherence to rules.

### Q324
A social media company wants to use a large language model (LLM) for content moderation. The company wants to evaluate the LLM outputs for bias and potential discrimination against specific groups or individuals. Which data source should the company use to evaluate the LLM outputs with the LEAST administrative effort?
- A. User-generated content
- B. Moderation logs
- C. Content moderation guidelines
- D. Benchmark datasets

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q047 (Original p. 12 · Theory pp. 18-20)
**Explanation:**
A: Raw user content is not a controlled evaluation standard.
B: Logs show historical decisions, not necessarily balanced ground truth.
C: Guidelines define policy, not test examples.
D (key): Benchmark datasets support systematic subgroup bias evaluation.

### Q325
A company needs to choose a model from Amazon Bedrock to use internally. The company must identify a model that generates responses in a style that the company's employees prefer. What should the company do to meet these requirements?
- A. Evaluate the models by using built-in prompt datasets.
- B. Evaluate the models by using a human workforce and custom prompt datasets.
- C. Use public model leaderboards to identify the model.
- D. Use the model InvocationLatency runtime metrics in Amazon CloudWatch when trying models.

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q051 (Original p. 14 · Theory pp. 18-20)
**Explanation:**
A: Built-in prompts may not reflect company-specific expectations.
B (key): Human evaluation with custom prompts tests the actual response criteria.
C: Public leaderboards lack tailored context.
D: Latency measures speed, not qualitative response suitability.

### Q326
An AI practitioner has built a deep learning model to classify the types of materials in images. The AI practitioner now wants to measure the model performance. Which metric will help the AI practitioner evaluate the performance of the model?
- A. Confusion matrix
- B. Correlation matrix
- C. R2 score
- D. Mean squared error (MSE)

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q059 (Original p. 15 · Theory pp. 18-20 | Supplement)
**Explanation:**
A (key): Confusion matrices compare actual and predicted classes.
B: Correlation matrices show variable associations.
C: R-squared is regression fit.
D: MSE is numerical error.

### Q327
Which strategy evaluates the accuracy of a foundation model (FM) that is used in image classification tasks?
- A. Calculate the total cost of resources used by the model.
- B. Measure the model's accuracy against a predefined benchmark dataset.
- C. Count the number of layers in the neural network.
- D. Assess the color accuracy of images processed by the model.

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q070 (Original p. 18 · Theory pp. 18-20)
**Explanation:**
A: Resource cost is not accuracy.
B (key): A labeled benchmark measures correct image classifications.
C: Layer count describes architecture.
D: Color accuracy is not category prediction accuracy.

### Q328
A company has built a solution by using generative AI. The solution uses large language models (LLMs) to translate training manuals from English into other languages. The company wants to evaluate the accuracy of the solution by examining the text generated for the manuals. Which model evaluation strategy meets these requirements?
- A. Bilingual Evaluation Understudy (BLEU)
- B. Root mean squared error (RMSE)
- C. Recall-Oriented Understudy for Gisting Evaluation (ROUGE)
- D. F1 score

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q079 (Original p. 21 · Theory pp. 18-20)
**Explanation:**
A (key): BLEU compares translation n-gram overlap against references.
B: RMSE measures numerical errors.
C: ROUGE is primarily used for summaries.
D: F1 balances precision and recall, commonly classification.

### Q329
A social media company wants to use a large language model (LLM) to summarize messages. The company has chosen a few LLMs that are available on Amazon SageMaker JumpStart. The company wants to compare the generated output toxicity of these models. Which strategy gives the company the ability to evaluate the LLMs with the LEAST operational overhead?
- A. Crowd-sourced evaluation
- B. Automatic model evaluation
- C. Model evaluation with human workers
- D. Reinforcement learning from human feedback (RLHF)

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q088 (Original p. 23 · Theory pp. 18-20)
**Explanation:**
A: Crowdsourced assessment requires people.
B (key): Automatic model evaluation compares models via benchmark metrics with less manual effort.
C: Human workers add review effort.
D: RLHF is a training/alignment method, not a comparison job.

### Q330
A company has fine-tuned a large language model (LLM) to answer questions for a help desk. The company wants to determine if the fine-tuning has enhanced the model's accuracy. Which metric should the company use for the evaluation?
- A. Precision
- B. Time to first token
- C. F1 score
- D. Word error rate

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q096 (Original p. 25 · Theory pp. 18-20)
**Explanation:**
A: Precision measures correctness of positives only.
B: Time to first token measures latency.
C (key): F1 balances precision and recall and can score answer overlap.
D: Word error rate is commonly used for speech transcription. The best metric also depends on the reference-answer task.

### Q331
A company has developed a generative text summarization model by using Amazon Bedrock. The company will use Amazon Bedrock automatic model evaluation capabilities. Which metric should the company use to evaluate the accuracy of the model?
- A. Area Under the ROC Curve (AUC) score
- B. F1 score
- C. BERTScore
- D. Real world knowledge (RWK) score

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q102 (Original p. 27 · Theory pp. 18-20)
**Explanation:**
A: AUC evaluates ranking/classification.
B: F1 generally balances precision and recall.
C (key): BERTScore compares contextual semantic similarity of generated and reference text.
D: The listed RWK score is not the appropriate standard metric here.

### Q332
A company is introducing a mobile app that helps users learn foreign languages. The app makes text more coherent by calling a large language model (LLM). The company collected a diverse dataset of text and supplemented the dataset with examples of more readable versions. The company wants the LLM output to resemble the provided examples. Which metric should the company use to assess whether the LLM meets these requirements?
- A. Value of the loss function
- B. Semantic robustness
- C. Recall-Oriented Understudy for Gisting Evaluation (ROUGE) score
- D. Latency of the text generation

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q106 (Original p. 28 · Theory pp. 18-20)
**Explanation:**
A: Loss measures training optimization, not direct reference-text overlap.
B: Semantic robustness is broad.
C (key): ROUGE compares generated and reference wording/sequence overlap.
D: Latency measures speed, not quality.

### Q333
Which strategy will determine if a foundation model (FM) effectively meets business objectives?
- A. Evaluate the model's performance on benchmark datasets.
- B. Analyze the model's architecture and hyperparameters.
- C. Assess the model's alignment with specific use cases.
- D. Measure the computational resources required for model deployment.

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q115 (Original p. 32 · Theory pp. 18-20)
**Explanation:**
A: Benchmarks show generic performance, not necessarily business fit.
B: Architecture describes implementation.
C (key): Alignment with the actual use case directly tests business objectives.
D: Resources measure efficiency, not business success alone.

### Q334
An ecommerce company is using a generative AI chatbot to respond to customer inquiries. The company wants to measure the financial effect of the chatbot on the company’s operations. Which metric should the company use?
- A. Number of customer inquiries handled
- B. Cost of training AI models
- C. Cost for each customer conversation
- D. Average handled time (AHT)

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q137 (Original p. 38 · Theory pp. 18-20)
**Explanation:**
A: Inquiry count is volume.
B: Training cost excludes ongoing operation.
C (key): Cost per conversation directly measures ongoing unit economics.
D: Average handled time measures operational speed, not cost directly.

### Q335
What does an F1 score measure in the context of foundation model (FM) performance?
- A. Model precision and recall
- B. Model speed in generating responses
- C. Financial cost of operating the model
- D. Energy efficiency of the model’s computations

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q146 (Original p. 42 · Theory pp. 18-20)
**Explanation:**
A (key): F1 is the harmonic mean of precision and recall.
B: Speed is latency.
C: Financial cost is a business/operating metric.
D: Energy efficiency measures resource use.

### Q336
A financial company is developing a fraud detection system that flags potential fraud cases in credit card transactions. Employees will evaluate the flagged fraud cases. The company wants to minimize the amount of time the employees spend reviewing flagged fraud cases that are not actually fraudulent. Which evaluation metric meets these requirements?
- A. Recall
- B. Accuracy
- C. Precision
- D. Lift chart

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q175 (Original p. 50 · Theory pp. 18-20)
**Explanation:**
A: Recall measures how many actual fraud cases are caught.
B: Accuracy includes true negatives and can mislead with rare fraud.
C (key): Precision measures how many flagged cases are truly fraudulent, reducing wasted manual reviews.
D: Lift charts compare targeting performance, not the requested positive predictive value.

### Q337
A company designed an AI-powered agent to answer customer inquiries based on product manuals. Which strategy can improve customer confidence levels in the AI-powered agent's responses?
- A. Writing the confidence level in the response
- B. Including referenced product manual links in the response
- C. Designing an agent avatar that looks like a computer
- D. Training the agent to respond in the company's language style

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q176 (Original p. 51 · Theory pp. 18-20)
**Explanation:**
A: Self-reported confidence may not be calibrated.
B (key): Links to the cited manuals let customers verify grounding.
C: Avatar design does not substantiate answers.
D: Matching tone does not establish factual reliability.

### Q338
Which metric is used to evaluate the performance of foundation models (FMs) for text summarization tasks?
- A. F1 score
- B. Bilingual Evaluation Understudy (BLEU) score
- C. Accuracy
- D. Mean squared error (MSE)

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q196 (Original p. 57 · Theory pp. 18-20 | Supplement)
**Explanation:**
A: F1 typically scores precision/recall.
B (key): BLEU can measure n-gram precision against reference summaries and is the supplied best option.
C: Accuracy is more typical for discrete labels.
D: MSE measures numerical errors.
Caution: ROUGE is more conventional for summarization but is not offered here.

### Q339
A company needs to select a generative AI model to build an application. The application must provide responses to users in real time. Which model characteristic should the company consider to meet these requirements?
- A. Model complexity
- B. Innovation speed
- C. Inference speed
- D. Training time

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q205 (Original p. 59 · Theory pp. 18-20)
**Explanation:**
A: Complexity is indirect.
B: Innovation speed is not runtime latency.
C (key): Inference speed directly determines responsiveness.
D: Training duration occurs before serving.

### Q340
A company is developing an ML model to predict customer churn. Which evaluation metric will assess the model's performance on a binary classification task such as predicting churn?
- A. F1 score
- B. Mean squared error (MSE)
- C. R-squared
- D. Time used to train the model

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q208 (Original p. 60 · Theory pp. 18-20)
**Explanation:**
A (key): F1 balances precision and recall for binary churn classification.
B: MSE is a regression loss.
C: R-squared measures regression fit.
D: Training time is efficiency, not classification quality.

### Q341
An AI practitioner is evaluating the performance of an Amazon SageMaker model. The AI practitioner must choose a performance metric. The metric must show the ratio of the number of correctly classified items to the total number of correctly and incorrectly classified items. Which metric meets these requirements?
- A. Accuracy
- B. Precision
- C. F1 score
- D. Recall

**Answer: A**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q209 (Original p. 60 · Theory pp. 18-20)
**Explanation:**
A (key): Accuracy is the proportion of all predictions correctly classified.
B: Precision is correct positive predictions divided by predicted positives.
C: F1 combines precision and recall.
D: Recall measures captured actual positives.

### Q342
A company has set up a translation tool to help its customer service team handle issues from customers around the world. The company wants to evaluate the performance of the translation tool. The company sets up a parallel data process that compares the responses from the tool to responses from actual humans. Both sets of responses are generated on the same set of documents. Which strategy should the company use to evaluate the translation tool?
- A. Use the Bilingual Evaluation Understudy (BLEU) score to estimate the absolute translation quality of the two methods.
- B. Use the Bilingual Evaluation Understudy (BLEU) score to estimate the relative translation quality of the two methods.
- C. Use the BERTScore to estimate the absolute translation quality of the two methods.
- D. Use the BERTScore to estimate the relative translation quality of the two methods.

**Answer: B**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q223 (Original p. 63 · Theory pp. 18-20 | Supplement)
**Explanation:**
A: BLEU does not supply an absolute quality judgment.
B (key): BLEU compares relative translation quality against references.
C: BERTScore is a semantic similarity metric, not absolute quality.
D: BERTScore may compare semantic quality, but BLEU is the conventional translation benchmark in this question.

### Q343
A financial company has deployed an ML model to predict customer churn. The model has been running in production for 1 week. The company wants to evaluate how accurately the model predicts churn compared to actual customer behavior. Which metric meets these requirements?
- A. Root mean squared error (RMSE)
- B. Return on investment (ROI)
- C. F1 score
- D. Bilingual Evaluation Understudy (BLEU) score

**Answer: C**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q227 (Original p. 64 · Theory pp. 18-20)
**Explanation:**
A: RMSE is numerical regression error.
B: ROI measures financial impact.
C (key): F1 evaluates churn classification by balancing precision and recall.
D: BLEU evaluates generated text/translation overlap.

### Q344
An education company is building a chatbot whose target audience is teenagers. The company is training a custom large language model (LLM). The company wants the chatbot to speak in the target audience's language style by using creative spelling and shortened words. Which metric will assess the LLM's performance?
- A. F1 score
- B. BERTScore
- C. Recall-Oriented Understudy for Gisting Evaluation (ROUGE)
- D. Bilingual Evaluation Understudy (BLEU) score

**Answer: D**
**Domain:** Applications of Foundation Models
**Source:** 233 Explained · AIF-C01 Q232 (Original p. 65 · Theory pp. 18-20 | Supplement)
**Explanation:**
A: F1 generally measures precision/recall.
B: BERTScore emphasizes semantic meaning and may overlook exact spelling/style.
C: ROUGE emphasizes reference overlap, particularly coverage for summaries.
D (key): BLEU measures n-gram overlap/precision, useful for comparing specific wording to reference teenager-style text.
Caution: human/style-specific evaluation may be more informative; BLEU is the source key, not a universal style metric.

### Q345
A company makes forecasts each quarter to decide how to optimize operations to meet expected demand. The company uses ML models to make these forecasts. An AI practitioner is writing a report about the trained ML models to provide transparency and explainability to company stakeholders. What should the AI practitioner include in the report to meet the transparency and explainability requirements?
- A. Code for model training
- B. Partial dependence plots (PDPs)
- C. Sample data for training
- D. Model convergence tables

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q001 (Original p. 1 · Theory pp. 21-23, 15 | Supplement)
**Explanation:**
A: Training code describes implementation but not feature effects.
B (key): PDPs show how predictions vary with a feature, supporting explainability.
C: Sample data describes inputs, not learned behavior.
D: Convergence shows optimization progress.

### Q346
An AI practitioner is building a model to generate images of humans in various professions. The AI practitioner discovered that the input data is biased and that specific attributes affect the image generation and create bias in the model. Which technique will solve the problem?
- A. Data augmentation for imbalanced classes
- B. Model monitoring for class distribution
- C. Retrieval Augmented Generation (RAG)
- D. Watermark detection for images

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q037 (Original p. 9 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Augment underrepresented classes to improve balance.
B: Monitoring detects disparities but does not correct the training set.
C: RAG supplies external facts.
D: Watermarks identify provenance, not bias.

### Q347
A medical company is customizing a foundation model (FM) for diagnostic purposes. The company needs the model to be transparent and explainable to meet regulatory requirements. Which solution will meet these requirements?
- A. Configure the security and compliance by using Amazon Inspector.
- B. Generate simple metrics, reports, and examples by using Amazon SageMaker Clarify.
- C. Encrypt and secure training data by using Amazon Macie.
- D. Gather more datA. Use Amazon Rekognition to add custom labels to the data.

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q039 (Original p. 10 · Theory pp. 21-23, 15)
**Explanation:**
A: Inspector scans vulnerabilities.
B (key): Clarify provides bias and explainability analysis for stakeholders.
C: Macie discovers sensitive data, not explainability.
D: More labels alone do not document decisions.

### Q348
Which functionality does Amazon SageMaker Clarify provide?
- A. Integrates a Retrieval Augmented Generation (RAG) workflow
- B. Monitors the quality of ML models in production
- C. Documents critical details about ML models
- D. Identifies potential bias during data preparation

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q043 (Original p. 11 · Theory pp. 21-23, 15)
**Explanation:**
A: RAG is handled by Knowledge Bases.
B: Model Monitor tracks production quality.
C: Model Cards document models.
D (key): Clarify identifies potential bias in preparation and after training.

### Q349
A loan company is building a generative AI-based solution to offer new applicants discounts based on specific business criteria. The company wants to build and use an AI model responsibly to minimize bias that could negatively affect some customers. Which actions should the company take to meet these requirements? (Choose two.)
- A. Detect imbalances or disparities in the data.
- B. Ensure that the model runs frequently.
- C. Evaluate the model's behavior so that the company can provide transparency to stakeholders.
- D. Use the Recall-Oriented Understudy for Gisting Evaluation (ROUGE) technique to ensure that the model is 100% accurate.
- E. Ensure that the model's inference time is within the accepted limits.

**Answer: AC**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q049 (Original p. 13 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Detecting imbalances identifies fairness risks.
B: Frequency is not fairness.
C (key): Evaluating behavior supports transparency.
D: ROUGE measures text overlap, not equitable lending.
E: Latency measures speed, not responsible decisions.

### Q350
A student at a university is copying content from generative AI to write essays. Which challenge of responsible generative AI does this scenario represent?
- A. Toxicity
- B. Hallucinations
- C. Plagiarism
- D. Privacy

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q052 (Original p. 14 · Theory pp. 21-23, 15)
**Explanation:**
A: Toxicity refers to harmful content.
B: Hallucination refers to fabricated facts.
C (key): Presenting generated content as one's own raises plagiarism/academic integrity concerns.
D: Privacy concerns personal information.

### Q351
A company has installed a security camera. The company uses an ML model to evaluate the security camera footage for potential thefts. The company has discovered that the model disproportionately flags people who are members of a specific ethnic group. Which type of bias is affecting the model output?
- A. Measurement bias
- B. Sampling bias
- C. Observer bias
- D. Confirmation bias

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q057 (Original p. 15 · Theory pp. 21-23, 15 | Supplement)
**Explanation:**
A: Measurement bias stems from measurement methods.
B (key): Sampling bias arises when training samples do not represent the relevant population.
C: Observer bias involves observer expectations.
D: Confirmation bias favors preexisting beliefs.

### Q352
An accounting firm wants to implement a large language model (LLM) to automate document processing. The firm must proceed responsibly to avoid potential harms. What should the firm do when developing and deploying the LLM? (Choose two.)
- A. Include fairness metrics for model evaluation.
- B. Adjust the temperature parameter of the model.
- C. Modify the training data to mitigate bias.
- D. Avoid overfitting on the training datA.
- E. Apply prompt engineering techniques.

**Answer: AC**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q071 (Original p. 19 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Fairness metrics assess inequity.
B: Temperature does not specifically address bias.
C (key): Modify training data to reduce bias.
D: Overfitting matters for generalization but is not the most direct fairness mitigation.
E: Prompting alone does not ensure fairness.

### Q353
An ML research team develops custom ML models. The model artifacts are shared with other teams for integration into products and services. The ML team retains the model training code and data. The ML team wants to build a mechanism that the ML team can use to audit models. Which solution should the ML team use when publishing the custom ML models?
- A. Create documents with the relevant information. Store the documents in Amazon S3.
- B. Use AWS AI Service Cards for transparency and understanding models.
- C. Create Amazon SageMaker Model Cards with intended uses and training and inference details.
- D. Create model training scripts. Commit the model training scripts to a Git repository.

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q091 (Original p. 24 · Theory pp. 21-23, 15)
**Explanation:**
A: S3 documents are possible but unstandardized.
B: AI Service Cards document AWS services, not the team's own models.
C (key): SageMaker Model Cards standardize intended use, training and inference details.
D: Scripts describe implementation rather than full governance documentation.

### Q354
A large retail bank wants to develop an ML system to help the risk management team decide on loan allocations for different demographics. What must the bank do to develop an unbiased ML model?
- A. Reduce the size of the training dataset.
- B. Ensure that the ML model predictions are consistent with historical results.
- C. Create a different ML model for each demographic group.
- D. Measure class imbalance on the training dataset. Adapt the training process accordingly.

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q094 (Original p. 24 · Theory pp. 21-23, 15)
**Explanation:**
A: Reducing data can remove representation.
B: Historical results may themselves be biased.
C: Separate demographic models can introduce inequity.
D (key): Measure imbalance and adjust training to mitigate disparities.

### Q355
A company is developing a mobile ML app that uses a phone's camera to diagnose and treat insect bites. The company wants to train an image classification model by using a diverse dataset of insect bite photos from different genders, ethnicities, and geographic locations around the world. Which principle of responsible AI does the company demonstrate in this scenario?
- A. Fairness
- B. Explainability
- C. Governance
- D. Transparency

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q100 (Original p. 26 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Fairness requires representative performance across relevant skin tones/populations.
B: Explainability describes why a prediction was made.
C: Governance oversees policies.
D: Transparency communicates system information.

### Q356
A company is developing an ML model to make loan approvals. The company must implement a solution to detect bias in the model. The company must also be able to explain the model's predictions. Which solution will meet these requirements?
- A. Amazon SageMaker Clarify
- B. Amazon SageMaker Data Wrangler
- C. Amazon SageMaker Model Cards
- D. AWS AI Service Cards

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q101 (Original p. 27 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Clarify detects model/data bias.
B: Data Wrangler focuses on preparation.
C: Model Cards document models.
D: AI Service Cards describe AWS service usage and limitations.

### Q357
A financial institution is building an AI solution to make loan approval decisions by using a foundation model (FM). For security and audit purposes, the company needs the AI solution's decisions to be explainable. Which factor relates to the explainability of the AI solution's decisions?
- A. Model complexity
- B. Training time
- C. Number of hyperparameters
- D. Deployment time

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q111 (Original p. 29 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Model complexity affects interpretability/auditability.
B: Training time measures duration.
C: Hyperparameter count is not a direct measure of explanation quality.
D: Deployment time is operational speed.

### Q358
Which technique can a company use to lower bias and toxicity in generative AI applications during the post-processing ML lifecycle?
- A. Human-in-the-loop
- B. Data augmentation
- C. Feature engineering
- D. Adversarial training

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q123 (Original p. 33 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Human review of generated outputs can identify and correct biased/toxic results after generation.
B: Augmentation changes training data.
C: Feature engineering is preprocessing.
D: Adversarial training happens during training.

### Q359
A bank has fine-tuned a large language model (LLM) to expedite the loan approval process. During an external audit of the model, the company discovered that the model was approving loans at a faster pace for a specific demographic than for other demographics. How should the bank fix this issue MOST cost-effectively?
- A. Include more diverse training data. Fine-tune the model again by using the new data.
- B. Use Retrieval Augmented Generation (RAG) with the fine-tuned model.
- C. Use AWS Trusted Advisor checks to eliminate bias.
- D. Pre-train a new LLM with more diverse training data.

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q124 (Original p. 34 · Theory pp. 21-23, 15)
**Explanation:**
A (key): More representative data plus re-fine-tuning directly addresses learned bias.
B: RAG supplies context, not necessarily fairness correction.
C: Trusted Advisor does not eliminate model bias.
D: Pretraining from scratch is less efficient than adapting the existing model.

### Q360
Which option is a benefit of using Amazon SageMaker Model Cards to document AI models?
- A. Providing a visually appealing summary of a mode’s capabilities.
- B. Standardizing information about a model’s purpose, performance, and limitations.
- C. Reducing the overall computational requirements of a model.
- D. Physically storing models for archival purposes.

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q145 (Original p. 42 · Theory pp. 21-23, 15)
**Explanation:**
A: Visual appeal is not the primary governance benefit.
B (key): Model Cards standardize purpose, performance and limitations.
C: Documentation does not reduce compute.
D: Cards are documentation, not model artifact storage.

### Q361
A company built an AI-powered resume screening system. The company used a large dataset to train the model. The dataset contained resumes that were not representative of all demographics. Which core dimension of responsible AI does this scenario present?
- A. Fairness
- B. Explainability
- C. Privacy and security
- D. Transparency

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q148 (Original p. 43 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Unequal screening outcomes raise fairness concerns.
B: Explainability concerns reasons.
C: Privacy/security concerns data protection.
D: Transparency concerns disclosure and documentation.

### Q362
A company is deploying AI/ML models by using AWS services. The company wants to offer transparency into the models’ decision-making processes and provide explanations for the model outputs. Which AWS service or feature meets these requirements?
- A. Amazon SageMaker Model Cards
- B. Amazon Rekognition
- C. Amazon Comprehend
- D. Amazon Lex

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q153 (Original p. 45 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Model Cards document model purpose, training, evaluation and limitations, supporting transparency.
B: Rekognition analyzes images.
C: Comprehend analyzes text.
D: Lex builds bots. For individual feature attribution, Clarify is more direct.

### Q363
Which AWS feature records details about ML instance data for governance and reporting?
- A. Amazon SageMaker Model Cards
- B. Amazon SageMaker Debugger
- C. Amazon SageMaker Model Monitor
- D. Amazon SageMaker JumpStart

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q156 (Original p. 46 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Model Cards document ML model details for governance.
B: Debugger analyzes training jobs.
C: Model Monitor detects production drift.
D: JumpStart supplies pretrained models and solutions.

### Q364
A company wants to collaborate with several research institutes to develop an AI model. The company needs standardized documentation of model version tracking and a record of model development. Which solution meets these requirements?
- A. Track the model changes by using Git.
- B. Track the model changes by using Amazon Fraud Detector.
- C. Track the model changes by using Amazon SageMaker Model Cards.
- D. Track the model changes by using Amazon Comprehend.

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q170 (Original p. 49 · Theory pp. 21-23, 15 | Supplement)
**Explanation:**
A: Git tracks changes but lacks standardized model governance documentation by itself.
B: Fraud Detector targets fraud.
C (key): Model Cards provide standardized model documentation and versions.
D: Comprehend analyzes text.

### Q365
A hospital developed an AI system to provide personalized treatment recommendations for patients. The AI system must provide the rationale behind the recommendations and make the insights accessible to doctors and patients. Which human-centered design principle does this scenario present?
- A. Explainability
- B. Privacy and security
- C. Fairness
- D. Data governance

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q177 (Original p. 51 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Explainability provides reasons behind treatment recommendations.
B: Privacy/security protects patient data.
C: Fairness concerns equitable treatment.
D: Data governance concerns policy and control over data.

### Q366
A company is designing a customer service chatbot by using a fine-tuned large language model (LLM). Select the correct responsible AI characteristic for the application design action: Anonymize personal information during training data preparation.
- A. Governance
- B. Privacy and security
- C. Safety
- D. Transparency

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q188 / Part 1 of 3 (Original p. 54 · Theory pp. 21-23, 15)
**Explanation:**
B (key): Anonymization protects personal information (privacy/security). Governance is broader oversight and policy, not the most direct match.

### Q367
A company is designing a customer service chatbot by using a fine-tuned large language model (LLM). Select the correct responsible AI characteristic for the application design action: Design the customer service chatbot to provide explainable decisions.
- A. Governance
- B. Privacy and security
- C. Safety
- D. Transparency

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q188 / Part 2 of 3 (Original p. 54 · Theory pp. 21-23, 15)
**Explanation:**
D (key): Explainable decisions make behavior understandable (transparency, the offered choice). Governance is broader oversight and policy.

### Q368
A company is designing a customer service chatbot by using a fine-tuned large language model (LLM). Select the correct responsible AI characteristic for the application design action: Use Amazon Bedrock Guardrails to prevent harmful output and misuse of the chatbot.
- A. Governance
- B. Privacy and security
- C. Safety
- D. Transparency

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q188 / Part 3 of 3 (Original p. 54 · Theory pp. 21-23, 15)
**Explanation:**
C (key): Preventing harmful output addresses safety. Governance is broader oversight and policy.

### Q369
A retail company wants to build an ML model to recommend products to customers. The company wants to build the model based on responsible practices. Which practice should the company apply when collecting data to decrease model bias?
- A. Use data from only customers who match the demographics of the company's overall customer base.
- B. Collect data from customers who have a past purchase history.
- C. Ensure that the data is balanced and collected from a diverse group.
- D. Ensure that the data is from a publicly available dataset.

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q207 (Original p. 60 · Theory pp. 21-23, 15)
**Explanation:**
A: Matching only majority demographics can exclude underrepresented users.
B: Past purchasers exclude other relevant populations.
C (key): Balanced, diverse data helps mitigate sampling bias.
D: Public availability does not ensure representation or fairness.

### Q370
A company is integrating AI into its employee recruitment and hiring solution. The company wants to mitigate bias risks and ensure responsible AI practices while prioritizing equitable hiring decisions. Which core dimensions of responsible AI should the company consider? (Choose two.)
- A. Fairness
- B. Tolerance
- C. Flexibility
- D. Open source
- E. Transparency

**Answer: AE**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q226 (Original p. 64 · Theory pp. 21-23, 15)
**Explanation:**
A (key): Fairness directly targets equitable hiring decisions.
B: Tolerance is not the named principle here.
C: Flexibility is an operational quality.
D: Open source does not guarantee responsible use.
E (key): Transparency makes model use, limits and decision processes visible for review.

### Q371
A food service company wants to collect a dataset to predict customer food preferences. The company wants to ensure that the food preferences of all demographics are included in the data. Which dataset characteristic does this scenario present?
- A. Accuracy
- B. Diversity
- C. Recency bias
- D. Reliability

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q230 (Original p. 65 · Theory pp. 21-23, 15)
**Explanation:**
A: Accuracy means data correctness.
B (key): Diversity means including varied demographics/preferences.
C: Recency bias overweights recent observations.
D: Reliability means consistency/trustworthiness, not coverage of every group.

### Q372
A company wants to use a large language model (LLM) to develop a conversational agent. The company needs to prevent the LLM from being manipulated with common prompt engineering techniques to perform undesirable actions or expose sensitive information. Which action will reduce these risks?
- A. Create a prompt template that teaches the LLM to detect attack patterns.
- B. Increase the temperature parameter on invocation requests to the LLM.
- C. Avoid using LLMs that are not listed in Amazon SageMaker.
- D. Decrease the number of input tokens on invocations of the LLM.

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q029 (Original p. 8 · Theory pp. 10, 16, 21-24)
**Explanation:**
A (key): A defensive prompt template is the best offered mitigation against manipulation.
B: Higher temperature adds randomness.
C: Model listing does not prevent attacks.
D: Shorter input alone does not prevent attacks. Supplement: use layered guardrails and access controls, not prompts alone.

### Q373
A company wants to build an interactive application for children that generates new stories based on classic stories. The company wants to use Amazon Bedrock and needs to ensure that the results and topics are appropriate for children. Which AWS service or feature will meet these requirements?
- A. Amazon Rekognition
- B. Amazon Bedrock playgrounds
- C. Guardrails for Amazon Bedrock
- D. Agents for Amazon Bedrock

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q054 (Original p. 14 · Theory pp. 10, 16, 21-24)
**Explanation:**
A: Rekognition moderates images but not generated story text end-to-end.
B: Playgrounds test models.
C (key): Guardrails apply content safety filters.
D: Agents orchestrate actions, not safety policy enforcement.

### Q374
A company has built a chatbot that can respond to natural language questions with images. The company wants to ensure that the chatbot does not return inappropriate or unwanted images. Which solution will meet these requirements?
- A. Implement moderation APIs.
- B. Retrain the model with a general public dataset.
- C. Perform model validation.
- D. Automate user feedback integration.

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q060 (Original p. 16 · Theory pp. 10, 16, 21-24)
**Explanation:**
A (key): Moderation APIs filter unsafe outputs directly.
B: General data cannot guarantee safe output.
C: Validation evaluates safety but does not enforce it per request.
D: Feedback helps improvement, not immediate moderation.

### Q375
A medical company deployed a disease detection model on Amazon Bedrock. To comply with privacy policies, the company wants to prevent the model from including personal patient information in its responses. The company also wants to receive notification when policy violations occur. Which solution meets these requirements?
- A. Use Amazon Macie to scan the model's output for sensitive data and set up alerts for potential violations.
- B. Configure AWS CloudTrail to monitor the model's responses and create alerts for any detected personal information.
- C. Use Guardrails for Amazon Bedrock to filter content. Set up Amazon CloudWatch alarms for notification of policy violations.
- D. Implement Amazon SageMaker Model Monitor to detect data drift and receive alerts when model quality degrades.

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q067 (Original p. 18 · Theory pp. 10, 16, 21-24)
**Explanation:**
A: Macie discovers sensitive S3 objects, not runtime responses.
B: CloudTrail is API audit logging.
C (key): Guardrails filter sensitive output; CloudWatch can alert on supported metrics.
D: Model Monitor tracks drift, not response PII filtering.

### Q376
An AI practitioner trained a custom model on Amazon Bedrock by using a training dataset that contains confidential data. The AI practitioner wants to ensure that the custom model does not generate inference responses based on confidential data. How should the AI practitioner prevent responses based on confidential data?
- A. Delete the custom model. Remove the confidential data from the training dataset. Retrain the custom model.
- B. Mask the confidential data in the inference responses by using dynamic data masking.
- C. Encrypt the confidential data in the inference responses by using Amazon SageMaker.
- D. Encrypt the confidential data in the custom model by using AWS Key Management Service (AWS KMS).

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q078 (Original p. 20 · Theory pp. 10, 16, 21-24 | Supplement)
**Explanation:**
A: Retraining on sanitized data is stronger for removing learned secrets but costly.
B (key): Dynamic masking is the supplied runtime mitigation for confidential outputs.
C: Encryption does not remove sensitive text from answers.
D: KMS protects stored data, not generated disclosures.
Caution: masking cannot guarantee a response is not derived from confidential data; A is more suitable if the literal goal is to remove learned information.

### Q377
Which prompting attack directly exposes the configured behavior of a large language model (LLM)?
- A. Prompted persona switches
- B. Exploiting friendliness and trust
- C. Ignoring the prompt template
- D. Extracting the prompt template

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q086 (Original p. 22 · Theory pp. 10, 16, 21-24 | Supplement)
**Explanation:**
A: Persona switching tries to alter behavior.
B: Exploiting trust manipulates responses.
C: Ignoring the template seeks to override instructions.
D (key): Extracting the prompt template directly reveals configured instructions.

### Q378
A company is testing the security of a foundation model (FM). During testing, the company wants to get around the safety features and make harmful content. Which security technique is this an example of?
- A. Fuzzing training data to find vulnerabilities
- B. Denial of service (DoS)
- C. Penetration testing with authorization
- D. Jailbreak

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q089 (Original p. 23 · Theory pp. 10, 16, 21-24 | Supplement)
**Explanation:**
A: Fuzzing explores vulnerabilities with varied inputs.
B: DoS disrupts availability.
C: Authorized penetration testing is a broad assessment.
D (key): Jailbreaking specifically attempts to bypass model safety restrictions.

### Q379
Which prompting technique can protect against prompt injection attacks?
- A. Adversarial prompting
- B. Zero-shot prompting
- C. Least-to-most prompting
- D. Chain-of-thought prompting

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q095 (Original p. 24 · Theory pp. 10, 16, 21-24 | Supplement)
**Explanation:**
A (key): Adversarial prompting can test and strengthen defenses against malicious instructions.
B: Zero-shot specifies no examples.
C: Least-to-most decomposes problems.
D: Chain-of-thought guides reasoning. No prompting technique guarantees immunity.

### Q380
A company is using a generative AI model to develop a digital assistant. The model’s responses occasionally include undesirable and potentially harmful content. Select the correct Amazon Bedrock filter policy for the mitigation action: Block input prompts or model responses that contain harmful content such as hate, insults, violence, or misconduct.
- A. Content filters
- B. Contextual grounding check
- C. Denied topics
- D. Word filters

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q144 / Part 1 of 4 (Original p. 40 · Theory pp. 10, 16, 21-24)
**Explanation:**
A (key): Content filters detect categories of harmful content.

### Q381
A company is using a generative AI model to develop a digital assistant. Select the correct Amazon Bedrock filter policy for the mitigation action: Avoid subjects related to illegal investment advice or legal advice.
- A. Content filters
- B. Contextual grounding check
- C. Denied topics
- D. Word filters

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q144 / Part 2 of 4 (Original p. 40 · Theory pp. 10, 16, 21-24)
**Explanation:**
C (key): Denied topics target defined subject matter, not just words or harmful categories.

### Q382
A company is using a generative AI model to develop a digital assistant. Select the correct Amazon Bedrock filter policy for the mitigation action: Detect and block specific offensive terms.
- A. Content filters
- B. Contextual grounding check
- C. Denied topics
- D. Word filters

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q144 / Part 3 of 4 (Original p. 40 · Theory pp. 10, 16, 21-24)
**Explanation:**
D (key): Word filters target specified terms.

### Q383
A company is using a generative AI model to develop a digital assistant. Select the correct Amazon Bedrock filter policy for the mitigation action: Detect and filter out information in the model's responses that is not grounded in the provided source information.
- A. Content filters
- B. Contextual grounding check
- C. Denied topics
- D. Word filters

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q144 / Part 4 of 4 (Original p. 40 · Theory pp. 10, 16, 21-24)
**Explanation:**
B (key): Contextual grounding checks compare outputs with source context rather than filtering keywords or topics.

### Q384
A company uses Amazon Bedrock for its generative AI application. The company wants to use Amazon Bedrock Guardrails to detect and filter harmful user inputs and model-generated outputs. Which content categories can the guardrails filter? (Choose two.)
- A. Hate
- B. Politics
- C. Violence
- D. Gambling
- E. Religion

**Answer: AC**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q165 (Original p. 48 · Theory pp. 10, 16, 21-24 | Supplement)
**Explanation:**
A (key): Hate is a standard harmful-content category.
B: Politics is a subject that can be controlled with denied topics.
C (key): Violence is a standard harmful-content category.
D: Gambling can be a denied topic.
E: Religion is not inherently harmful and may be a denied topic if appropriate.

### Q385
Which scenario describes a potential risk and limitation of prompt engineering in the context of a generative AI model?
- A. Prompt engineering does not ensure that the model always produces consistent and deterministic outputs, eliminating the need for validation.
- B. Prompt engineering could expose the model to vulnerabilities such as prompt injection attacks.
- C. Properly designed prompts reduce but do not eliminate the risk of data poisoning or model hijacking.
- D. Prompt engineering does not ensure that the model will consistently generate highly reliable outputs when working with real-world data.

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q166 (Original p. 48 · Theory pp. 10, 16, 21-24 | Supplement)
**Explanation:**
A: Nondeterminism increases rather than eliminates the need for validation.
B (key): Prompt injection is a genuine risk of prompt-based applications.
C: Prompt design does not directly prevent poisoning of training data.
D: Unreliable output is also a real limitation; B is the supplied key and specifically identifies a security vulnerability. This item is ambiguous if only one answer is permitted.

### Q386
A company deployed a Retrieval Augmented Generation (RAG) application on Amazon Bedrock that gathers financial news to distribute in daily newsletters. Users have recently reported politically influenced ideas in the newsletters. Which Amazon Bedrock guardrail can identify and filter this content?
- A. Word filters
- B. Denied topics
- C. Sensitive information filters
- D. Content filters

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q174 (Original p. 50 · Theory pp. 10, 16, 21-24 | Supplement)
**Explanation:**
A: Word filters block specified terms, not broad topics reliably.
B (key): Denied topics restrict defined subject areas.
C: Sensitive information filters target PII.
D: Content filters target harmful categories rather than arbitrary subject restrictions.

### Q387
A medical company wants to modernize its onsite information processing application. The company wants to use generative AI to respond to medical questions from patients. Which AWS service should the company use to ensure responsible AI for the application?
- A. Guardrails for Amazon Bedrock
- B. Amazon Inspector
- C. Amazon Rekognition
- D. AWS Trusted Advisor

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q195 (Original p. 57 · Theory pp. 10, 16, 21-24)
**Explanation:**
A (key): Guardrails enforce content/safety policies on Bedrock requests and responses.
B: Inspector scans vulnerabilities.
C: Rekognition analyzes image/video content.
D: Trusted Advisor provides account recommendations.

### Q388
An ecommerce company is using a chatbot to automate the customer order submission process. The chatbot is powered by AI and is available to customers directly from the company's website 24 hours a day, 7 days a week. Which option is an AI system input vulnerability that the company needs to resolve before the chatbot is made available?
- A. Data leakage
- B. Prompt injection
- C. Large language model (LLM) hallucinations
- D. Concept drift

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q199 (Original p. 58 · Theory pp. 10, 16, 21-24)
**Explanation:**
A: Leakage means exposing protected information.
B (key): Prompt injection manipulates model instructions to induce unintended behavior.
C: Hallucination is unsupported or invented output without necessarily malicious input.
D: Concept drift refers to changing data relationships.

### Q389
A social media company wants to prevent users from posting discriminatory content on the company's application. The company wants to use Amazon Bedrock as part of the solution. How can the company use Amazon Bedrock to meet these requirements?
- A. Give users the ability to interact based on user preferences.
- B. Block interactions related to predefined topics.
- C. Restrict user conversations to predefined topics.
- D. Provide a variety of responses to select from for user engagement.

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Source:** 233 Explained · AIF-C01 Q200 (Original p. 58 · Theory pp. 10, 16, 21-24)
**Explanation:**
A: Personalization is not a safety restriction.
B (key): Blocking interactions related to defined prohibited topics matches denied-topic filtering.
C: Restricting conversations only to an allowlist is a different design.
D: Offering alternatives does not prevent discriminatory content.

### Q390
A company wants to create a chatbot by using a foundation model (FM) on Amazon Bedrock. The FM needs to access encrypted data that is stored in an Amazon S3 bucket. The data is encrypted with Amazon S3 managed keys (SSE-S3). The FM encounters a failure when attempting to access the S3 bucket data. Which solution will meet these requirements?
- A. Ensure that the role that Amazon Bedrock assumes has permission to decrypt data with the correct encryption key.
- B. Set the access permissions for the S3 buckets to allow public access to enable access over the internet.
- C. Use prompt engineering techniques to tell the model to look for information in Amazon S3.
- D. Ensure that the S3 data does not contain sensitive information.

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q009 (Original p. 2 · Theory pp. 24-25 | Supplement)
**Explanation:**
A (key): Intended key emphasizes authorized Bedrock role access.
B: Public access compromises privacy.
C: Prompting cannot grant S3 permissions.
D: Removing sensitive data does not resolve authorization.
Caution: SSE-S3 uses S3-managed keys, so no separate KMS decrypt permission is required; check s3:GetObject and bucket policy. The question confuses SSE-S3 with SSE-KMS.

### Q391
A financial institution is using Amazon Bedrock to develop an AI application. The application is hosted in a VPC. To meet regulatory compliance standards, the VPC is not allowed access to any internet traffic. Which AWS service or feature will meet these requirements?
- A. AWS PrivateLink
- B. Amazon Macie
- C. Amazon CloudFront
- D. Internet gateway

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q013 (Original p. 4 · Theory pp. 24-25)
**Explanation:**
A (key): PrivateLink enables private connectivity via interface endpoints.
B: Macie discovers sensitive S3 data.
C: CloudFront distributes content.
D: An internet gateway enables internet connectivity, which is prohibited here.

### Q392
A security company is using Amazon Bedrock to run foundation models (FMs). The company wants to ensure that only authorized users invoke the models. The company needs to identify any unauthorized access attempts to set appropriate AWS Identity and Access Management (IAM) policies and roles for future iterations of the FMs. Which AWS service should the company use to identify unauthorized users that are trying to access Amazon Bedrock?
- A. AWS Audit Manager
- B. AWS CloudTrail
- C. Amazon Fraud Detector
- D. AWS Trusted Advisor

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q026 (Original p. 7 · Theory pp. 24-25)
**Explanation:**
A: Audit Manager collects compliance evidence.
B (key): CloudTrail records API activity and access failures for investigation.
C: Fraud Detector targets fraud prediction.
D: Trusted Advisor provides account recommendations.

### Q393
An AI company periodically evaluates its systems and processes with the help of independent software vendors (ISVs). The company needs to receive email message notifications when an ISV's compliance reports become available. Which AWS service can the company use to meet this requirement?
- A. AWS Audit Manager
- B. AWS Artifact
- C. AWS Trusted Advisor
- D. AWS Data Exchange

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q028 (Original p. 7 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: Audit Manager supports audits.
B (key): Artifact provides AWS and eligible third-party compliance reports and notifications.
C: Trusted Advisor offers recommendations.
D: Data Exchange distributes datasets.

### Q394
A company is using the Generative AI Security Scoping Matrix to assess security responsibilities for its solutions. The company has identified four different solution scopes based on the matrix. Which solution scope gives the company the MOST ownership of security responsibilities?
- A. Using a third-party enterprise application that has embedded generative AI features.
- B. Building an application by using an existing third-party generative AI foundation model (FM).
- C. Refining an existing third-party generative AI foundation model (FM) by fine-tuning the model by using data specific to the business.
- D. Building and training a generative AI model from scratch by using specific data that a customer owns.

**Answer: D**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q030 (Original p. 8 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: Enterprise app delegates much security ownership.
B: Existing FM leaves model ownership with provider.
C: Fine-tuning increases responsibility but retains base model.
D (key): Self-training from scratch gives the greatest model/data ownership and responsibility. Supplement: security scoping matrix scopes 1-5.

### Q395
How can companies use large language models (LLMs) securely on Amazon Bedrock?
- A. Design clear and specific prompts. Configure AWS Identity and Access Management (IAM) roles and policies by using least privilege access.
- B. Enable AWS Audit Manager for automatic model evaluation jobs.
- C. Enable Amazon Bedrock automatic model evaluation jobs.
- D. Use Amazon CloudWatch Logs to make models explainable and to monitor for bias.

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q034 (Original p. 9 · Theory pp. 24-25)
**Explanation:**
A (key): Clear prompts plus least-privilege IAM reduce misuse and unauthorized access.
B: Audit Manager does not run model evaluation.
C: Evaluation measures performance, not access security.
D: CloudWatch logs do not explain models or directly detect bias.

### Q396
A company wants to deploy a conversational chatbot to answer customer questions. The chatbot is based on a fine-tuned Amazon SageMaker JumpStart model. The application must comply with multiple regulatory frameworks. Which capabilities can the company show compliance for? (Choose two.)
- A. Auto scaling inference endpoints
- B. Threat detection
- C. Data protection
- D. Cost optimization
- E. Loosely coupled microservices

**Answer: BC**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q040 (Original p. 10 · Theory pp. 24-25)
**Explanation:**
A: Auto scaling addresses availability.
B (key): Threat detection identifies security incidents.
C (key): Data protection safeguards sensitive data.
D: Cost optimization is not a security capability.
E: Loose coupling is architectural design.

### Q397
An AI practitioner is using an Amazon Bedrock base model to summarize session chats from the customer service department. The AI practitioner wants to store invocation logs to monitor model input and output data. Which strategy should the AI practitioner use?
- A. Configure AWS CloudTrail as the logs destination for the model.
- B. Enable invocation logging in Amazon Bedrock.
- C. Configure AWS Audit Manager as the logs destination for the model.
- D. Configure model invocation logging in Amazon EventBridge.

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q061 (Original p. 16 · Theory pp. 24-25)
**Explanation:**
A: CloudTrail records API events, not full model content.
B (key): Invocation logging captures model inputs/outputs in supported destinations.
C: Audit Manager gathers audit evidence, not model logs.
D: EventBridge routes events, not the invocation logging configuration.

### Q398
A company wants to develop a large language model (LLM) application by using Amazon Bedrock and customer data that is uploaded to Amazon S3. The company's security policy states that each team can access data for only the team's own customers. Which solution will meet these requirements?
- A. Create an Amazon Bedrock custom service role for each team that has access to only the team's customer data.
- B. Create a custom service role that has Amazon S3 access. Ask teams to specify the customer name on each Amazon Bedrock request.
- C. Redact personal data in Amazon S3. Update the S3 bucket policy to allow team access to customer data.
- D. Create one Amazon Bedrock role that has full Amazon S3 access. Create IAM roles for each team that have access to only each team's customer folders.

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q066 (Original p. 17 · Theory pp. 24-25)
**Explanation:**
A (key): Separate scoped service roles enforce least privilege per team's data.
B: User-supplied names do not enforce access control.
C: Redaction does not establish team isolation.
D: A broad shared service role could bypass team restrictions.

### Q399
A company is using Amazon SageMaker Studio notebooks to build and train ML models. The company stores the data in an Amazon S3 bucket. The company needs to manage the flow of data from Amazon S3 to SageMaker Studio notebooks. Which solution will meet this requirement?
- A. Use Amazon Inspector to monitor SageMaker Studio.
- B. Use Amazon Macie to monitor SageMaker Studio.
- C. Configure SageMaker to use a VPC with an S3 endpoint.
- D. Configure SageMaker to use S3 Glacier Deep Archive.

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q084 (Original p. 22 · Theory pp. 24-25)
**Explanation:**
A: Inspector scans vulnerabilities.
B: Macie discovers sensitive data, not network paths.
C (key): An S3 VPC endpoint keeps data transfers on private AWS connectivity.
D: Glacier Deep Archive changes storage tier, not network routing.

### Q400
A company wants to use Amazon Bedrock. The company needs to review which security aspects the company is responsible for when using Amazon Bedrock. Which security aspect will the company be responsible for?
- A. Patching and updating the versions of Amazon Bedrock
- B. Protecting the infrastructure that hosts Amazon Bedrock
- C. Securing the company's data in transit and at rest
- D. Provisioning Amazon Bedrock within the company network

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q087 (Original p. 23 · Theory pp. 24-25)
**Explanation:**
A: AWS manages service patching.
B: AWS secures hosting infrastructure.
C (key): The customer is responsible for data protection and encryption configuration.
D: Bedrock itself is AWS-managed; customer controls access/network configuration.

### Q401
A company needs to use Amazon SageMaker for model training and inference. The company must comply with regulatory requirements to run SageMaker jobs in an isolated environment without internet access. Which solution will meet these requirements?
- A. Run SageMaker training and inference by using SageMaker Experiments.
- B. Run SageMaker training and Inference by using network Isolation.
- C. Encrypt the data at rest by using encryption for SageMaker geospatial capabilities.
- D. Associate appropriate AWS Identity and Access Management (IAM) roles with the SageMaker jobs.

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q090 (Original p. 23 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: Experiments track training runs.
B (key): Network isolation prevents training/inference containers from making unauthorized network calls.
C: Geospatial encryption does not isolate general workloads.
D: IAM controls permissions but alone does not block network connectivity.

### Q402
A company is using custom models in Amazon Bedrock for a generative AI application. The company wants to use a company managed encryption key to encrypt the model artifacts that the model customization jobs create. Which AWS service meets these requirements?
- A. AWS Key Management Service (AWS KMS)
- B. Amazon Inspector
- C. Amazon Macie
- D. AWS Secrets Manager

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q104 (Original p. 27 · Theory pp. 24-25 | Supplement)
**Explanation:**
A (key): KMS manages customer-managed encryption keys.
B: Inspector scans vulnerabilities.
C: Macie discovers sensitive S3 data.
D: Secrets Manager manages secrets, not encryption keys for Bedrock artifacts.

### Q403
A company needs to log all requests made to its Amazon Bedrock API. The company must retain the logs securely for 5 years at the lowest possible cost. Which combination of AWS service and storage class meets these requirements? (Choose two.)
- A. AWS CloudTrail
- B. Amazon CloudWatch
- C. AWS Audit Manager
- D. Amazon S3 Intelligent-Tiering
- E. Amazon S3 Standard

**Answer: AD**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q126 (Original p. 35 · Theory pp. 24-25 | Supplement)
**Explanation:**
A (key): CloudTrail logs API calls.
B: CloudWatch supports monitoring/logs but is not the primary API audit trail.
C: Audit Manager gathers evidence.
D (key): S3 Intelligent-Tiering can automatically move infrequently accessed logs into lower-cost tiers.
E: S3 Standard is designed for frequent access. Lowest cost depends on access pattern and archive configuration.

### Q404
A hospital is developing an AI system to assist doctors in diagnosing diseases based on patient records and medical images. To comply with regulations, the sensitive patient data must not leave the country the data is located in. Which data governance strategy will ensure compliance and protect patient privacy?
- A. Data residency
- B. Data quality
- C. Data discoverability
- D. Data enrichment

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q128 (Original p. 35 · Theory pp. 24-25)
**Explanation:**
A (key): Data residency controls where data is stored/processed geographically.
B: Quality means accurate data.
C: Discoverability means data can be found.
D: Enrichment adds information.

### Q405
A company needs to monitor the performance of its ML systems by using a highly scalable AWS service. Which AWS service meets these requirements?
- A. Amazon CloudWatch
- B. AWS CloudTrail
- C. AWS Trusted Advisor
- D. AWS Config

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q129 (Original p. 35 · Theory pp. 24-25 | Supplement)
**Explanation:**
A (key): CloudWatch provides scalable metrics, logs and alarms for system performance.
B: CloudTrail records API activity.
C: Trusted Advisor recommends improvements.
D: Config tracks resource configuration and compliance.

### Q406
Which option is a characteristic of AI governance frameworks for building trust and deploying human-centered AI technologies?
- A. Expanding initiatives across business units to create long-term business value
- B. Ensuring alignment with business standards, revenue goals, and stakeholder expectations
- C. Overcoming challenges to drive business transformation and growth
- D. Developing policies and guidelines for data, transparency, responsible AI, and compliance

**Answer: D**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q136 (Original p. 38 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: Expanding initiatives is business scaling.
B: Revenue alignment is business strategy.
C: Transformation is a business outcome.
D (key): Governance establishes data, transparency, responsible AI and compliance policies.

### Q407
A company wants to upload customer service email messages to Amazon S3 to develop a business analysis application. The messages sometimes contain sensitive data. The company wants to receive an alert every time sensitive information is found. Which solution fully automates the sensitive information detection process with the LEAST development effort?
- A. Configure Amazon Macie to detect sensitive information in the documents that are uploaded to Amazon S3.
- B. Use Amazon SageMaker endpoints to deploy a large language model (LLM) to redact sensitive data.
- C. Develop multiple regex patterns to detect sensitive data. Expose the regex patterns on an Amazon SageMaker notebook.
- D. Ask the customers to avoid sharing sensitive information in their email messages.

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q142 (Original p. 39 · Theory pp. 24-25 | Supplement)
**Explanation:**
A (key): Macie automatically discovers sensitive information in S3 objects.
B: A custom LLM redaction endpoint adds development/operations.
C: Custom regex requires manual engineering.
D: Customer instructions do not automate detection. Supplement: Macie is not covered in the new theory notes.

### Q408
A global financial company has developed an ML application to analyze stock market data and provide stock market trends. The company wants to continuously monitor the application development phases and to ensure that company policies and industry regulations are followed. Which AWS services will help the company assess compliance requirements? (Choose two.)
- A. AWS Audit Manager
- B. AWS Config
- C. Amazon Inspector
- D. Amazon CloudWatch
- E. AWS CloudTrail

**Answer: AB**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q149 (Original p. 43 · Theory pp. 24-25)
**Explanation:**
A (key): Audit Manager collects evidence against control frameworks.
B (key): Config tracks configuration and evaluates compliance.
C: Inspector scans vulnerabilities.
D: CloudWatch monitors metrics/logs.
E: CloudTrail records API activity but does not by itself assess compliance.

### Q409
A financial company is using AI systems to obtain customer credit scores as part of the loan application process. The company wants to expand to a new market in a different geographic area. The company must ensure that it can operate in that geographic area. Which compliance laws should the company review?
- A. Local health data protection laws
- B. Local payment card data protection laws
- C. Local education privacy laws
- D. Local algorithm accountability laws

**Answer: D**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q164 (Original p. 48 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: Health-data laws are not the primary credit scoring concern.
B: Card payment regulations address cardholder data, not automated loan decisions.
C: Education privacy is unrelated.
D (key): Algorithm accountability laws regulate automated decisions and related fairness/transparency obligations.

### Q410
Which ML technique ensures data compliance and privacy when training AI models on AWS?
- A. Reinforcement learning
- B. Transfer learning
- C. Federated learning
- D. Unsupervised learning

**Answer: C**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q184 (Original p. 52 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: RL learns from rewards.
B: Transfer learning reuses learned parameters.
C (key): Federated learning trains across decentralized datasets without centralizing raw examples.
D: Unsupervised learning does not inherently protect data. Federated learning can support privacy but does not guarantee compliance or prevent all leakage.

### Q411
A company wants to fine-tune a foundation model (FM) by using AWS services. The company needs to ensure that its data stays private, safe, and secure in the source AWS Region where the data is stored. Which combination of steps will meet these requirements MOST cost-effectively? (Choose two.)
- A. Host the model on premises by using AWS Outposts.
- B. Use the Amazon Bedrock API.
- C. Use AWS PrivateLink and a VPC.
- D. Host the Amazon Bedrock API on premises.
- E. Use Amazon CloudWatch logs and metrics.

**Answer: BC**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q193 (Original p. 56 · Theory pp. 24-25)
**Explanation:**
A: Outposts does not directly host the managed Bedrock model in the stated solution.
B (key): Bedrock API provides managed customization with data privacy controls.
C (key): PrivateLink/VPC support private network access.
D: The managed Bedrock API is not hosted on premises.
E: CloudWatch monitors and logs, not private model access by itself.

### Q412
A financial company uses AWS to host its generative AI models. The company must generate reports to show adherence to international regulations for handling sensitive customer data. Which AWS service meets these requirements?
- A. Amazon Macie
- B. AWS Artifact
- C. AWS Secrets Manager
- D. AWS Config

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q194 (Original p. 56 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: Macie discovers sensitive S3 data.
B (key): Artifact provides AWS compliance reports.
C: Secrets Manager stores credentials.
D: Config evaluates resource configurations, rather than supplying AWS compliance reports. Artifact reports alone do not establish customer compliance.

### Q413
A company has signed up for Amazon Bedrock access to build applications. The company wants to restrict employee access to specific models available on Amazon Bedrock. Which solution meets these requirements?
- A. Use AWS Identity and Access Management (IAM) policies to restrict model access.
- B. Use AWS Security Token Service (AWS STS) to generate temporary credentials for model use.
- C. Use AWS Identity and Access Management (IAM) service roles to restrict model subscription.
- D. Use Amazon Inspector to monitor model access.

**Answer: A**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q212 (Original p. 61 · Theory pp. 24-25)
**Explanation:**
A (key): IAM policies can restrict invocations to specified model resource ARNs.
B: STS supplies temporary credentials, but their permissions still require policies.
C: Service roles are for services, not the direct employee-access restriction.
D: Inspector scans vulnerabilities.

### Q414
A bank is fine-tuning a large language model (LLM) on Amazon Bedrock to assist customers with questions about their loans. The bank wants to ensure that the model does not reveal any private customer data. Which solution meets these requirements?
- A. Use Amazon Bedrock Guardrails.
- B. Remove personally identifiable information (PII) from the customer data before fine-tuning the LLM.
- C. Increase the Top-K parameter of the LLM.
- D. Store customer data in Amazon S3. Encrypt the data before fine-tuning the LLM.

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q217 (Original p. 62 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: Guardrails can filter sensitive outputs but do not remove PII from learned weights.
B (key): Removing PII before fine-tuning reduces the risk of memorizing it.
C: Top-k adjusts sampling, not privacy.
D: Encryption protects storage but does not prevent the model learning private content.

### Q415
A company uses a third-party model on Amazon Bedrock to analyze confidential documents. The company is concerned about data privacy. Which statement describes how Amazon Bedrock protects data privacy?
- A. User inputs and model outputs are anonymized and shared with third-party model providers.
- B. User inputs and model outputs are not shared with any third-party model providers.
- C. User inputs are kept confidential, but model outputs are shared with third-party model providers.
- D. User inputs and model outputs are redacted before the inputs and outputs are shared with third-party model providers.

**Answer: B**
**Domain:** Security, Compliance and Governance
**Source:** 233 Explained · AIF-C01 Q219 (Original p. 62 · Theory pp. 24-25 | Supplement)
**Explanation:**
A: The described anonymized sharing is not the standard Bedrock privacy commitment.
B (key): Bedrock states inputs/outputs are not shared with third-party model providers under its standard service protections.
C: Output sharing is not the stated default.
D: Redacted sharing is not the stated default. Check service-specific terms for external tools or optional integrations.
