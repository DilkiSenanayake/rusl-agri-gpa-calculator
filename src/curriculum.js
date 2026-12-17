/**
 * RUSL Faculty of Agriculture — BSc Hons (Agriculture) Curriculum
 * Source: Prospectus 2021 - 2025 (Sections 5.0 & 6.0)
 *
 * `nonGpa: true` corresponds to courses superscripted with `**` in the prospectus
 * ("credited and not contributing to the GPA").
 */

export const CORE_SEMESTERS = {
  y1s1: {
    id: 'y1s1',
    label: 'Y1S1 Only',
    sublabel: 'Core Programme',
    courses: [
      { code: 'ES 1101', name: 'Analytical Chemistry', credits: 2 },
      { code: 'ES 1102', name: 'Engineering Physics', credits: 2, nonGpa: true },
      { code: 'ES 1103', name: 'Farm Power Engineering', credits: 2 },
      { code: 'ES 1104', name: 'Hydrology and Climatology', credits: 2 },
      { code: 'AS 1101', name: 'Basic Mathematics', credits: 2, nonGpa: true },
      { code: 'AS 1102', name: 'Fundamentals of Organizational Management and Behaviour', credits: 2 },
      { code: 'AF 1101', name: 'Introduction to Animal Production and Aquaculture', credits: 2 },
      { code: 'PS 1101', name: 'Principles of Agronomy', credits: 2 },
      { code: 'PS 1102', name: 'Plant Systematics', credits: 2 },
      { code: 'EG 1101', name: 'General English I', credits: 2, nonGpa: true },
      { code: 'IT 1101', name: 'Information and Communication Technology I', credits: 2, nonGpa: true },
    ],
  },
  y1s2: {
    id: 'y1s2',
    label: 'Y1S2 Only',
    sublabel: 'Core Programme',
    courses: [
      { code: 'ES 1201', name: 'Introductory Soil Science', credits: 2 },
      { code: 'ES 1202', name: 'Soil-Plant-Water Dynamics', credits: 2 },
      { code: 'AS 1201', name: 'Principles of Entrepreneurship and Agribusiness', credits: 2 },
      { code: 'AF 1201', name: 'Anatomy and Physiology of Farm Animals', credits: 2 },
      { code: 'AF 1202', name: 'Animal Nutrition and Feeding', credits: 2 },
      { code: 'AF 1203', name: 'Biochemistry', credits: 2 },
      { code: 'PS 1201', name: 'Principles of Horticulture', credits: 2 },
      { code: 'PS 1202', name: 'Principles of Entomology', credits: 2 },
      { code: 'PS 1203', name: 'Plant Physiology', credits: 2 },
      { code: 'EG 1201', name: 'General English II', credits: 2, nonGpa: true },
      { code: 'IT 1201', name: 'Information and Communication Technology II', credits: 2, nonGpa: true },
    ],
  },
  y2s1: {
    id: 'y2s1',
    label: 'Y2S1 Only',
    sublabel: 'Core Programme',
    courses: [
      { code: 'ES 2101', name: 'Agricultural Mechanization & Automation', credits: 2 },
      { code: 'ES 2102', name: 'Soil Health and Fertility Management', credits: 2 },
      { code: 'AS 2101', name: 'Agricultural Communication', credits: 2 },
      { code: 'AS 2102', name: 'Basic Statistics', credits: 2 },
      { code: 'AS 2103', name: 'Principles of Economics', credits: 2 },
      { code: 'AF 2101', name: 'Poultry and Swine Production', credits: 2 },
      { code: 'AF 2102', name: 'Principles of Food Science and Technology', credits: 2 },
      { code: 'PS 2101', name: 'Perennial Crop Production I: Tea and Rubber', credits: 2 },
      { code: 'PS 2102', name: 'Commercial Horticulture', credits: 2 },
      { code: 'PS 2103', name: 'Genetics and Plant Breeding', credits: 2 },
      { code: 'EG 2101', name: 'English Language for Higher Education', credits: 2 },
    ],
  },
  y2s2: {
    id: 'y2s2',
    label: 'Y2S2 Only',
    sublabel: 'Core Programme',
    courses: [
      { code: 'ES 2201', name: 'Irrigation and Water Management', credits: 2 },
      { code: 'AS 2201', name: 'Applied Farming Systems', credits: 2 },
      { code: 'AS 2202', name: 'Experimental Methods in Agricultural Research', credits: 2 },
      { code: 'AS 2203', name: 'Principles of Agri-food Marketing', credits: 2 },
      { code: 'AF 2201', name: 'Ruminant Management', credits: 2 },
      { code: 'AF 2202', name: 'Principles of Postharvest Technology', credits: 2 },
      { code: 'PS 2201', name: 'Field Crop Production', credits: 2 },
      { code: 'PS 2202', name: 'Perennial Crop Production II: Coconut, Spice and Beverage Crops', credits: 2 },
      { code: 'PS 2203', name: 'Forest Ecosystems Management', credits: 2 },
      { code: 'PS 2204', name: 'Agricultural Microbiology and Phytopathology', credits: 3 },
      { code: 'CC 2201', name: 'Career Development', credits: 2 },
    ],
  },
  y3s1: {
    id: 'y3s1',
    label: 'Y3S1 Only',
    sublabel: 'Core Programme',
    courses: [
      { code: 'ES 3101', name: 'Engineering Drawing and Land Surveying', credits: 2 },
      { code: 'ES 3102', name: 'Field Practices in Agricultural Engineering and Soil Science', credits: 3 },
      { code: 'ES 3103', name: 'Operation and Maintenance of Two-wheel and Four-wheel Tractors', credits: 1 },
      { code: 'AS 3101', name: 'Community Development and Developmental Extension', credits: 2 },
      { code: 'AS 3102', name: 'Farm Finance and Resource Management', credits: 2 },
      { code: 'AF 3101', name: 'Practical Animal Production', credits: 3 },
      { code: 'AF 3102', name: 'Training on Postharvest Technology of Agricultural Food Crops', credits: 1, nonGpa: true },
      { code: 'PS 3101', name: 'Crop Production and Management Technologies', credits: 5 },
      { code: 'PS 3102', name: 'Pest and Disease Management', credits: 2 },
    ],
  },
};

