# AWS Certified AI Practitioner (AIF-C01) — Complete 260 Practice Questions

---

## Part 1: Questions 1–65 (Source: `AWS AIF-C01 Practice Set 1`)

### Q1
A loan company is building a generative AI-based solution to offer new applicants discounts based on specific business criteria. The company wants to build and use an AI model responsibly to minimize bias that could negatively affect some customers. Which actions should the company take to meet these requirements? (Select TWO.)
- A. Detect imbalances or disparities in the data.
- B. Ensure that the model runs frequently.
- C. Evaluate the model's behavior so that the company can provide transparency to stakeholders.
- D. Use the Recall-Oriented Understudy for Gisting Evaluation (ROUGE) technique to ensure that the model is 100% accurate.
- E. Ensure that the model's inference time is within the accepted limits.

**Answer: AC**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because bias usually starts in the data, so checking for imbalances across groups (for example with SageMaker Clarify) is the first step. Option C is CORRECT because evaluating and explaining how the model behaves gives stakeholders transparency, a core responsible AI principle. Run frequency, inference time and ROUGE scores say nothing about fairness.

### Q2
A large retailer receives thousands of customer support inquiries about products every day. The customer support inquiries need to be processed and responded to quickly. The company wants to implement Agents for Amazon Bedrock. What are the key benefits of using Amazon Bedrock agents that could help this retailer?
- A. Generation of custom foundation models (FMs) to predict customer needs
- B. Automation of repetitive tasks and orchestration of complex workflows
- C. Automatically calling multiple foundation models (FMs) and consolidating the results
- D. Selecting the foundation model (FM) based on predefined criteria and metrics

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because Bedrock agents break a request into steps, call APIs (action groups) and knowledge bases, and complete multi-step tasks automatically, which suits high-volume support.

### Q3
A company has documents that are missing some words because of a database error. The company wants to build an ML model that can suggest potential words to fill in the missing text. Which type of model meets this requirement?
- A. Topic modeling
- B. Clustering models
- C. Prescriptive ML models
- D. BERT-based models

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because BERT is trained with masked language modeling: it predicts hidden words from the context on both sides, which is exactly filling in missing text.

### Q4
A company is building an ML model. The company collected new data and analyzed the data by creating a correlation matrix, calculating statistics, and visualizing the data. Which stage of the ML pipeline is the company currently in?
- A. Data pre-processing
- B. Feature engineering
- C. Exploratory data analysis
- D. Hyperparameter tuning

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because computing statistics, correlation matrices and charts to understand the data is exploratory data analysis (EDA), which comes before preprocessing and feature engineering.

### Q5
A company is building a contact center application and wants to gain insights from customer conversations. The company wants to analyze and extract key information from the audio of the customer calls. Which solution meets these requirements?
- A. Build a conversational chatbot by using Amazon Lex.
- B. Transcribe call recordings by using Amazon Transcribe.
- C. Extract information from call recordings by using Amazon SageMaker Model Monitor.
- D. Create classification labels by using Amazon Comprehend.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because the information is in audio, so it must first be converted to text with Amazon Transcribe (Transcribe Call Analytics also gives call insights). Comprehend works only on text.

### Q6
A company is training a foundation model (FM). The company wants to increase the accuracy of the model up to a specific acceptance level. Which solution will meet these requirements?
- A. Decrease the batch size.
- B. Increase the epochs.
- C. Decrease the epochs.
- D. Increase the temperature parameter.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because more epochs (full passes over the training data) let the model keep learning until it reaches the target accuracy, while watching for overfitting. Temperature affects inference randomness, not training.

### Q7
A social media company wants to use a large language model (LLM) for content moderation. The company wants to evaluate the LLM outputs for bias and potential discrimination against specific groups or individuals. Which data source should the company use to evaluate the LLM outputs with the LEAST administrative effort?
- A. User-generated content
- B. Moderation logs
- C. Content moderation guidelines
- D. Benchmark datasets

**Answer: D**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option D is CORRECT because existing benchmark datasets for bias (such as those used by Bedrock model evaluation) are ready-made and labeled, so no data has to be collected or annotated.

### Q8
Which functionality does Amazon SageMaker Clarify provide?
- A. Integrates a Retrieval Augmented Generation (RAG) workflow
- B. Monitors the quality of ML models in production
- C. Documents critical details about ML models
- D. Identifies potential bias during data preparation

**Answer: D**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option D is CORRECT because Clarify detects bias in data before training (and in model predictions) and explains predictions with feature attributions. Model Monitor watches production quality, and Model Cards document models.

### Q9
A medical company is customizing a foundation model (FM) for diagnostic purposes. The company needs the model to be transparent and explainable to meet regulatory requirements. Which solution will meet these requirements?
- A. Configure the security and compliance by using Amazon Inspector.
- B. Generate simple metrics, reports, and examples by using Amazon SageMaker Clarify.
- C. Encrypt and secure training data by using Amazon Macie.
- D. Gather more data. Use Amazon Rekognition to add custom labels to the data.

**Answer: B**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because Clarify produces explainability reports (such as SHAP feature importance) and metrics that show why a model makes its predictions.

### Q10
A company is building an application that needs to generate synthetic data that is based on existing data. Which type of model can the company use to meet this requirement?
- A. Generative adversarial network (GAN)
- B. XGBoost
- C. Residual neural network
- D. WaveNet

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option A is CORRECT because a GAN trains a generator against a discriminator until the generator produces realistic new samples that resemble the training data. XGBoost and ResNet are mainly used for prediction and classification.

### Q11
A company is using a pre-trained large language model (LLM) to build a chatbot for product recommendations. The company needs the LLM outputs to be short and written in a specific language. Which solution will align the LLM response quality with the company's expectations?
- A. Adjust the prompt.
- B. Choose an LLM of a different size.
- C. Increase the temperature.
- D. Increase the Top K value.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because prompt engineering (for example, "Answer in Spanish in two sentences") controls length and language directly. Temperature and Top K only change randomness.

### Q12
A company wants to classify human genes into 20 categories based on gene characteristics. The company needs an ML algorithm to document how the inner mechanism of the model affects the output. Which ML algorithm meets these requirements?
- A. Decision trees
- B. Linear regression
- C. Logistic regression
- D. Neural networks

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because a decision tree handles multi-class classification, and its splits can be read as rules that show exactly how each feature leads to the output. Neural networks are hard to interpret, and linear regression predicts numbers.

### Q13
A law firm wants to build an AI application by using large language models (LLMs). The application will read legal documents and extract key points from the documents. Which solution meets these requirements?
- A. Build an automatic named entity recognition system.
- B. Create a recommendation engine.
- C. Develop a summarization chatbot.
- D. Develop a multi-language translation system.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because pulling the key points out of long documents is summarization, which LLMs do well. Named entity recognition finds only names, dates and similar items.

### Q14
A company is building a large language model (LLM) question answering chatbot. The company wants to decrease the number of actions call center employees need to take to respond to customer questions. Which business objective should the company use to evaluate the effect of the LLM chatbot?
- A. Website engagement rate
- B. Average call duration
- C. Corporate social responsibility
- D. Regulatory compliance

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because fewer steps for employees should show up as shorter calls, so average call duration measures the chatbot's business impact directly.

### Q15
A company is building a customer service chatbot. The company wants the chatbot to improve its responses by learning from past interactions and online resources. Which AI learning strategy provides this self-improvement capability?
- A. Supervised learning with a manually curated dataset of good responses and bad responses
- B. Reinforcement learning with rewards for positive customer feedback
- C. Unsupervised learning to find clusters of similar customer inquiries
- D. Supervised learning with a continuously updated FAQ database

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because reinforcement learning improves behavior through rewards; positive customer feedback acts as the reward signal, so the chatbot keeps improving from its own interactions.

### Q16
Which phase of the ML lifecycle determines compliance and regulatory requirements?
- A. Feature engineering
- B. Model training
- C. Data collection
- D. Business goal identification

**Answer: D**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option D is CORRECT because compliance and regulatory constraints are identified when the business problem and goals are defined, at the very start, so they shape every later phase.

### Q17
An ML research team develops custom ML models. The model artifacts are shared with other teams for integration into products and services. The ML team retains the model training code and data. The ML team wants to build a mechanism that the ML team can use to audit models. Which solution should the ML team use when publishing the custom ML models?
- A. Create documents with the relevant information. Store the documents in Amazon S3.
- B. Use AWS AI Service Cards for transparency and understanding models.
- C. Create Amazon SageMaker Model Cards with intended uses and training and inference details.
- D. Create model training scripts. Commit the model training scripts to a Git repository.

**Answer: C**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option C is CORRECT because SageMaker Model Cards record a model's intended use, risk rating, training details and evaluation results in one versioned place for governance and audits. AI Service Cards describe AWS's own AI services, not custom models.

### Q18
A company has fine-tuned a large language model (LLM) to answer questions for a help desk. The company wants to determine if the fine-tuning has enhanced the model's accuracy. Which metric should the company use for the evaluation?
- A. Precision
- B. Time to first token
- C. F1 score
- D. Word error rate

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because the F1 score balances precision and recall, which makes it a common overall accuracy measure for question-answering tasks. Time to first token measures speed, and word error rate is for speech recognition.

