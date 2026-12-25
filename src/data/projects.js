/**
 * Editable projects & case studies data for Dinesh Reddy Chada's portfolio.
 *
 * To add a new project:
 *   1. Add an entry to the `projects` array with a unique `slug`.
 *   2. Set `published: true` when ready to display it in Featured Projects.
 *   3. Add real URLs to `links.github`, `links.dataset`, or `links.live` (empty strings stay hidden).
 *   4. Add verified outputs to `visualizations` and set `results.verified: true` once confirmed.
 */
export const projectsSection = {
  badgeHighlight: 'Notable',
  badgeRest: 'Projects',
  label: '03 / PROJECTS',
  heading: 'Notable Projects',
  description:
    'A selection of my machine learning and data analytics projects focused on real-world problems.',
};

export const projects = [
  {
    slug: 'crop-yield-prediction',
    number: '01',
    published: true,
    status: 'Completed',
    title: 'Crop Yield Prediction Using Machine Learning Algorithms',
    category: 'Machine Learning · Agriculture Analytics',
    shortDescription:
      'Developed a crop yield prediction system using agricultural and environmental data to support data-driven agricultural decision-making.',
    technologies: [
      'Python',
      'Random Forest',
      'RNN',
      'LSTM',
      'Data Preprocessing',
      'Predictive Analytics',
    ],
    showcase: {
      kicker: 'PREDICTIVE ANALYTICS & ML',
      bannerTitle: 'CROP YIELD PREDICTION USING MACHINE LEARNING',
      bannerSubtitle: 'DATA ANALYTICS PORTFOLIO | DINESH REDDY CHADA',
      leftTags: ['Rainfall', 'Temperature', 'Season', 'Area'],
      dashboardTitle: 'CROP YIELD PREDICTIVE DASHBOARD',
      dashboardBadge: 'ML MODEL SUITE',
      kpis: [
        {
          label: 'MODELS TRAINED',
          value: '3 Algorithms',
          subtitle: 'RF · RNN · LSTM',
        },
        {
          label: 'INPUT FEATURES',
          value: '4 Core Drivers',
          subtitle: 'Rain · Temp · Season · Area',
        },
        {
          label: 'PIPELINE STAGE',
          value: 'Preprocessed',
          subtitle: 'Feature Ready Dataset',
        },
      ],
      leftCard: {
        title: 'FEATURE DRIVERS',
        type: 'bars',
        items: [
          { label: 'Rainfall', fillPercent: 86 },
          { label: 'Temperature', fillPercent: 78 },
          { label: 'Season', fillPercent: 70 },
          { label: 'Area', fillPercent: 82 },
        ],
      },
      rightCard: {
        title: 'ARCHITECTURE COMPARISON',
        type: 'comparison',
        legendPrimary: 'Random Forest',
        legendSecondary: 'RNN / LSTM',
      },
    },
    footerMeta: {
      summarySegments: [
        { text: 'Developed a ', highlight: false },
        { text: 'crop yield prediction system', highlight: true },
        {
          text: ' using historical agricultural and climate parameters (Rainfall, Temperature, Season, and Area) with ',
          highlight: false,
        },
        { text: 'Random Forest, RNN, and LSTM', highlight: true },
        {
          text: ' models to support data-driven agricultural decision-making.',
          highlight: false,
        },
      ],
      tools: 'Python · Data Preprocessing · Predictive Analytics',
      analysisLabel: 'Models / Analysis',
      analysisValue: 'Random Forest · RNN · LSTM',
    },
    coverImage: {
      src: '/images/crop-yield-fields.jpg',
      alt: 'Bright golden-hour aerial photograph of terraced green agricultural crop fields with subtle cyan and amber precision-agriculture grid contours',
      fit: 'cover',
      isIllustrative: true,
      badge: 'Editorial Cover',
      caption:
        'Illustrative precision agriculture visual representing green crop fields and environmental telemetry modeling (not an experimental model output).',
    },
    snapshot: [
      { label: 'Models', value: 'RF · RNN · LSTM' },
      { label: 'Core Inputs', value: 'Rain · Temp · Season · Area' },
      { label: 'Pipeline', value: 'Preprocessed ML Workflow' },
    ],
    overview:
      'Agriculture planning relies heavily on understanding how environmental conditions and seasonal cultivation area influence crop output. This project builds a predictive analytics workflow using historical agricultural and climate parameters to estimate crop yield and support informed agricultural decision-making.',
    problemStatement:
      'Crop productivity fluctuates across seasons and regions due to variations in rainfall, temperature, and land utilization. Without structured predictive analysis, farmers and planners face uncertainty when forecasting expected yields or planning resource allocation.',
    objectives: [
      'Prepare and clean historical agricultural and environmental records for predictive modeling.',
      'Incorporate key agronomic and climate inputs including rainfall, temperature, season, and cultivation area.',
      'Train and compare machine learning and sequence-based models (Random Forest, RNN, and LSTM) for crop yield prediction.',
      'Translate environmental patterns into structured yield estimates that support data-driven agricultural decisions.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Agricultural Dataset Collection',
        detail:
          'Gathered historical agricultural production records alongside environmental attributes covering rainfall, temperature, season, and cultivated area.',
      },
      {
        step: '02',
        title: 'Data Preprocessing',
        detail:
          'Cleaned raw records by handling missing values, standardizing seasonal categories, and checking numeric distributions across environmental variables.',
      },
      {
        step: '03',
        title: 'Feature Preparation',
        detail:
          'Structured input features (Rainfall, Temperature, Season, and Area) and formatted sequential/tabular representations suitable for model training.',
      },
      {
        step: '04',
        title: 'Machine Learning Model Training',
        detail:
          'Trained predictive models using Random Forest, Recurrent Neural Network (RNN), and Long Short-Term Memory (LSTM) architectures.',
      },
      {
        step: '05',
        title: 'Crop Yield Prediction',
        detail:
          'Generated crop yield forecasts from unseen environmental and seasonal input combinations to evaluate practical usability.',
      },
      {
        step: '06',
        title: 'Model Evaluation',
        detail:
          'Evaluation metrics and comparative error analysis will be documented here once verified benchmark logs are attached.',
      },
    ],
    dataPreparation: {
      summary:
        'Input data was structured around four primary environmental and cultivation parameters before encoding categorical seasons and scaling continuous measurements.',
      parameters: ['Rainfall', 'Temperature', 'Season', 'Area'],
    },
    modelDevelopment: {
      summary:
        'Both tree-based ensemble learning and recurrent deep learning approaches were explored to model non-linear relationships between climate factors and yield.',
      models: ['Random Forest', 'RNN', 'LSTM'],
      highlights: [
        'Agricultural data analysis',
        'Feature preparation',
        'Predictive model development',
        'Data-driven agricultural decisions',
      ],
    },
    // Add actual project screenshots here when available: { src, alt, caption }
    visualizations: [],
    results: {
      verified: false,
      summary:
        'Quantitative accuracy metrics and model comparison scores are intentionally omitted until verified experimental outputs are added.',
      limitations: [
        'Prediction reliability depends on the completeness and regional coverage of historical rainfall and temperature records.',
        'External factors such as soil nutrient profiles, irrigation practices, and pest events are not captured in the four core parameters.',
      ],
    },
    links: {
      // Supply verified URLs when ready; empty strings hide the buttons automatically
      github: '',
      dataset: '',
      live: '',
    },
  },
  {
    slug: 'urban-road-extraction',
    number: '02',
    published: true,
    status: 'Completed',
    title: 'Urban Road Extraction from High-Resolution Satellite Images',
    category: 'Machine Learning · Satellite Image Analysis',
    shortDescription:
      'Developed a machine learning-based road extraction system using high-resolution satellite imagery to identify urban road networks.',
    technologies: [
      'Machine Learning',
      'Image Processing',
      'Feature Engineering',
      'Satellite Image Analysis',
    ],
    showcase: {
      kicker: 'SATELLITE IMAGE ANALYSIS',
      bannerTitle: 'URBAN ROAD EXTRACTION FROM SATELLITE IMAGES',
      bannerSubtitle: 'DATA ANALYTICS PORTFOLIO | DINESH REDDY CHADA',
      leftTags: ['Satellite Imagery', 'Preprocessing', 'Feature Eng.', 'GIS'],
      dashboardTitle: 'URBAN ROAD EXTRACTION DASHBOARD',
      dashboardBadge: 'GEOSPATIAL PIPELINE',
      kpis: [
        {
          label: 'INPUT IMAGERY',
          value: 'High-Res Tiles',
          subtitle: 'Urban Satellite Scenes',
        },
        {
          label: 'CORE APPROACH',
          value: 'Feature Eng.',
          subtitle: 'Spatial & Edge Extraction',
        },
        {
          label: 'TARGET DOMAIN',
          value: 'GIS Mapping',
          subtitle: 'Smart City Infrastructure',
        },
      ],
      leftCard: {
        title: 'EXTRACTION PIPELINE',
        type: 'workflow',
        steps: [
          { num: '01', label: 'Image Prep & Normalization' },
          { num: '02', label: 'Spatial Feature Engineering' },
          { num: '03', label: 'Road Network Extraction' },
        ],
      },
      rightCard: {
        title: 'ROAD NETWORK TOPOLOGY',
        type: 'topology',
        legendPrimary: 'Urban Grid',
        legendSecondary: 'Extracted Roads',
      },
    },
    footerMeta: {
      summarySegments: [
        { text: 'Built a machine learning pipeline for ', highlight: false },
        { text: 'urban road network extraction', highlight: true },
        {
          text: ' from high-resolution satellite imagery using ',
          highlight: false,
        },
        { text: 'image preprocessing and spatial feature engineering', highlight: true },
        {
          text: ' for GIS and smart city planning applications.',
          highlight: false,
        },
      ],
      tools: 'Image Processing · Feature Engineering · Satellite Image Analysis',
      analysisLabel: 'Applications',
      analysisValue: 'Geographic Information Systems (GIS) · Smart City Planning · Urban Infrastructure',
    },
    coverImage: {
      src: '/images/urban-road-editorial.jpg',
      alt: 'Top-down nadir satellite view of urban city blocks contrasted with glowing amber-gold highways and cyan street network overlays',
      fit: 'cover',
      isIllustrative: true,
      badge: 'Editorial Cover',
      caption:
        'Illustrative aerial cartography visual representing urban satellite imagery and extracted road corridors (not an actual model segmentation output).',
    },
    snapshot: [
      { label: 'Approach', value: 'Image Processing · ML' },
      { label: 'Feature Focus', value: 'Spatial & Edge Cues' },
      { label: 'Applications', value: 'GIS · Smart City Planning' },
    ],
    overview:
      'Accurate urban road maps are essential for modern geospatial workflows, yet manual digitization from aerial imagery is slow and difficult to keep current. This project implements a machine learning-based satellite image analysis pipeline to detect and extract urban road networks from high-resolution imagery.',
    problemStatement:
      'Rapid urban expansion continuously alters road infrastructure, while dense buildings, shadows, trees, and varying surface materials make automated road identification from satellite imagery challenging.',
    objectives: [
      'Prepare high-resolution satellite imagery suitable for automated urban road detection.',
      'Apply image preprocessing and feature engineering to enhance road boundaries and structural cues.',
      'Train a machine learning pipeline to distinguish urban road networks from surrounding land cover.',
      'Analyze extracted road structures for downstream GIS and smart city planning applications.',
    ],
    methodology: [
      {
        step: '01',
        title: 'Satellite Image Preparation',
        detail:
          'Organized high-resolution urban satellite tiles and prepared consistent spatial inputs for downstream processing.',
      },
      {
        step: '02',
        title: 'Image Preprocessing',
        detail:
          'Applied image normalization and spatial enhancement techniques to reduce visual noise and clarify road corridors.',
      },
      {
        step: '03',
        title: 'Feature Engineering',
        detail:
          'Extracted spatial, textural, and edge-oriented features to separate continuous road surfaces from buildings and vegetation.',
      },
      {
        step: '04',
        title: 'Model Training',
        detail:
          'Trained the machine learning classifier on prepared image features to identify road pixels and connected segments.',
      },
      {
        step: '05',
        title: 'Urban Road Extraction',
        detail:
          'Produced extracted road network masks delineating primary and secondary urban streets from satellite scenes.',
      },
      {
        step: '06',
        title: 'Analysis of Extracted Road Networks',
        detail:
          'Reviewed continuity and structural coverage of the extracted urban road layouts for geospatial utility.',
      },
    ],
    dataPreparation: {
      summary:
        'High-resolution satellite scenes underwent preparation and preprocessing to standardize pixel ranges and emphasize linear road geometry prior to feature extraction.',
      parameters: [
        'High-resolution satellite imagery',
        'Image preprocessing',
        'Spatial & visual feature engineering',
      ],
    },
    modelDevelopment: {
      summary:
        'Engineered visual features were used to train the machine learning extraction pipeline, focusing on isolating urban road networks for geospatial analysis.',
      models: [],
      highlights: [
        'Geographic Information Systems (GIS)',
        'Smart city planning',
        'Urban infrastructure analysis',
      ],
      highlightsLabel: 'Real-World Applications',
    },
    // Add actual original vs. extracted road network comparisons here when available: { src, alt, caption }
    visualizations: [],
    results: {
      verified: false,
      summary:
        'Visual comparisons of original satellite inputs and extracted road masks, along with verified evaluation metrics, will be displayed here once actual project outputs are attached.',
      limitations: [
        'Dense tree canopies, tall building shadows, and heavy cloud cover can occlude narrow urban streets in overhead imagery.',
        'Model performance metrics are intentionally omitted until verified output comparisons are added.',
      ],
    },
    links: {
      github: '',
      dataset: '',
      live: '',
    },
  },
  {
    slug: 'financial-fraud-detection',
    published: false,
    status: 'Draft',
    title: 'Financial Fraud Detection & Transaction Intelligence',
    category: 'Data Analytics · Business Intelligence',
    shortDescription:
      'Transaction intelligence and anomaly exploration pipeline (draft structure reserved for future publication once implementation details are confirmed).',
    technologies: ['Python', 'MySQL', 'Power BI'],
    coverImage: {
      src: '',
      alt: '',
      isIllustrative: true,
      caption: '',
    },
    overview: '',
    problemStatement: '',
    objectives: [],
    methodology: [],
    dataPreparation: {
      summary: '',
      parameters: [],
    },
    modelDevelopment: {
      summary: '',
      models: [],
      highlights: [],
    },
    visualizations: [],
    results: {
      verified: false,
      summary: '',
      limitations: [],
    },
    links: {
      github: '',
      dataset: '',
      live: '',
    },
  },
];

export function getPublishedProjects() {
  return projects.filter((project) => project.published);
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.published && project.slug === slug) || null;
}
