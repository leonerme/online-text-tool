import type { ToolSeoDetail } from '../toolSeoData';

export const RANDOM_GENERATORS_SEO: Record<string, ToolSeoDetail> = {
  'list-randomizer': {
    seoTitle: 'List Randomizer (Unbiased Fisher-Yates Shuffle) — Online Text Tool',
    metaDescription:
      'Shuffle any list of names, tasks, or raffle entries into an unbiased random order using Web Crypto randomness with optional duplicate removal on Online Text Tool.',
    keywords: ['list randomizer', 'shuffle list online', 'randomize names', 'random list order'],
    introCopy:
      'Shuffle names, team assignments, raffle tickets, or playlist items into a fair random sequence using browser cryptography (crypto.getRandomValues).',
    editorialRootHeading: 'Fair List Shuffling & Cryptographic Randomness Guide',
    editorialSummary:
      'Naive array sorting tricks like ".sort(() => Math.random() - 0.5)" produce skewed permutations where early items stay grouped near the start. Online Text Tool shuffles your entries with the mathematically uniform Fisher-Yates algorithm powered by Web Crypto randomness directly inside your browser.',
    sections: [
      {
        heading: 'How to Shuffle a List Fairly',
        orderedSteps: [
          'Paste your names, topics, or items one per line into the left textarea (blank lines are ignored automatically).',
          'Check Remove duplicates if you want repeated entries collapsed prior to shuffling.',
          'Click Generate to run a fresh unbiased permutation and copy or download the randomized list.',
        ],
      },
      {
        heading: 'Why Fisher-Yates + Web Crypto Beats Basic Sorts',
        paragraphs: [
          'The Fisher-Yates (Knuth) shuffle walks backwards from the final entry down to index 1 and swaps each slot with a uniformly chosen index from 0..i. Combined with window.crypto.getRandomValues and rejection sampling, every possible ordering of N items occurs with exact 1 / N! probability.',
        ],
        examples: [
          {
            before: 'Alice\nBob\nCharlie\nDiana\nEvan',
            after: 'Diana\nAlice\nEvan\nBob\nCharlie',
            note: 'Every click of Generate computes an independent cryptographic permutation.',
          },
        ],
      },
      {
        heading: 'Popular Uses: Giveaways, Standups & Quiz Order',
        paragraphs: [
          'Educators randomize student presentation orders, agile teams shuffle daily standup speaker queues, giveaways draw fair raffle sequences, and QA engineers randomize fixture rows before batch tests.',
        ],
      },
      {
        heading: 'Local Browser Privacy',
        paragraphs: [
          'Participant rosters, customer lists, and employee names never leave your computer — all shuffling happens inside local JavaScript memory with zero server logging.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I re-shuffle the same list multiple times?',
        a: 'Yes — every click of Generate runs a brand-new Fisher-Yates shuffle on your input list.',
      },
      {
        q: 'How are empty lines or extra spaces around items handled?',
        a: 'Leading and trailing spaces on each line are trimmed and empty lines are omitted so blank rows never clutter your randomized list.',
      },
      {
        q: 'Need to pick just 1 or 3 winners instead of keeping the whole list?',
        a: 'Use the Random Choice Generator to draw a specific number of random picks from your entries.',
      },
    ],
    inlineLinks: [
      { label: 'Random Choice Generator', to: '/random-choice-generator/' },
      { label: 'Sort Words Alphabetically', to: '/sort-alphabetically/' },
      { label: 'Yes or No Wheel', to: '/yes-or-no-wheel/' },
    ],
    lastUpdated: 'November 2026',
  },

  'random-choice-generator': {
    seoTitle: 'Random Choice Generator & Name Picker — Online Text Tool',
    metaDescription:
      'Pick one or multiple random choices from any custom list with or without repeat picks using cryptographic randomness on Online Text Tool.',
    keywords: ['random choice generator', 'random name picker', 'decision maker', 'raffle picker'],
    introCopy:
      'Pick a single winner or draw multiple random selections from your list — with an option to allow or forbid repeat picks.',
    editorialRootHeading: 'Random Choice & Fair Giveaway Selection Guide',
    editorialSummary:
      'Whether picking a lunch spot, assigning classroom presenters, or selecting raffle winners, Random Choice Generator eliminates human bias by drawing selections with browser Web Crypto randomness.',
    sections: [
      {
        heading: 'How to Pick Random Winners',
        orderedSteps: [
          'Paste candidate names, restaurants, or tasks one per line in Items.',
          'Set How many to pick (1–100) using the − / + spinbutton.',
          'Leave Allow repeat picks unchecked for unique draws (like raffles), or check it for sampling with replacement.',
          'Click Generate to view your picks immediately.',
        ],
      },
      {
        heading: 'Sampling Without Replacement vs. Repeat Picks',
        paragraphs: [
          'When Allow repeat picks is turned off, Online Text Tool shuffles the deduplicated or raw array once and takes the first K entries so no candidate can win twice in one draw. When Allow repeat picks is turned on, each slot is drawn independently from the full pool.',
        ],
      },
      {
        heading: 'Handling Weighted Entries',
        paragraphs: [
          'Want to give a participant extra raffle tickets? Simply list their name on multiple lines in the Items textarea while keeping Allow repeat picks enabled or inspecting the proportional odds.',
        ],
      },
      {
        heading: 'Privacy & Instant Client-Side Execution',
        paragraphs: [
          'All candidate lists remain strictly inside your browser session with zero external tracking.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What happens if I ask for more unique picks than items in my list?',
        a: 'Without Allow repeat picks checked, the tool returns every available item in a randomized order without inventing duplicates.',
      },
      {
        q: 'Is the draw cryptographically fair?',
        a: 'Yes — index selection relies on crypto.getRandomValues with modulo-bias rejection sampling rather than basic Math.random().',
      },
      {
        q: 'Can I save or copy the winning names?',
        a: 'Yes — use Copy to Clipboard or Download Text on the toolbar below the output pane.',
      },
    ],
    inlineLinks: [
      { label: 'List Randomizer', to: '/list-randomizer/' },
      { label: 'Yes or No Wheel', to: '/yes-or-no-wheel/' },
      { label: 'Random Number Generator', to: '/random-number-generator/' },
    ],
    lastUpdated: 'November 2026',
  },

  'random-date-generator': {
    seoTitle: 'Random Date Generator (Custom Range & Formats) — Online Text Tool',
    metaDescription:
      'Generate random calendar dates between any start and end dates in YYYY-MM-DD, MM/DD/YYYY, DD/MM/YYYY, readable, or ISO 8601 formats on Online Text Tool.',
    keywords: ['random date generator', 'generate random dates', 'test data dates'],
    introCopy:
      'Produce batches of uniform random dates inside any calendar span across 5 standard output formats for QA testing, simulations, and scheduling.',
    editorialRootHeading: 'Random Date Sampling & Formatting Guide',
    editorialSummary:
      'Testing calendar pickers, billing cycles, age validators, and SQL time-series queries requires realistic date fixtures across leap years, 28/30/31-day months, and multi-decade ranges. Online Text Tool generates up to 500 random dates instantaneously.',
    sections: [
      {
        heading: 'How to Generate Random Dates',
        orderedSteps: [
          'Pick Start Date and End Date using the calendar inputs.',
          'Select your desired Format (YYYY-MM-DD, MM/DD/YYYY, DD/MM/YYYY, Readable, or ISO 8601).',
          'Set Quantity (1–500) and click Generate.',
        ],
      },
      {
        heading: 'Five Supported Date Formats',
        bullets: [
          { label: 'YYYY-MM-DD', text: 'ISO calendar format ideal for databases, CSV imports, and HTML date inputs.' },
          { label: 'MM/DD/YYYY & DD/MM/YYYY', text: 'US and international slash-separated calendar formats.' },
          { label: 'Readable (e.g., Nov 26, 2026)', text: 'Clean editorial date strings for mockups and reports.' },
          { label: 'ISO 8601', text: 'Full UTC timestamp strings ending in Z for API JSON fixtures.' },
        ],
      },
      {
        heading: 'Uniform Day-Offset Sampling Across Leap Years',
        paragraphs: [
          'Online Text Tool computes exact UTC millisecond day counts between Start Date and End Date, ensuring February 29 on leap years and varying month lengths receive exact equal day weight.',
        ],
      },
      {
        heading: 'Need Roman Numeral Dates or Random Months?',
        paragraphs: [
          'Copy any generated date into our Roman Numeral Date Converter for engraved plaques or try Random Month Generator for month-only lists.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does Random Date Generator include leap-year days like Feb 29?',
        a: 'Yes — sampling operates over exact UTC calendar days between your start and end bounds, covering leap years automatically.',
      },
      {
        q: 'What if I accidentally put End Date earlier than Start Date?',
        a: 'The generator automatically normalizes the lower and upper bounds so you never get an error for reversed date pickers.',
      },
      {
        q: 'How many dates can I mint in one batch?',
        a: 'You can generate up to 500 formatted dates per click and download them as a .txt file.',
      },
    ],
    inlineLinks: [
      { label: 'Random Month Generator', to: '/random-month-generator/' },
      { label: 'Roman Numeral Date Converter', to: '/roman-numeral-date-converter/' },
      { label: 'Random Number Generator', to: '/random-number-generator/' },
    ],
    lastUpdated: 'November 2026',
  },

  'random-ip-address-generator': {
    seoTitle: 'Random IP Address Generator (IPv4 & IPv6) — Online Text Tool',
    metaDescription:
      'Generate synthetic public, private (RFC 1918), or mixed IPv4 and IPv6 addresses in batches for network testing and QA on Online Text Tool.',
    keywords: ['random ip address generator', 'random ipv4', 'random ipv6', 'test ip addresses'],
    introCopy:
      'Create batches of random IPv4 (Any, Public only, or Private RFC 1918) and 128-bit IPv6 addresses for test fixtures, firewall mocks, and parser QA.',
    editorialRootHeading: 'IPv4 Public vs. RFC 1918 Private & IPv6 Address Guide',
    editorialSummary:
      'Software engineers writing GeoIP parsers, access-log simulators, or firewall rules need well-formed IPv4 and IPv6 fixtures without exposing genuine production client addresses.',
    sections: [
      {
        heading: 'How to Generate Synthetic IP Addresses',
        orderedSteps: [
          'Choose IPv4, IPv6, or Mixed (IPv4 & IPv6) under Version.',
          'Select Any, Public only, or Private (RFC 1918) under Address Range for IPv4.',
          'Set Quantity (1–500) and click Generate.',
        ],
      },
      {
        heading: 'How Public Only vs. Private (RFC 1918) Filtering Works',
        bullets: [
          { label: 'Public only', text: 'Excludes loopback (127.0.0.0/8), RFC 1918 private blocks (10.x, 172.16–31.x, 192.168.x), link-local (169.254.x), and CGNAT (100.64–127.x).' },
          { label: 'Private (RFC 1918)', text: 'Samples exclusively inside standard local-network subnets (10.x.x.x, 172.16–31.x.x, and 192.168.x.x).' },
          { label: 'IPv6', text: 'Builds full eight-group 16-bit hexadecimal colon-separated addresses.' },
        ],
      },
      {
        heading: 'Testing Log Parsers & CSV Imports',
        paragraphs: [
          'Combine batches of generated IPs with Random Date Generator outputs or pipe them into CSV to JSON Converter to build mock web access logs locally.',
        ],
      },
      {
        heading: 'Offline & Privacy Safe',
        paragraphs: [
          'Synthetic addresses are generated strictly in browser memory with zero network pings or DNS lookups.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are generated IP addresses safe for automated test suites?',
        a: 'Yes — outputs follow standard dotted-quad IPv4 and 8-hextet IPv6 syntax without making network requests.',
      },
      {
        q: 'Does IPv6 zero-compress segments with ::?',
        a: 'Each IPv6 address outputs all eight zero-padded 4-hex-digit groups for consistent string-length testing.',
      },
      {
        q: 'Can I generate private LAN addresses only?',
        a: 'Yes — set Address Range to Private (RFC 1918) to restrict output strictly to 10/8, 172.16/12, and 192.168/16 blocks.',
      },
    ],
    inlineLinks: [
      { label: 'UUID Generator', to: '/uuid-generator/' },
      { label: 'Random Number Generator', to: '/random-number-generator/' },
      { label: 'Strong Password Generator', to: '/strong-password-generator/' },
    ],
    lastUpdated: 'November 2026',
  },

  'random-letter-generator': {
    seoTitle: 'Random Letter Generator (Latin, Cyrillic & Greek) — Online Text Tool',
    metaDescription:
      'Draw random English/Latin, Cyrillic, or Greek letters filtered by vowels, consonants, case, and uniqueness on Online Text Tool.',
    keywords: ['random letter generator', 'random alphabet', 'random vowel consonant', 'cyrillic greek letters'],
    introCopy:
      'Generate random letters from English/Latin, Cyrillic, or Greek alphabets with filters for All Letters, Vowels Only, Consonants Only, and letter case.',
    editorialRootHeading: 'Multi-Script Random Letter Selection Guide',
    editorialSummary:
      'Whether running classroom phonics drills, playing word-building games like Scattergories, or testing multi-script UTF-8 font rendering, Random Letter Generator draws unbiased characters across three alphabets.',
    sections: [
      {
        heading: 'How to Generate Filtered Random Letters',
        orderedSteps: [
          'Select English (Latin), Cyrillic, or Greek under Alphabet.',
          'Filter Include to All Letters, Vowels Only, or Consonants Only.',
          'Choose Uppercase, Lowercase, or Mixed under Case, set Quantity, and toggle Allow duplicates.',
        ],
      },
      {
        heading: 'Supported Scripts & Pool Sizes',
        bullets: [
          { label: 'English (Latin)', text: '26 letters (5 vowels A/E/I/O/U and 21 consonants).' },
          { label: 'Cyrillic', text: '32 standard Russian Cyrillic letters split cleanly into vowels and consonants.' },
          { label: 'Greek', text: '24 Greek alphabet letters (7 vowels and 17 consonants).' },
        ],
      },
      {
        heading: 'Drawing Without Repeats for Word Games',
        paragraphs: [
          'Uncheck Allow duplicates to deal a shuffled set of unique letters — ideal for Scrabble/Boggle prompts or random category rounds.',
        ],
      },
      {
        heading: 'Client-Side Execution',
        paragraphs: [
          'All character sampling uses browser crypto randomness with zero external calls.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What happens if Quantity exceeds the unique alphabet size with Allow duplicates unchecked?',
        a: 'The generator returns every unique letter in the filtered pool in shuffled order without adding repeats.',
      },
      {
        q: 'Can I generate lowercase vowels only?',
        a: 'Yes — set Include to Vowels Only and Case to Lowercase.',
      },
      {
        q: 'Is Y treated as a consonant or vowel in the English pool?',
        a: 'In the English preset, A, E, I, O, U are grouped under Vowels Only and Y is grouped under Consonants Only.',
      },
    ],
    inlineLinks: [
      { label: 'Random Number Generator', to: '/random-number-generator/' },
      { label: 'Random Choice Generator', to: '/random-choice-generator/' },
      { label: 'Character Remover', to: '/letter-character-removal-tool/' },
    ],
    lastUpdated: 'November 2026',
  },

  'random-month-generator': {
    seoTitle: 'Random Month Generator (Full, Short & Numeric) — Online Text Tool',
    metaDescription:
      'Pick random calendar months in full English names, 3-letter abbreviations, or zero-padded numeric formats (01–12) on Online Text Tool.',
    keywords: ['random month generator', 'random calendar month', 'month picker'],
    introCopy:
      'Generate one or more random months formatted as full names (January), 3-letter abbreviations (Jan), or zero-padded numbers (01–12).',
    editorialRootHeading: 'Random Calendar Month Selection Guide',
    editorialSummary:
      'Useful for seasonal creative writing prompts, randomizing monthly reporting order, teaching children calendar vocabulary, or building sample spreadsheet column headers.',
    sections: [
      {
        heading: 'How to Pick Random Months',
        orderedSteps: [
          'Select Format: Full Name (January), Abbreviated (Jan), or Numeric (01–12).',
          'Set Quantity and choose whether to Allow duplicates.',
          'Click Generate to create and copy your randomized month list.',
        ],
      },
      {
        heading: 'Three Formatting Options',
        bullets: [
          { label: 'Full Name', text: 'January through December in standard Title Case.' },
          { label: 'Abbreviated', text: 'Clean 3-letter labels (Jan, Feb, Mar...) for charts and dashboards.' },
          { label: 'Numeric (01–12)', text: 'Zero-padded month indices ready for SQL or ISO date templates.' },
        ],
      },
      {
        heading: 'Shuffling All 12 Months Without Repeats',
        paragraphs: [
          'Uncheck Allow duplicates and set Quantity to 12 to deal a complete randomized calendar year where every month appears exactly once.',
        ],
      },
      {
        heading: 'Privacy & Instant Execution',
        paragraphs: [
          'Runs 100% locally in your browser using crypto.getRandomValues.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Need full random dates with day and year included?',
        a: 'Use the Random Date Generator to pick full dates across any start and end range.',
      },
      {
        q: 'What happens if I request 20 months with Allow duplicates unchecked?',
        a: 'Because there are only 12 unique calendar months, the generator deals all 12 unique months in a random sequence.',
      },
      {
        q: 'Can I turn generated months into lowercase or UPPERCASE?',
        a: 'Yes — copy the output into the Main Case Converter anytime to transform casing.',
      },
    ],
    inlineLinks: [
      { label: 'Random Date Generator', to: '/random-date-generator/' },
      { label: 'Random Number Generator', to: '/random-number-generator/' },
      { label: 'List Randomizer', to: '/list-randomizer/' },
    ],
    lastUpdated: 'November 2026',
  },

  'random-number-generator': {
    seoTitle: 'Random Number Generator (Unbiased Crypto RNG) — Online Text Tool',
    metaDescription:
      'Generate cryptographically random integers within custom min/max bounds with optional uniqueness and ascending/descending sorting on Online Text Tool.',
    keywords: ['random number generator', 'rng online', 'unique random integers', 'dice roller'],
    introCopy:
      'Pick unbiased integers inside any Minimum–Maximum range using rejection-sampled browser cryptography, with optional duplicate prevention and sorting.',
    editorialRootHeading: 'Unbiased Random Integer Generation Guide',
    editorialSummary:
      'Simple modulo arithmetic (`rand % range`) subtly favors smaller numbers whenever the underlying 32-bit range is not evenly divisible by your interval. Online Text Tool implements rejection sampling over crypto.getRandomValues so every integer in [Min, Max] has strictly equal odds.',
    sections: [
      {
        heading: 'How to Generate Random Numbers',
        orderedSteps: [
          'Set Minimum and Maximum integer boundaries (negative numbers and zero are supported).',
          'Set Quantity (1–1000) and choose whether Sort should keep Random order, Ascending, or Descending.',
          'Toggle Allow duplicates off for unique draws such as raffle tickets or lottery picks.',
        ],
      },
      {
        heading: 'How Unique Range Validation Works',
        paragraphs: [
          'When Allow duplicates is disabled, Online Text Tool verifies that Quantity does not exceed (Max − Min + 1). If you request 15 unique integers between 1 and 10, an immediate error banner alerts you instead of looping.',
        ],
      },
      {
        heading: 'Everyday Uses: Dice Rolls, Lotteries & QA Fixtures',
        paragraphs: [
          'Simulate 1–6 or 1–20 tabletop dice rolls, draw unique giveaway ticket numbers, or generate sorted test IDs up to 1,000 numbers at once.',
        ],
      },
      {
        heading: 'Privacy & Client-Side Generation',
        paragraphs: [
          'All numbers are drawn locally inside your browser tab without server round-trips.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I generate negative random numbers too?',
        a: 'Yes — Minimum and Maximum accept negative integers as well as zero and positive bounds.',
      },
      {
        q: 'Why does Random Number Generator use rejection sampling?',
        a: 'Rejection sampling discards 32-bit random draws above the largest clean multiple of the range span, eliminating modulo bias completely.',
      },
      {
        q: 'How can I calculate the sum or mean of generated numbers?',
        a: 'Paste your generated numbers into the Number Sorter tool to see Sum, Mean, Median, Min, and Max immediately.',
      },
    ],
    inlineLinks: [
      { label: 'Number Sorter', to: '/number-sorter/' },
      { label: 'Random Choice Generator', to: '/random-choice-generator/' },
      { label: 'Strong Password Generator', to: '/strong-password-generator/' },
    ],
    lastUpdated: 'November 2026',
  },

  'strong-password-generator': {
    seoTitle: 'Strong Password & Passphrase Generator (Entropy Bits) — Online Text Tool',
    metaDescription:
      'Generate cryptographically strong random passwords or multi-word passphrases locally in your browser with live bit-entropy strength feedback on Online Text Tool.',
    keywords: ['strong password generator', 'random password maker', 'passphrase generator', 'password entropy'],
    introCopy:
      'Create high-entropy random passwords or memorable multi-word passphrases locally inside your browser with live bit-strength scoring and zero network transmission.',
    editorialRootHeading: 'Password Entropy, Passphrases & Security Best Practices',
    editorialSummary:
      'Human-chosen passwords follow predictable dictionary and keyboard patterns that modern cracking rigs guess rapidly. Online Text Tool generates passwords strictly client-side via window.crypto.getRandomValues and guarantees representation from every enabled character category.',
    sections: [
      {
        heading: 'How to Generate a Secure Password or Passphrase',
        orderedSteps: [
          'Pick Password or Passphrase from the Type selector.',
          'In Password mode, set Length (4–128), enable Uppercase, Lowercase, Numbers, and Symbols, and optionally Exclude look-alike characters.',
          'In Passphrase mode, choose 3–12 random words, separator (-, _, ., or space), capitalization, and optional digits.',
          'Check the live Strength (entropy in bits) readout and click Copy to Clipboard.',
        ],
      },
      {
        heading: 'Password Mode vs. Diceware-Style Passphrases',
        bullets: [
          { label: 'Random Passwords', text: 'Ideal for password managers and API secrets where maximum entropy per character matters.' },
          { label: 'Multi-Word Passphrases', text: 'Easier to type by hand on phones or TVs while still delivering high entropy across 5+ randomly selected words.' },
          { label: 'Exclude Look-Alikes', text: 'Removes visually ambiguous glyphs (0, O, I, l, 1) when passwords must be read aloud or printed.' },
        ],
      },
      {
        heading: 'Understanding Entropy Bits (Strength Rating)',
        paragraphs: [
          'Entropy equals Length × log₂(Character Pool Size) for passwords, or Word Count × log₂(Wordlist Size) for passphrases. Aim for 64+ bits ("Strong") for standard sites and 90+ bits ("Very Strong") for master vaults, banking, and root credentials.',
        ],
      },
      {
        heading: 'Zero-Knowledge Local Generation',
        paragraphs: [
          'Every character is computed inside your browser’s memory using the Web Crypto API. Online Text Tool never transmits, logs, or stores generated credentials.',
        ],
      },
    ],
    referenceTable: {
      caption: 'Password Entropy & Recommended Use Tiers',
      headers: ['Entropy Bits', 'Label', 'Recommended Use'],
      rows: [
        { cells: ['< 40 bits', 'Weak', 'Temporary low-stakes throwaway pins only'] },
        { cells: ['40–63 bits', 'Moderate', 'Short-lived test logins'] },
        { cells: ['64–89 bits', 'Strong', 'Standard web accounts & everyday logins'] },
        { cells: ['90+ bits', 'Very Strong', 'Password managers, email, finance, SSH/API keys'] },
      ],
    },
    faqs: [
      {
        q: 'Are generated passwords transmitted or saved anywhere?',
        a: 'Never. Generation runs strictly inside your local browser memory via the Web Crypto API and clears as soon as you leave or generate new values.',
      },
      {
        q: 'Does enabling every character toggle guarantee at least one digit and symbol?',
        a: 'Yes — Online Text Tool inserts at least one character from each enabled pool first and Fisher-Yates shuffles the full character array.',
      },
      {
        q: 'Can I generate multiple passwords at once?',
        a: 'Yes — adjust How many (1–50) to mint batch passwords for onboarding teams or QA fixtures.',
      },
    ],
    inlineLinks: [
      { label: 'UUID Generator', to: '/uuid-generator/' },
      { label: 'MD5 Hash Generator', to: '/md5-hash-generator/' },
      { label: 'Random Number Generator', to: '/random-number-generator/' },
    ],
    lastUpdated: 'November 2026',
  },

  'uuid-generator': {
    seoTitle: 'UUID Generator (v4 Random & v7 Time-Ordered RFC 9562) — Online Text Tool',
    metaDescription:
      'Mint RFC 9562 UUID v4 (random) and UUID v7 (Unix millisecond time-ordered) identifiers singly or in batches up to 500 with case and brace formatting on Online Text Tool.',
    keywords: ['uuid generator', 'guid generator', 'uuid v4', 'uuid v7 rfc 9562'],
    introCopy:
      'Generate cryptographically random UUID v4 or timestamp-sortable UUID v7 identifiers in batches with options for uppercase, hyphen stripping, and {braces}.',
    editorialRootHeading: 'UUID v4 vs. UUID v7 (RFC 9562) Guide',
    editorialSummary:
      'Universally Unique Identifiers (128-bit IDs) let distributed databases and client apps mint globally unique primary keys without coordinating with a central sequence server. Online Text Tool supports both classic v4 and modern v7 defined by RFC 9562.',
    sections: [
      {
        heading: 'How to Mint & Format UUIDs',
        orderedSteps: [
          'Choose UUID v4 (Random) or UUID v7 (Time-ordered) under Version.',
          'Optionally check Uppercase, No hyphens (32-char compact hex), or Braces {...} for Microsoft GUID syntax.',
          'Set Quantity (1–500) and click Generate.',
        ],
      },
      {
        heading: 'When to Pick UUID v4 vs. UUID v7',
        paragraphs: [
          'UUID v4 packs 122 cryptographically random bits (alongside 6 version/variant bits) and offers complete unpredictability — ideal for bearer tokens, session keys, and public URLs where creation timestamps must stay hidden.',
          'UUID v7 stores a 48-bit big-endian Unix millisecond timestamp in the first 12 hex characters followed by 74 random bits. Because IDs increase monotonically over time, database B-tree index inserts avoid random page fragmentation and rows sort chronologically automatically.',
        ],
      },
      {
        heading: 'Client-Side Privacy & Uniqueness',
        paragraphs: [
          'All random bytes come from window.crypto.getRandomValues directly inside your browser with zero external API calls.',
        ],
      },
    ],
    referenceTable: {
      caption: 'UUID Version Comparison (RFC 9562)',
      headers: ['Version', 'Structure', 'Chronological Sort', 'Best Use Case'],
      rows: [
        { cells: ['UUID v4', '122 random bits + version/variant bits', 'No (completely random)', 'Public tokens, unguessable keys'] },
        { cells: ['UUID v7', '48-bit Unix ms timestamp + 74 random bits', 'Yes (millisecond ordered)', 'Database primary keys & event logs'] },
      ],
    },
    faqs: [
      {
        q: 'Can I format UUIDs without hyphens or wrapped in Microsoft GUID braces?',
        a: 'Yes — toggle No hyphens, Uppercase, or Braces {...} in Settings to customize output formatting instantly.',
      },
      {
        q: 'What is the probability of a UUID v4 collision?',
        a: 'With 122 random bits (over 5.3 × 10³⁶ possible values), accidental collision probability is astronomically negligible for practical applications.',
      },
      {
        q: 'Why do consecutive UUID v7 outputs share similar starting characters?',
        a: 'The leading 12 hex digits encode the current Unix epoch millisecond timestamp, ensuring new IDs sort strictly after older ones.',
      },
    ],
    inlineLinks: [
      { label: 'Strong Password Generator', to: '/strong-password-generator/' },
      { label: 'Random IP Address Generator', to: '/random-ip-address-generator/' },
      { label: 'MD5 Hash Generator', to: '/md5-hash-generator/' },
    ],
    lastUpdated: 'November 2026',
  },

  'yes-or-no-wheel': {
    seoTitle: 'Yes or No Wheel (Fair Spinner & Instant Mode) — Online Text Tool',
    metaDescription:
      'Spin an animated Yes or No decision wheel with an optional Maybe slice, instant-result toggle, and spin history log on Online Text Tool.',
    keywords: ['yes or no wheel', 'yes no spinner', 'random decision wheel', 'yes no maybe'],
    introCopy:
      'Break a tie in seconds with a smooth animated Yes/No wheel — toggle Include "Maybe" for three-way outcomes or switch on Instant mode to skip spin animation.',
    editorialRootHeading: 'Interactive Decision Wheel & Modes Guide',
    editorialSummary:
      'Whether settling a casual debate, choosing classroom activities, or getting unstuck on quick everyday decisions, Yes or No Wheel pairs crisp SVG wheel physics with fair random outcome selection.',
    sections: [
      {
        heading: 'How to Use the Yes or No Wheel',
        orderedSteps: [
          'Click Spin Wheel to rotate the wheel and reveal YES or NO under the top pointer.',
          'Check Include "Maybe" to switch from a 50/50 Yes/No layout to alternating YES / NO / MAYBE segments.',
          'Check Instant mode whenever you want rapid sequential answers without waiting for the 2.8-second easing animation.',
        ],
      },
      {
        heading: 'Recent Spins History Log',
        paragraphs: [
          'Every spin appends the outcome to the Recent spins readout below the wheel (keeping up to the 20 latest spins) so groups can run best-of-3 or best-of-5 tiebreakers transparently.',
        ],
      },
      {
        heading: 'Need Multi-Option Decisions?',
        paragraphs: [
          'When deciding between three or more specific items — like movie titles, restaurants, or team assignments — paste your full list into the Random Choice Generator.',
        ],
      },
      {
        heading: 'Privacy & Instant Browser Execution',
        paragraphs: [
          'Spins run 100% locally in your browser with zero external state.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How can I pick between three or more custom options instead of Yes/No?',
        a: 'Use the Random Choice Generator to paste any custom list of options and pick one or more winners.',
      },
      {
        q: 'Does Instant mode still pick outcomes fairly?',
        a: 'Yes — Instant mode skips only the CSS rotation animation delay while using the exact same slice selection math.',
      },
      {
        q: 'What odds does Include "Maybe" give each option?',
        a: 'With Include "Maybe" enabled, the 6-slice wheel contains two YES, two NO, and two MAYBE slices — giving each outcome an equal 1-in-3 chance.',
      },
    ],
    inlineLinks: [
      { label: 'Random Choice Generator', to: '/random-choice-generator/' },
      { label: 'List Randomizer', to: '/list-randomizer/' },
      { label: 'Random Number Generator', to: '/random-number-generator/' },
    ],
    lastUpdated: 'November 2026',
  },
};
