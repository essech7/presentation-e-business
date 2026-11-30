export const SECTIONS = [
  { id: 1, name: 'Welcome' },
  { id: 2, name: 'Table of Contents' },
  { id: 3, name: 'Introduction' },
  { id: 4, name: 'Features' },
  { id: 5, name: 'Advantages' },
  { id: 6, name: 'Inconveniences' },
  { id: 7, name: 'Impact of AI' },
  { id: 8, name: 'Conclusion' },
  { id: 9, name: 'Perspective & Thanks' },
];

// 15 screens mapped to the sections (including the new Thank You screen)
export const SCREENS = [
  { key: 'welcome', section: 1, title: 'Welcome' },
  { key: 'contents', section: 2, title: 'Roadmap' },
  { key: 'definition', section: 3, title: 'Definition & Distinctions' },
  { key: 'ecosystem', section: 3, title: 'Inside a Digital Business' },
  { key: 'features', section: 4, title: 'Six Core Pillars' },
  { key: 'benefits', section: 5, title: 'Core Benefits' },
  { key: 'simulator', section: 5, title: 'Business Choice Simulator' },
  { key: 'risks', section: 6, title: 'Risks Overview' },
  { key: 'redflags', section: 6, title: 'Spot the Red Flags' },
  { key: 'aiIntro', section: 7, title: 'From Digital to Intelligent' },
  { key: 'aiSim', section: 7, title: 'AI Store Simulation' },
  { key: 'responsibleAI', section: 7, title: 'Responsible AI' },
  { key: 'conclusion', section: 8, title: 'Takeaways & Knowledge Check' },
  { key: 'perspective', section: 9, title: 'Perspective' },
  { key: 'thankYou', section: 9, title: 'Thank You & Q&A' },
];

export const firstScreenOfSection = (id) => SCREENS.findIndex((s) => s.section === id);

export const SOURCES = [
  {
    cite: 'Laudon, K. C., & Traver, C. G. E-commerce: Business, Technology, Society. Pearson.',
    note: 'Definitions of e-commerce and its business models.',
  },
  {
    cite: 'Chaffey, D. Digital Business and E-Commerce Management. Pearson.',
    note: 'E-business vs. e-commerce, digital transformation, CRM and supply chain integration.',
  },
  {
    cite: 'Turban, E., et al. Electronic Commerce: A Managerial and Social Networks Perspective. Springer.',
    note: 'Features, benefits and limitations of electronic commerce.',
  },
  {
    cite: 'Davenport, T. H., & Ronanki, R. (2018). Artificial Intelligence for the Real World. Harvard Business Review.',
    note: 'Practical AI use cases in business processes.',
  },
  {
    cite: 'Kaplan, A., & Haenlein, M. (2019). Siri, Siri, in my hand: Who is the fairest in the land? Business Horizons, 62(1).',
    note: 'Overview of AI capabilities and implications for business.',
  },
  {
    cite: 'Russell, S., & Norvig, P. Artificial Intelligence: A Modern Approach. Pearson.',
    note: 'Foundations of recommendation, prediction and anomaly detection.',
  },
  {
    cite: 'NIST (2023). Artificial Intelligence Risk Management Framework (AI RMF 1.0).',
    note: 'Governance, accountability and trustworthy AI.',
  },
  {
    cite: 'OECD. Recommendation of the Council on Artificial Intelligence (OECD AI Principles).',
    note: 'Human-centred values, transparency and accountability.',
  },
];