export const franchisePackages = [
  {
    id: 'kiosk',
    name: 'Kiosk',
    description: 'A compact grab-and-go setup for malls and transit hubs.',
    investmentRange: { minimum: 500000, maximum: 800000, currency: 'PHP' },
    floorAreaSqm: 6,
    inclusions: ['Equipment package', 'Barista training', 'Opening marketing kit'],
    isMostPopular: false,
  },
  {
    id: 'cafe',
    name: 'Café',
    description: 'A full dine-in café with coffee, pastries and all-day meals.',
    investmentRange: { minimum: 1500000, maximum: 2500000, currency: 'PHP' },
    floorAreaSqm: 40,
    inclusions: ['Store design', 'Equipment package', 'Staff training', 'Supply chain access'],
    isMostPopular: true,
  },
  {
    id: 'flagship',
    name: 'Flagship',
    description: 'A large-format branch with roastery corner and event space.',
    investmentRange: { minimum: 3500000, maximum: 5000000, currency: 'PHP' },
    floorAreaSqm: 100,
    inclusions: ['Store design', 'Roastery corner', 'Full operations support', 'Priority marketing'],
    isMostPopular: false,
  },
]

export const franchiseSteps = [
  { id: 'step-inquire', stepNumber: 1, title: 'Send an Inquiry', description: 'Tell us about yourself and your preferred location.' },
  { id: 'step-meet', stepNumber: 2, title: 'Meet the Team', description: 'Review packages, costs and requirements with our franchise manager.' },
  { id: 'step-train', stepNumber: 3, title: 'Train and Build', description: 'Complete barista training while your store is set up.' },
  { id: 'step-open', stepNumber: 4, title: 'Grand Opening', description: 'Open your doors with our marketing and operations support.' },
]