### Q19
A large retail bank wants to develop an ML system to help the risk management team decide on loan allocations for different demographics. What must the bank do to develop an unbiased ML model?
- A. Reduce the size of the training dataset.
- B. Ensure that the ML model predictions are consistent with historical results.
- C. Create a different ML model for each demographic group.
- D. Measure class imbalance on the training dataset. Adapt the training process accordingly.

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option D is CORRECT because measuring class imbalance (for example with SageMaker Clarify's pre-training bias metrics) and then rebalancing or reweighting tackles bias at its source. Matching historical results would repeat past bias.

### Q20
Which prompting attack directly exposes the configured behavior of a large language model (LLM)?
- A. Prompted persona switches
- B. Exploiting friendliness and trust
- C. Ignoring the prompt template
- D. Extracting the prompt template

**Answer: D**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option D is CORRECT because prompt template extraction (prompt leaking) tricks the model into revealing its hidden system prompt, exposing how it was configured to behave.

### Q21
A company wants to use an ML model to analyze customer reviews on social media. The model must determine if each review has a neutral, positive, or negative sentiment. Which model evaluation strategy will meet these requirements?
- A. Open-ended generation
- B. Text summarization
- C. Machine translation
- D. Classification

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because assigning each review to one of three fixed labels is a classification task, so it is evaluated with classification metrics such as accuracy, precision and recall.

### Q22
A company wants to improve multiple ML models. Which technique matches the following use case: "Enhancing the capabilities of a large language model (LLM) by using external sources"?
- A. Few-shot learning
- B. Fine-tuning
- C. Retrieval Augmented Generation (RAG)
- D. Zero-shot learning

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because RAG retrieves relevant information from external sources (such as a knowledge base) at query time and adds it to the prompt, without retraining the model.

### Q23
A company wants to improve multiple ML models. Which technique matches the following use case: "Querying a model to generalize and make predictions on unseen tasks"?
- A. Few-shot learning
- B. Fine-tuning
- C. Retrieval Augmented Generation (RAG)
- D. Zero-shot learning

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because zero-shot learning asks the model to do a task it was given no examples for, relying only on what it learned in pre-training.

### Q24
A company wants to improve multiple ML models. Which technique matches the following use case: "Querying a model with a limited amount of data for new tasks"?
- A. Few-shot learning
- B. Fine-tuning
- C. Retrieval Augmented Generation (RAG)
- D. Zero-shot learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because few-shot learning puts a small number of examples in the prompt to show the model how to handle a new task, with no retraining.

### Q25
A company receives a large amount of unstructured user feedback in text format. The company wants to analyze the sentiment of the user feedback. Which solution will meet these requirements?
- A. Use a large language model (LLM) to perform natural language processing (NLP) for sentiment analysis.
- B. Use a regression algorithm to classify the feedback based on predefined categories. Then, analyze user sentiment.
- C. Use a recommendation engine algorithm to detect user sentiment.
- D. Use a time series algorithm to predict user sentiment based on past feedback.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because sentiment analysis of free text is an NLP task that LLMs (or Amazon Comprehend) handle well. Regression predicts numbers, and recommendation and time series algorithms solve other problems.

### Q26
A company wants to set up private access to Amazon Bedrock APIs from the company's AWS account. The company also wants to protect its data from internet exposure. Which solution meets these requirements?
- A. Use Amazon CloudFront to restrict access to the company's private content.
- B. Use AWS Glue to set up data encryption across the company's data catalog.
- C. Use AWS Lake Formation to manage centralized data governance and cross-account data sharing.
- D. Use AWS PrivateLink to configure a private connection between the company's VPC and Amazon Bedrock.

**Answer: D**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option D is CORRECT because an AWS PrivateLink interface endpoint for Bedrock keeps API traffic between the VPC and Bedrock on the AWS network, never on the public internet.

### Q27
Sentiment analysis is a subset of which broader field of AI?
- A. Computer vision
- B. Robotics
- C. Natural language processing (NLP)
- D. Time series forecasting

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because sentiment analysis works out the opinion or emotion in human language, which is a natural language processing task.

### Q28
An ecommerce company is developing a generative AI solution to create personalized product recommendations for its application users. The company wants to track how effectively the AI solution increases product sales and user engagement in the application. Which business metric should be used for the following business goal: "Measure how engaging the product recommendations are to users"?
- A. Average order value (AOV)
- B. Click-through rate (CTR)
- C. Retention rate

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because click-through rate shows how often users click the recommendations they see, a direct measure of engagement.

### Q29
An ecommerce company is developing a generative AI solution to create personalized product recommendations for its application users. The company wants to track how effectively the AI solution increases product sales and user engagement in the application. Which business metric should be used for the following business goal: "Determine the effect of the AI solution on the total value of user purchases"?
- A. Average order value (AOV)
- B. Click-through rate (CTR)
- C. Retention rate

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because average order value tracks how much users spend per order, so it shows whether recommendations raise purchase value.

### Q30
An ecommerce company is developing a generative AI solution to create personalized product recommendations for its application users. The company wants to track how effectively the AI solution increases product sales and user engagement in the application. Which business metric should be used for the following business goal: "Assess the AI solution's ability to encourage users to return to the platform"?
- A. Average order value (AOV)
- B. Click-through rate (CTR)
- C. Retention rate

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because retention rate measures the share of users who come back over time.

### Q31
A company is evaluating several large language models (LLMs) for a text summarization task. The company needs to select a metric to evaluate the quality of the summaries that the LLMs generate. Which metric will meet this requirement?
- A. Recall
- B. Area under the ROC curve (AUC)
- C. Recall-Oriented Understudy for Gisting Evaluation (ROUGE)
- D. Mean squared error (MSE)

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because ROUGE measures how much a generated summary overlaps with reference summaries (n-grams and longest common subsequence), making it the standard summarization metric. AUC and MSE are for classifiers and regression.

### Q32
A company deployed a model to production. After 4 months, the model inference quality degraded. The company wants to receive a notification if the model inference quality degrades. The company also wants to ensure that the problem does not happen again. Which solution will meet these requirements?
- A. Retrain the model. Monitor model drift by using Amazon SageMaker Clarify.
- B. Retrain the model. Monitor model drift by using Amazon SageMaker Model Monitor.
- C. Build a new model. Monitor model drift by using Amazon SageMaker Feature Store.
- D. Build a new model. Monitor model drift by using Amazon SageMaker JumpStart.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because retraining on recent data fixes the drift, and SageMaker Model Monitor continuously checks data and model quality in production, raising CloudWatch alerts when it degrades.

### Q33
A financial company uses a generative AI model to assign credit limits to new customers. The company wants to make the decision-making process of the model more transparent to its customers. Which solution meets these requirements?
- A. Use a rule-based system instead of an ML model.
- B. Apply explainable AI techniques to show customers which factors influenced the model's decision.
- C. Develop an interactive UI for customers and provide clear technical explanations about the system.
- D. Increase the accuracy of the model to reduce the need for transparency.

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option B is CORRECT because explainability techniques (such as feature attributions) show which factors drove each credit decision, which is what transparency means here. Higher accuracy doesn't replace explanation.

### Q34
An online media streaming company wants to give its customers the ability to perform natural language-based image search and filtering. The company needs a vector database that can help with similarity searches and nearest neighbor queries. Which AWS service meets these requirements?
- A. Amazon Comprehend
- B. Amazon Personalize
- C. Amazon Polly
- D. Amazon OpenSearch Service

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because OpenSearch Service (including OpenSearch Serverless) supports vector search with k-nearest neighbor (k-NN) queries over embeddings. The other services aren't databases.

### Q35
A company uses ML techniques to build applications. Which ML technique fits the following task: "Analyze a text question to determine if the answer is correct"?
- A. Binary classification
- B. Multiclass classification
- C. Regression

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because the output is one of two classes (correct or incorrect).

### Q36
A company uses ML techniques to build applications. Which ML technique fits the following task: "Analyze ecological factors to determine the number of species in a certain area"?
- A. Binary classification
- B. Multiclass classification
- C. Regression

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because the output is a numeric quantity (a count), which regression predicts.

### Q37
A company uses ML techniques to build applications. Which ML technique fits the following task: "Analyze car attributes to determine the car model"?
- A. Binary classification
- B. Multiclass classification
- C. Regression

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because the output is one of many possible categories (car models).

### Q38
A company is using an Amazon Nova Canvas model to generate images. The model generates images successfully. The company needs to prevent the model from including specific items in the generated images. Which solution will meet this requirement?
- A. Use a higher temperature value.
- B. Use a more detailed prompt.
- C. Use a negative prompt.
- D. Use another foundation model (FM).

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because a negative prompt (negativeText in Nova Canvas) lists what must not appear in the image.

### Q39
A company is working on a large language model (LLM) and noticed that the LLM's outputs are not as diverse as expected. Which parameter should the company adjust?
- A. Temperature
- B. Batch size
- C. Learning rate
- D. Optimizer type

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because raising the temperature flattens the probability distribution over the next token, producing more varied and creative outputs. The other settings affect training, not generation.

### Q40
A company has an ML model. The company wants to know how the model makes predictions. Which term refers to understanding model predictions?
- A. Model interpretability
- B. Model training
- C. Model interoperability
- D. Model performance

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because interpretability is how well people can understand why a model produces a given prediction. Interoperability is about systems working together.

### Q41
A company is using AI to improve its services. The company needs to ensure that the AI system is fair and explainable. The company wants to require training for members of the AI system development team. Which training will meet these requirements?
- A. Training on advanced coding skills
- B. Training on data privacy and encryption protocols
- C. Training on bias awareness and responsible AI
- D. Training on advanced ML algorithms

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option C is CORRECT because fairness and explainability are responsible AI goals, so the team needs bias awareness and responsible AI training.

### Q42
An AI practitioner who has minimal ML knowledge wants to predict employee attrition without writing code. Which Amazon SageMaker feature meets this requirement?
- A. SageMaker Canvas
- B. SageMaker Clarify
- C. SageMaker Model Monitor
- D. SageMaker Data Wrangler

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because SageMaker Canvas is a no-code, point-and-click tool that builds and runs prediction models (such as attrition classification) from tabular data.

### Q43
Which AWS service should be used for the following use case: "Apply human feedback across the ML lifecycle to improve the accuracy and relevancy of models"?
- A. Amazon SageMaker Clarify
- B. Amazon SageMaker Ground Truth
- C. Amazon Bedrock Guardrails
- D. AWS CloudTrail
- E. AWS Trusted Advisor

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option B is CORRECT because SageMaker Ground Truth provides human-in-the-loop labeling, review and RLHF-style feedback across the ML lifecycle.

### Q44
Which AWS service should be used for the following use case: "Implement safeguards that align with responsible AI policies"?
- A. Amazon SageMaker Clarify
- B. Amazon SageMaker Ground Truth
- C. Amazon Bedrock Guardrails
- D. AWS CloudTrail
- E. AWS Trusted Advisor

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option C is CORRECT because Bedrock Guardrails adds configurable safeguards (content filters, denied topics, PII redaction and contextual grounding checks) to generative AI applications.

### Q45
Which AWS service should be used for the following use case: "Detect potential bias during data preparation and model training"?
- A. Amazon SageMaker Clarify
- B. Amazon SageMaker Ground Truth
- C. Amazon Bedrock Guardrails
- D. AWS CloudTrail
- E. AWS Trusted Advisor

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because SageMaker Clarify measures bias in datasets before training and in trained models' predictions.

### Q46
A company needs to collect a large dataset to train an AI assistant in a specific content area. Which dataset will meet this requirement?
- A. Diverse conversations that use relevant terminology
- B. Time series data of general purpose historical sales
- C. Sentiment analysis of news articles
- D. Unique product IDs and corresponding user IDs

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option A is CORRECT because a conversational assistant for a specific domain learns best from varied dialogues that use that domain's vocabulary.

### Q47
A company wants to learn about generative AI applications in an experimental environment. Which solution will meet this requirement MOST cost-effectively?
- A. Amazon Q Developer
- B. Amazon SageMaker JumpStart
- C. Amazon Bedrock PartyRock
- D. Amazon Q Business

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option C is CORRECT because PartyRock is a free, no-code playground for building generative AI apps on Bedrock models, made for learning and experimenting. JumpStart would bill for the compute it runs.

### Q48
An ecommerce company is deploying a chatbot. The chatbot will give users the ability to ask questions about the company's products and receive details on users' orders. The company must implement safeguards for the chatbot to filter harmful content from the input prompts and chatbot responses. Which AWS feature or resource meets these requirements?
- A. Amazon Bedrock Guardrails
- B. Amazon Bedrock Agents
- C. Amazon Bedrock inference APIs
- D. Amazon Bedrock custom models

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because Guardrails apply content filters to both user prompts and model responses, blocking harmful content (along with denied topics and PII handling).

### Q49
A financial company has offices in different countries worldwide. The company requires that all API calls between generative AI applications and foundation models (FM) must not travel across the public internet. Which AWS service should the company use?
- A. AWS PrivateLink
- B. Amazon Q
- C. Amazon CloudFront
- D. AWS CloudTrail

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because PrivateLink interface endpoints keep traffic to Amazon Bedrock on the private AWS network.

### Q50
A design company is using a foundation model (FM) on Amazon Bedrock to generate images for various projects. The company wants to have control over how detailed or abstract each generated image appears. Which model parameter should the company modify?
- A. Model checkpoint
- B. Batch size
- C. Generation step
- D. Token length

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because in diffusion image models, the number of generation (denoising) steps controls how refined and detailed the final image becomes; fewer steps give rougher, more abstract images.

### Q51
A healthcare company is building an AI solution to predict patient readmission within 30 days of patient discharge. The company has trained a model on historical patient data including medical history, demographics, and treatment specifications, to provide readmission predictions in real time. Which task describes AI model inference in this scenario?
- A. Gather historical patient readmission data.
- B. Use appropriate metrics and assess model performance.
- C. Use data to identify patient patterns and correlations.
- D. Use a trained model to predict patient readmission.

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because inference means using the already trained model to make predictions on new inputs. The others are data collection, evaluation and training.

### Q52
A company is introducing a new feature for its application. The feature will refine the style of output messages. The company will fine-tune a large language model (LLM) on Amazon Bedrock to implement the feature. Which type of data does the company need to meet these requirements?
- A. Samples of only input messages
- B. Samples of only output messages
- C. Samples of pairs of input and output messages
- D. Separate samples of input and output messages

**Answer: C**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option C is CORRECT because Bedrock fine-tuning uses labeled prompt-completion pairs (JSONL), so the model learns which styled output goes with each input.

### Q53
A company is developing an AI application to help the company approve or deny personal loans. The application must follow the principles of responsible AI. Which AI principle matches the following action: "Encrypt the application data, and isolate the application on a private network"?
- A. Explainability
- B. Fairness
- C. Privacy and security
- D. Robustness
- E. Safety

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option C is CORRECT because encryption and network isolation protect the data and system, which falls under privacy and security.

### Q54
A company is developing an AI application to help the company approve or deny personal loans. The application must follow the principles of responsible AI. Which AI principle matches the following action: "Evaluate how different population groups will be impacted"?
- A. Explainability
- B. Fairness
- C. Privacy and security
- D. Robustness
- E. Safety

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option B is CORRECT because checking outcomes across demographic groups is about fairness.

### Q55
A company is developing an AI application to help the company approve or deny personal loans. The application must follow the principles of responsible AI. Which AI principle matches the following action: "Test the application with unexpected data to ensure the application will work in unique situations"?
- A. Explainability
- B. Fairness
- C. Privacy and security
- D. Robustness
- E. Safety

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option D is CORRECT because robustness (veracity and robustness) means working reliably even with unexpected or adversarial inputs.

### Q56
A company is using supervised learning to train an AI model on a small labeled dataset that is specific to a target task. Which step of the foundation model (FM) lifecycle does this describe?
- A. Fine-tuning
- B. Data selection
- C. Pre-training
- D. Evaluation

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option A is CORRECT because fine-tuning adapts a pre-trained model to a specific task using a smaller labeled dataset. Pre-training uses huge amounts of unlabeled data.

### Q57
A company wants to create a chatbot to answer employee questions about company policies. Company policies are updated frequently. The chatbot must reflect the changes in near real time. The company wants to choose a large language model (LLM). Which solution meets these requirements?
- A. Fine-tune an LLM on the company policy text by using Amazon SageMaker.
- B. Select a foundation model (FM) from Amazon Bedrock to build an application.
- C. Create a Retrieval Augmented Generation (RAG) workflow by using Amazon Bedrock Knowledge Bases.
- D. Use Amazon Q Business to build a custom Q App.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because RAG retrieves the latest policy documents at question time, so updates show up as soon as the knowledge base syncs. Fine-tuning would have to be repeated after every change.

### Q58
A news agency publishes articles in English. The agency wants to make articles available in other languages. Which solution meets these requirements?
- A. Add Amazon Transcribe to the company's website.
- B. Use the Amazon Translate real-time translation feature.
- C. Add Amazon Personalize to the company's website.
- D. Use the Amazon Textract real-time document processing feature.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because Amazon Translate is neural machine translation that converts text between languages. Transcribe converts speech to text.

### Q59
A company is developing an ML application. The application must automatically group similar customers and products based on their characteristics. Which ML strategy should the company use to meet these requirements?
- A. Unsupervised learning
- B. Supervised learning
- C. Reinforcement learning
- D. Semi-supervised learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because grouping similar items without predefined labels is clustering, an unsupervised learning task (for example k-means).

### Q60
An AI practitioner is building an ML model. The AI practitioner wants to provide model transparency and explainability to stakeholders. Which solution will meet these requirements?
- A. Present the model Shapley values.
- B. Provide the model accuracy measure.
- C. Provide the model confusion matrix.
- D. Provide a secure model inference endpoint.

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because Shapley (SHAP) values show how much each feature contributed to a prediction, explaining the model's reasoning. Accuracy and confusion matrices measure performance, not why.

### Q61
A company has created multiple ML models. The company needs a solution for storing, managing, and versioning the models. Which AWS service or feature meets these requirements?
- A. AWS Audit Manager
- B. Amazon SageMaker Model Monitor
- C. Amazon SageMaker Model Registry
- D. Amazon SageMaker Canvas

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because SageMaker Model Registry catalogs models in versioned model groups, with metadata and approval status for deployment.

### Q62
A company has set up a translation tool to help its customer service team handle issues from customers around the world. The company wants to evaluate the performance of the translation tool. The company sets up a parallel data process that compares the responses from the tool to responses from actual humans. Both sets of responses are generated on the same set of documents. Which strategy should the company use to evaluate the translation tool?
- A. Use the Bilingual Evaluation Understudy (BLEU) score to estimate the absolute translation quality of the two methods.
- B. Use the Bilingual Evaluation Understudy (BLEU) score to estimate the relative translation quality of the two methods.
- C. Use the BERTScore to estimate the absolute translation quality of the two methods.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option B is CORRECT because BLEU compares machine translations against reference translations and is meaningful for comparing systems on the same data (relative quality), not as an absolute measure of quality.

### Q63
A company wants to control employee access to publicly available foundation models (FMs). Which solution meets these requirements?
- A. Analyze cost and usage reports in AWS Cost Explorer.
- B. Download AWS security and compliance documents from AWS Artifact.
- C. Configure Amazon SageMaker JumpStart to restrict discoverable FMs.
- D. Build a hybrid search solution by using Amazon OpenSearch Service.

**Answer: C**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option C is CORRECT because SageMaker JumpStart private model hubs let administrators choose which public models employees can discover and use. (IAM policies can also restrict Bedrock model access.)

### Q64
An animation company wants to provide subtitles for its content. Which AWS service meets this requirement?
- A. Amazon Comprehend
- B. Amazon Polly
- C. Amazon Transcribe
- D. Amazon Translate

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because Amazon Transcribe converts speech to text and can output subtitle files (SRT and WebVTT) directly.

### Q65
A company uses a third-party model on Amazon Bedrock to analyze confidential documents. The company is concerned about data privacy. Which statement describes how Amazon Bedrock protects data privacy?
- A. User inputs and model outputs are anonymized and shared with third-party model providers.
- B. User inputs and model outputs are not shared with any third-party model providers.
- C. User inputs are kept confidential, but model outputs are shared with third-party model providers.
- D. User inputs and model outputs are redacted before the inputs and outputs are shared with third-party model providers.

**Answer: B**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because Bedrock doesn't store or share prompts and completions with model providers, and doesn't use them to train the base models.

---

## Part 2: Questions 66–130 (Source: `AWS AIF-C01 Practice Set 2`)

### Q66
An AI practitioner has a database of animal photos. The AI practitioner wants to automatically identify and categorize the animals in the photos without manual human effort. Which strategy meets these requirements?
- A. Object detection
- B. Anomaly detection
- C. Named entity recognition
- D. Inpainting

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because object detection finds and labels the objects (here, animals) in each image automatically, for example with Amazon Rekognition. Inpainting edits images, and named entity recognition works on text.

### Q67
A company wants to use large language models (LLMs) with Amazon Bedrock to develop a chat interface for the company's product manuals. The manuals are stored as PDF files. Which solution meets these requirements MOST cost-effectively?
- A. Use prompt engineering to add one PDF file as context to the user prompt when the prompt is submitted to Amazon Bedrock.
- B. Use prompt engineering to add all the PDF files as context to the user prompt when the prompt is submitted to Amazon Bedrock.
- C. Use all the PDF documents to fine-tune a model with Amazon Bedrock. Use the fine-tuned model to process user prompts.
- D. Upload PDF documents to an Amazon Bedrock knowledge base. Use the knowledge base to provide context when users submit prompts to Amazon Bedrock.

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because a knowledge base (RAG) retrieves only the relevant passages for each question, which keeps token costs low and answers grounded. Sending every PDF in each prompt is expensive, and fine-tuning costs more and goes stale.

### Q68
A company wants to use a large language model (LLM) on Amazon Bedrock for sentiment analysis. The company needs the LLM to produce more consistent responses to the same input prompt. Which adjustment to an inference parameter should the company make to meet these requirements?
- A. Decrease the temperature value.
- B. Increase the temperature value.
- C. Decrease the length of output tokens.
- D. Increase the maximum generation length.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because a lower temperature makes the model favor the most likely tokens, so the same prompt gives more consistent, predictable output.

### Q69
A security company is using Amazon Bedrock to run foundation models (FMs). The company wants to ensure that only authorized users invoke the models. The company needs to identify any unauthorized access attempts to set appropriate AWS Identity and Access Management (IAM) policies and roles for future iterations of the FMs. Which AWS service should the company use to identify unauthorized users that are trying to access Amazon Bedrock?
- A. AWS Audit Manager
- B. AWS CloudTrail
- C. Amazon Fraud Detector
- D. AWS Trusted Advisor

**Answer: B**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because CloudTrail logs every Bedrock API call with the caller's identity, including AccessDenied attempts, which shows who tried to invoke models without permission.

### Q70
A company is building a chatbot to improve user experience. The company is using a large language model (LLM) from Amazon Bedrock for intent detection. The company wants to use few-shot learning to improve intent detection accuracy. Which additional data does the company need to meet these requirements?
- A. Pairs of chatbot responses and correct user intents
- B. Pairs of user messages and correct chatbot responses
- C. Pairs of user messages and correct user intents
- D. Pairs of user intents and correct chatbot responses

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because few-shot examples must show the task's input and the expected output; for intent detection, that is a user message and its correct intent.

### Q71
A company is developing a new model to predict the prices of specific items. The model performed well on the training dataset. When the company deployed the model to production, the model's performance decreased significantly. What should the company do to mitigate this problem?
- A. Reduce the volume of data that is used in training.
- B. Add hyperparameters to the model.
- C. Increase the volume of data that is used in training.
- D. Increase the model training time.

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because doing well on training data but badly on new data is overfitting, and more (and more varied) training data helps the model generalize. Training longer usually makes overfitting worse.

### Q72
A company built a deep learning model for object detection and deployed the model to production. Which AI process occurs when the model analyzes a new image to identify objects?
- A. Training
- B. Inference
- C. Model deployment
- D. Bias correction

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because inference is a trained model making predictions on new data.

### Q73
A company is using the Generative AI Security Scoping Matrix to assess security responsibilities for its solutions. The company has identified four different solution scopes based on the matrix. Which solution scope gives the company the MOST ownership of security responsibilities?
- A. Using a third-party enterprise application that has embedded generative AI features.
- B. Building an application by using an existing third-party generative AI foundation model (FM).
- C. Refining an existing third-party generative AI foundation model (FM) by fine-tuning the model by using data specific to the business.
- D. Building and training a generative AI model from scratch by using specific data that a customer owns.

**Answer: D**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option D is CORRECT because in the matrix, Scope 5 (a self-trained model) gives the customer responsibility for everything, from training data to the model and the application. Ownership shrinks through fine-tuned models, pre-trained models, enterprise apps and consumer apps.

### Q74
An AI practitioner is building a model to generate images of humans in various professions. The AI practitioner discovered that the input data is biased and that specific attributes affect the image generation and create bias in the model. Which technique will solve the problem?
- A. Data augmentation for imbalanced classes
- B. Model monitoring for class distribution
- C. Retrieval Augmented Generation (RAG)
- D. Watermark detection for images

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because augmenting the under-represented groups balances the training data, which removes the source of the bias. Monitoring only detects it.

### Q75
Which term describes the numerical representations of real-world objects and concepts that AI and natural language processing (NLP) models use to improve understanding of textual information?
- A. Embeddings
- B. Tokens
- C. Models
- D. Binaries

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because embeddings are vectors that encode meaning, so related concepts sit close together in vector space. Tokens are just the units text is split into.

### Q76
A company has built an image classification model to predict plant diseases from photos of plant leaves. The company wants to evaluate how many images the model classified correctly. Which evaluation metric should the company use to measure the model's performance?
- A. R-squared score
- B. Accuracy
- C. Root mean squared error (RMSE)
- D. Learning rate

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because accuracy is the share of predictions that were correct. R-squared and RMSE are regression metrics, and learning rate is a hyperparameter.

### Q77
A company wants to use a large language model (LLM) to develop a conversational agent. The company needs to prevent the LLM from being manipulated with common prompt engineering techniques to perform undesirable actions or expose sensitive information. Which action will reduce these risks?
- A. Create a prompt template that teaches the LLM to detect attack patterns.
- B. Increase the temperature parameter on invocation requests to the LLM.
- C. Avoid using LLMs that are not listed in Amazon SageMaker.
- D. Decrease the number of input tokens on invocations of the LLM.

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because a defensive prompt template that tells the model to recognize and refuse injection and jailbreak patterns reduces manipulation. (Bedrock Guardrails' prompt attack filter adds another layer.)

### Q78
A company makes forecasts each quarter to decide how to optimize operations to meet expected demand. The company uses ML models to make these forecasts. An AI practitioner is writing a report about the trained ML models to provide transparency and explainability to company stakeholders. What should the AI practitioner include in the report to meet the transparency and explainability requirements?
- A. Code for model training
- B. Partial dependence plots (PDPs)
- C. Sample data for training
- D. Model convergence tables

**Answer: B**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because partial dependence plots show how changing one feature affects the predicted outcome, which is easy for non-technical stakeholders to understand. SageMaker Clarify can generate them.

### Q79
A company is using Amazon SageMaker Studio notebooks to build and train ML models. The company stores the data in an Amazon S3 bucket. The company needs to manage the flow of data from Amazon S3 to SageMaker Studio notebooks. Which solution will meet this requirement?
- A. Use Amazon Inspector to monitor SageMaker Studio.
- B. Use Amazon Macie to monitor SageMaker Studio.
- C. Configure SageMaker to use a VPC with an S3 endpoint.
- D. Configure SageMaker to use S3 Glacier Deep Archive.

**Answer: C**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option C is CORRECT because running Studio in VPC-only mode with an S3 VPC endpoint (and endpoint policies) controls and keeps private the data path between S3 and the notebooks.

### Q80
Which feature of Amazon OpenSearch Service gives companies the ability to build vector database applications?
- A. Integration with Amazon S3 for object storage
- B. Support for geospatial indexing and queries
- C. Scalable index management and nearest neighbor search capability
- D. Ability to perform real-time analysis on streaming data

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because vector databases store embeddings and find similar items with k-nearest neighbor (k-NN) search, which OpenSearch supports at scale.

### Q81
A company is implementing the Amazon Titan foundation model (FM) by using Amazon Bedrock. The company needs to supplement the model by using relevant data from the company's private data sources. Which solution will meet this requirement?
- A. Use a different FM.
- B. Choose a lower temperature value.
- C. Create an Amazon Bedrock knowledge base.
- D. Enable model invocation logging.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because a Bedrock knowledge base connects private data sources and adds relevant passages to prompts (RAG).

### Q82
A company has a foundation model (FM) that was customized by using Amazon Bedrock to answer customer queries about products. The company wants to validate the model's responses to new types of queries. The company needs to upload a new dataset that Amazon Bedrock can use for validation. Which AWS service meets these requirements?
- A. Amazon S3
- B. Amazon Elastic Block Store (Amazon EBS)
- C. Amazon Elastic File System (Amazon EFS)
- D. AWS Snowcone

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because Bedrock reads training, validation and evaluation datasets from Amazon S3.

### Q83
A company uses Amazon SageMaker for its ML pipeline in a production environment. The company has large input data sizes up to 1 GB and processing times up to 1 hour. The company needs near real-time latency. Which SageMaker inference option meets these requirements?
- A. Real-time inference
- B. Serverless inference
- C. Asynchronous inference
- D. Batch transform

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because asynchronous inference queues requests with payloads up to 1 GB and processing times up to 1 hour, returning results in near real time. Real-time endpoints allow only small payloads and about 60 seconds.

### Q84
An accounting firm wants to implement a large language model (LLM) to automate document processing. The firm must proceed responsibly to avoid potential harms. What should the firm do when developing and deploying the LLM? (Select TWO.)
- A. Include fairness metrics for model evaluation.
- B. Adjust the temperature parameter of the model.
- C. Modify the training data to mitigate bias.
- D. Avoid overfitting on the training data.
- E. Apply prompt engineering techniques.

**Answer: AC**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because fairness metrics show whether the model treats groups differently. Option C is CORRECT because mitigating bias in the training data deals with the root cause. Temperature, overfitting and prompt engineering are about quality, not responsible AI.

### Q85
An AI practitioner is using a large language model (LLM) to create content for marketing campaigns. The generated content sounds plausible and factual but is incorrect. Which problem is the LLM having?
- A. Data leakage
- B. Hallucination
- C. Overfitting
- D. Underfitting

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because hallucination is when a model confidently produces fluent but false or made-up content.

### Q86
A company has built a chatbot that can respond to natural language questions with images. The company wants to ensure that the chatbot does not return inappropriate or unwanted images. Which solution will meet these requirements?
- A. Implement moderation APIs.
- B. Retrain the model with a general public dataset.
- C. Perform model validation.
- D. Automate user feedback integration.

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because moderation APIs (such as Amazon Rekognition content moderation) check each image before it is returned and block inappropriate content.

### Q87
An AI practitioner wants to use a foundation model (FM) to design a search application. The search application must handle queries that have text and images. Which type of FM should the AI practitioner use to power the search application?
- A. Multi-modal embedding model
- B. Text embedding model
- C. Multi-modal generation model
- D. Image generation model

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because a multimodal embedding model (such as Titan Multimodal Embeddings) puts text and images in the same vector space, so either one can be used to search. Search needs embeddings, not generation.

### Q88
How can companies use large language models (LLMs) securely on Amazon Bedrock?
- A. Configure AWS Identity and Access Management (IAM) roles and policies by using least privilege access.
- B. Enable AWS Audit Manager for automatic model evaluation jobs.
- C. Enable Amazon Bedrock automatic model evaluation jobs.
- D. Use Amazon CloudWatch Logs to make models explainable and to monitor for bias.

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because least-privilege IAM policies control exactly who can invoke which models and use which resources. Evaluation jobs measure quality, not security.

### Q89
An AI practitioner has built a deep learning model to classify the types of materials in images. The AI practitioner now wants to measure the model performance. Which metric will help the AI practitioner evaluate the performance of the model?
- A. Confusion matrix
- B. Correlation matrix
- C. R2 score
- D. Mean squared error (MSE)

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because a confusion matrix shows correct and incorrect predictions for each class, which is the standard way to evaluate a classifier. R2 and MSE are for regression, and a correlation matrix describes data.

### Q90
A company wants to build a generative AI application by using Amazon Bedrock and needs to choose a foundation model (FM). The company wants to know how much information can fit into one prompt. Which consideration will inform the company's decision?
- A. Temperature
- B. Context window
- C. Batch size
- D. Model size

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because the context window is the maximum number of tokens (prompt plus response) a model can handle at once.

### Q91
A company wants to use a large language model (LLM) on Amazon Bedrock for sentiment analysis. The company wants to classify the sentiment of text passages as positive or negative. Which prompt engineering strategy meets these requirements?
- A. Provide examples of text passages with corresponding positive or negative labels in the prompt followed by the new text passage to be classified.
- B. Provide a detailed explanation of sentiment analysis and how LLMs work in the prompt.
- C. Provide the new text passage to be classified without any additional context or examples.
- D. Provide the new text passage with a few examples of unrelated tasks, such as text summarization or question answering.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because few-shot prompting with labeled examples of the same task shows the model the expected format and labels, which improves classification.

### Q92
A company wants to use a pre-trained generative AI model to generate content for its marketing campaigns. The company needs to ensure that the generated content aligns with the company's brand voice and messaging requirements. Which solution meets these requirements?
- A. Optimize the model's architecture and hyperparameters to improve the model's overall performance.
- B. Increase the model's complexity by adding more layers to the model's architecture.
- C. Create effective prompts that provide clear instructions and context to guide the model's generation.
- D. Select a large, diverse dataset to pre-train a new generative model.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because clear instructions, tone guidance and examples in the prompt steer a pre-trained model toward the brand voice with no retraining.

### Q93
A medical company deployed a disease detection model on Amazon Bedrock. To comply with privacy policies, the company wants to prevent the model from including personal patient information in its responses. The company also wants to receive notifications when policy violations occur. Which solution meets these requirements?
- A. Use Amazon Macie to scan the model's output for sensitive data and set up alerts for potential violations.
- B. Configure AWS CloudTrail to monitor the model's responses and create alerts for any detected personal information.
- C. Use Guardrails for Amazon Bedrock to filter content. Set up Amazon CloudWatch alarms for notification of policy violations.
- D. Implement Amazon SageMaker Model Monitor to detect data drift and receive alerts when model quality degrades.

**Answer: C**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option C is CORRECT because Guardrails' sensitive information filters block or mask PII in responses, and their intervention metrics in CloudWatch can trigger alarms when the policy is hit. Macie scans S3, not model output.

### Q94
A company wants to use AI to protect its application from threats. The AI solution needs to check if an IP address is from a suspicious source. Which solution meets these requirements?
- A. Build a speech recognition system.
- B. Create a natural language processing (NLP) named entity recognition system.
- C. Develop an anomaly detection system.
- D. Create a fraud forecasting system.

**Answer: C**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option C is CORRECT because anomaly detection flags traffic that departs from normal patterns, such as unusual source IP addresses (SageMaker's IP Insights algorithm does exactly this).

### Q95
A company wants to deploy a conversational chatbot to answer customer questions. The chatbot is based on a fine-tuned Amazon SageMaker JumpStart model. The application must comply with multiple regulatory frameworks. Which capabilities can the company show compliance for? (Select TWO.)
- A. Auto scaling inference endpoints
- B. Threat detection
- C. Data protection
- D. Cost optimization
- E. Loosely coupled microservices

**Answer: BC**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because regulatory frameworks require security controls such as threat detection and monitoring. Option C is CORRECT because data protection (encryption, access control and privacy) is central to compliance frameworks. Scaling, cost and architecture style are not compliance controls.

### Q96
A company wants to assess the costs that are associated with using a large language model (LLM) to generate inferences. The company wants to use Amazon Bedrock to build generative AI applications. Which factor will drive the inference costs?
- A. Number of tokens consumed
- B. Temperature value
- C. Amount of data used to train the LLM
- D. Total training time

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because Bedrock on-demand pricing charges per input and output token. Training data and time don't apply to inference.

### Q97
A company wants to build an interactive application for children that generates new stories based on classic stories. The company wants to use Amazon Bedrock and needs to ensure that the results and topics are appropriate for children. Which AWS service or feature will meet these requirements?
- A. Amazon Rekognition
- B. Amazon Bedrock playgrounds
- C. Guardrails for Amazon Bedrock
- D. Agents for Amazon Bedrock

**Answer: C**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option C is CORRECT because Guardrails can deny topics and filter harmful content in prompts and outputs, keeping the stories child-appropriate.

### Q98
A company has petabytes of unlabeled customer data to use for an advertisement campaign. The company wants to classify its customers into tiers to advertise and promote the company's products. Which methodology should the company use to meet these requirements?
- A. Supervised learning
- B. Unsupervised learning
- C. Reinforcement learning
- D. Reinforcement learning from human feedback (RLHF)

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because with no labels, customer tiers have to be found by clustering similar customers, which is unsupervised learning.

### Q99
A company wants to develop a large language model (LLM) application by using Amazon Bedrock and customer data that is uploaded to Amazon S3. The company's security policy states that each team can access data for only the team's own customers. Which solution will meet these requirements?
- A. Create an Amazon Bedrock custom service role for each team that has access to only the team's customer data.
- B. Create a custom service role that has Amazon S3 access. Ask teams to specify the customer name on each Amazon Bedrock request.
- C. Redact personal data in Amazon S3. Update the S3 bucket policy to allow team access to customer data.
- D. Create one Amazon Bedrock role that has full Amazon S3 access. Create IAM roles for each team that have access to only each team's customer folders.

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because Bedrock reads S3 data through its service role, so a separate role per team, limited to that team's data, enforces the separation. One Bedrock role with full S3 access would let any team reach all data.

### Q100
A company wants to build an ML model by using Amazon SageMaker. The company needs to share and manage variables for model development across multiple teams. Which SageMaker feature meets these requirements?
- A. Amazon SageMaker Feature Store
- B. Amazon SageMaker Data Wrangler
- C. Amazon SageMaker Clarify
- D. Amazon SageMaker Model Cards

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Feature Store is a central repository where teams store, share, version and reuse features (model input variables).

### Q101
A company is using custom models in Amazon Bedrock for a generative AI application. The company wants to use a company-managed encryption key to encrypt the model artifacts that the model customization jobs create. Which AWS service meets these requirements?
- A. AWS Key Management Service (AWS KMS)
- B. Amazon Inspector
- C. Amazon Macie
- D. AWS Secrets Manager

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because Bedrock customization jobs can encrypt custom model artifacts with a customer managed KMS key.

### Q102
A company wants to enhance response quality for a large language model (LLM) for complex problem-solving tasks. The tasks require detailed reasoning and a step-by-step explanation process. Which prompt engineering technique meets these requirements?
- A. Few-shot prompting
- B. Zero-shot prompting
- C. Directional stimulus prompting
- D. Chain-of-thought prompting

**Answer: D**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option D is CORRECT because chain-of-thought prompting asks the model to reason through intermediate steps, which improves complex reasoning and shows the steps.

### Q103
A company wants to identify harmful language in the comments section of social media posts by using an ML model. The company will not use labeled data to train the model. Which strategy should the company use to identify harmful language?
- A. Use Amazon Rekognition moderation.
- B. Use Amazon Comprehend toxicity detection.
- C. Use Amazon SageMaker built-in algorithms to train the model.
- D. Use Amazon Polly to monitor comments.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because Comprehend toxicity detection is a pre-trained API that scores text for toxic content, so no labeled training data is needed. Rekognition moderation is for images and video.

### Q104
An online learning company wants to add a virtual teaching assistant. The company wants to build a conversational voice and text interface for the virtual teaching assistant. Which AWS service should the company use?
- A. Amazon Lex
- B. Amazon Polly
- C. Amazon Transcribe
- D. Amazon Translate

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Amazon Lex builds conversational bots with voice and text interfaces, handling speech recognition and intent understanding.

### Q105
A company is building a mobile app for users who have a visual impairment. The app must be able to hear what users say and provide voice responses. Which solution will meet these requirements?
- A. Use a deep learning neural network to perform speech recognition.
- B. Build ML models to search for patterns in numeric data.
- C. Use generative AI summarization to generate human-like text.
- D. Build custom models for image classification and recognition.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because understanding spoken input needs speech recognition, which is done with deep learning models (combined with text-to-speech for the voice replies).

### Q106
Which option is a characteristic of AI governance frameworks for building trust and deploying human-centered AI technologies?
- A. Expanding initiatives across business units to create long-term business value
- B. Ensuring alignment with business standards, revenue goals, and stakeholder expectations
- C. Overcoming challenges to drive business transformation and growth
- D. Developing policies and guidelines for data, transparency, responsible AI, and compliance

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option D is CORRECT because AI governance is about the policies, guidelines and oversight for data, transparency, responsible use and compliance. The other options are business strategy goals.

### Q107
A company needs to use Amazon SageMaker for model training and inference. The company must comply with regulatory requirements to run SageMaker jobs in an isolated environment without internet access. Which solution will meet these requirements?
- A. Run SageMaker training and inference by using SageMaker Experiments.
- B. Run SageMaker training and inference by using network isolation.
- C. Encrypt the data at rest by using encryption for SageMaker geospatial capabilities.
- D. Associate appropriate AWS Identity and Access Management (IAM) roles with the SageMaker jobs.

**Answer: B**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because enabling network isolation blocks all inbound and outbound network access from training and inference containers, including to the internet.

### Q108
A company has developed an ML model to predict real estate sale prices. The company wants to deploy the model to make predictions without managing servers or infrastructure. Which solution meets these requirements?
- A. Deploy the model on an Amazon EC2 instance.
- B. Deploy the model on an Amazon Elastic Kubernetes Service (Amazon EKS) cluster.
- C. Deploy the model by using Amazon CloudFront with an Amazon S3 integration.
- D. Deploy the model by using an Amazon SageMaker endpoint.

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because SageMaker endpoints (real-time or serverless) host models with AWS managing the infrastructure. EC2 and EKS need servers or clusters to be managed.

### Q109
A company needs to log all requests made to its Amazon Bedrock API. The company must retain the logs securely for 5 years at the lowest possible cost. Which combination of AWS service and storage class meets these requirements? (Select TWO.)
- A. AWS CloudTrail
- B. Amazon CloudWatch
- C. AWS Audit Manager
- D. Amazon S3 Intelligent-Tiering
- E. Amazon S3 Standard

**Answer: AD**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because CloudTrail records every Bedrock API request and can deliver the logs to S3. Option D is CORRECT because S3 Intelligent-Tiering moves rarely read logs to cheaper tiers automatically, which costs less than S3 Standard over 5 years.

### Q110
Which prompting technique can protect against prompt injection attacks?
- A. Adversarial prompting
- B. Zero-shot prompting
- C. Least-to-most prompting
- D. Chain-of-thought prompting

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because adversarial prompting deliberately tests the model with attack-style prompts and adds defensive instructions to the prompt, which hardens it against injection. The other techniques are about task quality.

### Q111
A company wants to upload customer service email messages to Amazon S3 to develop a business analysis application. The messages sometimes contain sensitive data. The company wants to receive an alert every time sensitive information is found. Which solution fully automates the sensitive information detection process with the LEAST development effort?
- A. Configure Amazon Macie to detect sensitive information in the documents that are uploaded to Amazon S3.
- B. Use Amazon SageMaker endpoints to deploy a large language model (LLM) to redact sensitive data.
- C. Develop multiple regex patterns to detect sensitive data. Expose the regex patterns on an Amazon SageMaker notebook.
- D. Ask the customers to avoid sharing sensitive information in their email messages.

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because Macie automatically discovers sensitive data in S3 using managed identifiers and sends findings to EventBridge for alerts, with no code to write.

### Q112
A medical company wants to develop an AI application that can access structured patient records, extract relevant information, and generate concise summaries. Which solution will meet these requirements?
- A. Use Amazon Comprehend Medical to extract relevant medical entities and relationships. Apply rule-based logic to structure and format summaries.
- B. Use Amazon Personalize to analyze patient engagement patterns. Integrate the output with a general-purpose text summarization tool.
- C. Use Amazon Textract to convert scanned documents into digital text. Design a keyword extraction system to generate summaries.
- D. Implement Amazon Kendra to provide a searchable index for medical records. Use a template-based system to format summaries.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Comprehend Medical extracts medical entities (conditions, medications, dosages) and their relationships from records, and that structured output can be formatted into summaries.

### Q113
A company wants to use Amazon Bedrock. The company needs to review which security aspects the company is responsible for when using Amazon Bedrock. Which security aspect will the company be responsible for?
- A. Patching and updating the versions of Amazon Bedrock
- B. Protecting the infrastructure that hosts Amazon Bedrock
- C. Securing the company's data in transit and at rest
- D. Provisioning Amazon Bedrock within the company network

**Answer: C**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option C is CORRECT because under the shared responsibility model, AWS secures and patches the Bedrock service and infrastructure, while the customer secures its own data, access and encryption settings.

### Q114
Which technique can a company use to lower bias and toxicity in generative AI applications during the post-processing ML lifecycle?
- A. Human-in-the-loop
- B. Data augmentation
- C. Feature engineering
- D. Adversarial training

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because post-processing happens after the model generates output, and human reviewers (for example with Amazon A2I) can catch and correct biased or toxic responses. The other techniques apply before or during training.

### Q115
A company wants to develop an AI application to help its employees check open customer claims, identify details for a specific claim, and access documents for a claim. Which solution meets these requirements?
- A. Use Agents for Amazon Bedrock with Amazon Fraud Detector to build the application.
- B. Use Agents for Amazon Bedrock with Amazon Bedrock knowledge bases to build the application.
- C. Use Amazon Personalize with Amazon Bedrock knowledge bases to build the application.
- D. Use Amazon SageMaker to build the application by training a new ML model.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because agents can call claim-system APIs to list claims and fetch details, and knowledge bases retrieve the related documents.

### Q116
A retail store wants to predict the demand for a specific product for the next few weeks by using the Amazon SageMaker DeepAR forecasting algorithm. Which type of data will meet this requirement?
- A. Text data
- B. Image data
- C. Time series data
- D. Binary data

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because DeepAR is a forecasting algorithm trained on historical time series data, such as past daily sales.

### Q117
A company wants to build a lead prioritization application for its employees to contact potential customers. The application must give employees the ability to view and adjust the weights assigned to different variables in the model based on domain knowledge and expertise. Which ML model type meets these requirements?
- A. Logistic regression model
- B. Deep learning model built on principal components
- C. K-nearest neighbors (k-NN) model
- D. Neural network

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because logistic regression has one readable coefficient per variable, which people can inspect and adjust. Neural networks and principal components hide the original variables.

### Q118
An AI practitioner wants to predict the classification of flowers based on petal length, petal width, sepal length, and sepal width. Which algorithm meets these requirements?
- A. K-nearest neighbors (k-NN)
- B. K-means
- C. Autoregressive Integrated Moving Average (ARIMA)
- D. Linear regression

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because k-NN is a supervised classifier that labels a flower by its nearest labeled neighbors (the classic Iris problem). K-means clusters unlabeled data, ARIMA forecasts time series, and linear regression predicts numbers.

### Q119
A food service company wants to develop an ML model to help decrease daily food waste and increase sales revenue. The company needs to continuously improve the model's accuracy. Which solution meets these requirements?
- A. Use Amazon SageMaker and iterate with newer data.
- B. Use Amazon Personalize and iterate with historical data.
- C. Use Amazon CloudWatch to analyze customer orders.
- D. Use Amazon Rekognition to optimize the model.

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because retraining a SageMaker model regularly on the newest data keeps it accurate as demand patterns change.

### Q120
A financial institution is building an AI solution to make loan approval decisions by using a foundation model (FM). For security and audit purposes, the company needs the AI solution's decisions to be explainable. Which factor relates to the explainability of the AI solution's decisions?
- A. Model complexity
- B. Training time
- C. Number of hyperparameters
- D. Deployment time

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because the more complex the model, the harder its decisions are to explain. Simpler models are more interpretable.

### Q121
A company is implementing intelligent agents to provide conversational search experiences for its customers. The company needs a database service that will support storage and queries of embeddings from a generative AI model as vectors in the database. Which AWS service will meet these requirements?
- A. Amazon Athena
- B. Amazon Aurora PostgreSQL
- C. Amazon Redshift
- D. Amazon EMR

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because Aurora PostgreSQL with the pgvector extension stores embeddings and runs similarity searches, and it is a supported Bedrock knowledge base vector store.

### Q122
A company is developing an ML model to predict customer churn. The model performs well on the training dataset but does not accurately predict churn for new data. Which solution will resolve this issue?
- A. Decrease the regularization parameter to increase model complexity.
- B. Increase the regularization parameter to decrease model complexity.
- C. Add more features to the input data.
- D. Train the model for more epochs.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because the model is overfitting, and stronger regularization penalizes complexity so it generalizes better. More features or epochs would make overfitting worse.

### Q123
A company wants to use a large language model (LLM) to generate concise, feature-specific descriptions for the company's products. Which prompt engineering technique meets these requirements?
- A. Create one prompt that covers all products. Edit the responses to make the responses more specific, concise, and tailored to each product.
- B. Create prompts for each product category that highlight the key features. Include the desired output format and length for each prompt response.
- C. Include a diverse range of product features in each prompt to generate creative and unique descriptions.
- D. Provide detailed, product-specific prompts to ensure precise and customized descriptions.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because category-specific prompts that name the key features and set the output format and length produce concise, focused descriptions at scale. Writing a prompt for every product doesn't scale.

### Q124
A company is building a generative AI application on AWS. The application will help improve reading comprehension for students. The application must give students the ability to add illustrations to stories. Which solution will meet this requirement?
- A. Use Amazon Bedrock Stable Diffusion 3.5 Large to generate images based on text inputs.
- B. Use Amazon Polly to create an audiobook based on story texts.
- C. Use Amazon Rekognition to analyze image contents and detect text attributes.
- D. Create a standard prompt template. Use Amazon Q Business to illustrate stories.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because a text-to-image model on Bedrock (such as Stable Diffusion 3.5 Large or Amazon Nova Canvas) generates illustrations from story text.

### Q125
A company wants to develop an AI assistant for employees to query internal data. Which AWS service will meet this requirement?
- A. Amazon Rekognition
- B. Amazon Textract
- C. Amazon Lex
- D. Amazon Q Business

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because Amazon Q Business is a managed generative AI assistant that connects to enterprise data sources and answers employee questions while respecting access permissions.

### Q126
A financial company wants to build workflows for human review of ML predictions. The company wants to define confidence thresholds for its use case and adjust the thresholds over time. Which AWS service meets these requirements?
- A. Amazon Personalize
- B. Amazon Augmented AI (Amazon A2I)
- C. Amazon Inspector
- D. AWS Audit Manager

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because Amazon A2I sends low-confidence predictions to human reviewers according to activation conditions (confidence thresholds) that can be tuned over time.

### Q127
A documentary filmmaker wants to reach more viewers. The filmmaker wants to automatically add subtitles and voice-overs in multiple languages to their films. Which combination of steps will meet these requirements? (Choose two.)
- A. Use Amazon Transcribe and Amazon Translate to generate subtitles in other languages.
- B. Use Amazon Textract and Amazon Translate to generate subtitles in other languages.
- C. Use Amazon Polly to generate voice-overs in other languages.
- D. Use Amazon Translate to generate voice-overs in other languages.
- E. Use Amazon Textract to generate voice-overs in other languages.

**Answer: AC**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Transcribe turns the film's speech into text (with subtitle output), and Translate converts it into other languages. Option C is CORRECT because Polly turns the translated text into natural-sounding speech for voice-overs. Textract reads documents, not audio.

### Q128
A publishing company built a Retrieval Augmented Generation (RAG) based solution to give its users the ability to interact with published content. New content is published daily. The company wants to provide a near real-time experience to users. Which steps in the RAG pipeline should the company implement by using offline batch processing to meet these requirements? (Choose two.)
- A. Generation of content embeddings
- B. Generation of embeddings for user queries
- C. Creation of the search index
- D. Retrieval of relevant content
- E. Response generation for the user

**Answer: AC**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because embedding new articles can be done in a daily batch as content is published. Option C is CORRECT because the vector search index is built from those embeddings ahead of time. Query embedding, retrieval and response generation must happen live for each request.

### Q129
A company deployed a Retrieval Augmented Generation (RAG) application on Amazon Bedrock that gathers financial news to distribute in daily newsletters. Users have recently reported politically influenced ideas in the newsletters. Which Amazon Bedrock guardrail can identify and filter this content?
- A. Word filters
- B. Denied topics
- C. Sensitive information filters
- D. Content filters

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option B is CORRECT because denied topics let you describe a subject in natural language (such as political opinions) and block it. Content filters cover harm categories like hate or violence, and word filters match exact words.

### Q130
A company needs to apply numerical transformations to a set of images to transpose and rotate the images. Which solution will meet these requirements in the MOST operationally efficient way?
- A. Create a deep neural network by using the images as input.
- B. Create an AWS Lambda function to perform the transformations.
- C. Use an Amazon Bedrock large language model (LLM) with a high temperature.
- D. Use AWS Glue Data Quality to make corrections to each image.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because transposing and rotating are fixed mathematical operations that a simple Lambda function (using an image library) can do. No ML is needed.

---

## Part 3: Questions 131–195 (Source: `AWS AIF-C01 Practice Set 3`)

### Q131
A company manually reviews all submitted resumes in PDF format. As the company grows, the company expects the volume of resumes to exceed the company's review capacity. The company needs an automated system to convert the PDF resumes into plain text format for additional processing. Which AWS service meets this requirement?
- A. Amazon Textract
- B. Amazon Personalize
- C. Amazon Lex
- D. Amazon Transcribe

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Textract extracts text (plus forms and tables) from PDFs and scanned documents. Transcribe is for audio.

### Q132
A company wants to display the total sales for its top-selling products across various retail locations in the past 12 months. Which AWS solution should the company use to automate the generation of graphs?
- A. Amazon Q in Amazon EC2
- B. Amazon Q Developer
- C. Amazon Q in Amazon QuickSight
- D. Amazon Q in AWS Chatbot

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because Amazon Q in QuickSight builds visuals and dashboards from natural-language requests such as "top-selling products by location for the last 12 months".

### Q133
A company wants to create an application by using Amazon Bedrock. The company has a limited budget and prefers flexibility without long-term commitment. Which Amazon Bedrock pricing model meets these requirements?
- A. On-Demand
- B. Model customization
- C. Provisioned Throughput
- D. Spot Instance

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because On-Demand pricing charges per token with no commitment. Provisioned Throughput needs reserved model units (often on 1- or 6-month terms), and Bedrock has no Spot pricing.

### Q134
A student at a university is copying content from generative AI to write essays. Which challenge of responsible generative AI does this scenario represent?
- A. Toxicity
- B. Hallucinations
- C. Plagiarism
- D. Privacy

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option C is CORRECT because presenting AI-generated content as your own work is plagiarism, an academic-integrity challenge of generative AI.

### Q135
A company has terabytes of data in a database that the company can use for business analysis. The company wants to build an AI-based application that can build an SQL query from input text that employees provide. The employees have minimal experience with technology. Which solution meets these requirements?
- A. Generative pre-trained transformers (GPT)
- B. Residual neural network
- C. Support vector machine
- D. WaveNet

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because GPT-style transformer language models can turn natural-language questions into SQL (text-to-SQL). ResNet is for images, WaveNet for audio, and SVMs classify.

### Q136
A company is building an ML model to analyze archived data. The company must perform inference on large datasets that are multiple GBs in size. The company does not need to access the model predictions immediately. Which Amazon SageMaker inference option will meet these requirements?
- A. Batch transform
- B. Real-time inference
- C. Serverless inference
- D. Asynchronous inference

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because batch transform runs offline inference over whole datasets in S3 with no persistent endpoint, which suits large archives when results aren't needed right away.

### Q137
A company needs to choose a model from Amazon Bedrock to use internally. The company must identify a model that generates responses in a style that the company's employees prefer. What should the company do to meet these requirements?
- A. Evaluate the models by using built-in prompt datasets.
- B. Evaluate the models by using a human workforce and custom prompt datasets.
- C. Use public model leaderboards to identify the model.
- D. Use the model InvocationLatency runtime metrics in Amazon CloudWatch when trying models.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because style preference is subjective, so Bedrock model evaluation with human reviewers (the company's own employees) and custom prompts reflects what they actually prefer.

### Q138
An AI company periodically evaluates its systems and processes with the help of independent software vendors (ISVs). The company needs to receive email message notifications when an ISV's compliance reports become available. Which AWS service can the company use to meet this requirement?
- A. AWS Audit Manager
- B. AWS Artifact
- C. AWS Trusted Advisor
- D. AWS Data Exchange

**Answer: B**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because AWS Artifact provides third-party (ISV) compliance reports and can send email notifications when new reports are available.

### Q139
Which option is a use case for generative AI models?
- A. Improving network security by using intrusion detection systems
- B. Creating photorealistic images from text descriptions for digital marketing
- C. Enhancing database performance by using optimized indexing
- D. Analyzing financial data to forecast stock market trends

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because generative AI creates new content, such as images from text prompts. Intrusion detection and forecasting are traditional ML tasks.

### Q140
Which AWS service or feature can help an AI development team quickly deploy and consume a foundation model (FM) within the team's VPC?
- A. Amazon Personalize
- B. Amazon SageMaker JumpStart
- C. PartyRock, an Amazon Bedrock Playground
- D. Amazon SageMaker endpoints

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because JumpStart deploys pre-trained foundation models to SageMaker endpoints in a few clicks, and they can run in the team's VPC.

### Q141
A company wants to develop an educational game where users answer questions such as the following: "A jar contains six red, four green, and three yellow marbles. What is the probability of choosing a green marble from the jar?" Which solution meets these requirements with the LEAST operational overhead?
- A. Use supervised learning to create a regression model that will predict probability.
- B. Use reinforcement learning to train a model to return the probability.
- C. Use code that will calculate probability by using simple rules and computations.
- D. Use unsupervised learning to create a model that will estimate probability density.

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because the answer is a simple, exact calculation (4/13), so ordinary code is cheaper and always correct. ML isn't needed when a deterministic rule exists.

### Q142
An AI practitioner trained a custom model on Amazon Bedrock by using a training dataset that contains confidential data. The AI practitioner wants to ensure that the custom model does not generate inference responses based on confidential data. How should the AI practitioner prevent responses based on confidential data?
- A. Delete the custom model. Remove the confidential data from the training dataset. Retrain the custom model.
- B. Mask the confidential data in the inference responses by using dynamic data masking.
- C. Encrypt the confidential data in the inference responses by using Amazon SageMaker.
- D. Encrypt the confidential data in the custom model by using AWS Key Management Service (AWS KMS).

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because once data is learned into a model's weights it can't be selectively removed, so the only reliable fix is to retrain without the confidential data. Encryption protects storage, not what the model outputs.

### Q143
An ecommerce company wants to build a solution to determine customer sentiments based on written customer reviews of products. Which AWS services meet these requirements? (Select TWO.)
- A. Amazon Lex
- B. Amazon Comprehend
- C. Amazon Polly
- D. Amazon Bedrock
- E. Amazon Rekognition

**Answer: BD**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because Comprehend has built-in sentiment analysis for text. Option D is CORRECT because foundation models on Bedrock can also classify sentiment from a prompt. Lex builds chatbots, Polly makes speech, and Rekognition analyzes images.

### Q144
A company wants to make a chatbot to help customers. The chatbot will help solve technical problems without human intervention. The company chose a foundation model (FM) for the chatbot. The chatbot needs to produce responses that adhere to the company tone. Which solution meets these requirements?
- A. Set a low limit on the number of tokens the FM can produce.
- B. Use batch inferencing to process detailed responses.
- C. Experiment and refine the prompt until the FM produces the desired responses.
- D. Define a higher number for the temperature parameter.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because refining the prompt (tone instructions and examples) is the simplest way to make responses match the company's voice.

### Q145
A company wants to create a chatbot by using a foundation model (FM) on Amazon Bedrock. The FM needs to access encrypted data that is stored in an Amazon S3 bucket. The data is encrypted with Amazon S3 managed keys (SSE-S3). The FM encounters a failure when attempting to access the S3 bucket data. Which solution will meet these requirements?
- A. Ensure that the role that Amazon Bedrock assumes has permission to decrypt data with the correct encryption key.
- B. Set the access permissions for the S3 buckets to allow public access to enable access over the internet.
- C. Use prompt engineering techniques to tell the model to look for information in Amazon S3.
- D. Ensure that the S3 data does not contain sensitive information.

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because the Bedrock service role must be allowed to read the encrypted objects. (Strictly, SSE-S3 decrypts automatically for anyone with s3:GetObject, so the fix is the role's S3 permissions; kms:Decrypt is needed only with SSE-KMS keys.) Making the bucket public is never the answer.

### Q146
A digital devices company wants to predict customer demand for memory hardware. The company does not have coding experience or knowledge of ML algorithms and needs to develop a data-driven predictive model. The company needs to perform analysis on internal data and external data. Which solution will meet these requirements?
- A. Store the data in Amazon S3. Create ML models and demand forecast predictions by using Amazon SageMaker built-in algorithms that use the data from Amazon S3.
- B. Import the data into Amazon SageMaker Data Wrangler. Create ML models and demand forecast predictions by using SageMaker built-in algorithms.
- C. Import the data into Amazon SageMaker Data Wrangler. Build ML models and demand forecast predictions by using an Amazon Personalize Trending-Now recipe.
- D. Import the data into Amazon SageMaker Canvas. Build ML models and demand forecast predictions by selecting the values in the data from SageMaker Canvas.

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because SageMaker Canvas is no-code: users import internal and external data and build time-series forecasts by pointing and clicking. Built-in algorithms need ML knowledge and code.

### Q147
A company is using an Amazon Bedrock base model to summarize documents for an internal use case. The company trained a custom model to improve the summarization quality. Which action must the company take to use the custom model through Amazon Bedrock?
- A. Purchase Provisioned Throughput for the custom model.
- B. Deploy the custom model in an Amazon SageMaker endpoint for real-time inference.
- C. Register the model with the Amazon SageMaker Model Registry.
- D. Grant access to the custom model in Amazon Bedrock.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because fine-tuned or continued-pre-trained Bedrock models have traditionally needed Provisioned Throughput before they can be invoked. (Bedrock now also offers on-demand inference for some custom models, but Provisioned Throughput is the exam answer.)

### Q148
A research company implemented a chatbot by using a foundation model (FM) from Amazon Bedrock. The chatbot searches for answers to questions from a large database of research papers. After multiple prompt engineering attempts, the company notices that the FM is performing poorly because of the complex scientific terms in the research papers. How can the company improve the performance of the chatbot?
- A. Use few-shot prompting to define how the FM can answer the questions.
- B. Use domain adaptation fine-tuning to adapt the FM to complex scientific terms.
- C. Change the FM inference parameters.
- D. Clean the research paper data to remove complex scientific terms.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because when prompting can't fix it, domain-adaptation fine-tuning (continued pre-training) on scientific text teaches the model the specialized vocabulary.

### Q149
A company wants to use language models to create an application for inference on edge devices. The inference must have the lowest latency possible. Which solution will meet these requirements?
- A. Deploy optimized small language models (SLMs) on edge devices.
- B. Deploy optimized large language models (LLMs) on edge devices.
- C. Incorporate a centralized small language model (SLM) API for asynchronous communication with edge devices.
- D. Incorporate a centralized large language model (LLM) API for asynchronous communication with edge devices.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because running a small model locally removes network round trips and fits the limited compute on edge devices. LLMs are too large for most edge hardware.

### Q150
Which strategy evaluates the accuracy of a foundation model (FM) that is used in image classification tasks?
- A. Calculate the total cost of resources used by the model.
- B. Measure the model's accuracy against a predefined benchmark dataset.
- C. Count the number of layers in the neural network.
- D. Assess the color accuracy of images processed by the model.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because comparing the model's predictions with the known labels of a benchmark dataset gives an objective accuracy measure.

### Q151
A company has developed an ML model for image classification. The company wants to deploy the model to production so that a web application can use the model. The company needs to implement a solution to host the model and serve predictions without managing any of the underlying infrastructure. Which solution will meet these requirements?
- A. Use Amazon SageMaker Serverless Inference to deploy the model.
- B. Use Amazon CloudFront to deploy the model.
- C. Use Amazon API Gateway to host the model and serve predictions.
- D. Use AWS Batch to host the model and serve predictions.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because SageMaker Serverless Inference hosts the model, scales automatically (to zero when idle) and needs no instances to be managed.

### Q152
A company is using domain-specific models. The company wants to avoid creating new models from the beginning. The company instead wants to adapt pre-trained models to create models for new, related tasks. Which ML strategy meets these requirements?
- A. Increase the number of epochs.
- B. Use transfer learning.
- C. Decrease the number of epochs.
- D. Use unsupervised learning.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because transfer learning reuses what a pre-trained model already knows and adapts it to a related task with less data and compute.

### Q153
What are tokens in the context of generative AI models?
- A. Tokens are the basic units of input and output that a generative AI model operates on, representing words, subwords, or other linguistic units.
- B. Tokens are the mathematical representations of words or concepts used in generative AI models.
- C. Tokens are the pre-trained weights of a generative AI model that are fine-tuned for specific tasks.
- D. Tokens are the specific prompts or instructions given to a generative AI model to generate output.

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option A is CORRECT because text is split into tokens (words, subwords or characters) that the model reads and produces. Mathematical representations of meaning are embeddings, not tokens.

### Q154
A company wants to use generative AI to increase developer productivity and software development. The company wants to use Amazon Q Developer. What can Amazon Q Developer do to help the company meet these requirements?
- A. Create software snippets, reference tracking, and open-source license tracking.
- B. Run an application without provisioning or managing servers.
- C. Enable voice commands for coding and providing natural language search.
- D. Convert audio files to text documents by using ML models.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Q Developer generates code suggestions and flags suggestions that resemble open-source code, with references and license information.

### Q155
Which option is a benefit of ongoing pre-training when fine-tuning a foundation model (FM)?
- A. Helps decrease the model's complexity
- B. Improves model performance over time
- C. Decreases the training time requirement
- D. Optimizes model inference time

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option B is CORRECT because continued pre-training on new domain data keeps improving the model's knowledge and performance as data changes.

### Q156
A company is using few-shot prompting on a base model that is hosted on Amazon Bedrock. The model currently uses 10 examples in the prompt. The model is invoked once daily and is performing well. The company wants to lower the monthly cost. Which solution will meet these requirements?
- A. Customize the model by using fine-tuning.
- B. Decrease the number of tokens in the prompt.
- C. Increase the number of tokens in the prompt.
- D. Use Provisioned Throughput.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option B is CORRECT because on-demand Bedrock is billed per token, so using fewer examples or shorter ones lowers cost. With one call a day, fine-tuning or Provisioned Throughput would cost far more.

### Q157
An AI practitioner is using an Amazon Bedrock base model to summarize session chats from the customer service department. The AI practitioner wants to store invocation logs to monitor model input and output data. Which strategy should the AI practitioner use?
- A. Configure AWS CloudTrail as the logs destination for the model.
- B. Enable invocation logging in Amazon Bedrock.
- C. Configure AWS Audit Manager as the logs destination for the model.
- D. Configure model invocation logging in Amazon EventBridge.

**Answer: B**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because Bedrock model invocation logging records full request and response data to CloudWatch Logs or S3. CloudTrail records API calls, not prompt and response content.

### Q158
A company uses a foundation model (FM) from Amazon Bedrock for an AI search tool. The company wants to fine-tune the model to be more accurate by using the company's data. Which strategy will successfully fine-tune the model?
- A. Provide labeled data with the prompt field and the completion field.
- B. Prepare the training dataset by creating a .txt file that contains multiple lines in .csv format.
- C. Purchase Provisioned Throughput for Amazon Bedrock.
- D. Train the model on journals and textbooks.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Bedrock fine-tuning expects labeled JSONL records with prompt and completion fields. Unlabeled text such as journals is for continued pre-training.

### Q159
A company has installed a security camera. The company uses an ML model to evaluate the security camera footage for potential thefts. The company has discovered that the model disproportionately flags people who are members of a specific ethnic group. Which type of bias is affecting the model output?
- A. Measurement bias
- B. Sampling bias
- C. Observer bias
- D. Confirmation bias

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option B is CORRECT because the training data did not represent the population evenly (some groups were over- or under-represented), so the model learned skewed patterns. That is sampling bias.

### Q160
A company has built a solution by using generative AI. The solution uses large language models (LLMs) to translate training manuals from English into other languages. The company wants to evaluate the accuracy of the solution by examining the text generated for the manuals. Which model evaluation strategy meets these requirements?
- A. Bilingual Evaluation Understudy (BLEU)
- B. Root mean squared error (RMSE)
- C. Recall-Oriented Understudy for Gisting Evaluation (ROUGE)
- D. F1 score

**Answer: A**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option A is CORRECT because BLEU is the standard metric for machine translation, scoring n-gram overlap with reference translations. ROUGE is mainly for summaries.

### Q161
An education provider is building a question and answer application that uses a generative AI model to explain complex concepts. The education provider wants to automatically change the style of the model response depending on who is asking the question. The education provider will give the model the age range of the user who has asked the question. Which solution meets these requirements with the LEAST implementation effort?
- A. Fine-tune the model by using additional training data that is representative of the various age ranges that the application will support.
- B. Add a role description to the prompt context that instructs the model of the age range that the response should target.
- C. Use chain-of-thought reasoning to deduce the correct style and complexity for a response suitable for that user.
- D. Summarize the response text depending on the age of the user so that younger users receive shorter responses.

**Answer: B**
**Domain:** Fundamentals of Generative AI
**Explanation:** Option B is CORRECT because adding the audience (for example, "explain this for a 10-year-old") to the prompt changes the style right away, with no training.

### Q162
A financial institution is using Amazon Bedrock to develop an AI application. The application is hosted in a VPC. To meet regulatory compliance standards, the VPC is not allowed access to any internet traffic. Which AWS service or feature will meet these requirements?
- A. AWS PrivateLink
- B. Amazon Macie
- C. Amazon CloudFront
- D. Internet gateway

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because a PrivateLink interface endpoint lets the VPC reach Bedrock privately, with no internet gateway or NAT.

### Q163
A company is building a solution to generate images for protective eyewear. The solution must have high accuracy and must minimize the risk of incorrect annotations. Which solution will meet these requirements?
- A. Human-in-the-loop validation by using Amazon SageMaker Ground Truth Plus
- B. Data augmentation by using an Amazon Bedrock knowledge base
- C. Image recognition by using Amazon Rekognition
- D. Data summarization by using Amazon QuickSight Q

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Ground Truth Plus uses an expert workforce with quality checks to produce highly accurate labels, which reduces annotation errors.

### Q164
A company needs to build its own large language model (LLM) based on only the company's private data. The company is concerned about the environmental effect of the training process. Which Amazon EC2 instance type has the LEAST environmental effect when training LLMs?
- A. Amazon EC2 C series
- B. Amazon EC2 G series
- C. Amazon EC2 P series
- D. Amazon EC2 Trn series

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because Trainium (Trn) instances are built for deep learning training and give better performance per watt than comparable GPU instances, reducing energy use.

### Q165
Which metric measures the runtime efficiency of operating AI models?
- A. Customer satisfaction score (CSAT)
- B. Training time for each epoch
- C. Average response time
- D. Number of training instances

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because average response time (inference latency) measures how efficiently a deployed model serves requests. Epoch time and instance count are about training.

### Q166
A company wants to keep its foundation model (FM) relevant by using the most recent data. The company wants to implement a model training strategy that includes regular updates to the FM. Which solution meets these requirements?
- A. Batch learning
- B. Continuous pre-training
- C. Static training
- D. Latent training

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because continued pre-training regularly updates the model with new unlabeled data so its knowledge stays current.

### Q167
An airline company wants to build a conversational AI assistant to answer customer questions about flight schedules, bookings, and payments. The company wants to use large language models (LLMs) and a knowledge base to create a text-based chatbot interface. Which solution will meet these requirements with the LEAST development effort?
- A. Train models on Amazon SageMaker Autopilot.
- B. Develop a Retrieval Augmented Generation (RAG) agent by using Amazon Bedrock.
- C. Create a Python application by using Amazon Q Developer.
- D. Fine-tune models on Amazon SageMaker JumpStart.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because Bedrock Agents with Knowledge Bases give a managed RAG chatbot that can also call booking and payment APIs, without training models.

### Q168
A company wants to create a new solution by using AWS Glue. The company has minimal programming experience with AWS Glue. Which AWS service can help the company use AWS Glue?
- A. Amazon Q Developer
- B. AWS Config
- C. Amazon Personalize
- D. Amazon Comprehend

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Amazon Q Developer can generate and explain AWS Glue ETL code and answer questions about the service in plain language.

### Q169
A manufacturing company uses AI to inspect products and find any damages or defects. Which type of AI application is the company using?
- A. Recommendation system
- B. Natural language processing (NLP)
- C. Computer vision
- D. Image processing

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because visual defect detection is a computer vision task (for example, Amazon Lookout for Vision or Rekognition Custom Labels). Image processing on its own only manipulates pixels and doesn't understand them.

### Q170
Which AWS service makes foundation models (FMs) available to help users build and scale generative AI applications?
- A. Amazon Q Developer
- B. Amazon Bedrock
- C. Amazon Kendra
- D. Amazon Comprehend

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because Amazon Bedrock is the fully managed service that offers foundation models from Amazon and other providers through one API.

### Q171
A company is developing an ML model to predict customer churn. Which evaluation metric will assess the model's performance on a binary classification task such as predicting churn?
- A. F1 score
- B. Mean squared error (MSE)
- C. R-squared
- D. Time used to train the model

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because F1 combines precision and recall, which suits binary classification, especially with imbalanced churn data. MSE and R-squared are regression metrics.

### Q172
A company wants to create an ML model to predict customer satisfaction. The company needs fully automated model tuning. Which AWS service meets these requirements?
- A. Amazon Personalize
- B. Amazon SageMaker
- C. Amazon Athena
- D. Amazon Comprehend

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because SageMaker automatic model tuning (and Autopilot) searches hyperparameters automatically to find the best model.

### Q173
A company wants to find groups for its customers based on the customers' demographics and buying patterns. Which algorithm should the company use to meet this requirement?
- A. K-nearest neighbors (k-NN)
- B. K-means
- C. Decision tree
- D. Support vector machine

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because k-means is an unsupervised clustering algorithm that groups similar customers without labels. k-NN, decision trees and SVMs are supervised.

### Q174
A bank has fine-tuned a large language model (LLM) to expedite the loan approval process. During an external audit of the model, the company discovered that the model was approving loans at a faster pace for a specific demographic than for other demographics. How should the bank fix this issue MOST cost-effectively?
- A. Include more diverse training data. Fine-tune the model again by using the new data.
- B. Use Retrieval Augmented Generation (RAG) with the fine-tuned model.
- C. Use AWS Trusted Advisor checks to eliminate bias.
- D. Pre-train a new LLM with more diverse training data.

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because the bias came from the fine-tuning data, so fine-tuning again on more representative data fixes it far more cheaply than pre-training a new model.

### Q175
A pharmaceutical company wants to analyze user reviews of new medications and provide a concise overview for each medication. Which solution meets these requirements?
- A. Create a time-series forecasting model to analyze the medication reviews by using Amazon Personalize.
- B. Create medication review summaries by using Amazon Bedrock large language models (LLMs).
- C. Create a classification model that categorizes medications into different groups by using Amazon SageMaker.
- D. Create medication review summaries by using Amazon Rekognition.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because summarizing many text reviews into a short overview is a natural LLM task on Bedrock. Rekognition analyzes images, and Personalize makes recommendations.

### Q176
A software company builds tools for customers. The company wants to use AI to increase software development productivity. Which solution will meet these requirements?
- A. Use a binary classification model to generate code reviews.
- B. Install code recommendation software in the company's developer tools.
- C. Install a code forecasting tool to predict potential code issues.
- D. Use a natural language processing (NLP) tool to generate code.

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because generative NLP models that turn natural-language descriptions into code (such as Amazon Q Developer) speed up development the most. A binary classifier can't write reviews, and "code forecasting" isn't a real technique.

### Q177
A company needs to train an ML model to classify images of different types of animals. The company has a large dataset of labeled images and will not label more data. Which type of learning should the company use to train the model?
- A. Supervised learning
- B. Unsupervised learning
- C. Reinforcement learning
- D. Active learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because labeled images with known classes are exactly what supervised learning needs. Active learning involves labeling more data, which the company won't do.

### Q178
A company wants to improve the accuracy of the responses from a generative AI application. The application uses a foundation model (FM) on Amazon Bedrock. Which solution meets these requirements MOST cost-effectively?
- A. Fine-tune the FM.
- B. Retrain the FM.
- C. Train a new FM.
- D. Use prompt engineering.

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because prompt engineering improves responses with no training cost. Fine-tuning, retraining and training new models are progressively more expensive.

### Q179
A company notices that its foundation model (FM) generates images that are unrelated to the prompts. The company wants to modify the prompt techniques to decrease unrelated images. Which solution meets these requirements?
- A. Use zero-shot prompts.
- B. Use negative prompts.
- C. Use positive prompts.
- D. Use ambiguous prompts.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because negative prompts tell an image model what to leave out, which steers generation away from unwanted or unrelated content.

### Q180
A company is introducing a mobile app that helps users learn foreign languages. The app makes text more coherent by calling a large language model (LLM). The company collected a diverse dataset of text and supplemented the dataset with examples of more readable versions. The company wants the LLM output to resemble the provided examples. Which metric should the company use to assess whether the LLM meets these requirements?
- A. Value of the loss function
- B. Semantic robustness
- C. Recall-Oriented Understudy for Gisting Evaluation (ROUGE) score
- D. Latency of the text generation

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because ROUGE measures how closely generated text overlaps with reference texts, here the readable example versions.

### Q181
A company wants to use large language models (LLMs) to produce code from natural language code comments. Which LLM feature meets these requirements?
- A. Text summarization
- B. Text generation
- C. Text completion
- D. Text classification

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because producing new code from a natural-language description is a text (code) generation task.

### Q182
A company has developed a generative text summarization model by using Amazon Bedrock. The company will use Amazon Bedrock automatic model evaluation capabilities. Which metric should the company use to evaluate the accuracy of the model?
- A. Area Under the ROC Curve (AUC) score
- B. F1 score
- C. BERTScore
- D. Real world knowledge (RWK) score

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because Bedrock automatic evaluation measures text summarization accuracy with BERTScore, which compares the meaning of generated and reference summaries. RWK is used for open-ended generation.

### Q183
A company is developing an ML model to make loan approvals. The company must implement a solution to detect bias in the model. The company must also be able to explain the model's predictions. Which solution will meet these requirements?
- A. Amazon SageMaker Clarify
- B. Amazon SageMaker Data Wrangler
- C. Amazon SageMaker Model Cards
- D. AWS AI Service Cards

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because Clarify both detects bias (in data and models) and explains predictions with feature attributions.

### Q184
A company is developing a mobile ML app that uses a phone's camera to diagnose and treat insect bites. The company wants to train an image classification model by using a diverse dataset of insect bite photos from different genders, ethnicities, and geographic locations around the world. Which principle of responsible AI does the company demonstrate in this scenario?
- A. Fairness
- B. Explainability
- C. Governance
- D. Transparency

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because training on diverse, representative data helps the model work equally well for all groups, which is fairness.

### Q185
A company wants to implement a large language model (LLM) based chatbot to provide customer service agents with real-time contextual responses to customers' inquiries. The company will use the company's policies as the knowledge base. Which solution will meet these requirements MOST cost-effectively?
- A. Retrain the LLM on the company policy data.
- B. Fine-tune the LLM on the company policy data.
- C. Implement Retrieval Augmented Generation (RAG) for in-context responses.
- D. Use pre-training and data augmentation on the company policy data.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because RAG retrieves the relevant policy text for each question at runtime, with no training cost, and stays current when policies change.

### Q186
A company is using Retrieval Augmented Generation (RAG) with Amazon Bedrock and Stable Diffusion to generate product images based on text descriptions. The results are often random and lack specific details. The company wants to increase the specificity of the generated images. Which solution meets these requirements?
- A. Increase the number of generation steps.
- B. Use the MASK_IMAGE_BLACK mask source option.
- C. Increase the classifier-free guidance (CFG) scale.
- D. Increase the prompt strength.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because a higher CFG scale makes the diffusion model follow the text prompt more closely, giving less random, more prompt-specific images.

### Q187
A company is testing the security of a foundation model (FM). During testing, the company wants to get around the safety features and make harmful content. Which security technique is this an example of?
- A. Fuzzing training data to find vulnerabilities
- B. Denial of service (DoS)
- C. Penetration testing with authorization
- D. Jailbreak

**Answer: D**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option D is CORRECT because jailbreaking means crafting prompts that bypass a model's safety guardrails so it produces restricted or harmful content.

### Q188
A social media company wants to use a large language model (LLM) to summarize messages. The company has chosen a few LLMs that are available on Amazon SageMaker JumpStart. The company wants to compare the generated output toxicity of these models. Which strategy gives the company the ability to evaluate the LLMs with the LEAST operational overhead?
- A. Crowd-sourced evaluation
- B. Automatic model evaluation
- C. Model evaluation with human workers
- D. Reinforcement learning from human feedback (RLHF)

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because automatic evaluation (SageMaker Clarify foundation model evaluations) scores toxicity with built-in detectors and datasets, with no human workforce to manage.

### Q189
A company periodically updates its product database by manually uploading digital product guides. The product guides contain text and images. The company wants to automate this task by using generative AI. What should be the first step to automate the database update process?
- A. Insert data into the product database.
- B. Upload the digital text and image files to an Amazon S3 bucket.
- C. Use Amazon Nova multimodal models to process the digital text and image files.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because the guides must first land in S3, where later steps can pick them up.

### Q190
A company periodically updates its product database by manually uploading digital product guides. The product guides contain text and images. The company wants to automate this task by using generative AI. What should be the second step to automate the database update process?
- A. Insert data into the product database.
- B. Upload the digital text and image files to an Amazon S3 bucket.
- C. Use Amazon Nova multimodal models to process the digital text and image files.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because a multimodal Nova model then reads the text and images and extracts the structured product information.

### Q191
A company periodically updates its product database by manually uploading digital product guides. The product guides contain text and images. The company wants to automate this task by using generative AI. What should be the third step to automate the database update process?
- A. Insert data into the product database.
- B. Upload the digital text and image files to an Amazon S3 bucket.
- C. Use Amazon Nova multimodal models to process the digital text and image files.

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because the extracted information is finally written into the product database.

### Q192
A company is developing an ML model to predict heart disease risk. The model uses patient data, such as age, cholesterol, blood pressure, smoking status, and exercise habits. The dataset includes a target value that indicates whether a patient has heart disease. Which ML technique will meet these requirements?
- A. Unsupervised learning
- B. Supervised learning
- C. Reinforcement learning
- D. Semi-supervised learning

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because every record has a known target label (heart disease or not), so this is supervised classification.

### Q193
Which prompt engineering technique matches the following description: "Provide a small number of examples to the model to understand the desired task before generating outputs"?
- A. Chain-of-thought prompting
- B. Few-shot prompting
- C. Role-based prompting
- D. Single-shot prompting
- E. Zero-shot prompting

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because few-shot prompting includes several examples in the prompt to show the expected pattern.

### Q194
Which prompt engineering technique matches the following description: "Prompt a model to break down the step-by-step process that the model took to arrive at a final answer"?
- A. Chain-of-thought prompting
- B. Few-shot prompting
- C. Role-based prompting
- D. Single-shot prompting
- E. Zero-shot prompting

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because chain-of-thought prompting asks the model to show its intermediate reasoning steps.

### Q195
Which prompt engineering technique matches the following description: "Prompt a model to perform a task without providing examples"?
- A. Chain-of-thought prompting
- B. Few-shot prompting
- C. Role-based prompting
- D. Single-shot prompting
- E. Zero-shot prompting

**Answer: E**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option E is CORRECT because zero-shot prompting gives only the instruction, with no examples.

---

## Part 4: Questions 196–260 (Source: `AWS AIF-C01 Practice Set 4`)

### Q196
A company wants more customized responses to its generative AI models' prompts. Which customization methodology fits the following use case: "The models must be taught a new domain-specific task"?
- A. Continued pre-training
- B. Data augmentation
- C. Model fine-tuning

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because fine-tuning on labeled examples teaches a model to perform a specific new task.

### Q197
A company wants more customized responses to its generative AI models' prompts. Which customization methodology fits the following use case: "A limited amount of labeled data is available and more data is needed"?
- A. Continued pre-training
- B. Data augmentation
- C. Model fine-tuning

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because data augmentation creates extra training examples from the existing labeled data (for example paraphrasing, or synthetic data generated by an FM).

### Q198
A company wants more customized responses to its generative AI models' prompts. Which customization methodology fits the following use case: "Only unlabeled data is available"?
- A. Continued pre-training
- B. Data augmentation
- C. Model fine-tuning

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because continued pre-training uses unlabeled domain text to extend the model's knowledge. Fine-tuning requires labeled data.

### Q199
A manufacturing company wants to create product descriptions in multiple languages. Which AWS service will automate this task?
- A. Amazon Translate
- B. Amazon Transcribe
- C. Amazon Kendra
- D. Amazon Polly

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Amazon Translate automatically translates text, such as product descriptions, into many languages.

### Q200
A company is deploying AI/ML models by using AWS services. The company wants to offer transparency into the models' decision-making processes and provide explanations for the model outputs. Which AWS service or feature meets these requirements?
- A. Amazon SageMaker Model Cards
- B. Amazon Rekognition
- C. Amazon Comprehend
- D. Amazon Lex

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because Model Cards document a model's intended use, training details, evaluation and explainability results, giving stakeholders transparency. (The explanations themselves are typically generated with SageMaker Clarify and recorded in the card.)

### Q201
A media company wants to analyze viewer behavior and demographics to recommend personalized content. The company wants to deploy a customized ML model in its production environment. The company also wants to observe if the model quality drifts over time. Which AWS service or feature meets these requirements?
- A. Amazon Rekognition
- B. Amazon SageMaker Clarify
- C. Amazon Comprehend
- D. Amazon SageMaker Model Monitor

**Answer: D**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option D is CORRECT because Model Monitor continuously tracks data quality and model quality drift for deployed SageMaker endpoints and raises alerts.

### Q202
A global financial company has developed an ML application to analyze stock market data and provide stock market trends. The company wants to continuously monitor the application development phases and to ensure that company policies and industry regulations are followed. Which AWS services will help the company assess compliance requirements? (Choose two.)
- A. AWS Audit Manager
- B. AWS Config
- C. Amazon Inspector
- D. Amazon CloudWatch
- E. AWS CloudTrail

**Answer: AB**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because Audit Manager continuously collects evidence and maps it to compliance frameworks and controls. Option B is CORRECT because AWS Config evaluates resource configurations against compliance rules. Inspector scans for vulnerabilities, and CloudWatch and CloudTrail monitor and log activity rather than assess compliance.

### Q203
A company built an AI-powered resume screening system. The company used a large dataset to train the model. The dataset contained resumes that were not representative of all demographics. Which core dimension of responsible AI does this scenario present?
- A. Fairness
- B. Explainability
- C. Privacy and security
- D. Transparency

**Answer: A**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option A is CORRECT because unrepresentative training data can make the model treat some demographic groups unfairly, which is a fairness concern.

### Q204
A company deployed an AI/ML solution to help customer service agents respond to frequently asked questions. The questions can change over time. The company wants to give customer service agents the ability to ask questions and receive automatically generated answers to common customer questions. Which strategy will meet these requirements MOST cost-effectively?
- A. Fine-tune the model regularly.
- B. Train the model by using context data.
- C. Pre-train and benchmark the model by using context data.
- D. Use Retrieval Augmented Generation (RAG) with prompt engineering techniques.

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because RAG answers from an updatable knowledge source, so changing FAQs need no retraining, which keeps cost low.

### Q205
What does an F1 score measure in the context of foundation model (FM) performance?
- A. Model precision and recall
- B. Model speed in generating responses
- C. Financial cost of operating the model
- D. Energy efficiency of the model's computations

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because F1 is the harmonic mean of precision and recall, a single balanced accuracy measure.

### Q206
A company has developed a large language model (LLM) and wants to make the LLM available to multiple internal teams. The company needs to select the appropriate inference mode for each team. Which inference mode fits the following use case: "A company's chatbot must make predictions using a large language model (LLM) to understand user intent with minimal latency"?
- A. Batch transform
- B. Real-time inference

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because interactive chat needs immediate, low-latency responses from a persistent endpoint.

### Q207
A company has developed a large language model (LLM) and wants to make the LLM available to multiple internal teams. The company needs to select the appropriate inference mode for each team. Which inference mode fits the following use case: "A data processing job needs to query a large language model (LLM) to process gigabytes of text files during weekends"?
- A. Batch transform
- B. Real-time inference

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because large, scheduled, offline workloads suit batch transform, which needs no always-on endpoint.

### Q208
A company has developed a large language model (LLM) and wants to make the LLM available to multiple internal teams. The company needs to select the appropriate inference mode for each team. Which inference mode fits the following use case: "The company's engineering team needs to create an API that can process small pieces of text content and provide low-latency predictions"?
- A. Batch transform
- B. Real-time inference

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because small payloads with low-latency requirements are what real-time endpoints are for.

### Q209
A company wants to develop ML applications to improve business operations and efficiency. Which ML paradigm fits the following use case: "Binary classification"?
- A. Supervised learning
- B. Unsupervised learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because classification learns from labeled examples, which is supervised.

### Q210
A company wants to develop ML applications to improve business operations and efficiency. Which ML paradigm fits the following use case: "Multi-class classification"?
- A. Supervised learning
- B. Unsupervised learning

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because predicting one of several known labels requires labeled training data (supervised).

### Q211
A company wants to develop ML applications to improve business operations and efficiency. Which ML paradigm fits the following use case: "K-means clustering"?
- A. Supervised learning
- B. Unsupervised learning

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because clustering finds groups in unlabeled data (unsupervised).

### Q212
A company wants to develop ML applications to improve business operations and efficiency. Which ML paradigm fits the following use case: "Dimensionality reduction"?
- A. Supervised learning
- B. Unsupervised learning

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because techniques such as PCA reduce features without labels (unsupervised).

### Q213
Which option is a benefit of using Amazon SageMaker Model Cards to document AI models?
- A. Providing a visually appealing summary of a model's capabilities.
- B. Standardizing information about a model's purpose, performance, and limitations.
- C. Reducing the overall computational requirements of a model.
- D. Physically storing models for archival purposes.

**Answer: B**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option B is CORRECT because Model Cards give a standard, auditable record of intended use, performance, risks and limitations for governance.

### Q214
A company's large language model (LLM) is experiencing hallucinations. How can the company decrease hallucinations?
- A. Set up Agents for Amazon Bedrock to supervise the model training.
- B. Use data pre-processing and remove any data that causes hallucinations.
- C. Decrease the temperature inference parameter for the model.
- D. Use a foundation model (FM) that is trained to not hallucinate.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because a lower temperature makes output more deterministic and less inventive, which reduces made-up content. (Grounding with RAG and Bedrock contextual grounding checks also help.) No model is free of hallucinations.

### Q215
A company is beginning to build a machine learning (ML) application. What should be the FIRST step to be performed to ensure the workload is well-architected?
- A. Deploy model
- B. Develop model
- C. Monitor model
- D. Define business goal and frame ML problem

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because the ML lifecycle in the Well-Architected Machine Learning Lens starts by defining the business goal and framing the ML problem.

### Q216
A company is beginning to build a machine learning (ML) application. What should be the SECOND step to be performed to ensure the workload is well-architected?
- A. Deploy model
- B. Develop model
- C. Monitor model
- D. Define business goal and frame ML problem

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because once the problem is framed, the model is developed (data processing, training, tuning and evaluation).

### Q217
A company is beginning to build a machine learning (ML) application. What should be the THIRD step to be performed to ensure the workload is well-architected?
- A. Deploy model
- B. Develop model
- C. Monitor model
- D. Define business goal and frame ML problem

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because after development, the model is deployed; monitoring comes last.

### Q218
A company is beginning to build a machine learning (ML) application. What should be the FOURTH step to be performed to ensure the workload is well-architected?
- A. Deploy model
- B. Develop model
- C. Monitor model
- D. Define business goal and frame ML problem

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because after deployment, the model is monitored continuously for performance and drift, which completes the lifecycle loop.

### Q219
A company is using a large language model (LLM) on Amazon Bedrock to build a chatbot. The chatbot processes customer support requests. To resolve a request, the customer and the chatbot must interact a few times. Which solution gives the LLM the ability to use content from previous customer messages?
- A. Turn on model invocation logging to collect messages.
- B. Add messages to the model prompt.
- C. Use Amazon Personalize to save conversation history.
- D. Use Provisioned Throughput for the LLM.

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because LLMs are stateless, so earlier turns must be sent back in the prompt (for example in the messages list of the Converse API) for the model to use them.

### Q220
An AI practitioner is developing a prompt for an Amazon Titan model. The model is hosted on Amazon Bedrock. The AI practitioner is using the model to solve numerical reasoning challenges. The AI practitioner adds the following phrase to the end of the prompt: "Ask the model to show its work by explaining its reasoning step by step." Which prompt engineering technique is the AI practitioner using?
- A. Chain-of-thought prompting
- B. Prompt injection
- C. Few-shot prompting
- D. Prompt templating

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because asking the model to reason step by step is chain-of-thought prompting, which improves numerical and logical reasoning.

### Q221
A company is training its employees on how to structure prompts for foundation models. Which prompt engineering technique does the following prompt template use: "Classify the following text as either sports, politics, or entertainment: [input text]."?
- A. Chain-of-thought reasoning
- B. Few-shot learning
- C. Zero-shot learning

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because the template gives the task with no examples, which is zero-shot.

### Q222
A company is training its employees on how to structure prompts for foundation models. Which prompt engineering technique does the following prompt template use: "A [image 1], [image 2], and [image 3] are examples of [target class]. Classify the following image as [target class]."?
- A. Chain-of-thought reasoning
- B. Few-shot learning
- C. Zero-shot learning

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because it shows several labeled examples before the new input, which is few-shot.

### Q223
A company is training its employees on how to structure prompts for foundation models. Which prompt engineering technique does the following prompt template use: "[Question.] [Instructions to follow.] Think step by step and walk me through your thinking."?
- A. Chain-of-thought reasoning
- B. Few-shot learning
- C. Zero-shot learning

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because "think step by step" asks for chain-of-thought reasoning.

### Q224
An ecommerce company is using a generative AI chatbot to respond to customer inquiries. The company wants to measure the financial effect of the chatbot on the company's operations. Which metric should the company use?
- A. Number of customer inquiries handled
- B. Cost of training AI models
- C. Cost for each customer conversation
- D. Average handled time (AHT)

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because cost per conversation directly measures financial impact and can be compared with the cost of human-handled conversations.

### Q225
A company's employees provide product descriptions and recommendations to customers when customers call the customer service center. These recommendations are based on where the customers are located. The company wants to use foundation models (FMs) to automate this process. Which AWS service meets these requirements?
- A. Amazon Macie
- B. Amazon Transcribe
- C. Amazon Bedrock
- D. Amazon Textract

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because Amazon Bedrock provides the foundation models that can generate location-aware product descriptions and recommendations.

### Q226
A company needs to monitor the performance of its ML systems by using a highly scalable AWS service. Which AWS service meets these requirements?
- A. Amazon CloudWatch
- B. AWS CloudTrail
- C. AWS Trusted Advisor
- D. AWS Config

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because CloudWatch collects and alarms on performance metrics and logs at any scale, including from SageMaker and Bedrock.

### Q227
A hospital is developing an AI system to assist doctors in diagnosing diseases based on patient records and medical images. To comply with regulations, the sensitive patient data must not leave the country the data is located in. Which data governance strategy will ensure compliance and protect patient privacy?
- A. Data residency
- B. Data quality
- C. Data discoverability
- D. Data enrichment

**Answer: A**
**Domain:** Security, Compliance, and Governance for AI Solutions
**Explanation:** Option A is CORRECT because data residency controls keep data stored and processed in a specific geographic location (for example a chosen AWS Region).

### Q228
An ecommerce company wants to improve search engine recommendations by customizing the results for each user of the company's ecommerce platform. Which AWS service meets these requirements?
- A. Amazon Personalize
- B. Amazon Kendra
- C. Amazon Rekognition
- D. Amazon Transcribe

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Amazon Personalize provides personalized recommendations and can re-rank search results for each user.

### Q229
A company acquires International Organization for Standardization (ISO) accreditation to manage AI risks and to use AI responsibly. What does this accreditation reflect about the company?
- A. All members of the company are ISO certified.
- B. All AI systems that the company uses are ISO certified.
- C. All AI application team members are ISO certified.
- D. The company's development framework is ISO certified.

**Answer: D**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option D is CORRECT because ISO certification (such as ISO/IEC 42001 for AI management systems) certifies an organization's management framework and processes, not individual people or every system.

### Q230
What is the first step in the ML lifecycle for a new custom model?
- A. Define the business objective.
- B. Deploy the model.
- C. Develop and train the model.
- D. Process the data.

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because every ML project starts by defining the business objective and success criteria.

### Q231
What is the second step in the ML lifecycle for a new custom model?
- A. Define the business objective.
- B. Deploy the model.
- C. Develop and train the model.
- D. Process the data.

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because data is then collected, cleaned and prepared (data processing).

### Q232
What is the third step in the ML lifecycle for a new custom model?
- A. Define the business objective.
- B. Deploy the model.
- C. Develop and train the model.
- D. Process the data.

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because the prepared data is used to develop, train and evaluate the model.

### Q233
What is the fourth step in the ML lifecycle for a new custom model?
- A. Define the business objective.
- B. Deploy the model.
- C. Develop and train the model.
- D. Process the data.

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because the trained model is then deployed (and afterwards monitored).

### Q234
A healthcare company wants to analyze patient data. The data was gathered over the previous year to detect patterns in disease outbreaks. The company needs to create a trend analysis report for each month to present to public health officials. The company must provide insights into patient data from the most recent month of the current year. Which inference method will meet these requirements MOST cost-effectively?
- A. Real-time inference
- B. Batch transform
- C. Serverless inference
- D. Asynchronous inference

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because monthly reports over a set of collected data are periodic offline jobs; batch transform processes them with no endpoint running in between.

### Q235
An AI practitioner notices a large language model (LLM) is generating different responses for the same input across multiple invocations. Which risk of AI does this describe?
- A. Hallucinations
- B. Nondeterminism
- C. Accuracy
- D. Multimodality

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because getting different outputs for identical inputs is nondeterminism, caused by sampling (temperature, Top P and Top K).

### Q236
A company wants to build an AI assistant to provide responses to user queries. The AI assistant must evaluate specific data sources, query external APIs, generate response options, and compare and prioritize response options. Which Amazon Bedrock feature or resource will meet these requirements?
- A. Prompt Management
- B. Response streaming
- C. Knowledge Bases
- D. Agents

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because Bedrock Agents plan and carry out multi-step tasks: they query knowledge bases, call external APIs through action groups, and reason over the results.

### Q237
What does inference refer to in the context of AI?
- A. The process of creating new AI algorithms
- B. The use of a trained model to make predictions or decisions on unseen data
- C. The process of combining multiple AI models into one model
- D. The method of collecting training data for AI systems

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because inference is applying a trained model to new data to produce predictions.

### Q238
A company is building a new generative AI chatbot. The chatbot uses an Amazon Bedrock foundation model (FM) to generate responses. During testing, the company notices that the chatbot is prone to prompt injection attacks. What can the company do to secure the chatbot with the LEAST implementation effort?
- A. Fine-tune the FM to avoid harmful responses.
- B. Use Amazon Bedrock Guardrails content filters and denied topics.
- C. Change the FM to a more secure FM.
- D. Use chain-of-thought prompting to produce secure responses.

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option B is CORRECT because Guardrails are a configuration change; their content filters include a prompt attack category that detects jailbreak and injection attempts, and denied topics block disallowed subjects.

### Q239
A company is exploring Amazon Nova models in Amazon Bedrock. The company needs a multimodal model that supports multiple languages. Which Nova model will meet these requirements MOST cost-effectively?
- A. Nova Lite
- B. Nova Pro
- C. Nova Canvas
- D. Nova Reel

**Answer: A**
**Domain:** Applications of Foundation Models
**Explanation:** Option A is CORRECT because Nova Lite is a low-cost multimodal (text, image and video input) multilingual model. Nova Pro costs more, and Canvas and Reel only generate images and video.

### Q240
A company is using large language models (LLMs) to develop online tutoring applications. The company needs to apply configurable safeguards to the LLMs. These safeguards must ensure that the LLMs follow standard safety rules when creating applications. Which solution will meet these requirements with the LEAST effort?
- A. Amazon Bedrock playgrounds
- B. Amazon SageMaker Clarify
- C. Amazon Bedrock Guardrails
- D. Amazon SageMaker JumpStart

**Answer: C**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option C is CORRECT because Bedrock Guardrails provide configurable, reusable safety policies (content filters, denied topics, word and PII filters) that apply across models and applications.

### Q241
A company has developed an ML model to approve or reject loan applications. The model's decision-making process must be transparent and explainable to comply with regulatory requirements. The company must document the decision-making process for audit purposes. Which solution will meet these requirements?
- A. Amazon Textract
- B. Amazon SageMaker Model Cards
- C. AWS CloudFormation
- D. Amazon Comprehend

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option B is CORRECT because Model Cards document how a model was built, its intended use, evaluation and explainability details in one auditable record.

### Q242
A media streaming platform wants to provide movie recommendations to users based on the users' account history. Which AWS service meets these requirements?
- A. Amazon Polly
- B. Amazon Comprehend
- C. Amazon Transcribe
- D. Amazon Personalize

**Answer: D**
**Domain:** Applications of Foundation Models
**Explanation:** Option D is CORRECT because Amazon Personalize builds recommendation models from user interaction history.

### Q243
A company is using Amazon Bedrock for a generative AI solution. The solution must integrate a service with vector database storage and vector search capabilities. Which AWS service will meet these requirements?
- A. Amazon DynamoDB
- B. Amazon OpenSearch Service
- C. Amazon ElastiCache
- D. Amazon Redshift

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because OpenSearch (including OpenSearch Serverless, the default vector store for Bedrock Knowledge Bases) stores embeddings and runs k-NN vector search.

### Q244
Which scenario represents a practical use case for generative AI?
- A. Using an ML model to forecast product demand
- B. Employing a chatbot to provide human-like responses to customer queries in real time
- C. Using an analytics dashboard to track website traffic and user behavior
- D. Implementing a rule-based recommendation engine to suggest products to customers

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because generative AI creates new content, such as natural, human-like replies. Forecasting is predictive ML, and dashboards and rules aren't AI generation.

### Q245
Which AWS service or feature stores embeddings in a vector database for use with foundation models (FMs) and Retrieval Augmented Generation (RAG)?
- A. Amazon SageMaker Ground Truth
- B. Amazon OpenSearch Service
- C. Amazon Transcribe
- D. Amazon Textract

**Answer: B**
**Domain:** Applications of Foundation Models
**Explanation:** Option B is CORRECT because OpenSearch Service works as a vector database for RAG embeddings.

### Q246
A company wants to build an ML model to detect abnormal patterns in sensor data. The company does not have labeled data for training. Which ML method will meet these requirements?
- A. Linear regression
- B. Classification
- C. Decision tree
- D. Autoencoders

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because autoencoders learn to reconstruct normal data without labels; inputs they reconstruct poorly are flagged as anomalies. The other methods need labeled data.

### Q247
A company wants to assess internet quality in remote areas of the world. The company needs to collect internet speed data and store the data in Amazon RDS. The company will analyze internet speed variation throughout each day. The company wants to create an AI model to predict potential internet disruptions. Which type of data should the company collect for this task?
- A. Tabular data
- B. Text data
- C. Time series data
- D. Audio data

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because speed readings recorded over time, used to analyze daily variation and predict disruptions, are time series data.

### Q248
An AI practitioner is determining the appropriate data type for various use cases. Which data type fits the following use case: "Build a sentiment analysis model for social media posts"?
- A. Text data
- B. Image data
- C. Tabular data
- D. Time series data

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because social media posts are text.

### Q249
An AI practitioner is determining the appropriate data type for various use cases. Which data type fits the following use case: "Train a self-driving car to recognize traffic signs"?
- A. Text data
- B. Image data
- C. Tabular data
- D. Time series data

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because recognizing signs comes from camera images.

### Q250
An AI practitioner is determining the appropriate data type for various use cases. Which data type fits the following use case: "Optimize ad campaigns by using customer demographic data and purchase history"?
- A. Text data
- B. Image data
- C. Tabular data
- D. Time series data

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because customer attributes and purchase records are structured rows and columns.

### Q251
An AI practitioner is determining the appropriate data type for various use cases. Which data type fits the following use case: "Forecast stock prices by using historical price data"?
- A. Text data
- B. Image data
- C. Tabular data
- D. Time series data

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because prices recorded over time form a time series.

### Q252
A company is using Amazon SageMaker to deploy a model that identifies if social media posts contain certain topics. The company needs to show how different input features influence model behavior. Which SageMaker feature meets these requirements?
- A. SageMaker Canvas
- B. SageMaker Clarify
- C. SageMaker Feature Store
- D. SageMaker Ground Truth

**Answer: B**
**Domain:** Guidelines for Responsible AI
**Explanation:** Option B is CORRECT because Clarify computes feature attributions (SHAP values) that show how each input feature affects predictions.

### Q253
A company wants to extract key insights from large policy documents to increase employee efficiency. Which generative AI strategy meets this requirement?
- A. Regression
- B. Clustering
- C. Summarization
- D. Classification

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because summarization condenses long documents into their key points.

### Q254
A company is analyzing financial transaction records. The company categorizes the records as either personal or business. The company inserts the categories into the transaction records. Which data preparation step does this describe?
- A. Data encoding
- B. Data labeling
- C. Data normalization
- D. Data balancing

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because attaching the correct category to each record creates labels for supervised learning.

### Q255
A company is training ML models on datasets. The datasets contain some classes that have more examples than other classes. The company wants to measure how well the model balances detecting and labeling the classes. Which metric should the company use?
- A. Accuracy
- B. Recall
- C. Precision
- D. F1 score

**Answer: D**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option D is CORRECT because the F1 score balances precision and recall and stays meaningful on imbalanced classes, where accuracy can be misleading.

### Q256
A company creates video content. The company wants to use generative AI to generate new creative content and to reduce video creation time. Which solution will meet these requirements in the MOST operationally efficient way?
- A. Use the Amazon Titan Image Generator model on Amazon Bedrock to generate intermediate images. Use video editing software to create videos.
- B. Use the Amazon Nova Canvas model on Amazon Bedrock to generate intermediate images. Use video editing software to create videos.
- C. Use the Amazon Nova Reel model on Amazon Bedrock to generate videos.
- D. Use the Amazon Nova Pro model on Amazon Bedrock to generate videos.

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because Nova Reel generates video directly from text (and image) prompts, with no manual editing step. Nova Pro understands content but doesn't generate video.

### Q257
An online learning company with large volumes of education materials wants to use enterprise search. Which AWS service meets these requirements?
- A. Amazon Comprehend
- B. Amazon Textract
- C. Amazon Kendra
- D. Amazon Personalize

**Answer: C**
**Domain:** Applications of Foundation Models
**Explanation:** Option C is CORRECT because Amazon Kendra is an ML-powered enterprise search service that indexes documents and answers natural-language queries.

### Q258
Which AI term correctly matches the following statement: "Simulates human problem-solving capabilities"?
- A. AI
- B. Deep learning
- C. ML

**Answer: A**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option A is CORRECT because AI is the broadest field: systems that mimic human intelligence and problem solving.

### Q259
Which AI term correctly matches the following statement: "Applies data-driven learning techniques to make predictions"?
- A. AI
- B. Deep learning
- C. ML

**Answer: C**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option C is CORRECT because machine learning learns patterns from data to make predictions.

### Q260
Which AI term correctly matches the following statement: "Focuses on processing data through intricate neural networks"?
- A. AI
- B. Deep learning
- C. ML

**Answer: B**
**Domain:** Fundamentals of AI and ML
**Explanation:** Option B is CORRECT because deep learning is the subset of ML that uses multi-layer neural networks.