export const SPECIALIZATIONS = {
  ae: {
    id: 'ae',
    name: 'Agricultural Engineering',
    department: 'Agricultural Engineering & Soil Science',
    deptPrefix: 'ES',
    compulsoryY3S2: [
      { code: 'ES 3201', name: 'Agricultural Engineering Systems Design and Construction', credits: 2 },
      { code: 'ES 3204', name: 'Food Process Engineering', credits: 2 },
      { code: 'ES 3221', name: 'Water Quality Assessment and Modelling', credits: 2 },
      { code: 'ES 3207', name: 'Irrigation Engineering', credits: 2 },
      { code: 'ES 3222', name: 'Watershed Management and Modelling', credits: 2 },
      { code: 'CC 3201', name: 'Research Methods and Scientific Writing', credits: 2, nonGpa: true },
    ],
    optionalY3S2: [
      { code: 'ES 3203', name: 'Computer Programming and Engineering Graphics Design', credits: 2 },
      { code: 'ES 3220', name: 'Waste Management', credits: 2 },
      { code: 'ES 3202', name: 'Climate Change and Environmental Sustainability', credits: 2 },
      { code: 'ES 3205', name: 'Innovation and Product Development', credits: 2 },
      { code: 'ES 3208', name: 'Mechatronics and Precision Agriculture', credits: 2 },
      { code: 'ES 3206', name: 'Integrated Management of Water Resources in Sri Lanka', credits: 2 },
      { code: 'ES 3209', name: 'GIS and Remote Sensing', credits: 2 },
      { code: 'ES 3219', name: 'Thermodynamics', credits: 2 },
      { code: 'ES 3210', name: 'Renewable Energy Technology and Management', credits: 2 },
      { code: 'AS 3209', name: 'Human Resource Management', credits: 2 },
    ],
    compulsoryY4S1: [
      { code: 'ES 4101', name: 'Advanced Agricultural Engineering', credits: 2 },
      { code: 'AS 4103', name: 'Statistical Software for Data Analysis', credits: 2 },
      { code: 'EG 4101', name: 'English for Employment', credits: 2 },
      { code: 'ES 4202', name: 'Industrial Training / Internship', credits: 2 },
    ],
    y4s2: [
      { code: 'ES 4201', name: 'Research Project', credits: 6 },
    ],
  },
  esm: {
    id: 'esm',
    name: 'Environmental Soil Management',
    department: 'Agricultural Engineering & Soil Science',
    deptPrefix: 'ES',
    compulsoryY3S2: [
      { code: 'ES 3218', name: 'Sustainable Soil Management in Agriculture', credits: 2 },
      { code: 'ES 3213', name: 'Soil and Ecosystems', credits: 2 },
      { code: 'ES 3214', name: 'Soil Microbiology', credits: 2 },
      { code: 'ES 3215', name: 'Soil Survey and Classification', credits: 2 },
      { code: 'ES 3216', name: 'Soils of Sri Lanka', credits: 2 },
      { code: 'CC 3201', name: 'Research Methods and Scientific Writing', credits: 2, nonGpa: true },
    ],
    optionalY3S2: [
      { code: 'ES 3220', name: 'Waste Management', credits: 2 },
      { code: 'ES 3202', name: 'Climate Change and Environmental Sustainability', credits: 2 },
      { code: 'ES 3206', name: 'Integrated Management of Water Resources in Sri Lanka', credits: 2 },
      { code: 'ES 3211', name: 'Management of Degraded Lands', credits: 2 },
      { code: 'ES 3209', name: 'GIS and Remote Sensing', credits: 2 },
      { code: 'ES 3212', name: 'Rice Soil Management', credits: 2 },
      { code: 'ES 3217', name: 'Sustainable Land Use Planning for Agriculture', credits: 2 },
      { code: 'ES 3222', name: 'Watershed Management and Modelling', credits: 2 },
      { code: 'PS 3205', name: 'Organic Farming', credits: 2 },
      { code: 'AS 3209', name: 'Human Resource Management', credits: 2 },
    ],
    compulsoryY4S1: [
      { code: 'ES 4102', name: 'Advanced Analytical Techniques for Environmental Studies', credits: 2 },
      { code: 'AS 4103', name: 'Statistical Software for Data Analysis', credits: 2 },
      { code: 'EG 4101', name: 'English for Employment', credits: 2 },
      { code: 'ES 4202', name: 'Industrial Training / Internship', credits: 2 },
    ],
    y4s2: [
      { code: 'ES 4201', name: 'Research Project', credits: 6 },
    ],
  },
  aee: {
    id: 'aee',
    name: 'Agricultural Economics & Extension',
    department: 'Agricultural Systems',
    deptPrefix: 'AS',
    compulsoryY3S2: [
      { code: 'AS 3201', name: 'Applied Econometrics', credits: 2 },
      { code: 'AS 3202', name: 'Extension Education', credits: 2 },
      { code: 'AS 3203', name: 'Food Value Chain Analysis', credits: 2 },
      { code: 'AS 3204', name: 'Industrial English', credits: 2, nonGpa: true },
      { code: 'AS 3205', name: 'Project Management', credits: 2 },
      { code: 'AS 3206', name: 'Social Research Methodology', credits: 2 },
      { code: 'CC 3201', name: 'Research Methods and Scientific Writing', credits: 2, nonGpa: true },
    ],
    optionalY3S2: [
      { code: 'AS 3207', name: 'Agricultural Development and Policy', credits: 2 },
      { code: 'AS 3208', name: 'Human Ecology', credits: 2 },
      { code: 'AS 3209', name: 'Human Resource Management', credits: 2 },
      { code: 'AS 3210', name: 'Macroeconomics', credits: 2 },
      { code: 'AS 3211', name: 'Natural Resource Economics', credits: 2 },
      { code: 'AS 3212', name: 'Nonparametric and Categorical Data Analysis', credits: 2 },
      { code: 'AS 3213', name: 'Rural Development and Development Communication', credits: 2 },
      { code: 'AS 3214', name: 'Rural Sociology', credits: 2 },
      { code: 'AS 3215', name: 'Time Series Data Analysis', credits: 2 },
    ],
    compulsoryY4S1: [
      { code: 'AS 4101', name: 'International Trade and Development', credits: 2 },
      { code: 'AS 4103', name: 'Statistical Software for Data Analysis', credits: 2 },
      { code: 'AS 4104', name: 'English for Scientific Communication', credits: 2, nonGpa: true },
      { code: 'EG 4101', name: 'English for Employment', credits: 2 },
      { code: 'AS 4202', name: 'Industrial Training / Internship', credits: 2 },
    ],
    y4s2: [
      { code: 'AS 4201', name: 'Research Project', credits: 6 },
    ],
  },
  asm: {
    id: 'asm',
    name: 'Agricultural Systems & Management',
    department: 'Agricultural Systems',
    deptPrefix: 'AS',
    compulsoryY3S2: [
      { code: 'AS 3216', name: 'Climate Smart Agricultural Systems', credits: 2 },
      { code: 'AS 3217', name: 'Food Security Assessment', credits: 2 },
      { code: 'AS 3218', name: 'Global Food Systems', credits: 2 },
      { code: 'AS 3219', name: 'Evolution of Technologies in Agricultural Systems', credits: 2 },
      { code: 'AS 3220', name: 'Sustainable Agriculture', credits: 2 },
      { code: 'AS 3204', name: 'Industrial English', credits: 2, nonGpa: true },
      { code: 'CC 3201', name: 'Research Methods and Scientific Writing', credits: 2, nonGpa: true },
    ],
    optionalY3S2: [
      { code: 'AS 3221', name: 'Agro-ecotourism', credits: 2 },
      { code: 'AS 3222', name: 'Designing and Analysis of Agricultural Systems', credits: 2 },
      { code: 'AS 3223', name: 'Quality Management in Agricultural Systems', credits: 2 },
      { code: 'AS 3224', name: 'Regenerative Agriculture and Innovations', credits: 2 },
      { code: 'AS 3225', name: 'Risk Management in Agricultural Systems', credits: 2 },
    ],
    compulsoryY4S1: [
      { code: 'AS 4102', name: 'Contemporary Developments in Agricultural Systems', credits: 2 },
      { code: 'AS 4103', name: 'Statistical Software for Data Analysis', credits: 2 },
      { code: 'AS 4104', name: 'English for Scientific Communication', credits: 2, nonGpa: true },
      { code: 'EG 4101', name: 'English for Employment', credits: 2 },
      { code: 'AS 4202', name: 'Industrial Training / Internship', credits: 2 },
    ],
    y4s2: [
      { code: 'AS 4201', name: 'Research Project', credits: 6 },
    ],
  },
  apt: {
    id: 'apt',
    name: 'Animal Production & Technology',
    department: 'Animal & Food Sciences',
    deptPrefix: 'AF',
    compulsoryY3S2: [
      { code: 'AF 3201', name: 'Animal Genetics and Breeding', credits: 2 },
      { code: 'AF 3202', name: 'Dairy Processing Technology', credits: 2 },
      { code: 'AF 3203', name: 'Meat and Egg Product Technology', credits: 2 },
      { code: 'AF 3204', name: 'Applied Animal Nutrition', credits: 2 },
      { code: 'AF 3205', name: 'Inland Fisheries and Ornamental Fish Culture', credits: 2 },
      { code: 'CC 3201', name: 'Research Methods and Scientific Writing', credits: 2, nonGpa: true },
    ],
    optionalY3S2: [
      { code: 'AF 3206', name: 'Micro-livestock and Integrated Systems', credits: 2 },
      { code: 'AF 3207', name: 'Wildlife Conservation and Management', credits: 2 },
      { code: 'AF 3208', name: 'Disease Management in Farm Animals', credits: 2 },
      { code: 'AF 3209', name: 'Fish Processing Technology', credits: 2 },
      { code: 'AF 3217', name: 'Food Microbiology', credits: 2 },
      { code: 'AF 3218', name: 'Food Packaging Technology', credits: 2 },
      { code: 'AS 3209', name: 'Human Resource Management', credits: 2 },
      { code: 'ES 3220', name: 'Waste Management', credits: 2 },
      { code: 'PS 3205', name: 'Organic Farming', credits: 2 },
    ],
    compulsoryY4S1: [
      { code: 'AF 4101', name: 'Farm Animal Welfare', credits: 2 },
      { code: 'AS 4103', name: 'Statistical Software for Data Analysis', credits: 2 },
      { code: 'EG 4101', name: 'English for Employment', credits: 2 },
      { code: 'AF 4202', name: 'Industrial Training / Internship', credits: 2 },
    ],
    y4s2: [
      { code: 'AF 4201', name: 'Research Project', credits: 6 },
    ],
  },
  fpt: {
    id: 'fpt',
    name: 'Food & Postharvest Technology',
    department: 'Animal & Food Sciences',
    deptPrefix: 'AF',
    compulsoryY3S2: [
      { code: 'AF 3211', name: 'Food and Nutrition', credits: 2 },
      { code: 'AF 3212', name: 'Food Chemistry', credits: 2 },
      { code: 'AF 3213', name: 'Postharvest Technology of Perishable Crops', credits: 2 },
      { code: 'AF 3214', name: 'Postharvest Technology of Grains, Oil Seeds and Spices', credits: 2 },
      { code: 'AF 3215', name: 'Food Preservation', credits: 2 },
      { code: 'CC 3201', name: 'Research Methods and Scientific Writing', credits: 2, nonGpa: true },
    ],
    optionalY3S2: [
      { code: 'AF 3202', name: 'Dairy Processing Technology', credits: 2 },
      { code: 'AF 3203', name: 'Meat and Egg Product Technology', credits: 2 },
      { code: 'AF 3209', name: 'Fish Processing Technology', credits: 2 },
      { code: 'AF 3216', name: 'Food Product Development and Sensory Evaluation', credits: 2 },
      { code: 'AF 3217', name: 'Food Microbiology', credits: 2 },
      { code: 'AF 3218', name: 'Food Packaging Technology', credits: 2 },
      { code: 'AS 3209', name: 'Human Resource Management', credits: 2 },
      { code: 'ES 3220', name: 'Waste Management', credits: 2 },
      { code: 'PS 3205', name: 'Organic Farming', credits: 2 },
    ],
    compulsoryY4S1: [
      { code: 'AF 4102', name: 'Food Safety, Regulation, and Quality Management', credits: 2 },
      { code: 'AS 4103', name: 'Statistical Software for Data Analysis', credits: 2 },
      { code: 'EG 4101', name: 'English for Employment', credits: 2 },
      { code: 'AF 4202', name: 'Industrial Training / Internship', credits: 2 },
    ],
    y4s2: [
      { code: 'AF 4201', name: 'Research Project', credits: 6 },
    ],
  },
  cs: {
    id: 'cs',
    name: 'Crop Science',
    department: 'Plant Sciences',
    deptPrefix: 'PS',
    compulsoryY3S2: [
      { code: 'PS 3201', name: 'Crop Physiology', credits: 2 },
      { code: 'PS 3202', name: 'Floriculture and Landscape Gardening', credits: 3 },
      { code: 'PS 3203', name: 'Controlled Environment Agriculture', credits: 2 },
      { code: 'PS 3204', name: 'Advanced Field Crop Production', credits: 3 },
      { code: 'PS 3224', name: 'Academic and Business English', credits: 1, nonGpa: true },
      { code: 'CC 3201', name: 'Research Methods and Scientific Writing', credits: 2, nonGpa: true },
    ],
    optionalY3S2: [
      { code: 'PS 3205', name: 'Organic Farming', credits: 2 },
      { code: 'PS 3206', name: 'Forest Conservation and Restoration', credits: 2 },
      { code: 'PS 3207', name: 'Agroecology', credits: 2 },
      { code: 'PS 3208', name: 'Weed Science', credits: 2 },
      { code: 'PS 3209', name: 'Cottage Farming Enterprise', credits: 2 },
      { code: 'PS 3210', name: 'Plantation Forest Management', credits: 2 },
      { code: 'PS 3211', name: 'Processing and Value Addition of Rubber, Spice & Beverage Crops', credits: 2 },
      { code: 'PS 3213', name: 'Biotechnology', credits: 2 },
      { code: 'PS 3214', name: 'Plant Tissue Culture', credits: 2 },
      { code: 'ES 3209', name: 'GIS and Remote Sensing', credits: 2 },
    ],
    compulsoryY4S1: [
      { code: 'PS 4101', name: 'Processing and Value Addition of Tea & Coconut', credits: 2 },
      { code: 'AS 4103', name: 'Statistical Software for Data Analysis', credits: 2 },
      { code: 'EG 4101', name: 'English for Employment', credits: 2 },
      { code: 'PS 4202', name: 'Industrial Training / Internship', credits: 2 },
    ],
    y4s2: [
      { code: 'PS 4201', name: 'Research Project', credits: 6 },
    ],
  },
  ab: {
    id: 'ab',
    name: 'Agricultural Biology',
    department: 'Plant Sciences',
    deptPrefix: 'PS',
    compulsoryY3S2: [
      { code: 'PS 3212', name: 'Plant Breeding Techniques', credits: 2 },
      { code: 'PS 3213', name: 'Biotechnology', credits: 2 },
      { code: 'PS 3214', name: 'Plant Tissue Culture', credits: 2 },
      { code: 'PS 3215', name: 'Applied and Economic Entomology', credits: 2 },
      { code: 'PS 3216', name: 'Clinical Plant Pathology', credits: 2 },
      { code: 'PS 3224', name: 'Academic and Business English', credits: 1, nonGpa: true },
      { code: 'CC 3201', name: 'Research Methods and Scientific Writing', credits: 2, nonGpa: true },
    ],
    optionalY3S2: [
      { code: 'PS 3217', name: 'Applied Microbiology', credits: 2 },
      { code: 'PS 3218', name: 'Advanced Techniques in Molecular Biology', credits: 2 },
      { code: 'PS 3219', name: 'Bioinformatics', credits: 2 },
      { code: 'PS 3220', name: 'Germplasm Conservation', credits: 2 },
      { code: 'PS 3221', name: 'Stored-product and Structural Pest Management', credits: 2 },
      { code: 'PS 3222', name: 'Advanced Phytopathology', credits: 2 },
      { code: 'PS 3223', name: 'Insect Ecology and Behaviour', credits: 2 },
      { code: 'PS 3208', name: 'Weed Science', credits: 2 },
      { code: 'ES 3209', name: 'GIS and Remote Sensing', credits: 2 },
    ],
    compulsoryY4S1: [
      { code: 'PS 4102', name: 'Integrated Plant Protection Technology', credits: 2 },
      { code: 'AS 4103', name: 'Statistical Software for Data Analysis', credits: 2 },
      { code: 'EG 4101', name: 'English for Employment', credits: 2 },
      { code: 'PS 4202', name: 'Industrial Training / Internship', credits: 2 },
    ],
    y4s2: [
      { code: 'PS 4201', name: 'Research Project', credits: 6 },
    ],
  },
};

