/**
 * Built-in proper nouns, geographic names, days/months, brands, and technical abbreviations
 * preserved by Sentence Case when auto-correction is enabled.
 */
export const PROPER_NOUN_LIST: string[] = [
  // Days & Months
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
  'January', 'February', 'March', 'April', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
  // Acronyms & Organizations
  'NASA', 'FBI', 'CIA', 'NSA', 'NATO', 'UNESCO', 'UNICEF', 'WHO', 'WTO', 'IMF', 'UN',
  'USA', 'US', 'UK', 'UAE', 'EU', 'USSR', 'GDP', 'CEO', 'CFO', 'CTO', 'COO', 'HR', 'PR', 'QA',
  'FAQ', 'DIY', 'ASAP', 'FYI', 'RSVP', 'TBA', 'TBD', 'ETA', 'EST', 'PST', 'CST', 'UTC', 'GMT',
  'AM', 'PM', 'BC', 'AD', 'BCE', 'CE', 'PhD', 'MD', 'MBA', 'BSc', 'MSc', 'BA', 'MA',
  'FIFA', 'NBA', 'NFL', 'MLB', 'NHL', 'UFC', 'IOC', 'BBC', 'CNN', 'NBC', 'CBS', 'ABC', 'ESPN',
  'IRS', 'FDA', 'CDC', 'EPA', 'SEC', 'FTC', 'FCC', 'DOT', 'FAA', 'OSHA', 'FEMA', 'DMV',
  'CERN', 'ESA', 'JAXA', 'OPEC', 'ASEAN', 'BRICS', 'OECD', 'IEEE', 'ISO', 'ANSI', 'W3C',
  // Tech, Programming & Protocols
  'HTML', 'CSS', 'JS', 'TS', 'JSON', 'YAML', 'XML', 'CSV', 'TSV', 'SQL', 'NoSQL', 'GraphQL',
  'HTTP', 'HTTPS', 'FTP', 'SSH', 'SSL', 'TLS', 'DNS', 'TCP', 'UDP', 'IP', 'IPv4', 'IPv6',
  'URL', 'URI', 'URN', 'UUID', 'API', 'REST', 'SOAP', 'RPC', 'gRPC', 'SDK', 'CLI', 'GUI', 'UI', 'UX',
  'CPU', 'GPU', 'RAM', 'ROM', 'SSD', 'HDD', 'USB', 'HDMI', 'VGA', 'LED', 'OLED', 'LCD', 'QR',
  'PDF', 'PNG', 'JPG', 'JPEG', 'GIF', 'SVG', 'WEBP', 'MP3', 'MP4', 'WAV', 'AVI', 'MOV', 'ZIP',
  'AI', 'ML', 'LLM', 'NLP', 'OCR', 'VR', 'AR', 'IoT', 'SaaS', 'PaaS', 'IaaS', 'AWS', 'GCP',
  'MD5', 'SHA1', 'SHA256', 'AES', 'RSA', 'UTF-8', 'ASCII', 'Base64', 'ROT13', 'APA', 'MLA',
  'JavaScript', 'TypeScript', 'Python', 'Java', 'Ruby', 'Rust', 'Swift', 'Kotlin', 'PHP', 'Perl',
  'React', 'Angular', 'Vue', 'Svelte', 'Node.js', 'Next.js', 'Vite', 'Docker', 'Kubernetes',
  'Linux', 'Ubuntu', 'Debian', 'Windows', 'macOS', 'iOS', 'Android', 'Chrome', 'Firefox', 'Safari',
  'GitHub', 'GitLab', 'Bitbucket', 'npm', 'POSIX', 'RegEx', 'Markdown', 'LaTeX', 'WordPress',
  // Brands & Companies
  'Google', 'Apple', 'Microsoft', 'Amazon', 'Meta', 'Facebook', 'Instagram', 'WhatsApp', 'TikTok',
  'YouTube', 'Twitter', 'LinkedIn', 'Reddit', 'Discord', 'Slack', 'Zoom', 'Skype', 'Spotify',
  'Netflix', 'Disney', 'Nintendo', 'Sony', 'Samsung', 'Intel', 'AMD', 'NVIDIA', 'IBM', 'Oracle',
  'Adobe', 'Photoshop', 'Figma', 'Canva', 'Shopify', 'Stripe', 'PayPal', 'Visa', 'Mastercard',
  'Tesla', 'SpaceX', 'Boeing', 'Airbus', 'Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes', 'Ferrari',
  'iPhone', 'iPad', 'MacBook', 'iMac', 'AirPods', 'PlayStation', 'Xbox', 'ChatGPT', 'OpenAI', 'Gemini',
  'Wikipedia', 'StackOverflow', 'McDonald', 'Starbucks', 'Coca-Cola', 'Pepsi', 'Nike', 'Adidas',
  // Countries & Territories
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan',
  'Bahrain', 'Bangladesh', 'Belarus', 'Belgium', 'Bolivia', 'Bosnia', 'Brazil', 'Bulgaria',
  'Cambodia', 'Cameroon', 'Canada', 'Chile', 'China', 'Colombia', 'Croatia', 'Cuba', 'Cyprus', 'Czechia',
  'Denmark', 'Ecuador', 'Egypt', 'Estonia', 'Ethiopia', 'Finland', 'France', 'Georgia', 'Germany',
  'Ghana', 'Greece', 'Guatemala', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq',
  'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Korea', 'Kuwait',
  'Latvia', 'Lebanon', 'Libya', 'Lithuania', 'Luxembourg', 'Malaysia', 'Malta', 'Mexico', 'Moldova',
  'Monaco', 'Mongolia', 'Morocco', 'Myanmar', 'Nepal', 'Netherlands', 'Nigeria', 'Norway',
  'Oman', 'Pakistan', 'Palestine', 'Panama', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal',
  'Qatar', 'Romania', 'Russia', 'Rwanda', 'Scotland', 'Senegal', 'Serbia', 'Singapore', 'Slovakia',
  'Slovenia', 'Somalia', 'Spain', 'Sudan', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tanzania',
  'Thailand', 'Tunisia', 'Turkey', 'Ukraine', 'Uruguay', 'Uzbekistan', 'Venezuela', 'Vietnam',
  'Wales', 'Yemen', 'Zambia', 'Zimbabwe', 'America', 'Britain', 'England', 'Europe', 'Asia', 'Africa',
  'Antarctica', 'Oceania',
  // Major Cities
  'London', 'Paris', 'Berlin', 'Madrid', 'Rome', 'Vienna', 'Prague', 'Warsaw', 'Athens', 'Lisbon',
  'Amsterdam', 'Brussels', 'Zurich', 'Geneva', 'Dublin', 'Edinburgh', 'Stockholm', 'Oslo', 'Copenhagen',
  'Helsinki', 'Moscow', 'Kyiv', 'Istanbul', 'Ankara', 'Cairo', 'Casablanca', 'Nairobi', 'Lagos',
  'Johannesburg', 'Dubai', 'Riyadh', 'Doha', 'Tehran', 'Baghdad', 'Jerusalem', 'Tel Aviv',
  'Mumbai', 'Delhi', 'Bangalore', 'Kolkata', 'Chennai', 'Dhaka', 'Karachi', 'Lahore', 'Islamabad',
  'Kathmandu', 'Colombo', 'Bangkok', 'Hanoi', 'Jakarta', 'Manila', 'Singapore', 'Kuala Lumpur',
  'Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen', 'Tokyo', 'Osaka', 'Kyoto', 'Seoul', 'Taipei',
  'Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Auckland', 'Wellington',
  'Toronto', 'Montreal', 'Vancouver', 'Ottawa', 'Calgary', 'Mexico City', 'Bogota', 'Lima',
  'Santiago', 'Buenos Aires', 'Sao Paulo', 'Rio de Janeiro',
  'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'Dallas', 'Austin', 'Seattle', 'Denver',
  'Boston', 'Miami', 'Atlanta', 'Detroit', 'Minneapolis', 'Portland', 'Hollywood', 'Manhattan', 'Brooklyn',
  // Nationalities, Languages & Religions
  'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 'Ukrainian', 'Polish',
  'Dutch', 'Swedish', 'Norwegian', 'Danish', 'Finnish', 'Greek', 'Turkish', 'Arabic', 'Hebrew',
  'Persian', 'Hindi', 'Bengali', 'Urdu', 'Punjabi', 'Tamil', 'Chinese', 'Mandarin', 'Cantonese',
  'Japanese', 'Korean', 'Vietnamese', 'Thai', 'Indonesian', 'Filipino', 'Tagalog', 'Swahili',
  'American', 'British', 'Canadian', 'Australian', 'European', 'Asian', 'African', 'Latin',
  'Christian', 'Christianity', 'Muslim', 'Islam', 'Jewish', 'Judaism', 'Hindu', 'Hinduism',
  'Buddhist', 'Buddhism', 'Sikh', 'Shakespeare', 'Shakespearean',
  // US States
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'Florida', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana',
  'Nebraska', 'Nevada', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Tennessee', 'Texas', 'Utah',
  'Vermont', 'Virginia', 'Washington', 'Wisconsin', 'Wyoming',
  // Common First Names & Titles
  'Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Prof.', 'St.',
  'Alice', 'Bob', 'Charlie', 'David', 'Edward', 'Elizabeth', 'Emily', 'Emma', 'George', 'Hannah',
  'Harry', 'Henry', 'Jack', 'Jacob', 'James', 'Jason', 'Jennifer', 'Jessica', 'John', 'Joseph',
  'Julia', 'Katherine', 'Kevin', 'Laura', 'Liam', 'Lucas', 'Lucy', 'Luke', 'Maria', 'Mark', 'Mary',
  'Matthew', 'Michael', 'Natalie', 'Nathan', 'Noah', 'Oliver', 'Olivia', 'Paul', 'Peter', 'Rachel',
  'Rebecca', 'Richard', 'Robert', 'Ryan', 'Samuel', 'Sarah', 'Sophia', 'Stephen', 'Susan', 'Thomas',
  'William',
  // Planets & Earth
  'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Earth',
  // Special
  'Christmas', 'Easter', 'Halloween', 'Thanksgiving', 'Hanukkah', 'Ramadan', 'Eid', 'Diwali',
  'Lorem', 'Ipsum', 'NATO', 'Wikipedia', 'Chicago', 'Bluebook',
];

export const PROPER_NOUN_MAP: Map<string, string> = (() => {
  const map = new Map<string, string>();
  for (const term of PROPER_NOUN_LIST) {
    map.set(term.toLowerCase(), term);
  }
  return map;
})();
