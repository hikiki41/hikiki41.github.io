// Edit this file to update your portfolio. Keep quotation marks and commas.
// Photo: place assets/kiki.jpg in the folder and set photo to "assets/kiki.jpg".
window.PORTFOLIO = {
  "name": "Siyi Li",
  "email": "adkiki41@gmail.com",
  "intro": "I'm an Applied Analytics graduate student at USC with a background in Economics and Business from UW.",
  "homeParagraph": "",
  "aboutParagraph": "My name is Siyi Li, but I go by Kiki. I'm pursuing an M.S. in Applied Analytics at USC Viterbi after earning a B.A. in Economics with a minor in Business from the University of Washington. I love spending time with my Chihuahua, Laifu, and my Abyssinian cat, Louis. I also enjoy trying different sports, traveling, gaming, creating content, and exploring new restaurants.",
  "photo": "assets/kiki.jpg",
  "interests": [
    "Data Analyst",
    "Data Scientist",
    "Business Analyst",
    "Machine Learning Engineer",
    "AI",
    "Social Media Analyst",
    "Software Development Engineer"
  ],
  "hobbies": [
    "Animals",
    "Gaming",
    "Food & Dining",
    "Traveling",
    "Content Creation",
    "Climbing",
    "Hiking",
    "Swimming",
    "Tennis",
    "Badminton"
    
  ],
  "education": [
    {
      "school": "University of Southern California",
      "program": "M.S. Applied Analytics",
      "note": "Viterbi School of Engineering"
    },
    {
      "school": "University of Washington",
      "program": "B.A. Economics",
      "note": "Minor in Business"
    }
  ],
  "links": {
    "github": "https://github.com/hikiki41",
    "linkedin": "https://www.linkedin.com/in/siyi-li-kiki1/"
  },
  "projects": [
    {
      "id": "air-quality",
      "title": "Beijing Multi-Site Air Quality Analysis",
      "type": "Academic project · Statistical Analysis Lead",
      "status": "coursework",
      "icon": "cloud",
      "color": "mint",
      "description": "Investigated PM2.5 patterns across weather, time and monitoring stations; built the statistical analysis section of a Tableau dashboard.",
      "tags": [
        "Python",
        "pandas",
        "NumPy",
        "SciPy",
        "statsmodels",
        "Tableau",
        "Jupyter Notebook",
        "Data Validation",
        "Data Aggregation",
        "Pearson Correlation",
        "Hypothesis Testing",
        "Welch's t-test",
        "Paired t-test",
        "ANOVA",
        "Welch ANOVA",
        "Friedman Test",
        "Kendall's W",
        "Bonferroni Correction",
        "OLS Regression",
        "HAC Standard Errors",
        "Nonparametric Testing",
        "Robustness Analysis",
        "Data Visualization"
      ],
      "detail": "As the statistical analysis lead in a four-person academic team, I investigated eight relationships between PM2.5 and weather, season, time, and monitoring location. I independently developed the statistical report, code appendix, and my section of the Tableau dashboard.",
      "contributions": [
        "Loaded and combined monitoring-station CSV files in Python, constructed time variables and wind bins, validated completeness and duplicate station-hours, and applied the team's preprocessing conventions.",
        "Used Pearson correlations, Welch's two-sample t-tests, one-way ANOVA, paired t-tests, and Friedman tests to evaluate weather, seasonal, month-to-month, and station-level relationships.",
        "Performed stratified correlation analysis across stations and seasons, applying Bonferroni correction to account for multiple comparisons.",
        "Tested assumptions with Levene and Shapiro–Wilk tests; conducted Welch ANOVA, Kruskal–Wallis, and Wilcoxon signed-rank sensitivity checks.",
        "Compared hourly and daily associations and fitted univariate OLS models with HAC standard errors to examine temporal dependence and robustness.",
        "Created the statistical analysis dashboard section in Tableau, prepared visual findings and a code appendix, and communicated limitations, effect sizes, and non-causal interpretations."
      ],
      "url": "",
      "reference": "",
      "referenceUrl": ""
    },
    {
      "id": "forecasting",
      "title": "Telecom Revenue Forecasting",
      "type": "Internship · Data Analytics",
      "status": "experience",
      "icon": "chart",
      "color": "peach",
      "description": "Developed and evaluated time-series and machine-learning models for business revenue forecasting.",
      "tags": [
        "Python",
        "pandas",
        "statsmodels",
        "SARIMA",
        "XGBoost",
        "LSTM",
        "Time-Series Forecasting",
        "Data Cleaning",
        "Data Integration",
        "Outlier Detection",
        "Residual Analysis",
        "Statistical Testing",
        "MAPE",
        "Model Evaluation",
        "Data Visualization",
        "Business Analysis",
        "PowerPoint"
      ],
      "detail": "During a data analytics internship, I worked on a revenue forecasting initiative to understand revenue patterns and evaluate alternative forecasting approaches.",
      "contributions": [
        "Integrated historical revenue, traffic usage, and active-user metrics into an analytical dataset; cleaned missing and anomalous entries and checked data consistency.",
        "Used statistical diagnostics, visualizations, and residual analysis to identify unusual observations and validate them against business context.",
        "Built and compared SARIMA, XGBoost, and LSTM forecasting approaches; evaluated performance against a baseline using MAPE.",
        "Investigated patterns associated with seasonality and customer behavior and translated results into presentation reports and recommendations."
      ],
      "url": "",
      "reference": "",
      "referenceUrl": ""
    },
    {
      "id": "healthcare",
      "title": "AI & Healthcare Sentiment Analysis",
      "type": "Internship · Research",
      "status": "experience",
      "icon": "spark",
      "color": "lilac",
      "description": "Researched healthcare AI application scenarios and analyzed public attitudes through text analytics.",
      "tags": [
        "Python",
        "pandas",
        "scikit-learn",
        "TextBlob",
        "SnowNLP",
        "Matplotlib",
        "WordCloud",
        "VS Code",
        "Web Data Collection",
        "Data Cleaning",
        "Text Classification",
        "NLP",
        "Sentiment Analysis",
        "Market Research",
        "Ethics & Data Security",
        "Data Visualization"
      ],
      "detail": "I investigated AI applications in healthcare, focusing on their commercial potential, public attitudes, ethical considerations, and data security.",
      "contributions": [
        "Researched use cases such as disease prediction, teleconsultation, medical image recognition, and their commercial and ethical implications.",
        "Developed Python data-collection scripts to gather relevant public-attitude keywords from research sources; cleaned and organized the text data.",
        "Used pandas and scikit-learn for preprocessing and classification; applied TextBlob and SnowNLP for sentiment analysis.",
        "Visualized sentiment distributions, keywords, and sector comparisons using Matplotlib and WordCloud.",
        "Compared development potential and policy sensitivity across healthcare AI application areas."
      ],
      "url": "",
      "reference": "",
      "referenceUrl": ""
    },
    {
      "id": "risk",
      "title": "NEV Market & Overseas Expansion Risk Analysis",
      "type": "Internship · Research",
      "status": "experience",
      "icon": "globe",
      "color": "blue",
      "description": "Evaluated overseas market expansion risks and presented strategic insights through risk models and dashboards.",
      "tags": [
        "Python",
        "pandas",
        "scikit-learn",
        "Matplotlib",
        "Seaborn",
        "Power BI",
        "Market Research",
        "Data Collection",
        "Risk Modeling",
        "Risk Scoring",
        "Sensitivity Analysis",
        "Scenario Analysis",
        "Heatmaps",
        "Trend Analysis",
        "Data Visualization",
        "Business Intelligence"
      ],
      "detail": "I participated in a market research project examining international expansion by new energy vehicle manufacturers and the geopolitical and commercial risks affecting different strategies.",
      "contributions": [
        "Collected relevant market, trade, tariff, and policy information from research and public-data sources.",
        "Combined and processed data with pandas and developed Python-based risk assessment and scoring models using scikit-learn.",
        "Visualized regional risk exposure, trends, and export feasibility with Matplotlib and Seaborn.",
        "Performed sensitivity analysis under alternative policy scenarios to assess the stability of strategic options.",
        "Developed Power BI dashboards to communicate risk exposure and compare localization alternatives."
      ],
      "url": "",
      "reference": "",
      "referenceUrl": ""
    },
    {
      "id": "social-operations",
      "title": "Social Media Campaign Analytics",
      "type": "Internship · Social Media Operations",
      "status": "experience",
      "icon": "chart",
      "color": "pink",
      "description": "Used audience insights and content-performance analysis to support digital promotion.",
      "tags": [
        "Audience Segmentation",
        "Social Media Analytics",
        "Content Analytics",
        "Engagement Analysis",
        "Content Strategy",
        "Competitive Research",
        "Video Production",
        "Performance Reporting"
      ],
      "detail": "I supported the promotion of an animated web series across short-form video and social media platforms, using back-end performance data to inform content decisions.",
      "contributions": [
        "Analyzed audience segments and engagement patterns to identify high-performing content and target audiences.",
        "Applied these insights to guide short-form video production, highlight selection, compilation, and commentary formats.",
        "Contributed to account operations across Douyin, TikTok, and Xiaohongshu and refined promotional strategies."
      ],
      "url": "",
      "reference": "",
      "referenceUrl": ""
    },
    {
      "id": "reddit",
      "title": "Reddit Comment Monitoring Prototype",
      "type": "Academic project · Software Development",
      "status": "coursework",
      "icon": "game",
      "color": "lilac",
      "description": "Built a Python prototype for monitoring and identifying encouraging language in online discussions.",
      "tags": [
        "Python",
        "PRAW",
        "Reddit API",
        "Comment Monitoring",
        "Keyword Matching",
        "Automation",
        "Text Processing",
        "Software Development",
        "Privacy & AI Ethics"
      ],
      "detail": "I developed a Python-based Reddit prototype for monitoring comments and identifying supportive language, while examining the ethical implications of automation.",
      "contributions": [
        "Used PRAW to access and monitor comment streams, process text, and identify encouraging expressions through keyword matching.",
        "Designed structured retrieval and classification workflows and explored potential improvements using NLP.",
        "Evaluated risks including privacy, authenticity, and bias; proposed local data processing and more diverse keyword coverage."
      ],
      "url": "",
      "reference": "",
      "referenceUrl": ""
    },
    {
      "id": "pet-social",
      "title": "Pet Social Media & Personal Brand",
      "type": "Personal project · Content Analytics",
      "status": "personal",
      "icon": "paw",
      "color": "pink",
      "description": "Operate pet-focused social media accounts and use performance insights to guide content strategy.",
      "tags": [
        "Social Media Analytics",
        "Audience Research",
        "Competitive Analysis",
        "Content Strategy",
        "Engagement Analysis",
        "Content Planning",
        "Cross-Platform Operations",
        "Video Content Creation"
      ],
      "detail": "I manage my own pet-focused social media presence featuring Laifu and Louis across multiple platforms, combining creative content production with audience research.",
      "contributions": [
        "Plan, produce, and publish short-form pet content across social platforms.",
        "Research competitor accounts, compare content themes and audience engagement, and identify patterns in high-performing content.",
        "Use performance observations to refine content themes, publishing schedules, and creative formats."
      ],
      "url": "",
      "reference": "",
      "referenceUrl": ""
    },
    {
      "id": "marketing",
      "title": "Seasonal Beauty Campaign Research",
      "type": "Internship · Marketing",
      "status": "experience",
      "icon": "spark",
      "color": "peach",
      "description": "Supported localized digital marketing and competitive research for a seasonal beauty campaign.",
      "tags": [
        "Marketing Analytics",
        "Competitive Analysis",
        "Consumer Research",
        "Content Localization",
        "Social Media Strategy",
        "Engagement Analysis",
        "Data Visualization",
        "Copywriting"
      ],
      "detail": "I supported a seasonal beauty marketing campaign through content localization, competitor research, and social media strategy development.",
      "contributions": [
        "Translated and localized promotional video content and drafted platform-specific social media copy.",
        "Reviewed consumer feedback and competitor marketing approaches to identify positioning opportunities.",
        "Visualized research findings and contributed to gifting-focused campaign messaging and engagement strategy."
      ],
      "url": "",
      "reference": "",
      "referenceUrl": ""
    }
  ],
  "pets": [
    {
      "name": "Laifu",
      "role": "Chief Happiness Officer"
    },
    {
      "name": "Louis",
      "role": "Chief Curiosity Officer"
    }
  ]
};