export const PRESET_MODES = [
  { id: 'custom', label: 'Custom', sublabel: 'Add your own' },
  { id: 'y1s1', label: 'Y1S1 Only', sublabel: 'Core Programme' },
  { id: 'y1s2', label: 'Y1S2 Only', sublabel: 'Core Programme' },
  { id: 'y2s1', label: 'Y2S1 Only', sublabel: 'Core Programme' },
  { id: 'y2s2', label: 'Y2S2 Only', sublabel: 'Core Programme' },
  { id: 'y3s1', label: 'Y3S1 Only', sublabel: 'Core Programme' },
  { id: 'up_y1s2', label: 'Up to Y1S2', sublabel: 'Core Sem 1–2' },
  { id: 'up_y2s2', label: 'Up to Y2S2', sublabel: 'Core Sem 1–4' },
  { id: 'full_core', label: 'Full Core', sublabel: 'Y1S1 – Y3S1' },
  { id: 'spec_y3s2', label: 'Y3S2 Spec', sublabel: 'Compulsory + Electives' },
  { id: 'spec_y4', label: 'Y4 Spec', sublabel: 'Y4S1 + Research' },
  { id: 'full_degree', label: 'Full Degree', sublabel: 'Core + Specialization' },
];

/**
 * Build the list of courses for a given preset mode + optional specialization id.
 * @param {string} modeId
 * @param {string} specId
 * @returns {Array<{ code: string, name: string, credits: number, nonGpa?: boolean, semester?: string }>}
 */
