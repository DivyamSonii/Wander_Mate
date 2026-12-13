// International Countries Database
export const COUNTRIES_DATA = [
  { code: 'IN', name: 'India', currency: 'INR', symbol: '₹', capital: 'New Delhi', officialPortal: 'https://www.india.gov.in', police: '112 / 100', ambulance: '108', fire: '101', touristHelpline: '1363' },
  { code: 'FR', name: 'France', currency: 'EUR', symbol: '€', capital: 'Paris', officialPortal: 'https://www.legifrance.gouv.fr', police: '17', ambulance: '15', fire: '18', touristHelpline: '112' },
  { code: 'US', name: 'United States', currency: 'USD', symbol: '$', capital: 'Washington, D.C.', officialPortal: 'https://www.usa.gov', police: '911', ambulance: '911', fire: '911', touristHelpline: '1-888-407-4747' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', symbol: '£', capital: 'London', officialPortal: 'https://www.gov.uk', police: '999', ambulance: '999', fire: '999', touristHelpline: '101' },
  { code: 'JP', name: 'Japan', currency: 'JPY', symbol: '¥', capital: 'Tokyo', officialPortal: 'https://japan.go.jp', police: '110', ambulance: '119', fire: '119', touristHelpline: '050-3816-2720' },
  { code: 'CA', name: 'Canada', currency: 'CAD', symbol: 'C$', capital: 'Ottawa', officialPortal: 'https://www.canada.ca', police: '911', ambulance: '911', fire: '911', touristHelpline: '911' },
  { code: 'AU', name: 'Australia', currency: 'AUD', symbol: 'A$', capital: 'Canberra', officialPortal: 'https://www.australia.gov.au', police: '000', ambulance: '000', fire: '000', touristHelpline: '131 450' },
  { code: 'DE', name: 'Germany', currency: 'EUR', symbol: '€', capital: 'Berlin', officialPortal: 'https://www.bundesregierung.de', police: '110', ambulance: '112', fire: '112', touristHelpline: '112' },
  { code: 'IT', name: 'Italy', currency: 'EUR', symbol: '€', capital: 'Rome', officialPortal: 'https://www.governo.it', police: '113', ambulance: '118', fire: '115', touristHelpline: '112' },
  { code: 'ES', name: 'Spain', currency: 'EUR', symbol: '€', capital: 'Madrid', officialPortal: 'https://www.lamoncloa.gob.es', police: '091', ambulance: '061', fire: '080', touristHelpline: '112' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED', symbol: 'AED', capital: 'Abu Dhabi', officialPortal: 'https://u.ae', police: '999', ambulance: '998', fire: '997', touristHelpline: '800 4438' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', symbol: 'S$', capital: 'Singapore', officialPortal: 'https://www.gov.sg', police: '999', ambulance: '995', fire: '995', touristHelpline: '1800 736 2000' },
  { code: 'TH', name: 'Thailand', currency: 'THB', symbol: '฿', capital: 'Bangkok', officialPortal: 'https://www.thaigov.go.th', police: '191', ambulance: '1669', fire: '199', touristHelpline: '1155' },
  { code: 'CH', name: 'Switzerland', currency: 'CHF', symbol: 'CHF', capital: 'Bern', officialPortal: 'https://www.admin.ch', police: '117', ambulance: '144', fire: '118', touristHelpline: '112' }
];

// Indian States Database
export const INDIA_STATES_DATA = [
  { name: 'Rajasthan', cities: ['Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer'], portal: 'https://rajasthan.gov.in' },
  { name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'], portal: 'https://maharashtra.gov.in' },
  { name: 'Kerala', cities: ['Kochi', 'Thiruvananthapuram', 'Munnar', 'Kozhikode'], portal: 'https://kerala.gov.in' },
  { name: 'Goa', cities: ['Panaji', 'Margao', 'Calangute', 'Vasco da Gama'], portal: 'https://goa.gov.in' },
  { name: 'Tamil Nadu', cities: ['Chennai', 'Madurai', 'Coimbatore', 'Ooty'], portal: 'https://tn.gov.in' },
  { name: 'Karnataka', cities: ['Bengaluru', 'Mysuru', 'Hampi', 'Mangaluru'], portal: 'https://karnataka.gov.in' },
  { name: 'Delhi', cities: ['New Delhi', 'Delhi NCR'], portal: 'https://delhi.gov.in' },
  { name: 'Uttar Pradesh', cities: ['Varanasi', 'Agra', 'Lucknow', 'Kanpur'], portal: 'https://up.gov.in' },
  { name: 'Himachal Pradesh', cities: ['Shimla', 'Manali', 'Dharamshala', 'Kasauli'], portal: 'https://himachal.nic.in' },
  { name: 'West Bengal', cities: ['Kolkata', 'Darjeeling', 'Siliguri', 'Digha'], portal: 'https://wb.gov.in' },
  { name: 'Uttarakhand', cities: ['Rishikesh', 'Dehradun', 'Nainital', 'Mussoorie'], portal: 'https://uk.gov.in' }
];

// Curated High-Accuracy Landmark Dictionary
export const CURATED_LANDMARKS = {
  'Paris': ['Eiffel Tower', 'Louvre Museum', 'Cathédrale Notre-Dame de Paris', 'Arc de Triomphe', "Musée d'Orsay", 'Sacré-Cœur, Paris'],
  'London': ['Big Ben', 'Tower Bridge', 'British Museum', 'London Eye', 'Buckingham Palace', 'Tower of London'],
  'Tokyo': ['Tokyo Tower', 'Sensō-ji', 'Shibuya Crossing', 'Meiji Shrine', 'Tokyo Skytree', 'Imperial Palace, Tokyo'],
  'New York': ['Statue of Liberty', 'Central Park', 'Empire State Building', 'Times Square', 'Metropolitan Museum of Art', 'Brooklyn Bridge'],
  'Jaipur': ['Hawa Mahal', 'Amber Palace', 'City Palace, Jaipur', 'Jantar Mantar, Jaipur', 'Nahargarh Fort', 'Jal Mahal'],
  'Mumbai': ['Gateway of India', 'Marine Drive, Mumbai', 'Elephanta Caves', 'Chhatrapati Shivaji Maharaj Terminus', 'Sanjay Gandhi National Park'],
  'Delhi': ['Red Fort', 'Qutb Minar', 'India Gate', 'Lotus Temple', "Humayun's Tomb", 'Swaminarayan Akshardham (Delhi)'],
  'New Delhi': ['Red Fort', 'Qutb Minar', 'India Gate', 'Lotus Temple', "Humayun's Tomb", 'Swaminarayan Akshardham (Delhi)'],
  'Kochi': ['Fort Kochi', 'Mattancherry Palace', 'Chinese Fishing Nets', 'Willingdon Island', 'St. Francis Church, Kochi'],
  'Panaji': ['Basilica of Bom Jesus', 'Se Cathedral', 'Fontainhas', 'Dudhsagar Falls', 'Miramar Beach'],
  'Bengaluru': ['Bangalore Palace', 'Lalbagh Botanical Garden', 'Cubbon Park', "Tipu Sultan's Summer Palace", 'ISKCON Temple Bangalore'],
  'Chennai': ['Marina Beach', 'Kapaleeshwarar Temple', 'Fort St. George, India', 'Government Museum, Chennai', 'Santhome Cathedral'],
  'Varanasi': ['Kashi Vishwanath Temple', 'Dashashwamedh Ghat', 'Manikarnika Ghat', 'Sarnath', 'Assi Ghat'],
  'Agra': ['Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Mehtab Bagh', "Tomb of I'timād-ud-Daulah"],
  'Rome': ['Colosseum', 'Trevi Fountain', 'Pantheon, Rome', "St. Peter's Basilica", 'Roman Forum'],
  'Bangkok': ['Grand Palace', 'Wat Arun', 'Wat Phra Kaew', 'Wat Pho', 'Chatuchak Weekend Market'],
  'Sydney': ['Sydney Opera House', 'Sydney Harbour Bridge', 'Bondi Beach', 'Darling Harbour', 'Royal Botanic Garden, Sydney'],
  'Dubai': ['Burj Khalifa', 'Dubai Mall', 'Burj Al Arab', 'Palm Jumeirah', 'Dubai Frame'],
  'Berlin': ['Brandenburg Gate', 'Reichstag building', 'Museum Island', 'Berlin Wall Memorial', 'Alexanderplatz']
};

// Laws & Regulations Knowledge Base
export const LAWS_KNOWLEDGE_BASE = {
  general: [
    { title: 'Identification & Documents', icon: 'fa-id-card', text: 'Carrying valid passport/government ID is mandatory for tourists. Digital copies are recommended.' },
    { title: 'Public Conduct & Photography', icon: 'fa-camera', text: 'Avoid photographing government buildings, military posts, and security checkpoints without permission.' },
    { title: 'Customs & Prohibited Items', icon: 'fa-box-open', text: 'Declare high-value electronics and cash above statutory limits. Narcotics and weapons are strictly illegal.' },
    { title: 'Traffic & Driving Rules', icon: 'fa-car-side', text: 'International Driving Permit (IDP) required alongside your native driver license.' }
  ],
  FR: [
    { title: 'Public Identification', icon: 'fa-passport', text: 'You must carry official photo ID at all times. Police may perform spot identity checks.' },
    { title: 'Smoking & Public Places', icon: 'fa-joint', text: 'Smoking is prohibited in enclosed public spaces, public transport, and workplace environments.' },
    { title: 'Public Behaviour', icon: 'fa-users', text: 'Concealing facial features in public spaces (face-covering law) is prohibited by French law.' }
  ],
  US: [
    { title: 'Legal Drinking Age', icon: 'fa-glass-cheers', text: 'Minimum legal age to purchase/consume alcohol is 21. Valid photo ID required everywhere.' },
    { title: 'Smoking Laws', icon: 'fa-ban-smoking', text: 'Smoking prohibited inside restaurants, bars, and public buildings across most states.' }
  ],
  IN: [
    { title: 'Alcohol Regulations', icon: 'fa-wine-bottle', text: 'Permit rules vary by state (e.g. Gujarat & Bihar are dry states; Goa has lower liquor taxes).' },
    { title: 'Drones & Aerial Photography', icon: 'fa-circle-dot', text: 'Flying civilian drones requires prior Digital Sky registration and permission.' }
  ]
};

// Travel Safety Guidelines
export const SAFETY_GUIDELINES = [
  { icon: 'fa-user-ninja', title: 'Pickpocketing Awareness', text: 'Keep passports and valuables secured in crowded markets, train stations, and tourist hotspots.' },
  { icon: 'fa-taxi', title: 'Transport & Cab Scams', text: 'Use official taxi meters or verified ride-hailing apps. Avoid unmetered street solicitors.' },
  { icon: 'fa-hand-holding-dollar', title: 'Card Swiping Security', text: 'Never let your credit/debit card leave your sight during transactions to prevent card cloning.' },
  { icon: 'fa-circle-info', title: 'Local Emergency Assistance', text: 'Store local embassy and emergency helpline numbers in your phone offline.' }
];

// Supported Translator Languages
export const TRANSLATOR_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi' },
  { code: 'fr', label: 'French' },
  { code: 'es', label: 'Spanish' },
  { code: 'de', label: 'German' },
  { code: 'ja', label: 'Japanese' },
  { code: 'zh', label: 'Chinese' },
  { code: 'ar', label: 'Arabic' },
  { code: 'ru', label: 'Russian' },
  { code: 'it', label: 'Italian' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'ko', label: 'Korean' }
];
