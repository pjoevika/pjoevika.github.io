/* Personal website content. All text and links can be edited here.
   Real photos and charts live in images/; CVs in cv/.
   Add a project with a unique slug; its case-study page is created automatically.
   This is a first editorial draft based on Vika's CV, previous portfolio, and project report.
   Fill in more project details only after checking the original work. */
window.SITE = {
  settings: { showPlaceholders: false },
  person: {
    first: "Vika",
    rest: "Permata Joe",
    line: "I’m curious about people, places and the patterns in both.",
    intro: "I grew up in Gresik, Indonesia, and study Statistics and Psychology in Toronto. I want to understand how everyday routines shape our health. That’s how I ended up riding the subway with an air quality sensor in my backpack.",
    brief: "I’m Vika, a final-year Statistics and Psychology student at the University of Toronto. I grew up in Gresik, Indonesia. I’ve measured air pollution on my commute, studied how personality traits overlap and tracked how applicants move from registration to payment at youth summits. For graduate study, I’m drawn to biostatistics, behavioural data science and AI for sustainable societies. Outside class, I’ve hosted an international summit, run a half marathon and collected postcards that I write to myself.",
    location: "",
    portrait: "images/personal-toronto.jpg",
    portraitAlt: "Vika smiling by the Toronto waterfront"
  },
  contact: {
    email: "pjoevika@gmail.com",
    links: [{label:"LinkedIn",url:"https://linkedin.com/in/vika-permata-joe"},{label:"GitHub",url:"https://github.com/pjoevika"}]
  },
  cvs: [
    {title:"Academic CV",use:"Graduate study and scholarships · Two pages",file:"cv/vika-permata-joe-academic-cv.pdf"},
    {title:"Professional CV",use:"Jobs and internships · Two pages",file:"cv/Vika-Joe-Professional-CV.pdf"},

  ],
  skills: [
    {group:"Programming and tools",items:["R","Python","Excel","Tableau","ggplot2","Quarto"]},
    {group:"Statistical methods",items:["Regression modelling","Multivariate analysis","Spatial statistics","Statistical inference","Predictive modelling","Exploratory data analysis"]},
    {group:"Research",items:["Quantitative research","Research design","Data collection","Data validation","Literature review"]},
    {group:"Design and communication",items:["Data visualization","Dashboard development","Research communication","Digital content and storytelling"]}
  ],
  sides: [
    {id:"analytical",name:"Analytical",title:"The analytical side",fields:"Statistics, mathematics and data science",text:"I wanted to know how much of my commute a downtown air monitor could capture. So I carried my own sensor for 20 sessions and compared the readings hour by hour.",link:{label:"See what I measured",to:"case-mapping-air-pollution"}},
    {id:"curious",name:"Curious",title:"The curious mind",fields:"Psychology, human behaviour and research",text:"In psychology class, one word stuck with me. If the Big Five traits are “uncorrelated”, why do some answers seem to describe more than one trait? I looked at 145,388 responses.",link:{label:"Explore the Big Five",to:"case-personality-facets"}},
    {id:"creative",name:"Creative",title:"The creative side",fields:"Visualization, design and communication",text:"When I changed the dates on our Ontario chart, a rising trend turned into a decline. We gave readers the same choice in our dashboard so they could see how much the time frame matters.",link:{label:"Explore the Ontario dashboard",to:"case-social-assistance"}},
    {id:"human",name:"Human",title:"The human side",fields:"Volunteering, community and collaboration",text:"In Toronto, I’ve introduced students to Javanese script. In South Korea, I was the person welcoming international participants at the airport and later taking the mic on stage.",link:{label:"Behind the scenes in Korea",to:"summit"}},
  ],
  categories: [
    {id:"data-science",name:"Data Science & Statistics"},
    {id:"psychology",name:"Psychology & Research"},
    {id:"visualization",name:"Data Visualization"},
    {id:"technology",name:"Technology & Digital Research"},
    {id:"creative",name:"Creative Work"},
    {id:"community",name:"Leadership & Community Engagement"}
  ],
  projects: [
    {
      slug:"mapping-air-pollution",featured:true, title:"Mapping the air we breathe",
      summary:"Across 20 sessions, my average PM2.5 exposure was 3.4 times the downtown reference station’s average over the same periods.",
      categories:["data-science","visualization"],sides:["analytical","curious","human"],year:"2026",role:"Spatial Statistics course project",tools:["R","Quarto","AirBeam","IDW","Kriging","GAM","Bayesian SPDE"],
      image:"images/airbeam-backpack.jpg",imageAlt:"Portable AirBeam sensor carried in a backpack pocket during personal monitoring",imageMode:"photo",coverLabel:"54,196 measurements · 20 sessions",
      links:[
        {label:"View project on GitHub",url:"https://github.com/pjoevika/urban-air-pollution-analysis"},
        {label:"Browse the R scripts",url:"https://github.com/pjoevika/urban-air-pollution-analysis/tree/main/scripts"},
        {label:"Read the technical report",url:"https://github.com/pjoevika/urban-air-pollution-analysis/blob/main/report/portfolio-report.md"}
      ],
      story:[
        {heading:"The question",text:"How does fine particulate matter exposure vary as we move through everyday urban environments, and how accurately can concentrations be predicted across a university campus?"},
        {heading:"Collecting my own data",text:"Rather than starting with a ready-made dataset, I carried an AirBeam sensor through Toronto. After preprocessing, I retained 54,196 valid observations from 20 sessions over 11 sampling days, representing approximately 25.8 hours of monitoring. This is one of my favourite projects because I experienced the research process from field observation through to modelling.",image:"images/underground-station.jpg",caption:"An enclosed subway station approach documented during the fieldwork. The photograph illustrates the environment rather than a confirmed individual recording event."},
        {heading:"From observations to predictions",text:"I explored exposure patterns across different environments, then compared spatial and spatial-temporal prediction methods using blocked cross-validation. The analyses included inverse distance weighting (IDW), ordinary kriging, generalized additive models (GAMs), and a Bayesian SPDE model."},
        {heading:"What I found",text:["Across 43 matched session-hours, my time-weighted mean was 18.74 µg/m³, compared with 5.48 µg/m³ at the Toronto Downtown station. That 3.4-fold difference describes my sampled activities and times. Elevated concentrations were observed in residential and underground transit environments, while classified outdoor and campus environments generally had lower typical levels.","For outdoor personal prediction, IDW achieved the lowest spatial-block validation RMSE (2.29 µg/m³). For campus prediction, an ambient complete-case GAM with supplementary reference-station data achieved a pooled temporal-block RMSE of 4.99 µg/m³ and was selected for final predictions." ]},
        {heading:"What the results can and cannot tell us",text:"The project demonstrates how activity, location and time matter for exposure assessment. Sampling was purposive and uneven across environments, so it cannot establish causal effects or generalize to all people or locations. Model refinement used the same validation folds, so the campus comparison is exploratory rather than an independent confirmation."}
      ]
    },
    {
      slug:"social-assistance",featured:true,title:"The Changing Face of Social Assistance",
      summary:"Combined cases per 1,000 residents rose in 13 of 15 Ontario metropolitan areas from 2005 to 2025. From 2019 to 2021, rates fell in all 15.",
      categories:["visualization","data-science"],sides:["analytical","creative","human"],year:"2026",role:"Collaborative Data Visualization course project",tools:["R","Tableau","Data integration"],
      image:"images/ontario.jpg",imageMode:"contain",imageAlt:"Tableau dashboard overview for 2005–2025 showing an increase in 13 of 15 metropolitan areas",coverLabel:"15 CMAs · 2005–2025",coverTheme:"social",
      links:[{label:"Open the interactive Tableau dashboard",url:"https://public.tableau.com/app/profile/annie.qiu3389/viz/TheChangingFaceofSocialAssistance/FinalDashboard"}],
      story:[
        {heading:"The question",text:"How did Ontario Works and Ontario Disability Support Program cases change across Ontario census metropolitan areas, and how can we make these patterns easier to explore?"},
        {heading:"The data and approach",text:"Our team integrated administrative case counts and Statistics Canada population data for 15 census metropolitan areas from 2005 to 2025. We used annual averages of quarterly cases and per-capita rates to make comparisons across regions and time more meaningful."},
        {heading:"Designing for exploration",text:"We co-developed an interactive Tableau dashboard for policy analysis, with regional rankings, a map, temporal trends, and controls for programme and period. The intent was to make comparisons accessible without hiding the underlying variation."},
        {heading:"My contribution",text:"I proposed studying social assistance based on my earlier analysis. After recording feedback on our pitch, I suggested narrowing our focus to one dataset. I combined quarterly cases with population estimates and helped develop the dashboard with my team. In our demo, I introduced the policy question and walked through the top of the dashboard."},
        {heading:"What changed",text:"Guelph and Peterborough were the only two areas with lower combined rates in 2025 than in 2005. A shorter comparison tells a different story. From 2019 to 2021, rates fell in all 15 areas. That’s why we let readers choose the years."},
        {heading:"Reading the rates",text:"We averaged the four quarterly case counts for each year and divided by the population in that area, then multiplied by 1,000. A case can include multiple people, so the rate measures caseload relative to population. It cannot tell us the percentage of residents receiving support."}
      ]
    },
    {
      slug:"life-expectancy",featured:true,title:"What shapes global life expectancy?",
      summary:"Across 105 countries, the model with interactions and a curved relationship for adult mortality had the lowest prediction error of the three we compared.",
      categories:["data-science"],sides:["analytical","curious","human"],year:"2025",role:"Collaborative Regression Analysis project — with Kit Mak",tools:["R","Multiple linear regression","VIF","Backward AIC selection","Polynomial and interaction terms","PRESS","Model diagnostics"],
      image:"images/life-expectancy-model-comparison.png",imageAlt:"Comparison of adjusted R squared and leave-one-row-out prediction error for the three regression models",imageMode:"contain",coverLabel:"Adjusted R² = 0.9218",
      links:[
        {label:"View project on GitHub",url:"https://github.com/pjoevika/global-life-expectancy-analysis"},
        {label:"View the R Markdown analysis",url:"https://github.com/pjoevika/global-life-expectancy-analysis/blob/main/scripts/life-expectancy-regression.Rmd"},
        {label:"Read the technical report",url:"https://github.com/pjoevika/global-life-expectancy-analysis/blob/main/report/portfolio-report.md"},
        {label:"Read the original course report (PDF)",url:"https://github.com/pjoevika/global-life-expectancy-analysis/blob/main/report/life-expectancy-report.pdf"}
      ],
      story:[
        {heading:"The question",text:"What health and socioeconomic factors are associated with differences in life expectancy across countries, and how can regression models capture those relationships?"},
        {heading:"The data",text:"My teammate and I analysed country-year observations from 2000 to 2015 in a WHO life expectancy dataset. Of the 2,938 original observations across 193 country names, 1,107 observations from 105 countries remained after our filtering rules."},
        {heading:"My contribution",text:"Alongside shared data cleaning and report writing, I was responsible for the main regression modelling workflow: checking LINE assumptions, performing backward elimination, introducing interaction and polynomial terms, selecting models, and conducting final diagnostics and validation. My teammate contributed to exploratory analysis, multicollinearity screening and interpretation."},
        {heading:"Building a better model",text:"We used VIF to screen collinear predictors, applied log transformations to skewed variables, and compared main-effects, interaction, and polynomial-interaction models. The final ordinary least squares model retained a quadratic term for adult mortality and interactions between alcohol and childhood thinness, and adult mortality and log-transformed HIV/AIDS."},
        {heading:"What we found",text:"The polynomial-interaction model achieved R² = 0.9227 and adjusted R² = 0.9218, with the lowest AIC, BIC and PRESS among the three specifications. Its leave-one-row-out PRESS per observation was 6.82 years². Income composition, adult mortality and other health indicators were associated with life expectancy; these relationships are not causal estimates.",image:"images/life-expectancy-final-diagnostics.png",caption:"Original final-model residual diagnostics from the submitted report."},
        {heading:"What I learned",text:"A high R² is only one part of model assessment. Missingness and filtering can affect representativeness, while repeated country-year observations and remaining residual deviations complicate inference. PRESS measures leave-one-row-out error for the selected model, not independently validated accuracy for new countries or future years."}
      ]
    },
    {
      slug:"mindful-ai",featured:false,title:"Eco-Digital Literacy: Mindful AI",
      summary:"I wrote most of our team’s proposal for a toolkit to help young people consider the environmental costs of everyday AI use.",
      categories:["technology","community","creative"],sides:["curious","creative","human"],year:"2026",role:"ASEAN+–EU Summer School — online participant and team collaborator",tools:["Interdisciplinary research","Digital literacy","Collaborative design"],
      image:"images/mindful-ai-gap.png",imageAlt:"Original team slide about the environmental dimension of AI literacy",imageMode:"contain",coverLabel:"Responsible technology · Sustainability",
      links:[],
      story:[
        {heading:"The gap",text:"AI literacy often focuses on effective use, privacy, misinformation and ethics. Our team wanted to bring more attention to AI’s physical infrastructure and its environmental footprint."},
        {heading:"The toolkit concept",text:"During the ASEAN+–EU Digital Literacy Summer School, I collaborated with an international team to develop a youth-oriented Eco-Digital Literacy toolkit. The concept encourages young people to understand how AI works beyond the screen, recognize its resource footprint, and adopt more conscious usage habits.",image:"images/mindful-ai-framework.png",caption:"Original team presentation of the toolkit's framework."},
        {heading:"What I took from it",text:"This experience brought together technology, communication, environmental awareness, and cross-cultural collaboration. It was a proposal developed in the programme, not a claim of a deployed or evaluated intervention."}
      ]
    },
    {
      slug:"personality-facets",featured:true,title:"How distinct are the Big Five?",
      summary:"Of 30 personality facets, 28 aligned most closely with the expected trait. Yet 13 also showed substantial overlap across traits.",
      categories:["data-science","psychology"],sides:["analytical","curious"],year:"2026",role:"Individual project in Multivariate Analysis",tools:["R","R Markdown","ggplot2","PCA","EFA","CCA"],
      image:"images/big-five-factor-loadings.png",imageAlt:"Exploratory factor analysis loadings for the Big Five personality facets",imageMode:"contain",coverLabel:"30 facets, five traits",coverTheme:"psychology",
      links:[
        {label:"View project on GitHub",url:"https://github.com/pjoevika/big-five-personality-analysis"},
        {label:"Read the technical summary",url:"https://github.com/pjoevika/big-five-personality-analysis/blob/main/big-five-main-folders/report/portfolio-report.md"},
        {label:"Read the research report (PDF)",url:"https://github.com/pjoevika/big-five-personality-analysis/blob/main/big-five-main-folders/report/personality-structure-report.pdf"},
        {label:"View the R Markdown analysis",url:"https://github.com/pjoevika/big-five-personality-analysis/blob/main/big-five-main-folders/scripts/personality-analysis.Rmd"},
        {label:"Explore the technical appendix (PDF)",url:"https://github.com/pjoevika/big-five-personality-analysis/blob/main/big-five-main-folders/report/technical-appendix.pdf"}
      ],
      story:[
        {heading:"A question from psychology class",text:"In an introductory psychology lecture, I heard the Big Five described as uncorrelated. I kept coming back to that word. If psychologists can distinguish one trait from another, how often do those traits still show up together in people’s answers?"},
        {heading:"Looking beyond five scores",text:"I analysed 30 facets from the IPIP-NEO-300 personality questionnaire, six for each of the Big Five. I used principal component analysis to see how much information five dimensions could capture. Together, the first five components accounted for 66.63% of the variation in the standardized scores."},
        {heading:"Where the traits overlap",text:["Take assertiveness. In the questionnaire it belongs to Extraversion. In my exploratory factor analysis, it also showed a negative association with Agreeableness and a positive one with Conscientiousness.","When I allowed the factors to correlate, 28 of the 30 facets had their strongest loading on the expected trait. Yet 13 had substantial loadings on at least two factors. A facet could fit its assigned trait well and still tell us something about another one."],image:"images/big-five-factor-loadings.png",caption:"Each row is a facet. Look for assertiveness (E3) in the right panel. Blue indicates a positive loading and red a negative one. The oblimin rotation allows the factors to correlate."},
        {heading:"Would the pattern hold up?",text:["I used canonical correlation analysis to study how interpersonal characteristics relate to emotional adjustment and self-regulation. I estimated the relationships using 101,771 responses, then applied the same weights to 43,617 people I had set aside.","The strongest correlation was 0.8410 in the first group and 0.8416 in the second. All three leading associations held up closely within this sample. The volunteers were mostly young and based in the US, so I’d want to see how the patterns compare in other populations."],image:"images/big-five-validation.png",caption:"The first three pairs of scores showed similar correlations when I kept the original weights and when I estimated new weights in the second group."}
      ]
    },
    {
      slug:"covid-ontario",title:"COVID-19 trends across Ontario",
      summary:"Statistical exploration of case-status data across four Ontario Public Health Units in 2022.",
      categories:["data-science","visualization"],sides:["analytical","creative"],year:"",role:"Introduction to Data Science course project",tools:["R","EDA","Hypothesis testing","Confidence intervals","Data visualization"],
      image:"images/covid-active-cases.png",imageAlt:"Original line chart of active COVID-19 cases across selected Ontario public health units",imageMode:"contain",coverLabel:"33,082 observations",links:[],
      story:[
        {heading:"The data",text:"I analysed 33,082 observations of COVID-19 case-status data from the Ontario Data Catalogue, covering four Public Health Units between March and December 2022."},
        {heading:"The analysis",text:"I explored active, resolved and death counts over time using descriptive analysis, visualization, one-sample tests and confidence intervals.",image:"images/covid-resolved-cases.png",caption:"Original visualization of resolved cases over time."},
        {heading:"Patterns observed",text:"Active cases fluctuated, resolved case counts generally increased, and death counts were comparatively stable in the selected units over the period. These are descriptive findings from the course dataset, not forecasts or causal conclusions.",image:"images/covid-deaths.png",caption:"Original visualization of recorded death counts."}
      ]
    },
    {
      slug:"parental-encouragement",title:"Parental encouragement and children's fear",
      summary:"A developmental psychology research project that combines correlational analysis and science communication.",
      categories:["psychology","data-science","creative"],sides:["analytical","curious","creative"],year:"",role:"Developmental Psychology course project",tools:["R","Correlation analysis","Research communication"],
      image:"images/developmental-psychology.png",imageAlt:"Original scatter plot and trend line from the parental encouragement and fear analysis",imageMode:"contain",coverLabel:"Research + video podcast",links:[{label:"Watch the research podcast",url:"https://drive.google.com/file/d/1uMZ74DSuGU69IiAXMfT9mMNCwEVqawW4/view?usp=sharing"}],
      story:[
        {heading:"The question",text:"Does encouraging children to approach unfamiliar situations relate to how fearful they are? I examined questionnaire data from Canadian parents of children aged one to four."},
        {heading:"What the analysis showed",text:"The correlation between parental encouragement and children's fear was close to zero and statistically non-significant. The data did not provide clear evidence of a relationship in this sample. Other aspects of parenting, temperament and experience may warrant further study."},
        {heading:"Communicating the research",text:"The project also involved translating the findings into a video podcast for a non-expert audience."}
      ]
    },
    {
      slug:"emotion-blindness",title:"Visual experience and emotional expression",
      summary:"People born blind can produce many spontaneous facial expressions. Visual experience may influence how readily others recognise posed expressions.",
      categories:["psychology"],sides:["curious","human"],year:"2026",role:"Psychology of Emotion term paper",tools:["Literature review","Critical synthesis","Research writing"],
      image:"",coverLabel:"Emotion · Visual experience",coverTheme:"psychology",links:[],
      story:[
        {heading:"The research question",text:"Is visual experience necessary for emotional facial expressions, and how might blindness shape the way people express emotion?"},
        {heading:"The argument",text:"The paper explored evidence suggesting that visual experience is not necessary for many spontaneous expressions, while potentially influencing the recognizability of voluntarily produced expressions and adaptation to social context."}
      ]
    },
    {
      slug:"university-web-research",title:"How universities tell their stories",
      summary:"I documented over 80 issues across 100+ webpages and presented recommendations on accuracy, consistency and accessibility.",
      categories:["technology","creative"],sides:["analytical","creative"],year:"2025–2026",role:"Web Content Assistant, University of Toronto Scarborough",tools:["Comparative research","Content audit","Accessibility evaluation","Information verification"],
      image:"",coverLabel:"10 universities · 100+ webpages",coverTheme:"technology",links:[],
      story:[
        {heading:"The context",text:"As a Web Content Assistant, I compared the About Us pages of 10 universities to identify communication practices and improvement opportunities."},
        {heading:"The work",text:"I systematically assessed content structure, messaging, imagery, accessibility and information presentation. Across the broader quality audit, I reviewed over 100 webpages and documented more than 80 issues."},
        {heading:"The outcome",text:"I synthesized findings into recommendations and presented them to institutional stakeholders. To respect workplace confidentiality, this portfolio summarizes the approach without sharing internal audit records."}
      ]
    },
    {
      slug:"hr-analytics",title:"HR analytics dashboard",
      summary:"A guided Tableau learning project exploring workforce demographics, attrition, and job satisfaction.",
      categories:["visualization","data-science"],sides:["analytical","creative"],year:"",role:"Guided tutorial / independent learning",tools:["Tableau","Dashboard development"],
      image:"images/hr-dashboard.png",imageAlt:"Original Tableau HR analytics learning dashboard",imageMode:"contain",coverLabel:"Guided learning project",links:[],
      story:[
        {heading:"The exercise",text:"I followed a guided Tableau tutorial to create an interactive dashboard exploring workforce characteristics and employee attrition. The dashboard dataset contains 1,470 employees and 237 recorded attritions."},
        {heading:"What I practised",text:"The project was an opportunity to practise dashboard layout, visual encodings, and communicating key metrics. It is presented as a learning exercise, not an independent original business analysis."}
      ]
    },
    {
      slug:"digital-marketing",title:"Digital marketing analytics",
      summary:"I checked weekly results across four international accounts and reviewed Instagram ads alongside registrations and payments.",
      categories:["technology","visualization"],sides:["analytical","creative"],year:"2024–2025",role:"Digital Marketing Analyst, Youth Break the Boundaries",tools:["Data validation","Performance reporting","Audience analytics"],
      image:"",coverLabel:"4 international accounts",coverTheme:"technology",links:[],
      story:[
        {heading:"The work",text:"I analysed performance data across four international social media accounts, tracked engagement, reach and audience growth, and prepared weekly reports."},
        {heading:"My approach",text:"I reviewed Instagram ad performance alongside registration and payment data. I checked inconsistent figures before reporting and discussed audience trends with the team. Reach, registrations and payments measure different stages, so an increase in reach alone could not establish how many people paid. Internal performance records are not published here."}
      ]
    },
    {
      slug:"seagems",title:"Creating with the Nyamuk Island community",
      summary:"Over 60 participants learned to make sustainable jewellery as local souvenirs. I helped plan the workshop and develop the packaging.",
      categories:["community","creative"],sides:["human","creative"],year:"2025",role:"Work Plan Coordinator, Creative Economy Division, YATC",tools:["Programme planning","Budgeting","Branding","Community engagement"],
      image:"images/seagems-workshop.png",imageAlt:"Participants working together during the SeaGems Nyamuk programme",imageMode:"photo",coverLabel:"SeaGems Nyamuk · 60+ participants",links:[],
      story:[
        {heading:"The programme",text:"I volunteered with Yayasan Andre Tjipta Cendekia on Nyamuk Island, Indonesia. Our SeaGems Nyamuk programme involved more than 60 participants learning sustainable jewellery production for local souvenirs."},
        {heading:"My contribution",text:"As Work Plan Coordinator in the Creative Economy Division, I helped develop programme plans, budgets and implementation strategies and contributed to branding and packaging materials."},
        {heading:"Beyond the classroom",text:"Community work is something I genuinely enjoy. It gives me the chance to learn directly from people and see how ideas become something practical."}
      ]
    },
    {
      slug:"idnsa-marketing",title:"Building a student community through storytelling",
      summary:"I led a team of three. Over eight months, Instagram engagement rose 15% and our follower count grew 10%.",
      categories:["creative","community"],sides:["creative","human"],year:"2024–2026",role:"Social Media Associate, then Head of Marketing, IDNSA at UTSC",tools:["Content strategy","Video editing","Team leadership","Digital communication"],
      image:"images/idnsa-event.png",imageAlt:"Indonesian Student Association event team and cultural attire",imageMode:"photo",coverLabel:"Student leadership · Creative work",links:[],
      story:[
        {heading:"The experience",text:"I joined the Indonesian Student Association at UTSC as a Social Media Associate, creating event recap videos, promotional reels and live event coverage. I later became Head of Marketing, leading a team of two social media associates and a designer."},
        {heading:"What I did",text:"I coordinated content schedules and communication initiatives. During the eight-month leadership term, the team's Instagram engagement increased by 15% and follower count by 10%."}
      ]
    }
  ],
  about: {
    title:"Curiosity is where it all starts.",
    story:[
      "I grew up in Gresik, East Java, and moved to Toronto to study two subjects I kept coming back to. In psychology, I could ask why people behave the way they do. In statistics, I could test how much a set of observations actually tells me about them.",
      "On the Toronto subway, I watched the readings on my air quality sensor climb. Later, I matched my measurements to a downtown monitoring station. Over the same periods, my average exposure was about 3.4 times the station average. I started wondering whose daily routines one fixed monitor might miss.",
      "I also love being the person who gets to introduce something new to a room. In Toronto, that meant showing other students how Javanese script works. At the Korea Youth Summit, it meant picking up a microphone and guiding international participants through the programme."
    ],
    photos: [
      {image:"images/personal-blossoms.jpg",alt:"Vika beneath cherry blossoms",note:"Little joys in spring"},
      {image:"images/seagems-workshop.png",alt:"Participants at a community jewellery workshop",note:"SeaGems Nyamuk · Indonesia"}
    ],
    personalPhotos: [
      {image:"images/personal-mountains.jpg",alt:"Vika in a sunny mountain meadow",note:"Somewhere in the mountains"},
      {image:"images/personal-adventure.jpg",alt:"Vika wearing a respirator and headlamp amid clouds of vapour",note:"A little adventure"},
      {image:"images/personal-winter.jpg",alt:"Vika smiling on a snowy evening",note:"Winter evenings"}
    ],
    values: [
      {name:"Curiosity",text:"I like asking why — about patterns, people, and the things I encounter every day."},
      {name:"Learning through doing",text:"Collecting my own environmental data made the research process feel much more tangible."},
      {name:"Community",text:"Volunteering is one of the ways I enjoy learning outside my own academic world."}
    ],
    interests:["Applied statistics","Human behaviour","Environmental health","Social inequality","Data storytelling","Responsible AI"],
    motif:"The site's four-petal mark is inspired by kawung, a batik motif from Java. It connects the analytical, curious, creative and human sides of my work — different interests that belong to the same person."
  },
  journeyTypes:[
    {id:"education",name:"Education"},{id:"work",name:"Employment"},{id:"leadership",name:"Leadership"},{id:"volunteering",name:"Volunteering"},{id:"international",name:"International"}
  ],
  journey:[
    {type:"volunteering",when:"Oct 2026",title:"Food Security Volunteer",place:"UTSC Alternative Reading Week",sides:["human","curious"],text:"I spent two days of reading week volunteering in Scarborough. On the first day I joined Agincourt Community Services Association (ACSA). On the second I supported Feed Scarborough’s emergency food programme. In class I’d been looking at social assistance across Ontario. Here I got to spend time with two organisations helping people access food in my own community."},
    {type:"leadership",when:"Sep 2026–Present",title:"Corporations Associate",place:"Women in Computer Science, Statistics, and Mathematics (WiCSM), UTSC",sides:["human","analytical"],text:"Support sponsorship planning and corporate outreach initiatives promoting professional development and industry engagement for women in STEM."},
    {type:"international",when:"Jul 2026",title:"ASEAN+–EU Summer School — Digital Literacy",place:"ASEAN Youth Organization & Student Think Tank for Europe Asia Relations · Online",sides:["human","curious"],text:"I coordinated a shared work plan across time zones and wrote most of our proposal for Mindful AI, a toolkit to help young people understand the environmental costs of AI."},
    {type:"work",when:"Oct 2025–Mar 2026",title:"Web Content Assistant",place:"Department of Marketing and Communications, University of Toronto Scarborough",sides:["analytical","creative"],text:"I documented over 80 issues across more than 100 pages. After comparing 10 university websites, I presented recommendations on accessibility, accuracy and how to organise information."},
    {type:"leadership",when:"Sep 2025–Apr 2026",title:"Head of Marketing",place:"Indonesian Student Association at UTSC",sides:["creative","human"],text:"I led two social media associates and a designer. Over eight months, Instagram engagement rose 15% and our follower count grew 10%."},
    {type:"volunteering",when:"Jul–Aug 2025",title:"Work Plan Coordinator — Creative Economy",place:"Yayasan Andre Tjipta Cendekia, Nyamuk Island, Indonesia",sides:["human","creative"],text:"Supported the SeaGems Nyamuk community programme for more than 60 participants, including programme planning, budgeting and branding."},
    {type:"international",when:"Jul 2025",title:"Master of Ceremonies & Committee Member",place:"Korea Youth Summit 2025",sides:["human","creative"],text:"Selected for the organising committee. I hosted sessions, coordinated with speakers and supported international participants."},
    {type:"work",when:"Sep 2024–Nov 2025",title:"Digital Marketing Analyst",place:"Youth Break the Boundaries",sides:["analytical","creative"],text:"I checked weekly figures across four international accounts and compared Instagram ad results with registrations and payments. That helped our team distinguish people who saw a campaign from applicants who completed payment."},
    {type:"leadership",when:"Sep 2024–Apr 2025",title:"Social Media Associate",place:"Indonesian Student Association at UTSC",sides:["creative","human"],text:"Produced event recap videos, promotional reels and live coverage for student events."},
    {type:"education",when:"2023–Present",title:"Honours BSc — Statistics & Psychology",place:"University of Toronto · Expected graduation June 2027",sides:["analytical","curious"],text:"Interdisciplinary studies in statistical modelling, computational methods and psychological research. Recipient of the fully funded Indonesia Maju Scholarship."}
  ],
  beyond: {
    title:"Life beyond the coursework.",
    intro:"I enjoy volunteering, meeting new people, and learning from experiences outside the classroom. Here are a few moments from that part of my journey.",
    photos:[
      {image:"images/seagems-workshop.png",alt:"SeaGems community workshop",note:"Creating together on Nyamuk Island",shape:"wide"},
      {image:"images/idnsa-event.png",alt:"Indonesian student association cultural event",note:"A little piece of Indonesia at UTSC",shape:"square"},
      {image:"images/korea-summit.png",alt:"Korea Youth Summit event group",note:"Korea Youth Summit, 2025",shape:"wide"}
    ],
    culture:[],reflections:[]
  },
  desk:[
    {kind:"photo",note:"Collecting data in the field",image:"images/airbeam-backpack.jpg",x:4,y:9,r:-6},
    {kind:"card",title:"Statistics + Psychology",text:"University of Toronto",x:29,y:7,r:3},
    {kind:"pattern",x:42,y:40,r:-9},
    {kind:"note",text:"Did I pack my digicam?",x:21,y:59,r:4},
    {kind:"photo",note:"SeaGems Nyamuk",image:"images/seagems-workshop.png",x:56,y:7,r:5},
    {kind:"photo",note:"Postcards to myself",image:"images/journal/1.webp",x:73,y:43,r:-4}
  ],
  log:[]
};