export function getPresetCourses(modeId, specId = 'ae') {
  const tag = (sem, list) =>
    list.map((c) => ({ ...c, semester: sem, nonGpa: Boolean(c.nonGpa) }));

  const core1_2 = [
    ...tag('Y1S1', CORE_SEMESTERS.y1s1.courses),
    ...tag('Y1S2', CORE_SEMESTERS.y1s2.courses),
  ];
  const core1_4 = [
    ...core1_2,
    ...tag('Y2S1', CORE_SEMESTERS.y2s1.courses),
    ...tag('Y2S2', CORE_SEMESTERS.y2s2.courses),
  ];
  const fullCore = [
    ...core1_4,
    ...tag('Y3S1', CORE_SEMESTERS.y3s1.courses),
  ];

  const spec = SPECIALIZATIONS[specId] || SPECIALIZATIONS.ae;

  switch (modeId) {
    case 'custom':
      return [{ code: '', name: '', credits: 2, grade: 'A', nonGpa: false }];
    case 'y1s1':
      return tag('Y1S1', CORE_SEMESTERS.y1s1.courses);
    case 'y1s2':
      return tag('Y1S2', CORE_SEMESTERS.y1s2.courses);
    case 'y2s1':
      return tag('Y2S1', CORE_SEMESTERS.y2s1.courses);
    case 'y2s2':
      return tag('Y2S2', CORE_SEMESTERS.y2s2.courses);
    case 'y3s1':
      return tag('Y3S1', CORE_SEMESTERS.y3s1.courses);
    case 'up_y1s2':
      return core1_2;
    case 'up_y2s2':
      return core1_4;
    case 'full_core':
      return fullCore;
    case 'spec_y3s2':
      return tag('Y3S2', spec.compulsoryY3S2);
    case 'spec_y4':
      return [
        ...tag('Y4S1', spec.compulsoryY4S1),
        ...tag('Y4S2', spec.y4s2),
      ];
    case 'full_degree':
      return [
        ...fullCore,
        ...tag('Y3S2', spec.compulsoryY3S2),
        ...tag('Y4S1', spec.compulsoryY4S1),
        ...tag('Y4S2', spec.y4s2),
      ];
    default:
      return [];
  }
}
