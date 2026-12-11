import { Database, Terminal, Briefcase } from 'lucide-react';

export const translations = {
    en: {
        navbar: {
            home: 'Overview',
            about: 'About',
            skills: 'Skills',
            cases: 'Projects',
            experience: 'Experience',
            quotes: 'Daily Post',
            personal: 'Personal',
            contact: 'Contact',
            hireMe: 'Hire Me'
        },
        hero: {
            badge: 'Fleet Performance & Data Analyst · Open to Opportunities',
            hello: 'azahrul.cv / portfolio',
            headline: 'Build clarity from messy operational data.',
            role: 'Fleet Performance, Operations & BI Data Analyst',
            description: 'Muhammad Azahrul Ramadhan — standardizing 550+ fleet records at PT Lestari Jaya Raya Logistics, modeling CPK efficiency, and shipping automated Python, SQL, and Power BI workflows.',
            viewWork: 'Explore Projects',
            downloadCv: 'Download CV',
            metrics: [
                { label: 'Fleet Vehicles Standardized', value: '550+' },
                { label: 'Reporting Time Reduced', value: '80%' },
                { label: 'Forecast Accuracy Lift', value: '+25%' },
                { label: 'Telemetry Records Analyzed', value: '266K' }
            ]
        },
        about: {
            kicker: 'Overview',
            title: 'Turning operational noise into measurable decisions.',
            subtitle: 'Background, analytical focus, and what I build day-to-day.',
            bio1: 'Detail-oriented Data Analyst with 1+ year of hands-on experience across fleet operational analytics, e-commerce sales, and inventory management.',
            bio2: 'Currently serving as Fleet Performance & Data Analyst at PT Lestari Jaya Raya Logistics — standardizing master data across 550+ commercial vehicles, modeling Cost Per Kilometer (CPK) and component lifespans, and building automated reporting pipelines.',
            bio3: 'Mathematics Education graduate (Universitas Negeri Yogyakarta, GPA 3.40/4.00) focused on bridging raw spreadsheets, SQL warehouses, and executive BI dashboards.',
            details: [
                {
                    label: 'Current Role',
                    value: 'PT Lestari Jaya Raya Logistics',
                    desc: 'Fleet Performance & Data Analyst (Jakarta · Feb 2026 – Present). Standardizing 550+ fleet assets, Python EDA, and CPK cost control.'
                },
                {
                    label: 'Education',
                    value: 'B.Ed. Mathematics Education (UNY)',
                    desc: 'GPA 3.40 / 4.00 (2021 – 2025). Grounded in statistical reasoning, data analysis, and research methodology. TOEIC 710.'
                },
                {
                    label: 'Focus Area',
                    value: 'BI, Fleet Ops & Data Engineering',
                    desc: 'Python (Pandas, Seaborn), SQL (PostgreSQL, BigQuery), Power BI, Airflow, and automated reporting pipelines.'
                }
            ]
        },
        featured: {
            kicker: 'Pinned Repositories',
            title: 'Selected analytics & engineering work.',
            subtitle: 'End-to-end pipelines, statistical EDA, and interactive data products.',
            viewAll: 'View all projects'
        },
        skills: {
            kicker: 'Technical Stack',
            title: 'Tools built for reliable data workflows.',
            subtitle: 'From raw ingestion and SQL warehousing to executive BI and automation.',
            items: [
                {
                    title: 'Programming & Analytics',
                    iconKey: 'Database',
                    items: [
                        'Python (Pandas, NumPy)',
                        'Matplotlib & Seaborn',
                        'SQL (Analytical Queries)',
                        'Exploratory Data Analysis',
                        'Statistical & CPK Modeling'
                    ],
                    desc: 'Core analytical stack for cleaning, testing hypotheses, and modeling operational cost.'
                },
                {
                    title: 'Data Pipelines & Warehouses',
                    iconKey: 'Server',
                    items: [
                        'PostgreSQL',
                        'MySQL',
                        'Google BigQuery',
                        'IBM DB2',
                        'Apache Airflow',
                        'Apache Kafka',
                        'Excel Power Query'
                    ],
                    desc: 'Structured star/snowflake schemas and scheduled ETL pipelines for clean reporting.'
                },
                {
                    title: 'BI & Advanced Spreadsheets',
                    iconKey: 'BarChart3',
                    items: [
                        'Power BI',
                        'Tableau',
                        'Looker',
                        'Recharts',
                        'Dynamic Excel (XLOOKUP, OFFSET, HSTACK, VSTACK)'
                    ],
                    desc: 'Executive-ready dashboards and dynamic financial/inventory models built for operators.'
                },
                {
                    title: 'Engineering & Collaboration',
                    iconKey: 'Terminal',
                    items: [
                        'Git & GitHub Actions',
                        'Docker',
                        'Jupyter Notebooks',
                        'Next.js & React',
                        'TypeScript',
                        'SOP & Process Documentation'
                    ],
                    desc: 'Version-controlled workflows, CI-scheduled data refreshes, and clear documentation.'
                }
            ]
        },
        experience: {
            kicker: 'Commit History',
            title: 'Experience & Education.',
            subtitle: 'Production analytics, e-commerce operations, and mathematical foundations.',
            list: [
                {
                    id: 1,
                    badge: 'Current',
                    role: 'Fleet Performance & Data Analyst',
                    company: 'PT Lestari Jaya Raya Logistics',
                    location: 'Jakarta, Indonesia',
                    period: 'Feb 2026 – Present',
                    description: 'Driving fleet master data standardization, cost-per-kilometer modeling, and automated operational reporting across 550+ commercial vehicles.',
                    tasks: [
                        'Spearheaded master data standardization across 550+ fleet vehicles and built automated reporting pipelines for operational visibility.',
                        'Conducted Exploratory Data Analysis (EDA) in Python (Pandas, Seaborn) to correlate fleet operating costs with vehicle age and define asset profitability thresholds.',
                        'Modeled component lifespan metrics and Cost Per Kilometer (CPK) to support targeted spare parts optimization and budget control.',
                        'Coordinated operational maintenance initiatives, including tire standardization programs and routine body repair scheduling.'
                    ]
                },
                {
                    id: 2,
                    badge: 'E-Commerce',
                    role: 'Co-Owner & Business Development',
                    company: 'Kevin Book Store',
                    location: 'Yogyakarta, Indonesia',
                    period: 'Aug 2024 – Oct 2025',
                    description: 'Led e-commerce expansion across Shopee and TikTok while engineering automated reporting and warehouse inventory tracking systems.',
                    tasks: [
                        'Led end-to-end launch and operations of e-commerce sales channels across Shopee and TikTok.',
                        'Engineered an Excel Power Query reporting and warehouse inventory tracking system, reducing daily reporting time by 80%.',
                        'Built demand forecasting and data-driven pricing workflows, improving restock accuracy by 25% during peak seasons.',
                        'Designed B2B & B2C operational SOPs and oversaw daily customer service execution.'
                    ]
                },
                {
                    id: 3,
                    badge: 'Education',
                    role: 'Bachelor of Mathematics Education',
                    company: 'Universitas Negeri Yogyakarta',
                    location: 'Yogyakarta, Indonesia',
                    period: 'Aug 2021 – Aug 2025',
                    description: 'GPA 3.40 / 4.00. Focused on statistical modeling, quantitative reasoning, and analytical problem solving.',
                    tasks: [
                        'Relevant Coursework: Data Analysis & Statistics, Research Methodology, Educational Measurement.',
                        'Applied statistical foundations to real-world Python EDA, relational databases, and BI dashboard design.'
                    ]
                }
            ]
        },
        certifications: {
            kicker: 'Verified Credentials',
            title: 'Certifications & Benchmarks.',
            subtitle: 'Structured training across data engineering, SQL databases, Python, BI, and English proficiency.'
        },
        contact: {
            kicker: 'Collaborate',
            title: 'Ready to ship reliable analytics together?',
            desc: 'Open to full-time roles and collaborations in Data Analysis, Business Intelligence, Fleet/Operations Analytics, and Junior Data Engineering (Jakarta / Jabodetabek / Hybrid / Remote).',
            available: 'Available for Opportunities',
            infoTitle: 'Direct Channels'
        },
        casesPage: {
            kicker: 'Repositories',
            title: 'Projects & Case Studies',
            subtitle: 'Data pipelines, exploratory analyses, BI dashboards, and web applications.',
            getInTouch: 'Get In Touch',
            allProjects: 'All Projects',
            client: 'Context',
            location: 'Region',
            techStack: 'Tech Stack',
            timeline: 'Timeline',
            explore: 'Read Case Study',
            visitSite: 'Live Demo',
            categories: {
                all: 'All Projects',
                webApp: 'Web App',
                dataAnalysis: 'Data Analysis',
                website: 'Website'
            }
        },
        projects: {
            'asos-retail-analytics': {
                title: 'End-to-End Retail Analytics — ASOS E-commerce',
                client: 'RETAIL ANALYTICS',
                location: 'GLOBAL',
                desc: 'Built a PostgreSQL, Python, and Power BI analytics environment with star/snowflake schemas, RFM customer segmentation, pricing buckets, and inventory risk indicators.',
                details: {
                    header: 'ASOS E-COMMERCE – END-TO-END RETAIL ANALYTICS DASHBOARD',
                    subheader: 'DATA WAREHOUSING | POSTGRESQL · PYTHON · POWER BI',
                    stats: [
                        { title: 'Star & Snowflake Schema', desc: 'Modeled normalized fact and dimension tables (sales fact, inventory, product attributes, customer dimensions) in PostgreSQL for fast BI queries.' },
                        { title: 'RFM Segmentation', desc: 'Engineered Recency, Frequency, and Monetary customer cohorts alongside pricing buckets to uncover high-value buyer behavior.' },
                        { title: 'Inventory Risk Signals', desc: 'Combined Revenue, Profit, Margin, and Inventory Health KPIs into one executive Power BI workspace for replenishment decisions.' }
                    ],
                    overview: {
                        title: 'Unifying sales, margin, and inventory health in one warehouse',
                        content: 'An end-to-end retail Business Intelligence solution combining Python data cleaning, PostgreSQL dimensional modeling, and interactive Power BI dashboards. Designed to give commercial teams clear visibility into Revenue, Profit, Margin, RFM customer tiers, and slow-moving inventory exposure.'
                    },
                    meta: {
                        projectType: 'BI & DATA WAREHOUSING',
                        services: ['DATA MODELING', 'SQL WAREHOUSE', 'POWER BI DASHBOARD', 'RFM SEGMENTATION']
                    },
                    context: {
                        title: 'Moving from flat CSV exports to scalable dimensional reporting',
                        content: 'Raw e-commerce exports mix order lines, customer histories, and SKU attributes into wide, redundant tables that break down during margin and stock-risk analysis. Structuring the dataset into a clean relational model enables accurate cross-filtering and repeatable KPI calculation.',
                        role: 'Designed the PostgreSQL schema, built Python preprocessing scripts, authored DAX measures, and crafted the multi-page Power BI reporting layer.'
                    },
                    process: [
                        {
                            title: '1. Data Cleaning & Preparation (Python)',
                            desc: 'Standardized SKU records, resolved missing pricing attributes, and derived margin and discount tier features before database loading.'
                        },
                        {
                            title: '2. Dimensional Modeling (PostgreSQL)',
                            desc: 'Architected star and snowflake tables separating sales facts, inventory snapshots, product attributes, and customer dimensions.'
                        },
                        {
                            title: '3. Executive BI & RFM Scoring (Power BI)',
                            desc: 'Implemented RFM customer segmentation, dynamic pricing buckets, and inventory risk flags for interactive commercial exploration.'
                        }
                    ],
                    findings: [
                        {
                            title: 'Margin vs. Discount Sensitivity',
                            desc: 'Bucketed pricing analysis revealed which product tiers retained healthy gross margin versus SKUs eroding profit under heavy discounting.'
                        },
                        {
                            title: 'Actionable RFM Cohorts',
                            desc: 'Segmented customers into clear retention tiers so marketing and merchandising teams can prioritize at-risk high-value buyers.'
                        }
                    ]
                }
            },
            'web-porto': {
                title: 'Web Portfolio',
                client: 'PERSONAL',
                location: 'INDONESIA',
                desc: 'Personal portfolio website built with modern web technologies to showcase projects and skills.',
                details: {
                    header: "PLAYER 1 PORTFOLIO – INTERACTIVE DATA ANALYST SHOWCASE",
                    subheader: "WEB DEVELOPMENT | UI/UX DESIGN",
                    stats: [
                        { title: "100% Component Modularity", desc: "Built on a scalable React 19 architecture using reusable atomic components, ensuring easy maintenance and rapid content updates for future projects." },
                        { title: "Sub-Second Load Times", desc: "Powered by Vite’s next-generation tooling and optimized asset delivery, achieving near-instant page loads and a seamless single-page application (SPA) experience." },
                        { title: "Premium Dark Mode Aesthetic", desc: "A custom-engineered UI leveraging Tailwind CSS v4 and Glassmorphism effects to create a sophisticated, data-centric visual environment." }
                    ],
                    overview: {
                        title: "Bridging the gap between raw data and creative storytelling",
                        content: "This project is a high-performance personal portfolio website designed to serve as the central hub for my professional identity. It transcends the traditional static CV by offering an interactive, responsive narrative of my journey as an Aspiring Data Analyst. The platform integrates a modern tech stack to showcase technical case studies, professional milestones, and certifications in a visually engaging \"Premium Dark\" environment."
                    },
                    meta: {
                        projectType: "PERSONAL BRANDING / WEB APPLICATION",
                        services: ["FRONTEND DEVELOPMENT", "UI/UX DESIGN", "PERFORMANCE OPTIMIZATION"],
                    },
                    context: {
                        title: "Redefining the Data Analyst Portfolio",
                        content: "In a competitive job market, a PDF resume often fails to capture the full depth of a candidate's technical capabilities and creative problem-solving skills. The challenge was to build a digital platform that does more than list skills—it needed to demonstrate them. The goal was to engineer a fast, responsive, and visually striking application that organizes complex project data (like the Anthropic Interview Analysis and Pangyo Traffic Study) into an accessible, user-friendly interface without compromising on performance.",
                        role: "Acting as Lead Developer and Designer, I architected the application from scratch. I utilized the latest web standards (React 19 & Tailwind 4) to ensure the code quality reflects the same precision and attention to detail applied in my data analysis work."
                    },
                    process: [
                        {
                            title: "1. Component Architecture",
                            desc: "To ensure scalability, the project adopts a modular directory structure. Key sections—Hero, About, Skills, and Projects—were encapsulated into reusable React components (.jsx). This atomic approach allows for independent state management and easier debugging, mirroring the structured approach used in data cleaning pipelines."
                        },
                        {
                            title: "2. UI/UX Engineering",
                            desc: "The design system focuses on a \"Premium Dark Theme\" to reduce eye strain and highlight data visualizations. I integrated Framer Motion to handle complex animations, creating smooth transitions between sections. Glassmorphism effects were applied to cards and navigation elements to add depth and modern texture to the interface."
                        },
                        {
                            title: "3. Content Integration",
                            desc: "The platform aggregates diverse data points from my career:\n\n• Project Showcase: Detailed cards for projects like Internship Intelligence and Kevin Book Store Dashboard.\n• Skill Matrix: A categorized breakdown of technical competencies (Python, SQL, Power BI).\n• Certification Log: A verified timeline of professional achievements."
                        }
                    ],
                    findings: [
                        {
                            title: "Responsive Ecosystem",
                            desc: "The application is fully responsive across all viewports (Mobile, Tablet, Desktop). By utilizing Tailwind's utility-first classes, the layout adapts fluidly, ensuring that complex project details are legible on any device."
                        },
                        {
                            title: "Next-Gen Performance",
                            desc: "Leveraging Vite for build tooling resulted in a lightning-fast development server and optimized production build. This ensures that recruiters and visitors experience zero friction when navigating through heavy content sections."
                        },
                        {
                            title: "Interactive Navigation",
                            desc: "A sophisticated navigation system connects the comprehensive sections (Hero, Experience, Projects) seamlessly. The integration of Lucide React provides a consistent iconographic language that guides the user journey intuitively."
                        }
                    ]
                }
            },
            'antropics-interview': {
                title: 'Antropics Interview',
                client: 'PERSONAL',
                location: 'GLOBAL',
                desc: 'Technical interview project focusing on problem-solving and algorithms using Python.',
                details: {
                    header: "ANTHROPIC – DECODING WORKFORCE BEHAVIOR & TRUST IN AI",
                    subheader: "DATA ANALYTICS | PYTHON",
                    stats: [
                        { title: "3 Distinct Personas", desc: "Identified Using K-Means Clustering on 12,076 interaction turns, we successfully segmented users into three distinct behavioral groups, revealing the hidden \"Micromanager\" archetype previously unknown in standard reports." },
                        { title: "8.64% Hallucination Rate", desc: "Quantified A robust NLP pipeline quantified specific \"Trust Issues.\" We identified that nearly 9% of interactions contained specific keywords related to errors or hallucinations, directly correlating with user frustration." },
                        { title: "Data-Driven User Insight", desc: "By transforming unstructured text into semantic networks, we shifted the understanding of user satisfaction—proving it correlates with \"Results\" rather than \"Ease of Use,\" guiding future AI product strategies." }
                    ],
                    overview: {
                        title: "Translating unstructured conversations into strategic insights",
                        content: "This project is a deep-dive analysis of the \"Anthropic Interviewer\" dataset, exploring how 1,250 professionals across different sectors integrate AI into their daily workflows. It automates the extraction of qualitative patterns—from frustration triggers to adoption maturity—using Unsupervised Machine Learning. The result is a comprehensive dashboard that turns raw text into a strategic map of human-AI collaboration."
                    },
                    meta: {
                        projectType: "PERSONAL CASE STUDY / DATA SCIENCE",
                        services: ["ETL PIPELINE", "NLP ANALYSIS", "BEHAVIORAL CLUSTERING", "DATA VISUALIZATION"],
                    },
                    context: {
                        title: "Decoding the \"Black Box\" of User Interaction",
                        content: "When analyzing large-scale interview data, traditional manual coding is inefficient and prone to bias. The raw dataset contained over 12,000 conversational turns with varying contexts—from \"Scientists\" checking facts to \"Creatives\" brainstorming ideas. The challenge was to move beyond simple keyword counting. We needed to understand the structure of interactions: Why do users get frustrated? Who trusts the AI implicitly, and who micromanages it? The goal was to build a scalable analytical framework to answer these questions without human intervention.",
                        role: "Acting as both Data Analyst and Visualization Engineer, I engineered the end-to-end pipeline. My contribution went beyond calculation—I designed the semantic architecture to interpret \"meaning\" and built the interactive frontend to communicate these findings to stakeholders effectively."
                    },
                    process: [
                        {
                            title: "1. Data Ingestion & Cleaning",
                            desc: "The foundation was a rigorous ETL process. Using Python and Regex, I parsed the raw transcript logs to separate \"User\" and \"Assistant\" roles. A critical step was the development of a Domain-Specific Stopword List—removing conversational fillers (e.g., \"I think,\" \"maybe\") to isolate high-value intent keywords like \"code,\" \"draft,\" or \"verify.\""
                        },
                        {
                            title: "2. Semantic Network Analysis",
                            desc: "To understand the context of user emotions, I utilized NetworkX to build co-occurrence graphs. Instead of guessing why users felt \"Frustrated,\" the network revealed strong edge weights connecting \"Frustrated\" to \"Hallucination\" and \"Context.\" This provided a diagnostic view of user pain points that simple sentiment analysis missed."
                        },
                        {
                            title: "3. Behavioral Clustering (K-Means)",
                            desc: "I engineered features such as Average Prompt Length, Vocabulary Complexity, and Refinement Count. By applying PCA (Principal Component Analysis) and K-Means Clustering, I projected high-dimensional user data into a 2D matrix, revealing three distinct clusters of user maturity levels."
                        }
                    ],
                    findings: [
                        {
                            title: "The \"Micromanager\" Anomaly",
                            desc: "Standard assumption suggests that \"Power Users\" trust AI the most. My analysis proved the opposite. What we found:\n\n• Identified Cluster 1 (The Architects/Micromanagers) who have the highest technical vocabulary score (5.83).\n• Surprisingly, this group has the highest Refinement Rate (26 revisions per session).\n\nImpact: Proved that technical adoption requires higher model transparency, as experts treat AI as a \"Junior Intern\" needing constant supervision."
                        },
                        {
                            title: "The Trust Paradox",
                            desc: "Users were reporting mixed feelings of satisfaction and frustration. What we found:\n\n• Semantic analysis decoupled these emotions. \"Frustration\" is structurally linked to Time Loss and Inaccuracy.\n• \"Satisfaction\" is structurally linked to Results and Output.\n\nImpact: Users are willing to tolerate a difficult process (friction) if the final result is tangible, shifting the focus from \"UI polish\" to \"Model Capability.\""
                        },
                        {
                            title: "Sector-Specific Dialects",
                            desc: "Different professions speak different \"Data Languages.\" What we found:\n\n• Workforce: Focused on Efficiency (Keywords: Time, Help, Task).\n• Creatives: Focused on Process (Keywords: Idea, Brainstorm).\n• Scientists: Focused on Validity (Keywords: Research, Data).\n\nImpact: demonstrated that a \"One-Size-Fits-All\" AI strategy is ineffective; prompts must be tailored to professional domains."
                        }
                    ]
                }
            },
            'internship-intelligence': {
                title: 'Internship Intelligence',
                client: 'PERSONAL',
                location: 'INDONESIA',
                desc: 'Data analysis of tech job vacancies to identify skill trends. Involves data fetching (API), ETL, and analysis using Python.',
                details: {
                    header: "MAGANG INTEL – INTERNSHIP MARKET INTELLIGENCE DASHBOARD",
                    subheader: "DATA VISUALIZATION | FULL STACK ENGINEERING",
                    stats: [
                        { title: "Real-time Competition Scoring", desc: "Engineered a custom algorithm to calculate the \"Applicant-to-Quota Ratio,\" providing instant risk assessment for thousands of internship vacancies across Indonesia." },
                        { title: "Automated ETL Pipeline", desc: "Built a self-healing Python data pipeline integrated with GitHub Actions, ensuring dataset freshness with automatic 6-hour interval updates without manual intervention." },
                        { title: "Next-Gen Web Performance", desc: "Developed using Next.js 16 (App Router) and React 19, delivering a highly responsive, data-heavy interface that maintains high performance even when rendering large datasets." }
                    ],
                    overview: {
                        title: "Transforming opaque vacancy data into actionable insights",
                        content: "Magang Intel is a comprehensive analytics dashboard designed to solve the information asymmetry in the Indonesian internship market (MagangHub & Kemnaker). By aggregating scattered data points—quotas, applicant counts, and location metrics—the platform empowers candidates to make data-driven career decisions. It serves not just as a job board, but as a strategic tool for analyzing probability and competition."
                    },
                    meta: {
                        projectType: "DATA PRODUCT / WEB APPLICATION",
                        services: ["DATA ENGINEERING", "FRONTEND DEVELOPMENT", "AUTOMATION"],
                    },
                    context: {
                        title: "Navigating High-Competition Markets Blindly",
                        content: "Internship applicants often face a \"black box\" scenario: they apply to positions without knowing the saturation level of the vacancy. Official portals often lack granular insights regarding competition ratios. The challenge was to build a system that scrapes, cleans, and analyzes this public data to reveal hidden patterns. The goal was to create a transparent mechanism where users can instantly identify \"Low Risk\" (High Chance) vs \"High Risk\" (Oversaturated) opportunities.",
                        role: "I operated as the End-to-End Developer, bridging the gap between Data Analysis and Software Engineering. I architected the backend Python pipeline to handle data reliability and designed the frontend interface to ensure data readability."
                    },
                    process: [
                        {
                            title: "1. Data Pipeline Architecture",
                            desc: "Reliability was paramount. I engineered a Python-based ETL (Extract, Transform, Load) script utilizing Pandas and PyArrow for efficient data processing. This pipeline is containerized within a GitHub Actions workflow, triggering automated fetches every 6 hours to ensure the dashboard reflects the latest market status from MagangHub/Pantauloker APIs."
                        },
                        {
                            title: "2. Algorithmic Scoring",
                            desc: "Raw numbers are often meaningless without context. I implemented a scoring logic that computes the Competition Ratio (Applicants / Quota). This derived metric acts as the core \"Intelligence\" of the platform, allowing users to sort vacancies not just by name, but by strategic probability."
                        },
                        {
                            title: "3. UI/UX Implementation",
                            desc: "Visualizing thousands of rows requires performance. Utilizing Next.js 16 Server Components, the dashboard renders complex data grids instantly. I integrated Tailwind CSS v4 for a clean, distraction-free aesthetic and Recharts for visualizing macro-trends, ensuring the user experience focuses on insight consumption."
                        }
                    ],
                    findings: [
                        {
                            title: "Smart Data Grid",
                            desc: "A fully responsive, sortable data table that handles complex filtering logic (Ascending/Descending Ratios, Location, Category) on the client side, enabling rapid exploration of opportunities."
                        },
                        {
                            title: "Application Status Tracker",
                            desc: "Beyond market analysis, the platform integrates a personal tracker feature. Users can verify their application status via email integration, providing a centralized hub for both market research and personal application monitoring."
                        },
                        {
                            title: "Official Timeline Visualization",
                            desc: "To aid planning, the dashboard includes a dynamic timeline component visualizing critical program phases (Selection, Announcement, Onboarding), ensuring candidates stay aligned with the official Kemnaker schedule."
                        }
                    ]
                }
            },
            'ivy-design-system': {
                title: 'Ivy Design System',
                client: 'OPEN SOURCE',
                location: 'GLOBAL',
                desc: 'A responsive web implementation of the "Ivy" design system. Features offset-grid layouts, noise textures, and smooth spring physics animations.',
            },
            'kevin-book-store': {
                title: 'Kevin Book Store',
                client: 'KEVIN BOOKS',
                location: 'YOGYAKARTA',
                desc: 'Built automated Excel Power Query pipelines; reduced reporting time by 80%. Demand Forecasting Model: improved restock precision by 25%.',
            },
            'awing-body-repair': {
                title: 'AWING Body Repair',
                client: 'AWING',
                location: 'DEPOK',
                desc: 'Official landing page for AWING Body Repair & Cat. Features WhatsApp conversion focus and local SEO optimization.',
            },
            'road-traffic-analysis': {
                title: 'Traffic Analysis — Pangyo Road Simulation',
                client: 'RESEARCH',
                location: 'KOREA',
                desc: 'Exploratory data analysis of 266K records; correlation (−0.59) between occupancy & speed; visualization with Seaborn & Matplotlib.',
                details: {
                    header: "ROAD TRAFFIC ANALYSIS – IEEE PANGYO DATASET",
                    subheader: "AUTONOMOUS DRIVING RESEARCH | DATA ANALYSIS",
                    stats: [
                        { title: "VISSIM Simulation", desc: "Exploratory data analysis of 266K records from VISSIM simulations used for autonomous driving research." },
                        { title: "Strong Correlation", desc: "Identified a strong negative correlation (-0.59) between occupancy and speed, validating traffic flow models." },
                        { title: "Visualization", desc: "Generated comprehensive visualizations using Seaborn and Matplotlib to illustrate traffic patterns." }
                    ],
                    overview: {
                        title: "Analyzing Traffic Patterns for Autonomous Systems",
                        content: "This project involves a detailed analysis of the IEEE Pangyo autonomous driving traffic dataset. The goal was to understand traffic flow characteristics and validate the data using Fundamental Diagrams of Traffic Flow. By examining relationships between speed, density (occupancy), and flow, we identified key traffic phases and anomalies critical for calibrating autonomous driving algorithms."
                    },
                    meta: {
                        projectType: "RESEARCH / DATA ANALYSIS",
                        services: ["DATA ANALYSIS", "VISSIM SIMULATION", "STATISTICAL MODELLING"],
                    },
                    context: {
                        title: "Validating Simulation Data",
                        content: "Accuracy in simulation data is paramount for training safe autonomous vehicles. The challenge was to verify if the VISSIM simulation outputs adhered to established traffic flow theories. We needed to identify if 'Occupancy Inversion'—a phenomenon where sensor readings might misrepresent density—was affecting the dataset's reliability.",
                        role: "Data Analyst responsible for cleaning, processing, and visualizing the VISSIM simulation outputs to derive physical traffic characteristics."
                    },
                    process: [
                        {
                            title: "1. Data Preprocessing",
                            desc: "Cleaned raw VISSIM output logs, handling missing values and synchronizing time-stamps across multiple sensor locations."
                        },
                        {
                            title: "2. Fundamental Diagram Generation",
                            desc: "Plotted the relations between Flow (q), Density (k), and Speed (v). Used these diagrams to identify free-flow vs. congested traffic phases."
                        },
                        {
                            title: "3. Occupancy Correction",
                            desc: "Identified discrepancies in raw occupancy data and applied correction techniques to align the data with theoretical traffic models."
                        }
                    ],
                    findings: [
                        {
                            title: "Speed vs. Occupancy Correlation",
                            desc: "Established a strong negative correlation (r = -0.58) between Mean Speed and Corrected Occupancy, confirming the transition from free-flow to congestion."
                        },
                        {
                            title: "Capacity Identification",
                            desc: " identified the road capacity at approximately 3690 veh/h, occurring at an occupancy of 0.80."
                        },
                        {
                            title: "Free-Flow Speed Estimation",
                            desc: "Estimated the Free-Flow Speed to be approximately 185 km/h based on the Speed-Flow relationship."
                        }
                    ],
                    images: [
                        { src: "/images/pangyo/tripartite_diagram.png", title: "Figure 2: Tripartite Fundamental Diagram Analysis (Speed vs Occupancy / Flow vs Occupancy / Speed vs Flow)" },
                        { src: "/images/pangyo/occupancy_inversion.png", title: "Figure 3: Impact of Occupancy Inversion on Traffic Relationships (Raw vs Corrected Occupancy)" }
                    ]
                }
            }
        },
        footer: {
            rights: 'All rights reserved.',
            privacy: 'Privacy Policy',
            terms: 'Terms of Service'
        }
    },
    id: {
        navbar: {
            home: 'Ringkasan',
            about: 'Tentang',
            skills: 'Keahlian',
            cases: 'Proyek',
            experience: 'Pengalaman',
            quotes: 'Postingan',
            personal: 'Personal',
            contact: 'Kontak',
            hireMe: 'Hubungi Saya'
        },
        hero: {
            badge: 'Fleet Performance & Data Analyst · Terbuka untuk Peluang',
            hello: 'azahrul.cv / portofolio',
            headline: 'Mengubah data operasional rumit menjadi keputusan nyata.',
            role: 'Fleet Performance, Operations & BI Data Analyst',
            description: 'Muhammad Azahrul Ramadhan — menstandardisasi data 550+ armada di PT Lestari Jaya Raya Logistics, memodelkan efisiensi CPK, dan membangun alur kerja otomatis dengan Python, SQL, dan Power BI.',
            viewWork: 'Jelajahi Proyek',
            downloadCv: 'Unduh CV',
            metrics: [
                { label: 'Unit Armada Terstandardisasi', value: '550+' },
                { label: 'Efisiensi Waktu Laporan', value: '80%' },
                { label: 'Peningkatan Akurasi Stok', value: '+25%' },
                { label: 'Rekaman Telemetri Dianalisis', value: '266K' }
            ]
        },
        about: {
            kicker: 'Ringkasan',
            title: 'Menyederhanakan data operasional menjadi insight terukur.',
            subtitle: 'Latar belakang, fokus analitik, dan sistem yang saya bangun sehari-hari.',
            bio1: 'Data Analyst dengan pengalaman lebih dari 1 tahun di analitik operasional armada, penjualan e-commerce, dan manajemen inventaris.',
            bio2: 'Saat ini menjabat sebagai Fleet Performance & Data Analyst di PT Lestari Jaya Raya Logistics — memimpin standardisasi master data 550+ kendaraan komersial, pemodelan Cost Per Kilometer (CPK) & umur komponen, serta otomasi pipa pelaporan.',
            bio3: 'Lulusan Pendidikan Matematika Universitas Negeri Yogyakarta (IPK 3.40/4.00) yang berfokus menghubungkan data mentah, SQL warehouse, dan dashboard BI eksekutif.',
            details: [
                {
                    label: 'Peran Saat Ini',
                    value: 'PT Lestari Jaya Raya Logistics',
                    desc: 'Fleet Performance & Data Analyst (Jakarta · Feb 2026 – Sekarang). Standardisasi 550+ aset armada, Python EDA, dan kontrol biaya CPK.'
                },
                {
                    label: 'Pendidikan',
                    value: 'S.Pd. Pendidikan Matematika (UNY)',
                    desc: 'IPK 3.40 / 4.00 (2021 – 2025). Berbasis penalaran statistik, analisis data, dan metodologi riset. Skor TOEIC 710.'
                },
                {
                    label: 'Fokus Utama',
                    value: 'BI, Operasional Armada & Data Eng',
                    desc: 'Python (Pandas, Seaborn), SQL (PostgreSQL, BigQuery), Power BI, Airflow, dan pipa pelaporan otomatis.'
                }
            ]
        },
        featured: {
            kicker: 'Repositori Unggulan',
            title: 'Karya analitik & rekayasa data pilihan.',
            subtitle: 'Pipa data end-to-end, EDA statistik, dan aplikasi data interaktif.',
            viewAll: 'Lihat semua proyek'
        },
        skills: {
            kicker: 'Stack Teknis',
            title: 'Perangkat untuk alur kerja data yang andal.',
            subtitle: 'Dari pengambilan data mentah dan SQL warehouse hingga dashboard BI eksekutif.',
            items: [
                {
                    title: 'Pemrograman & Analitik',
                    iconKey: 'Database',
                    items: [
                        'Python (Pandas, NumPy)',
                        'Matplotlib & Seaborn',
                        'SQL (Query Analitik)',
                        'Exploratory Data Analysis',
                        'Pemodelan Statistik & CPK'
                    ],
                    desc: 'Stack inti untuk pembersihan data, uji hipotesis, dan pemodelan biaya operasional.'
                },
                {
                    title: 'Pipa Data & Database',
                    iconKey: 'Server',
                    items: [
                        'PostgreSQL',
                        'MySQL',
                        'Google BigQuery',
                        'IBM DB2',
                        'Apache Airflow',
                        'Apache Kafka',
                        'Excel Power Query'
                    ],
                    desc: 'Skema star/snowflake terstruktur dan pipa ETL terjadwal untuk pelaporan akurat.'
                },
                {
                    title: 'BI & Spreadsheet Lanjutan',
                    iconKey: 'BarChart3',
                    items: [
                        'Power BI',
                        'Tableau',
                        'Looker',
                        'Recharts',
                        'Excel Dinamis (XLOOKUP, OFFSET, HSTACK, VSTACK)'
                    ],
                    desc: 'Dashboard siap eksekutif dan model finansial/inventaris yang praktis di lapangan.'
                },
                {
                    title: 'Rekayasa & Kolaborasi',
                    iconKey: 'Terminal',
                    items: [
                        'Git & GitHub Actions',
                        'Docker',
                        'Jupyter Notebooks',
                        'Next.js & React',
                        'TypeScript',
                        'Dokumentasi SOP & Proses'
                    ],
                    desc: 'Alur kerja berbasis kontrol versi, pembaruan data otomatis CI, dan dokumentasi rapi.'
                }
            ]
        },
        experience: {
            kicker: 'Riwayat Perjalanan',
            title: 'Pengalaman & Pendidikan.',
            subtitle: 'Analitik produksi, operasional e-commerce, dan fondasi matematika.',
            list: [
                {
                    id: 1,
                    badge: 'Saat Ini',
                    role: 'Fleet Performance & Data Analyst',
                    company: 'PT Lestari Jaya Raya Logistics',
                    location: 'Jakarta, Indonesia',
                    period: 'Feb 2026 – Sekarang',
                    description: 'Memimpin standardisasi master data armada, pemodelan Cost Per Kilometer (CPK), dan pelaporan otomatis untuk 550+ kendaraan komersial.',
                    tasks: [
                        'Memimpin standardisasi master data 550+ kendaraan armada dan membangun pipa pelaporan otomatis untuk visibilitas operasional.',
                        'Melakukan Exploratory Data Analysis (EDA) dengan Python (Pandas, Seaborn) untuk memetakan korelasi biaya operasional terhadap usia kendaraan dan batas profitabilitas aset.',
                        'Memodelkan umur komponen dan Cost Per Kilometer (CPK) untuk mendukung optimasi suku cadang serta kontrol anggaran.',
                        'Mengkoordinasikan program pemeliharaan operasional termasuk standardisasi ban dan penjadwalan perbaikan bodi rutin.'
                    ]
                },
                {
                    id: 2,
                    badge: 'E-Commerce',
                    role: 'Co-Owner & Business Development',
                    company: 'Kevin Book Store',
                    location: 'Yogyakarta, Indonesia',
                    period: 'Agu 2024 – Okt 2025',
                    description: 'Memimpin peluncuran kanal e-commerce Shopee dan TikTok sekaligus merancang sistem pelaporan otomatis dan pelacakan inventaris gudang.',
                    tasks: [
                        'Memimpin peluncuran dan operasional harian kanal penjualan e-commerce di Shopee dan TikTok.',
                        'Merancang sistem pelaporan otomatis dan pelacakan stok gudang berbasis Excel Power Query, memangkas waktu pelaporan harian hingga 80%.',
                        'Membangun model peramalan permintaan dan strategi harga berbasis data, meningkatkan akurasi restok 25% saat musim puncak.',
                        'Menyusun SOP operasional B2B & B2C serta mengelola layanan pelanggan harian.'
                    ]
                },
                {
                    id: 3,
                    badge: 'Pendidikan',
                    role: 'Sarjana Pendidikan Matematika',
                    company: 'Universitas Negeri Yogyakarta',
                    location: 'Yogyakarta, Indonesia',
                    period: 'Agu 2021 – Agu 2025',
                    description: 'IPK 3.40 / 4.00. Fokus pada pemodelan statistik, penalaran kuantitatif, dan pemecahan masalah analitis.',
                    tasks: [
                        'Mata Kuliah Relevan: Analisis Data & Statistika, Metodologi Penelitian, Pengukuran Pendidikan.',
                        'Menerapkan fondasi statistika ke proyek Python EDA, basis data relasional, dan perancangan dashboard BI.'
                    ]
                }
            ]
        },
        certifications: {
            kicker: 'Kredensial Terverifikasi',
            title: 'Sertifikasi & Kompetensi.',
            subtitle: 'Pelatihan terstruktur di bidang data engineering, database SQL, Python, BI, dan bahasa Inggris.'
        },
        contact: {
            kicker: 'Kolaborasi',
            title: 'Siap membangun sistem analitik yang andal bersama?',
            desc: 'Terbuka untuk peluang penuh waktu dan kolaborasi di bidang Data Analysis, Business Intelligence, Fleet/Operations Analytics, serta Junior Data Engineering (Jakarta / Jabodetabek / Hybrid / Remote).',
            available: 'Tersedia untuk Peluang Baru',
            infoTitle: 'Kanal Langsung'
        },
        casesPage: {
            kicker: 'Repositori',
            title: 'Proyek & Studi Kasus',
            subtitle: 'Pipa data, analisis eksploratif, dashboard BI, dan aplikasi web.',
            getInTouch: 'Hubungi Saya',
            allProjects: 'Semua Proyek',
            client: 'Konteks',
            location: 'Wilayah',
            techStack: 'Teknologi',
            timeline: 'Periode',
            explore: 'Baca Studi Kasus',
            visitSite: 'Demo Langsung',
            categories: {
                all: 'Semua Proyek',
                webApp: 'Aplikasi Web',
                dataAnalysis: 'Analisis Data',
                website: 'Website'
            }
        },
        projects: {
            'asos-retail-analytics': {
                title: 'Analitik Ritel End-to-End — ASOS E-commerce',
                client: 'ANALITIK RITEL',
                location: 'GLOBAL',
                desc: 'Membangun ekosistem analitik PostgreSQL, Python, dan Power BI dengan skema star/snowflake, segmentasi pelanggan RFM, pricing buckets, dan indikator risiko inventaris.',
                details: {
                    header: 'ASOS E-COMMERCE – DASBOR ANALITIK RITEL END-TO-END',
                    subheader: 'DATA WAREHOUSING | POSTGRESQL · PYTHON · POWER BI',
                    stats: [
                        { title: 'Skema Star & Snowflake', desc: 'Merancang tabel fakta dan dimensi ternormalisasi (sales fact, inventory, product attributes, customer dimensions) di PostgreSQL.' },
                        { title: 'Segmentasi RFM', desc: 'Membangun kohort Recency, Frequency, dan Monetary beserta pricing buckets untuk memetakan pelanggan bernilai tinggi.' },
                        { title: 'Indikator Risiko Stok', desc: 'Menggabungkan KPI Revenue, Profit, Margin, dan Inventory Health dalam satu dashboard Power BI untuk keputusan restok.' }
                    ],
                    overview: {
                        title: 'Menyatukan metrik penjualan, margin, dan kesehatan stok dalam satu warehouse',
                        content: 'Solusi Business Intelligence ritel menyeluruh yang menggabungkan pembersihan data Python, pemodelan dimensi PostgreSQL, dan dashboard interaktif Power BI untuk memantau Revenue, Profit, Margin, segmen RFM, serta risiko stok.'
                    },
                    meta: {
                        projectType: 'BI & DATA WAREHOUSING',
                        services: ['PEMODELAN DATA', 'SQL WAREHOUSE', 'DASHBOARD POWER BI', 'SEGMENTASI RFM']
                    },
                    context: {
                        title: 'Beralih dari file CSV datar menuju pelaporan dimensional yang skalabel',
                        content: 'Data ekspor e-commerce mentah sering menggabungkan transaksi, histori pelanggan, dan atribut SKU dalam satu tabel lebar yang sulit dianalisis. Pemodelan relasional memastikan perhitungan KPI margin dan risiko stok konsisten.',
                        role: 'Merancang skema PostgreSQL, menulis skrip pra-pemrosesan Python, menyusun formula DAX, dan membangun antarmuka dashboard Power BI.'
                    },
                    process: [
                        {
                            title: '1. Pembersihan & Persiapan Data (Python)',
                            desc: 'Menstandardisasi data SKU, melengkapi atribut harga yang hilang, dan menyiapkan fitur margin serta kelompok diskon.'
                        },
                        {
                            title: '2. Pemodelan Dimensional (PostgreSQL)',
                            desc: 'Membangun skema star dan snowflake yang memisahkan fakta penjualan, snapshot inventaris, atribut produk, dan dimensi pelanggan.'
                        },
                        {
                            title: '3. BI Eksekutif & Skor RFM (Power BI)',
                            desc: 'Menerapkan segmentasi pelanggan RFM, kelompok harga dinamis, dan penanda risiko inventaris.'
                        }
                    ],
                    findings: [
                        {
                            title: 'Sensitivitas Margin terhadap Diskon',
                            desc: 'Analisis kelompok harga memetakan lini produk dengan margin kuat dibanding SKU yang tergerus promo berlebihan.'
                        },
                        {
                            title: 'Kohort RFM Siap Tindak',
                            desc: 'Mengelompokkan pelanggan ke tier retensi yang jelas agar tim bisnis dapat memprioritaskan pelanggan bernilai tinggi.'
                        }
                    ]
                }
            },
            'web-porto': {
                title: 'Web Portfolio',
                client: 'PERSONAL',
                location: 'INDONESIA',
                desc: 'Website portofolio pribadi yang dibangun dengan teknologi web modern untuk menampilkan proyek dan keahlian.',
                details: {
                    header: "PORTFOLIO PLAYER 1 – PAMERAN DATA ANALYST INTERAKTIF",
                    subheader: "PENGEMBANGAN WEB | DESAIN UI/UX",
                    stats: [
                        { title: "100% Modularitas Komponen", desc: "Dibangun di atas arsitektur React 19 yang dapat diskalakan menggunakan komponen atom yang dapat digunakan kembali, memastikan perawatan mudah dan pembaruan konten cepat untuk proyek masa depan." },
                        { title: "Waktu Muat Sub-Detik", desc: "Didukung oleh tooling generasi berikutnya dari Vite dan pengiriman aset yang dioptimalkan, mencapai pemuatan halaman yang hampir instan dan pengalaman aplikasi satu halaman (SPA) yang mulus." },
                        { title: "Estetika Mode Gelap Premium", desc: "UI yang dirancang khusus memanfaatkan Tailwind CSS v4 dan efek Glassmorphism untuk menciptakan lingkungan visual yang canggih dan berpusat pada data." }
                    ],
                    overview: {
                        title: "Menjembatani kesenjangan antara data mentah dan penceritaan kreatif",
                        content: "Proyek ini adalah situs web portofolio pribadi berkinerja tinggi yang dirancang untuk berfungsi sebagai pusat identitas profesional saya. Ini melampaui CV statis tradisional dengan menawarkan narasi interaktif dan responsif tentang perjalanan saya sebagai Calon Analisis Data. Platform ini mengintegrasikan tumpukan teknologi modern untuk menampilkan studi kasus teknis, tonggak profesional, dan sertifikasi dalam lingkungan \"Premium Dark\" yang menarik secara visual."
                    },
                    meta: {
                        projectType: "PERSONAL BRANDING / APLIKASI WEB",
                        services: ["PENGEMBANGAN FRONTEND", "DESAIN UI/UX", "OPTIMALISASI KINERJA"],
                    },
                    context: {
                        title: "Mendefinisikan Ulang Portofolio Data Analyst",
                        content: "Di pasar kerja yang kompetitif, resume PDF seringkali gagal menangkap kedalaman penuh kemampuan teknis dan keterampilan pemecahan masalah kreatif kandidat. Tantangannya adalah membangun platform digital yang melakukan lebih dari sekadar mencantumkan keterampilan—itu perlu menunjukkannya. Tujuannya adalah untuk merekayasa aplikasi yang cepat, responsif, dan mencolok secara visual yang mengatur data proyek yang kompleks (seperti Analisis Wawancara Anthropic dan Studi Lalu Lintas Pangyo) ke dalam antarmuka yang mudah diakses dan ramah pengguna tanpa mengorbankan kinerja.",
                        role: "Bertindak sebagai Pengembang Utama dan Desainer, saya merancang aplikasi dari awal. Saya menggunakan standar web terbaru (React 19 & Tailwind 4) untuk memastikan kualitas kode mencerminkan ketepatan dan perhatian terhadap detail yang sama yang diterapkan dalam pekerjaan analisis data saya."
                    },
                    process: [
                        {
                            title: "1. Arsitektur Komponen",
                            desc: "Untuk memastikan skalabilitas, proyek ini mengadopsi struktur direktori modular. Bagian utama—Hero, About, Skills, dan Projects—dienkapsulasi menjadi komponen React yang dapat digunakan kembali (.jsx). Pendekatan atomik ini memungkinkan manajemen status independen dan debugging yang lebih mudah, mencerminkan pendekatan terstruktur yang digunakan dalam pipa pembersihan data."
                        },
                        {
                            title: "2. Rekayasa UI/UX",
                            desc: "Sistem desain berfokus pada \"Tema Gelap Premium\" untuk mengurangi ketegangan mata dan menonjolkan visualisasi data. Saya mengintegrasikan Framer Motion untuk menangani animasi yang kompleks, menciptakan transisi yang mulus antar bagian. Efek Glassmorphism diterapkan pada kartu dan elemen navigasi untuk menambah kedalaman dan tekstur modern pada antarmuka."
                        },
                        {
                            title: "3. Integrasi Konten",
                            desc: "Platform ini mengumpulkan berbagai titik data dari karir saya:\n\n• Pameran Proyek: Kartu rinci untuk proyek seperti Internship Intelligence dan Dasbor Kevin Book Store.\n• Matriks Keterampilan: Rincian kategori kompetensi teknis (Python, SQL, Power BI).\n• Log Sertifikasi: Garis waktu pencapaian profesional yang terverifikasi."
                        }
                    ],
                    findings: [
                        {
                            title: "Ekosistem Responsif",
                            desc: "Aplikasi ini sepenuhnya responsif di semua area pandang (Seluler, Tablet, Desktop). Dengan memanfaatkan kelas utilitas-pertama Tailwind, tata letak beradaptasi dengan lancar, memastikan detail proyek yang kompleks dapat dibaca di perangkat apa pun."
                        },
                        {
                            title: "Kinerja Generasi Berikutnya",
                            desc: "Memanfaatkan Vite untuk alat build menghasilkan server pengembangan yang secepat kilat dan build produksi yang dioptimalkan. Ini memastikan bahwa perekrut dan pengunjung mengalami nol gesekan saat menavigasi melalui bagian konten yang berat."
                        },
                        {
                            title: "Navigasi Interaktif",
                            desc: "Sistem navigasi yang canggih menghubungkan bagian-bagian komprehensif (Hero, Experience, Projects) dengan mulus. Integrasi Lucide React menyediakan bahasa ikonografis yang konsisten yang memandu perjalanan pengguna secara intuitif."
                        }
                    ]
                }
            },
            'antropics-interview': {
                title: 'Wawancara Antropics',
                client: 'PERSONAL',
                location: 'GLOBAL',
                desc: 'Proyek wawancara teknis yang berfokus pada pemecahan masalah dan algoritma menggunakan Python.',
                details: {
                    header: "ANTHROPIC – MENAFSIRKAN PERILAKU TENAGA KERJA & KEPERCAYAAN PADA AI",
                    subheader: "ANALISIS DATA | PYTHON",
                    stats: [
                        { title: "3 Persona Berbeda", desc: "Diidentifikasi Menggunakan K-Means Clustering pada 12.076 putaran interaksi, kami berhasil mengelompokkan pengguna menjadi tiga kelompok perilaku yang berbeda, mengungkapkan arketipe \"Micromanager\" tersembunyi yang sebelumnya tidak diketahui dalam laporan standar." },
                        { title: "8.64% Tingkat Halusinasi", desc: "Pipa NLP yang kuat mengukur \"Masalah Kepercayaan\" tertentu. Kami mengidentifikasi bahwa hampir 9% interaksi mengandung kata kunci tertentu yang terkait dengan kesalahan atau halusinasi, yang berkorelasi langsung dengan frustrasi pengguna." },
                        { title: "Wawasan Pengguna Berbasis Data", desc: "Dengan mengubah teks tidak terstruktur menjadi jaringan semantik, kami menggeser pemahaman kepuasan pengguna—membuktikan bahwa itu berkorelasi dengan \"Hasil\" daripada \"Kemudahan Penggunaan,\" memandu strategi produk AI di masa depan." }
                    ],
                    overview: {
                        title: "Menerjemahkan percakapan tidak terstruktur menjadi wawasan strategis",
                        content: "Proyek ini adalah analisis mendalam dari dataset \"Pewawancara Anthropic\", mengeksplorasi bagaimana 1.250 profesional di berbagai sektor mengintegrasikan AI ke dalam alur kerja harian mereka. Ini mengotomatiskan ekstraksi pola kualitatif—dari pemicu frustrasi hingga kematangan adopsi—menggunakan Pembelajaran Mesin Tanpa Pengawasan. Hasilnya adalah dasbor komprehensif yang mengubah teks mentah menjadi peta strategis kolaborasi manusia-AI."
                    },
                    meta: {
                        projectType: "STUDI KASUS PERSONAL / SAINS DATA",
                        services: ["PIPA ETL", "ANALISIS NLP", "CLUSTERING PERILAKU", "VISUALISASI DATA"],
                    },
                    context: {
                        title: "Membuka \"Kotak Hitam\" Interaksi Pengguna",
                        content: "Saat menganalisis data wawancara skala besar, pengkodean manual tradisional tidak efisien dan rentan terhadap bias. Dataset mentah berisi lebih dari 12.000 putaran percakapan dengan konteks yang bervariasi—dari \"Ilmuwan\" yang memeriksa fakta hingga \"Kreatif\" yang bertukar pikiran. Tantangannya adalah melampaui penghitungan kata kunci sederhana. Kami perlu memahami struktur interaksi: Mengapa pengguna frustrasi? Siapa yang mempercayai AI secara implisit, dan siapa yang mengelolanya secara mikro? Tujuannya adalah membangun kerangka kerja analitis yang dapat diskalakan untuk menjawab pertanyaan-pertanyaan ini tanpa intervensi manusia.",
                        role: "Bertindak sebagai Analis Data dan Insinyur Visualisasi, saya merekayasa pipa ujung-ke-ujung. Kontribusi saya melampaui perhitungan—saya merancang arsitektur semantik untuk menafsirkan \"makna\" dan membangun frontend interaktif untuk mengomunikasikan temuan ini kepada pemangku kepentingan secara efektif."
                    },
                    process: [
                        {
                            title: "1. Penyerapan & Pembersihan Data",
                            desc: "Fondasi utamanya adalah proses ETL yang ketat. Menggunakan Python dan Regex, saya mengurai log transkrip mentah untuk memisahkan peran \"Pengguna\" dan \"Asisten\". Langkah kritis adalah pengembangan Daftar Kata Henti Khusus Domain—menghapus pengisi percakapan (misalnya, \"saya pikir,\" \"mungkin\") untuk mengisolasi kata kunci niat bernilai tinggi seperti \"kode,\" \"draf,\" atau \"verifikasi.\""
                        },
                        {
                            title: "2. Analisis Jaringan Semantik",
                            desc: "Untuk memahami konteks emosi pengguna, saya menggunakan NetworkX untuk membangun grafik ko-okurensi. Daripada menebak mengapa pengguna merasa \"Frustrasi,\" jaringan mengungkapkan bobot tepi yang kuat yang menghubungkan \"Frustrasi\" ke \"Halusinasi\" dan \"Konteks.\" Ini memberikan pandangan diagnostik tentang titik nyeri pengguna yang dilewatkan oleh analisis sentimen sederhana."
                        },
                        {
                            title: "3. Clustering Perilaku (K-Means)",
                            desc: "Saya merekayasa fitur-fitur seperti Rata-rata Panjang Prompt, Kompleksitas Kosakata, dan Jumlah Perbaikan. Dengan menerapkan PCA (Analisis Komponen Utama) dan K-Means Clustering, saya memproyeksikan data pengguna berdimensi tinggi ke dalam matriks 2D, mengungkapkan tiga kluster tingkat kematangan pengguna yang berbeda."
                        }
                    ],
                    findings: [
                        {
                            title: "Anomali \"Micromanager\"",
                            desc: "Asumsi standar menunjukkan bahwa \"Power Users\" paling mempercayai AI. Analisis saya membuktikan sebaliknya. Apa yang kami temukan:\n\n• Mengidentifikasi Kluster 1 (Arsitek/Micromanager) yang memiliki skor kosakata teknis tertinggi (5.83).\n• Anehnya, kelompok ini memiliki Tingkat Perbaikan tertinggi (26 revisi per sesi).\n\nDampak: Membuktikan bahwa adopsi teknis memerlukan transparansi model yang lebih tinggi, karena para ahli memperlakukan AI sebagai \"Magang Junior\" yang membutuhkan pengawasan konstan."
                        },
                        {
                            title: "Paradoks Kepercayaan",
                            desc: "Pengguna melaporkan perasaan campur aduk antara kepuasan dan frustrasi. Apa yang kami temukan:\n\n• Analisis semantik memisahkan emosi ini. \"Frustrasi\" secara struktural terkait dengan Kehilangan Waktu dan Ketidakakuratan.\n• \"Kepuasan\" secara struktural terkait dengan Hasil dan Output.\n\nDampak: Pengguna bersedia mentolerir proses yang sulit (gesekan) jika hasil akhirnya nyata, menggeser fokus dari \"poles UI\" ke \"Model Capability.\""
                        },
                        {
                            title: "Dialek Spesifik Sektor",
                            desc: "Profesi yang berbeda berbicara dalam \"Bahasa Data\" yang berbeda. Apa yang kami temukan:\n\n• Tenaga Kerja: Berfokus pada Efisiensi (Kata Kunci: Waktu, Bantuan, Tugas).\n• Kreatif: Berfokus pada Proses (Kata Kunci: Ide, Brainstorm).\n• Ilmuwan: Berfokus pada Validitas (Kata Kunci: Riset, Data).\n\nDampak: menunjukkan bahwa strategi AI \"Satu Ukuran untuk Semua\" tidak efektif; prompt harus disesuaikan dengan domain profesional."
                        }
                    ]
                }
            },
            'internship-intelligence': {
                title: 'Internship Intelligence',
                client: 'PERSONAL',
                location: 'INDONESIA',
                desc: 'Analisis data lowongan kerja teknologi untuk mengidentifikasi tren keterampilan. Melibatkan pengambilan data (API), ETL, dan analisis menggunakan Python.',
                details: {
                    header: "MAGANG INTEL – DASBOR INTELIJEN PASAR MAGANG",
                    subheader: "VISUALISASI DATA | REKAYASA FULL STACK",
                    stats: [
                        { title: "Penilaian Kompetisi Real-time", desc: "Merekayasa algoritma khusus untuk menghitung \"Rasio Pelamar-terhadap-Kuota,\" memberikan penilaian risiko instan untuk ribuan lowongan magang di seluruh Indonesia." },
                        { title: "Pipa ETL Otomatis", desc: "Membangun pipa data Python yang memulihkan diri sendiri yang terintegrasi dengan GitHub Actions, memastikan kesegaran dataset dengan pembaruan otomatis interval 6 jam tanpa intervensi manual." },
                        { title: "Kinerja Web Generasi Berikutnya", desc: "Dikembangkan menggunakan Next.js 16 (App Router) dan React 19, memberikan antarmuka yang sangat responsif dan padat data yang mempertahankan kinerja tinggi bahkan saat merender dataset besar." }
                    ],
                    overview: {
                        title: "Mengubah data lowongan yang buram menjadi wawasan yang dapat ditindaklanjuti",
                        content: "Magang Intel adalah dasbor analitik komprehensif yang dirancang untuk memecahkan asimetri informasi di pasar magang Indonesia (MagangHub & Kemnaker). Dengan mengumpulkan titik data yang tersebar—kuota, jumlah pelamar, dan metrik lokasi—platform ini memberdayakan kandidat untuk membuat keputusan karir berbasis data. Ini berfungsi tidak hanya sebagai papan pekerjaan, tetapi sebagai alat strategis untuk menganalisis probabilitas dan kompetisi."
                    },
                    meta: {
                        projectType: "PRODUK DATA / APLIKASI WEB",
                        services: ["REKAYASA DATA", "PENGEMBANGAN FRONTEND", "OTOMASI"],
                    },
                    context: {
                        title: "Menavigasi Pasar Kompetisi Tinggi Secara Buta",
                        content: "Pelamar magang sering menghadapi skenario \"kotak hitam\": mereka melamar posisi tanpa mengetahui tingkat kejenuhan lowongan. Portal resmi seringkali tidak memiliki wawasan granular mengenai rasio kompetisi. Tantangannya adalah membangun sistem yang mengikis, membersihkan, dan menganalisis data publik ini untuk mengungkapkan pola tersembunyi. Tujuannya adalah untuk menciptakan mekanisme transparan di mana pengguna dapat langsung mengidentifikasi peluang \"Risiko Rendah\" (Peluang Tinggi) vs \"Risiko Tinggi\" (Jenuh).",
                        role: "Saya beroperasi sebagai Pengembang End-to-End, menjembatani kesenjangan antara Analisis Data dan Rekayasa Perangkat Lunak. Saya merancang arsitektur pipa backend Python untuk menangani keandalan data dan merancang antarmuka frontend untuk memastikan keterbacaan data."
                    },
                    process: [
                        {
                            title: "1. Arsitektur Pipa Data",
                            desc: "Keandalan adalah yang terpenting. Saya merekayasa skrip ETL (Extract, Transform, Load) berbasis Python menggunakan Pandas dan PyArrow untuk pemrosesan data yang efisien. Pipa ini dikemas dalam alur kerja GitHub Actions, memicu pengambilan otomatis setiap 6 jam untuk memastikan dasbor mencerminkan status pasar terbaru dari API MagangHub/Pantauloker."
                        },
                        {
                            title: "2. Skor Algoritmik",
                            desc: "Angka mentah seringkali tidak berarti tanpa konteks. Saya menerapkan logika penilaian yang menghitung Rasio Kompetisi (Pelamar / Kuota). Metrik turunan ini bertindak sebagai inti \"Intelijen\" platform, memungkinkan pengguna untuk menyortir lowongan tidak hanya berdasarkan nama, tetapi berdasarkan probabilitas strategis."
                        },
                        {
                            title: "3. Implementasi UI/UX",
                            desc: "Memvisualisasikan ribuan baris memerlukan kinerja. Memanfaatkan Komponen Server Next.js 16, dasbor merender grid data kompleks secara instan. Saya mengintegrasikan Tailwind CSS v4 untuk estetika yang bersih dan bebas gangguan serta Recharts untuk memvisualisasikan tren makro, memastikan pengalaman pengguna berfokus pada konsumsi wawasan."
                        }
                    ],
                    findings: [
                        {
                            title: "Grid Data Cerdas",
                            desc: "Tabel data yang sepenuhnya responsif dan dapat diurutkan yang menangani logika penyaringan kompleks (Rasio Naik/Turun, Lokasi, Kategori) di sisi klien, memungkinkan eksplorasi peluang yang cepat."
                        },
                        {
                            title: "Pelacak Status Aplikasi",
                            desc: "Di luar analisis pasar, platform ini mengintegrasikan fitur pelacak pribadi. Pengguna dapat memverifikasi status aplikasi mereka melalui integrasi email, menyediakan hub terpusat untuk riset pasar dan pemantauan aplikasi pribadi."
                        },
                        {
                            title: "Visualisasi Garis Waktu Resmi",
                            desc: "Untuk membantu perencanaan, dasbor menyertakan komponen garis waktu dinamis yang memvisualisasikan fase program kritis (Seleksi, Pengumuman, Onboarding), memastikan kandidat tetap selaras dengan jadwal resmi Kemnaker."
                        }
                    ]
                }
            },
            'ivy-design-system': {
                title: 'Sistem Desain Ivy',
                client: 'OPEN SOURCE',
                location: 'GLOBAL',
                desc: 'Implementasi web responsif dari sistem desain "Ivy". Menampilkan tata letak offset-grid, tekstur noise, dan animasi fisika pegas yang halus.',
            },
            'kevin-book-store': {
                title: 'Toko Buku Kevin',
                client: 'KEVIN BOOKS',
                location: 'YOGYAKARTA',
                desc: 'Membangun pipa Excel Power Query otomatis; mengurangi waktu pelaporan sebesar 80%. Model Peramalan Permintaan: meningkatkan presisi stok ulang sebesar 25%.',
            },
            'awing-body-repair': {
                title: 'AWING Body Repair',
                client: 'AWING',
                location: 'DEPOK',
                desc: 'Halaman arahan resmi untuk AWING Body Repair & Cat. Menampilkan fokus konversi WhatsApp dan optimasi SEO lokal.',
            },
            'road-traffic-analysis': {
                title: 'Analisis Lalu Lintas — Simulasi Jalan Pangyo',
                client: 'PENELITIAN',
                location: 'KOREA',
                desc: 'Analisis data eksplorasi dari 266 ribu catatan; korelasi (−0.59) antara hunian & kecepatan; visualisasi dengan Seaborn & Matplotlib.',
                details: {
                    header: "ANALISIS LALU LINTAS JALAN – DATASET IEEE PANGYO",
                    subheader: "PENELITIAN MENGEMUDI OTONOM | ANALISIS DATA",
                    stats: [
                        { title: "Simulasi VISSIM", desc: "Analisis data eksplorasi dari 266 ribu catatan dari simulasi VISSIM yang digunakan untuk penelitian mengemudi otonom." },
                        { title: "Korelasi Kuat", desc: "Mengidentifikasi korelasi negatif yang kuat (-0,59) antara hunian dan kecepatan, memvalidasi model arus lalu lintas." },
                        { title: "Visualisasi", desc: "Menghasilkan visualisasi komprehensif menggunakan Seaborn dan Matplotlib untuk mengilustrasikan pola lalu lintas." }
                    ],
                    overview: {
                        title: "Menganalisis Pola Lalu Lintas untuk Sistem Otonom",
                        content: "Proyek ini melibatkan analisis rinci dari dataset lalu lintas mengemudi otonom IEEE Pangyo. Tujuannya adalah untuk memahami karakteristik arus lalu lintas dan memvalidasi data menggunakan Diagram Dasar Arus Lalu Lintas. Dengan memeriksa hubungan antara kecepatan, kepadatan (hunian), dan arus (flow), kami mengidentifikasi fase lalu lintas utama dan anomali yang penting untuk mengkalibrasi algoritma mengemudi otonom."
                    },
                    meta: {
                        projectType: "PENELITIAN / ANALISIS DATA",
                        services: ["ANALISIS DATA", "SIMULASI VISSIM", "PEMODELAN STATISTIK"],
                    },
                    context: {
                        title: "Memvalidasi Data Simulasi",
                        content: "Keakuratan dalam data simulasi sangat penting untuk melatih kendaraan otonom yang aman. Tantangannya adalah memverifikasi apakah output simulasi VISSIM mematuhi teori arus lalu lintas yang mapan. Kami perlu mengidentifikasi apakah 'Inversi Hunian'—fenomena di mana pembacaan sensor mungkin salah merepresentasikan kepadatan—memengaruhi keandalan dataset."
                        , role: "Analis Data yang bertanggung jawab untuk membersihkan, memproses, dan memvisualisasikan output simulasi VISSIM untuk mendapatkan karakteristik lalu lintas fisik."
                    },
                    process: [
                        {
                            title: "1. Pra-pemrosesan Data",
                            desc: "Membersihkan log output VISSIM mentah, menangani nilai yang hilang, dan menyinkronkan cap waktu di beberapa lokasi sensor."
                        },
                        {
                            title: "2. Pembuatan Diagram Dasar",
                            desc: "Memplot hubungan antara Arus (q), Kepadatan (k), dan Kecepatan (v). Menggunakan diagram ini untuk mengidentifikasi fase lalu lintas arus bebas vs macet."
                        },
                        {
                            title: "3. Koreksi Hunian",
                            desc: "Mengidentifikasi ketidaksesuaian dalam data hunian mentah dan menerapkan teknik koreksi untuk menyelaraskan data dengan model lalu lintas teoritis."
                        }
                    ],
                    findings: [
                        {
                            title: "Korelasi Kecepatan vs Hunian",
                            desc: "Menetapkan korelasi negatif yang kuat (r = -0.58) antara Kecepatan Rata-rata dan Hunian Terkoreksi, mengonfirmasi transisi dari arus bebas ke kemacetan."
                        },
                        {
                            title: "Identifikasi Kapasitas",
                            desc: "mengidentifikasi kapasitas jalan sekitar 3690 kendaraan/jam, terjadi pada hunian 0,80."
                        },
                        {
                            title: "Estimasi Kecepatan Arus Bebas",
                            desc: "Memperkirakan Kecepatan Arus Bebas sekitar 185 km/jam berdasarkan hubungan Kecepatan-Arus."
                        }
                    ],
                    images: [
                        { src: "/images/pangyo/tripartite_diagram.png", title: "Gambar 2: Analisis Diagram Dasar Tripartit (Kecepatan vs Hunian / Arus vs Hunian / Kecepatan vs Arus)" },
                        { src: "/images/pangyo/occupancy_inversion.png", title: "Gambar 3: Dampak Inversi Hunian pada Hubungan Lalu Lintas (Hunian Mentah vs Terkoreksi)" }
                    ]
                }
            }
        },
        footer: {
            rights: 'Hak cipta dilindungi undang-undang.',
            privacy: 'Kebijakan Privasi',
            terms: 'Syarat Layanan'
        }
    }
};
