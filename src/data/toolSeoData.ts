import { CASE_TOOLS_SEO } from './seo/caseToolsSeo';
import { TOOLS_REGISTRY, ToolMeta } from './toolsRegistry';
import { TEXT_TOOLS_SEO } from './seo/textToolsSeo';
import { CODE_DATA_SEO } from './seo/codeDataSeo';
import { FONT_STYLES_SEO } from './seo/fontStylesSeo';
import { RANDOM_GENERATORS_SEO } from './seo/randomGeneratorsSeo';

export interface EditorialSection {
  heading: string;
  paragraphs?: string[];
  orderedSteps?: string[];
  bullets?: Array<{ label: string; text: string }>;
  examples?: Array<{ before: string; after: string; note?: string }>;
}

export interface ReferenceTableSpec {
  caption: string;
  headers: string[];
  rows: Array<{ cells: string[]; copyValue?: string }>;
}

export interface ToolSeoDetail {
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  introCopy: string;
  editorialRootHeading: string;
  editorialSummary: string;
  sections: EditorialSection[];
  referenceTable?: ReferenceTableSpec;
  faqs: Array<{ q: string; a: string }>;
  inlineLinks: Array<{ label: string; to: string }>;
  lastUpdated: string;
}

export const FLAGSHIP_TOOL_SEO_DETAILS: Record<string, ToolSeoDetail> = {
  'sentence-case': {
    seoTitle: 'Sentence Case Converter — Online Text Tool',
    metaDescription:
      'Convert all-caps or messy drafts to clean sentence case on Online Text Tool. Keeps proper nouns, acronyms, and custom brand terms capitalized automatically.',
    keywords: [
      'sentence case converter',
      'convert to sentence case',
      'sentence case tool',
      'fix caps lock text',
      'proper noun capitalization',
      'online capitalization fixer',
    ],
    introCopy:
      'Turn accidental all-caps paragraphs, lowercase notes, or inconsistently capitalized drafts into clean, readable prose in one click. Online Text Tool capitalizes sentence openings, line starts, and standalone "I" while preserving built-in proper nouns, acronyms, and your custom terms.',
    editorialRootHeading: 'Complete Guide to Sentence Case Capitalization',
    editorialSummary:
      'Sentence case is the standard capitalization format used across books, articles, emails, user interfaces, and everyday business writing. Instead of retyping a block of text after leaving Caps Lock on or importing unformatted spreadsheet exports, you can normalize entire documents instantly inside your browser.',
    sections: [
      {
        heading: 'How to Convert Text to Sentence Case',
        orderedSteps: [
          'Paste or type your uppercase, lowercase, or mixed-case draft into the Input panel above.',
          'Review the live Sentence Case Output pane, which updates instantaneously as you type.',
          'Click the Settings icon on the toolbar if you want to toggle built-in proper-noun auto-correction or supply your own custom terms.',
          'Use Copy to Clipboard, Download Text, or Share to export your formatted text.',
        ],
      },
      {
        heading: 'What Sentence Case Means in Standard Writing',
        paragraphs: [
          'In sentence case, only the first letter of each sentence and true proper nouns are capitalized. Every remaining common noun, verb, adjective, and preposition stays lowercase.',
          'This convention gives long-form prose a calm visual rhythm. Readers scan sentence boundaries effortlessly without the visual noise caused by all-uppercase banners or Title Case applied to multi-sentence paragraphs.',
        ],
        examples: [
          {
            before: 'WE OPENED OUR NEW LONDON OFFICE ON MONDAY WITH NASA ENGINEERS.',
            after: 'We opened our new London office on Monday with NASA engineers.',
            note: 'Sentence opener capitalized; London, Monday, and NASA preserved.',
          },
          {
            before: "first line here. second line? i'm testing iphone and mycorp.",
            after: "First line here. Second line? I'm testing iPhone and MyCorp.",
            note: 'Standalone "i" becomes "I"; custom term MyCorp overrides default lowercase.',
          },
        ],
      },
      {
        heading: 'How Automatic Capitalization Rules Work',
        paragraphs: [
          'The Online Text Tool Sentence Case engine processes text in two deliberate passes. First, it converts the entire draft to lowercase and promotes the opening character of the text, the first letter following terminal punctuation (. ! ?), and the opening letter of every new line.',
          'Second, it locates standalone occurrences of the English first-person pronoun "i" — including contractions such as "i\'m", "i\'ll", "i\'ve", and "i\'d" — and normalizes them to uppercase "I" without altering words like "in", "is", or "it".',
        ],
      },
      {
        heading: 'Built-in Proper Nouns, Acronyms & Custom Brand Terms',
        paragraphs: [
          'Blindly lowercasing every word after the first letter ruins dates, geographies, languages, and technical abbreviations. When "Auto-correct proper nouns and abbreviations" is checked in Settings, Online Text Tool preserves hundreds of well-known entries including days of the week, months, countries, major world cities, languages, tech brands, and acronyms like HTML, JSON, NATO, USA, and UK.',
          'Every industry also relies on internal product names or specialized capitalization such as "iPhone", "macOS", or "MyCorp". Adding one term per line inside "Your custom terms" lets your exact casing override built-in rules whenever auto-correction is enabled.',
        ],
      },
      {
        heading: 'Sentence Case vs. Title Case vs. Capitalized Case',
        paragraphs: [
          'Writers often confuse these three modes when formatting headings, slides, and email subjects. Sentence case prioritizes natural reading flow for full sentences and modern UI labels. Title Case highlights publication headlines according to editorial style guides, while Capitalized Case forces an initial capital on every individual word regardless of part of speech.',
        ],
        bullets: [
          { label: 'Sentence case', text: 'Capitalizes the first word, proper nouns, and standalone "I". Best for body paragraphs, FAQ answers, and conversational UI.' },
          { label: 'Title Case', text: 'Capitalizes major words while keeping minor articles and short prepositions lowercase. Best for article titles and book covers.' },
          { label: 'Capitalized Case', text: 'Capitalizes the first letter of every word. Helpful for tags, short labels, and directory names.' },
        ],
      },
      {
        heading: 'Common Use Cases: Caps Lock Recovery, OCR Cleanup & Data Imports',
        paragraphs: [
          'Beyond fixing accidental Caps Lock typing, Sentence Case is widely used to clean text extracted from PDFs, scanned images, legacy CRM exports, and ALL-CAPS legal or shipping records. Paired with the Whitespace Remover and Em Dash Remover, you can turn raw copied chunks into clean editorial copy in seconds.',
        ],
      },
      {
        heading: 'Edge Cases & Punctuation Boundaries',
        paragraphs: [
          'Rule-based sentence splitters identify sentence boundaries using periods, exclamation marks, question marks, and line breaks. Be aware that abbreviations containing trailing periods mid-sentence (such as "e.g." or "etc.") can trigger capitalization of the immediately following word — give abbreviations a quick proofread before publishing critical documents.',
        ],
      },
      {
        heading: 'Client-Side Privacy on Online Text Tool',
        paragraphs: [
          'Everything you paste into the Sentence Case Converter runs strictly inside your browser tab using JavaScript. Drafts are never uploaded to external servers, and your custom terms live only in your local browser storage.',
        ],
      },
    ],
    referenceTable: {
      caption: 'Capitalization Modes Compared on Online Text Tool',
      headers: ['Mode', 'Example Output', 'Best Used For'],
      rows: [
        { cells: ['Sentence case', 'Quick tips for writing clean HTML in London.', 'Emails, articles, UI copy, paragraphs'] },
        { cells: ['Title Case', 'Quick Tips for Writing Clean HTML in London', 'Blog headlines, book titles, headings'] },
        { cells: ['Capitalized Case', 'Quick Tips For Writing Clean Html In London', 'Tags, menu labels, short lists'] },
        { cells: ['lower case', 'quick tips for writing clean html in london.', 'Data normalization, case-insensitive input'] },
        { cells: ['UPPER CASE', 'QUICK TIPS FOR WRITING CLEAN HTML IN LONDON.', 'Acronyms, warnings, banner headers'] },
      ],
    },
    faqs: [
      {
        q: 'Does Sentence Case fix text typed with Caps Lock on?',
        a: 'Yes. Paste uppercase or mixed-case paragraphs into the input box and the output immediately reformats into standard sentence capitalization ready to copy or download.',
      },
      {
        q: 'How do I keep brand names or acronyms capitalized?',
        a: 'Built-in proper nouns and abbreviations stay capitalized automatically when auto-correct is active. You can also enter custom override terms in Settings, one per line.',
      },
      {
        q: 'What happens if I uncheck Auto-correct proper nouns?',
        a: 'Disabling auto-correct applies pure sentence capitalization rules (first word of each sentence/line and standalone "I") without applying the built-in proper-noun dictionary or custom terms list.',
      },
      {
        q: 'Does Sentence Case alter punctuation or line breaks?',
        a: 'No. Line breaks, spacing, numbers, and punctuation stay exactly where you placed them unless you run an additional cleanup tool.',
      },
    ],
    inlineLinks: [
      { label: 'Main Case Converter', to: '/' },
      { label: 'Title Case Converter', to: '/title-case-converter/' },
      { label: 'Whitespace Remover', to: '/whitespace-remover/' },
      { label: 'Online Sentence Counter', to: '/online-sentence-counter/' },
    ],
    lastUpdated: 'November 2026',
  },

  'title-case-converter': {
    seoTitle: 'Title Case Converter (AP, APA, Chicago) — Online Text Tool',
    metaDescription:
      'Capitalize headlines, articles, and book titles using AP, APA, Chicago, MLA, AMA, NYT, Wikipedia, or Bluebook rules. Instant preview on Online Text Tool.',
    keywords: [
      'title case converter',
      'title capitalization tool',
      'convert text to title case',
      'AP title case',
      'APA title case',
      'Chicago style title case',
      'MLA headline capitalizer',
    ],
    introCopy:
      'Format article headlines, academic paper titles, and blog headers accurately without guessing which short words stay lowercase. Switch between AP, APA, Chicago, MLA, AMA, NYT, Wikipedia, and Bluebook style rules for consistent capitalization across minor words, hyphenated compounds, and subtitles.',
    editorialRootHeading: 'Title Case Capitalization & Editorial Style Guide',
    editorialSummary:
      'Every major publishing manual agrees that important nouns, verbs, adjectives, and adverbs belong in capitals inside a title — yet they famously disagree on prepositions of four or more letters, hyphenated phrases, and subheadings. Online Text Tool lets you preview and switch between 8 recognized style guides instantaneously.',
    sections: [
      {
        heading: 'How to Use the Title Case Converter',
        orderedSteps: [
          'Type or paste your headline, chapter title, or multi-line list of titles into the Input box.',
          'Select your preferred Style Guide Rules preset (AP, APA, Chicago, MLA, AMA, NYT, Wikipedia, or Bluebook) from the Settings bar.',
          'Inspect the live Title Case result on the right pane, then copy or download the output.',
        ],
      },
      {
        heading: 'What Is Title Case?',
        paragraphs: [
          'Title case (sometimes called headline style) capitalizes principal words in a heading while leaving short function words lowercase unless they open or close the title. It creates clear hierarchy on landing pages, book jackets, academic bibliographies, and newsrooms.',
        ],
        examples: [
          {
            before: 'a guide to building fast web apps with typescript and react',
            after: 'A Guide to Building Fast Web Apps With TypeScript and React',
            note: 'AP/APA style capitalizes 4-letter preposition "With" while keeping "to" and "and" lowercase.',
          },
          {
            before: 'a guide to building fast web apps with typescript and react',
            after: 'A Guide to Building Fast Web Apps with TypeScript and React',
            note: 'Chicago/MLA style keeps short prepositions like "with" lowercase.',
          },
        ],
      },
      {
        heading: 'Major Words vs. Minor Words Across Style Manuals',
        paragraphs: [
          'Across almost every English style guide, three short articles (a, an, the) and coordinating conjunctions (and, but, for, nor, or, so, yet) remain lowercase mid-title. Short prepositions of three letters or fewer (at, by, for, in, of, on, to, up, via, as) also stay lowercase.',
          'The key dividing line is preposition length: journalism and scientific styles such as AP, APA, and NYT capitalize any word of four or more letters ("With", "From", "Into", "Over"), whereas book and humanities styles like Chicago lowercases prepositions regardless of length unless they start or end the title.',
        ],
      },
      {
        heading: 'Hyphenated Compounds and Subtitle Boundaries',
        paragraphs: [
          'When a title contains a colon (:), em dash (—), en dash (–), or sentence-ending punctuation before a subtitle, the first word of the subtitle is treated as an opening word and capitalized automatically ("Design Systems: A Practical Guide").',
          'Hyphenated compounds such as "real-time", "up-to-date", or "step-by-step" capitalize their first component and any subsequent major word while keeping minor connectors like "-to-" or "-by-" lowercase ("Up-to-Date Guide").',
        ],
      },
      {
        heading: 'Why Words Like "In", "Up", or "On" Sometimes Need Manual Review',
        paragraphs: [
          'Automated title-case tools operate on word lists rather than full grammatical parsing. In phrasal verbs such as "Log In to Your Account" or "Back Up Your Files", words like "In" and "Up" act as verb particles rather than prepositions and should be capitalized under strict AP/Chicago rules. When your title includes a phrasal verb, review that particle once before publishing.',
        ],
      },
      {
        heading: 'When to Use Title Case vs. Sentence Case',
        paragraphs: [
          'Print publications, YouTube video titles, academic MLA/Chicago works, and marketing landing pages favor Title Case for authority and scannability. Product documentation, conversational UX buttons, and APA reference lists often favor Sentence Case for readability. You can switch between both on Online Text Tool in one click.',
        ],
      },
      {
        heading: 'Local Browser Execution & Privacy',
        paragraphs: [
          'All style-guide transformations execute locally in your browser with zero server logging, making it safe to format unpublished article drafts, internal reports, and confidential book titles.',
        ],
      },
    ],
    referenceTable: {
      caption: 'Comparison of All 8 Supported Title Case Style Guides',
      headers: ['Style Guide', 'Common In', '4+ Letter Prepositions', 'Conjunctions Lowercased', 'First & Last Word'],
      rows: [
        { cells: ['AP (Associated Press)', 'Newsrooms, blogs, PR', 'Capitalized (With, From, Over)', 'and, but, for, nor, or, so, yet', 'Always capitalized'] },
        { cells: ['APA', 'Psychology, social sciences', 'Capitalized (4+ letters)', 'Coordinating (≤3 letters)', 'Always capitalized'] },
        { cells: ['Chicago', 'Books, magazines, publishing', 'Lowercased (all prepositions)', 'and, but, for, nor, or, so, yet', 'Always capitalized'] },
        { cells: ['MLA', 'Literature & humanities', 'Lowercased (4-letter prepositions)', 'and, but, for, nor, or, so, yet', 'Always capitalized'] },
        { cells: ['AMA', 'Medicine & health journals', 'Capitalized (4+ letters)', '≤3 letters lowercased', 'Always capitalized'] },
        { cells: ['NYT', 'Editorial & journalism', 'Capitalized (4+ letters)', 'Coordinating conjunctions', 'Always capitalized'] },
        { cells: ['Wikipedia', 'Encyclopedia headings', 'Lowercased (short prepositions)', 'Coordinating conjunctions', 'Always capitalized'] },
        { cells: ['Bluebook', 'Legal writing & citations', 'Lowercased (≤4 letters)', 'Coordinating conjunctions', 'Always capitalized'] },
      ],
    },
    faqs: [
      {
        q: 'When should I use Title Case vs. Capitalized Case?',
        a: 'Title Case keeps minor articles, conjunctions, and short prepositions lowercase unless they open or close a line or subtitle, whereas Capitalized Case capitalizes the first letter of every word.',
      },
      {
        q: 'Which style guide should I pick for blog headlines or academic papers?',
        a: 'Use AP or NYT for news and web headlines, APA or MLA for academic papers and citations, and Chicago for books and editorial features.',
      },
      {
        q: 'How are multi-line inputs handled?',
        a: 'Each line is evaluated independently so the first and last word of every headline in a multi-line list receive proper capitalization.',
      },
      {
        q: 'Are hyphenated words capitalized in Title Case?',
        a: 'Yes. The first segment of a hyphenated compound is capitalized, and subsequent segments are capitalized unless they are minor connecting words such as "to" or "of".',
      },
    ],
    inlineLinks: [
      { label: 'Sentence Case Converter', to: '/sentence-case/' },
      { label: 'APA Citation Generator', to: '/apa-citation-generator/' },
      { label: 'Slugify URL Generator', to: '/slugify-url-handle-generator/' },
      { label: 'Main Case Converter', to: '/' },
    ],
    lastUpdated: 'November 2026',
  },

  'small-text-generator': {
    seoTitle: 'Small Text Generator (Tiny & Small Caps) — Online Text Tool',
    metaDescription:
      'Turn standard letters into tiny small caps, superscript, and subscript Unicode text ready to copy and paste into social bios and posts on Online Text Tool.',
    keywords: [
      'small text generator',
      'tiny text generator',
      'small caps generator',
      'superscript text',
      'subscript text',
      'tiny font copy and paste',
    ],
    introCopy:
      'Shrink everyday words into compact Small Caps, Superscript, and Subscript Unicode characters that work directly inside plain-text fields. Type your phrase once, compare each miniature style side by side, pin favorites, and copy with a single click.',
    editorialRootHeading: 'Small Text Generator — Unicode Tiny Letters Explained',
    editorialSummary:
      'Most social media profiles, comment boxes, chat statuses, and spreadsheets strip out rich HTML formatting and font-size tags. A Small Text Generator solves this by mapping standard Latin letters and digits onto distinct miniature characters defined inside the Unicode standard.',
    sections: [
      {
        heading: 'How to Generate and Copy Tiny Text',
        orderedSteps: [
          'Type or paste any phrase into the input box at the top of the page.',
          'Compare live previews across Small Caps, Superscript, and Subscript cards.',
          'Click the heart button to pin your favorite style to the top, or click Copy (or the preview box itself) to copy the Unicode text.',
          'Paste directly into Instagram bios, Discord nicknames, X posts, Notion pages, or plain-text notes.',
        ],
      },
      {
        heading: 'Why Small Text Works Without Custom Fonts',
        paragraphs: [
          'Small text is not a downloadable font file or CSS size reduction — it is a direct character-by-character translation into dedicated Unicode blocks such as Phonetic Extensions and Superscripts and Subscripts. Because each glyph is an independent text character, platforms preserve its miniature proportions wherever Unicode text is accepted.',
        ],
      },
      {
        heading: 'Available Miniature Styles on Online Text Tool',
        bullets: [
          { label: 'Small Caps (ᴀʙᴄᴅᴇꜰ)', text: 'Uppercase-shaped letterforms sized to match lowercase x-height — clean and legible for headings, tags, and profile headers.' },
          { label: 'Superscript (ᵃᵇᶜ¹²³)', text: 'Raised miniature letters and digits aligned above the baseline — popular for footnotes, exponents, ordinals (1ˢᵗ), and airy aesthetic captions.' },
          { label: 'Subscript (ₐₑₕᵢⱼ₁₂₃)', text: 'Lowered miniature glyphs aligned below the baseline — useful for chemical formulas like H₂O and CO₂ or compact mathematical indices.' },
        ],
      },
      {
        heading: 'Why Certain Letters Remain Normal Size',
        paragraphs: [
          'The Unicode Consortium created superscript and subscript characters mainly for mathematical notation, chemistry, and phonetic transcription rather than decorative full alphabets. Consequently, gaps exist in the standard itself:',
          'Small Caps covers 25 of 26 lowercase letters but lacks a dedicated small-caps "x". Superscript omits "Q" and "q" cleanly in standard blocks. Subscript covers digits 0–9 and 17 lowercase letters (a, e, h, i, j, k, l, m, n, o, p, r, s, t, u, v, x), leaving unsupported letters such as b, c, d, f, g, q, w, y, and z as plain characters with a clear coverage note.',
        ],
      },
      {
        heading: 'Device & Platform Display Consistency',
        paragraphs: [
          'Modern iOS, Android, macOS, Windows, and Linux systems render Small Caps and Superscript cleanly. However, because characters come from different Unicode ranges, subtle baseline or weight differences can appear depending on the device system font. Always preview a bio or handle on your target app after pasting.',
        ],
      },
      {
        heading: 'Accessibility Notice: Screen Readers & Semantic HTML',
        paragraphs: [
          'Screen readers interpret phonetic Small Caps, Superscripts, and Subscripts literally as phonetic symbols or individual math modifiers rather than smooth English words. Reserve Unicode tiny text for visual handles, short decorative tags, or casual social posts — and always use semantic HTML <sup> and <sub> tags inside accessible web documents and academic articles.',
        ],
      },
    ],
    referenceTable: {
      caption: 'Unicode Tiny Text Coverage & Click-to-Copy Samples',
      headers: ['Style', 'Supported Alphabet & Digits', 'Known Unicode Gaps', 'Click-to-Copy Sample'],
      rows: [
        {
          cells: ['Small Caps', 'a–z (except x)', 'No small-caps x', 'ᴏɴʟɪɴᴇ ᴛᴇxᴛ ᴛᴏᴏʟ'],
          copyValue: 'ᴏɴʟɪɴᴇ ᴛᴇxᴛ ᴛᴏᴏʟ',
        },
        {
          cells: ['Superscript', 'A–Z (except Q), a–z (except q), 0–9', 'No Q or q', 'ᵒⁿˡⁱⁿᵉ ᵗᵉˣᵗ ᵗᵒᵒˡ ²⁰²⁶'],
          copyValue: 'ᵒⁿˡⁱⁿᵉ ᵗᵉˣᵗ ᵗᵒᵒˡ ²⁰²⁶',
        },
        {
          cells: ['Subscript', 'a, e, h, i, j, k, l, m, n, o, p, r, s, t, u, v, x, 0–9', 'Missing b, c, d, f, g, q, w, y, z', 'ₕ₂ₒ ₐₙd cₒ₂'],
          copyValue: 'ₕ₂ₒ ₐₙd cₒ₂',
        },
      ],
    },
    faqs: [
      {
        q: 'Why do a few letters stay normal size in Subscript or Superscript?',
        a: 'The Unicode standard does not define subscript equivalents for every English letter, nor a small-caps x or superscript q. Where a character is missing from Unicode, Online Text Tool displays a note and leaves it readable.',
      },
      {
        q: 'Is Small Text an installable font file?',
        a: 'No. It uses built-in Unicode characters rather than a custom .ttf or .woff font, which is why it copies and pastes across apps without needing recipients to install anything.',
      },
      {
        q: 'How can I convert styled small text back to plain Latin?',
        a: 'Paste the tiny Unicode string into the Unicode to Text Converter to turn Small Caps, Superscript, and Subscript back into standard ASCII characters.',
      },
      {
        q: 'Does small text work in Discord, Instagram, and X?',
        a: 'Yes. All three platforms support Unicode Small Caps and Superscript in bios, display names, and messages.',
      },
    ],
    inlineLinks: [
      { label: 'Superscript Generator', to: '/superscript-generator/' },
      { label: 'Subscript Generator', to: '/subscript-generator/' },
      { label: 'Unicode Text Converter', to: '/unicode-text-converter/' },
      { label: 'Unicode to Text Converter', to: '/unicode-to-text-converter/' },
    ],
    lastUpdated: 'November 2026',
  },

  'strikethrough-text-generator': {
    seoTitle: 'Strikethrough Text Generator (8 Styles) — Online Text Tool',
    metaDescription:
      'Cross out words with 8 copy-and-paste Unicode strikethrough styles including long stroke, short stroke, slash, tilde, and wavy strike on Online Text Tool.',
    keywords: [
      'strikethrough text generator',
      'crossed out text generator',
      'strike through text',
      'slash through text',
      'strikethrough copy and paste',
      'unicode strikethrough',
    ],
    introCopy:
      'Add crossed-out emphasis even in apps and social platforms that do not support rich-text formatting. Online Text Tool generates 8 distinct Unicode strikethrough styles — long stroke, short stroke, short and long diagonal slashes, tilde overlay, double strike, cross-out, and wavy strike.',
    editorialRootHeading: 'Unicode Strikethrough & Cross-Out Text Guide',
    editorialSummary:
      'Many comment sections, social media bios, calendar fields, and spreadsheet labels lack a built-in strikethrough toolbar button. By combining your letters with non-spacing Unicode overlay marks, you can cross out any word and paste the effect almost anywhere.',
    sections: [
      {
        heading: 'How to Generate Crossed-Out Text',
        orderedSteps: [
          'Type or paste the phrase you want crossed out into the top editor.',
          'Preview all 8 live strikethrough variations generated instantly below.',
          'Click Copy on your preferred variant (or click the preview card directly) and paste it anywhere plain Unicode text is accepted.',
        ],
      },
      {
        heading: 'How Combining Diacritical Marks Work Under the Hood',
        paragraphs: [
          'Unlike bold or italic Unicode math alphabets that swap letters for separate characters, Unicode strikethrough keeps your original ASCII or accented letters intact and appends an invisible-width combining overlay mark immediately after every non-space character.',
          'For example, appending U+0336 (Combining Long Stroke Overlay) after each letter tells the text-shaping engine to draw a continuous horizontal line straight through the middle of the preceding character.',
        ],
      },
      {
        heading: 'Comparing All 8 Strikethrough Styles',
        bullets: [
          { label: 'Long Stroke (U+0336)', text: 'Connects cleanly across characters into a continuous horizontal cross-out line — the most popular everyday strikethrough style.' },
          { label: 'Short Stroke (U+0335)', text: 'Draws slightly narrower strokes centered per character for a segmented dashed look.' },
          { label: 'Slash Through Short & Long (U+0337 / U+0338)', text: 'Cuts diagonally across each glyph like handwritten redactions or cancelled notes.' },
          { label: 'Tilde Strike (U+0334) & Wavy Strike', text: 'Adds a curved tilde or wavy double-mark effect across words.' },
          { label: 'Double Strike & Crossed Out (×)', text: 'Stacks two lines or an "×" mark above/through letters for high visual emphasis.' },
        ],
      },
      {
        heading: 'Unicode Strikethrough vs. Markdown ~~text~~ vs. HTML <del>',
        paragraphs: [
          'If you are writing inside Discord messages, GitHub issues, or Notion, native Markdown (wrapping words in ~~double tildes~~) is usually cleaner and better for screen readers. When writing inside Instagram bios, X/Twitter posts, Facebook comments, LinkedIn headlines, or YouTube comments where Markdown is ignored, Unicode combining marks are the only way to keep text crossed out.',
        ],
      },
      {
        heading: 'How to Undo or Strip Strikethrough Formatting',
        paragraphs: [
          'Because combining marks live alongside each letter, pressing Backspace once only removes the stroke on the last character. To clean an entire crossed-out paragraph back into plain text in one step, paste it into our Unicode to Text Converter or Remove Text Formatting tool.',
        ],
      },
      {
        heading: 'Accessibility & Platform Rendering Notes',
        paragraphs: [
          'Because combining marks modify individual letters at the character level, assistive screen readers can pause or spell words character by character, and search engines do not index heavily combined words cleanly. Keep Unicode strikethrough for brief highlights, playful corrections, or price updates rather than entire paragraphs.',
        ],
      },
    ],
    referenceTable: {
      caption: 'All 8 Unicode Strikethrough Styles — Click Any Sample to Copy',
      headers: ['Style Name', 'Unicode Mark', 'Sample ("Sale")', 'Best Use'],
      rows: [
        { cells: ['Long Stroke', 'U+0336', 'S̶a̶l̶e̶', 'Continuous horizontal strike across words'], copyValue: 'S̶a̶l̶e̶' },
        { cells: ['Short Stroke', 'U+0335', 'S̵a̵l̵e̵', 'Segmented character-by-character strike'], copyValue: 'S̵a̵l̵e̵' },
        { cells: ['Slash Through (Short)', 'U+0337', 'S̷a̷l̷e̷', 'Subtle diagonal cancellation'], copyValue: 'S̷a̷l̷e̷' },
        { cells: ['Slash Through (Long)', 'U+0338', 'S̸a̸l̸e̸', 'Bold diagonal slash across glyphs'], copyValue: 'S̸a̸l̸e̸' },
        { cells: ['Tilde Strike', 'U+0334', 'S̴a̴l̴e̴', 'Curved tilde cross-out'], copyValue: 'S̴a̴l̴e̴' },
        { cells: ['Double Strikethrough', 'U+0336 + U+0335', 'S̶̵a̶̵l̶̵e̶̵', 'Heavy double horizontal cross-out'], copyValue: 'S̶̵a̶̵l̶̵e̶̵' },
        { cells: ['Crossed Out (×)', 'U+033D', 'S̽a̽l̽e̽', 'Decorative X overlay'], copyValue: 'S̽a̽l̽e̽' },
        { cells: ['Wavy Strike', 'U+0330 + U+0336', 'S̶̰a̶̰l̶̰ḛ̶', 'Playful underlined + struck effect'], copyValue: 'S̶̰a̶̰l̶̰ḛ̶' },
      ],
    },
    faqs: [
      {
        q: 'Will Unicode strikethrough stay crossed out when pasted?',
        a: 'Yes. Combining Unicode marks attach directly to each letter, so the strike-through stays visible in social feeds, bios, messaging chats, and plain-text fields.',
      },
      {
        q: 'Why does the line look slightly broken between wide and narrow letters?',
        a: 'Each combining stroke is rendered by the viewer’s system font over each character’s width. Sans-serif fonts generally join U+0336 into a smooth line, whereas variable-width serif fonts may show slight gaps.',
      },
      {
        q: 'How do I remove strikethrough marks from copied text?',
        a: 'Open the Unicode to Text Converter or Remove Text Formatting tool and paste your text to strip all combining marks instantaneously.',
      },
      {
        q: 'Does each combining mark count toward character limits?',
        a: 'Yes. Because a combining mark is an extra Unicode codepoint attached after each character, crossed-out strings use roughly twice the character count on platforms like X or Instagram.',
      },
    ],
    inlineLinks: [
      { label: 'Underline Text Generator', to: '/underline-text/' },
      { label: 'Slash Text Generator', to: '/slash-text-generator/' },
      { label: 'Unicode to Text Converter', to: '/unicode-to-text-converter/' },
      { label: 'Remove Text Formatting', to: '/remove-text-formatting/' },
    ],
    lastUpdated: 'November 2026',
  },

  'morse-code-translator': {
    seoTitle: 'Morse Code Translator with Audio Playback — Online Text Tool',
    metaDescription:
      'Translate English text to Morse code dots and dashes or decode Morse back to text with adjustable WPM speed and Web Audio playback on Online Text Tool.',
    keywords: [
      'morse code translator',
      'text to morse code',
      'morse code decoder',
      'morse to text',
      'morse code audio player',
      'dots and dashes translator',
    ],
    introCopy:
      'Convert plain text into standard ITU Morse code dots and dashes or decode incoming Morse sequences back into readable words in real time. Built into Online Text Tool with live Web Audio tone synthesis and adjustable WPM speed and pitch controls.',
    editorialRootHeading: 'Morse Code Translator, Timing Standard & Reference Chart',
    editorialSummary:
      'Morse code represents letters, digits, and punctuation using combinations of short signals (dots or "dits") and long signals (dashes or "dahs"). Whether you are practicing amateur radio copying, verifying an aviation beacon callsign, or decoding a puzzle, Online Text Tool translates and plays standard International Morse directly in your browser.',
    sections: [
      {
        heading: 'How to Translate Between Text and Morse Code',
        orderedSteps: [
          'Choose Text to Morse or Morse to Text using the direction toggle above the dual editor.',
          'Type or paste your message into the left Input box — dots, dashes, or decoded letters update immediately on the right.',
          'When entering Morse code manually, separate individual letters with a single space and separate words with a forward slash (/).',
          'Adjust the Speed (8–35 WPM) and Tone (300–1000 Hz) sliders, then click Play to hear your message synthesized live via Web Audio.',
        ],
      },
      {
        heading: 'History of Morse Code and Telegraph Communication',
        paragraphs: [
          'Developed in the 1830s and 1840s by Samuel Morse and Alfred Vail for electrical telegraph lines, Morse code assigned the shortest dot-dash sequences to the most frequent English letters — a single dot (.) for E and a single dash (-) for T. That frequency-aware design made long-distance transmission far faster than spelling letters sequentially.',
          'In 1848, Friedrich Clemens Gerke refined the alphabet for European railways and wireless telegraphy, removing ambiguous internal pauses and creating what became the International Morse Code standardized by the International Telecommunication Union (ITU).',
        ],
      },
      {
        heading: 'International (ITU) vs. Original American Morse Code',
        paragraphs: [
          'Original American Morse code (often called Railroad Morse) relied on variable-length dashes and extra spaces inside certain letters such as C, O, R, Y, and Z, which proved error-prone over noisy radio waves. International Morse standardized every symbol down to just two elements — a uniform dot and a three-unit dash — which is the standard used worldwide today and implemented in this translator.',
        ],
      },
      {
        heading: 'How Dots, Dashes, Spaces, and Slashes Work',
        paragraphs: [
          'Every character is separated by a single space in written Morse notation so ".. -" (U + T? No: "..-" is U, whereas ".. -" is I followed by T) stays unambiguous. Word breaks are written with a slash surrounded by spaces (" / "), or three consecutive spaces when decoding pasted Morse streams.',
        ],
        examples: [
          {
            before: 'SOS HELP',
            after: '... --- ... / .... . .-.. .--.',
            note: 'Letters separated by single spaces; word break indicated by /.',
          },
          {
            before: 'HELLO 2026',
            after: '.... . .-.. .-.. --- / ..--- ----- ..--- -....',
            note: 'Each digit maps to a fixed 5-element sequence.',
          },
        ],
      },
      {
        heading: 'Exact Morse Code Timing Math & WPM Calibration',
        paragraphs: [
          'International Morse timing follows strict integer ratios built around a single dot duration ("dit unit"): a dash equals 3 dot units, the silent gap between dots and dashes inside one letter is 1 dot unit, the pause between consecutive letters is 3 dot units, and the pause between words is 7 dot units.',
          'Using the classic PARIS reference word (50 dot units total), one dot unit at speed W (words per minute) lasts 1200 / W milliseconds. At 20 WPM, each dot lasts 60 ms and each dash lasts 180 ms. Online Text Tool computes these exact millisecond intervals when synthesizing tone playback.',
        ],
      },
      {
        heading: 'How the Audio Playback Engine Works',
        paragraphs: [
          'Clicking Play initializes your browser’s built-in Web Audio API sine-wave oscillator at your chosen pitch (between 300 Hz and 1000 Hz; many radio operators prefer 600–750 Hz for comfortable listening) and steps through each dot, dash, letter gap, and word gap cleanly without fetching external audio clips.',
        ],
      },
      {
        heading: 'What Does "SOS" Actually Mean (and What Are Prosigns)?',
        paragraphs: [
          'Contrary to popular myth, "SOS" does not stand for "Save Our Ship" or "Save Our Souls." It was adopted internationally in 1906 purely because its continuous alternating sequence (...---...) is unmistakable and impossible to mishear under static.',
          'When transmitted without the standard 3-unit pause between letters, SOS acts as a procedural signal ("prosign") — just like AR (.-.-., end of message) or BT (-...-, break/new paragraph).',
        ],
      },
      {
        heading: 'Where Morse Code Is Still Used Today',
        paragraphs: [
          'Even in the era of satellite data links, Morse remains active across aviation navigation beacons (VOR and ILS stations broadcast three-letter Morse callsigns so pilots verify the tuned frequency), amateur radio CW (Continuous Wave) contacts over long-distance HF bands where voice fails, and single-switch assistive communication interfaces.',
        ],
      },
    ],
    referenceTable: {
      caption: 'International (ITU) Morse Code Chart — Click Any Code to Copy',
      headers: ['Character', 'Morse Code', 'Character', 'Morse Code', 'Character', 'Morse Code'],
      rows: [
        { cells: ['A', '.-', 'N', '-.', '0', '-----'], copyValue: '.-' },
        { cells: ['B', '-...', 'O', '---', '1', '.----'], copyValue: '-...' },
        { cells: ['C', '-.-.', 'P', '.--.', '2', '..---'], copyValue: '-.-.' },
        { cells: ['D', '-..', 'Q', '--.-', '3', '...--'], copyValue: '-..' },
        { cells: ['E', '.', 'R', '.-.', '4', '....-'], copyValue: '.' },
        { cells: ['F', '..-.', 'S', '...', '5', '.....'], copyValue: '..-.' },
        { cells: ['G', '--.', 'T', '-', '6', '-....'], copyValue: '--.' },
        { cells: ['H', '....', 'U', '..-', '7', '--...'], copyValue: '....' },
        { cells: ['I', '..', 'V', '...-', '8', '---..'], copyValue: '..' },
        { cells: ['J', '.---', 'W', '.--', '9', '----.'], copyValue: '.---' },
        { cells: ['K', '-.-', 'X', '-..-', 'SOS', '... --- ...'], copyValue: '... --- ...' },
        { cells: ['L', '.-..', 'Y', '-.--', 'Period (.)', '.-.-.-'], copyValue: '.-.-.-' },
        { cells: ['M', '--', 'Z', '--..', 'Question (?)', '..--..'], copyValue: '..--..' },
      ],
    },
    faqs: [
      {
        q: 'How are spaces between words formatted in Morse code?',
        a: 'Letters inside a word are separated by a single space, while separate words are delimited with a forward slash ( / ) so decoded sentences preserve exact word spacing.',
      },
      {
        q: 'Does Morse audio playback work offline?',
        a: 'Yes. Tone beeps are synthesized directly in your browser using the Web Audio API with no external audio files required.',
      },
      {
        q: 'What characters are supported by the translator?',
        a: 'Online Text Tool translates all 26 English letters (A–Z), numerals (0–9), and common punctuation marks including period, comma, question mark, exclamation point, apostrophe, slash, parentheses, colon, semicolon, equals, plus, minus, underscore, quotes, dollar, and @.',
      },
      {
        q: 'Why is Morse code timing calculated using the word "PARIS"?',
        a: 'The word "PARIS" plus a trailing word space equals exactly 50 standard dot units, making it the universal benchmark for measuring words-per-minute (WPM) Morse speed.',
      },
    ],
    inlineLinks: [
      { label: 'Binary Code Translator', to: '/binary-code-translator/' },
      { label: 'NATO Phonetic Translator', to: '/nato-alphabet-translator/' },
      { label: 'Caesar Cipher Decoder', to: '/caesar-cipher-encryption/' },
      { label: 'A1Z26 Cipher Decoder', to: '/a1z26-cipher/' },
    ],
    lastUpdated: 'November 2026',
  },
};

const CURATED_RELATED: Record<string, string[]> = {
  'sentence-case': ['title-case-converter', 'whitespace-remover', 'em-dash-remover', 'online-sentence-counter', 'remove-line-breaks', 'plain-text-converter'],
  'title-case-converter': ['sentence-case', 'apa-citation-generator', 'slugify-url-handle-generator', 'camel-case-converter', 'word-frequency-counter', 'remove-underscores'],
  'small-text-generator': ['superscript-generator', 'subscript-generator', 'unicode-text-converter', 'unicode-to-text-converter', 'bold-text-generator', 'bubble-text-generator'],
  'strikethrough-text-generator': ['underline-text', 'slash-text-generator', 'cursed-text', 'glitch-text-converter', 'unicode-to-text-converter', 'remove-text-formatting'],
  'morse-code-translator': ['binary-code-translator', 'nato-alphabet-translator', 'hex-to-text-converter', 'caesar-cipher-encryption', 'rot13-encoder-decoder', 'a1z26-cipher'],
  'text-compare': ['compare-two-lists', 'duplicate-line-remover', 'duplicate-word-finder', 'whitespace-remover', 'replace-text', 'online-sentence-counter'],
  'json-formatter': ['json-to-yaml-converter', 'csv-to-json', 'json-stringify-text', 'json-unstringifier', 'yaml-formatter', 'xml-formatter'],
  'qr-code-generator': ['utm-generator', 'url-encode-decode', 'slugify-url-handle-generator', 'word-cloud-generator', 'strong-password-generator', 'uuid-generator'],
  'strong-password-generator': ['uuid-generator', 'md5-hash-generator', 'random-number-generator', 'random-letter-generator', 'base64-decode-encode', 'list-randomizer'],
  'unicode-text-converter': ['unicode-to-text-converter', 'fancy-text-generator', 'small-text-generator', 'bold-text-generator', 'italic-text-generator', 'strikethrough-text-generator'],
};

const TOOL_BY_ID = new Map(TOOLS_REGISTRY.map((t) => [t.id, t]));

export function getRelatedTools(tool: ToolMeta, limit = 6): ToolMeta[] {
  const picked: ToolMeta[] = [];
  const seen = new Set<string>([tool.id]);

  const curatedIds = CURATED_RELATED[tool.id] ?? [];
  for (const id of curatedIds) {
    const match = TOOL_BY_ID.get(id);
    if (match && !seen.has(match.id)) {
      seen.add(match.id);
      picked.push(match);
    }
    if (picked.length >= limit) return picked;
  }

  const sourceKeywords = new Set(tool.keywords);
  const candidates = TOOLS_REGISTRY.filter((t) => !seen.has(t.id))
    .map((cand) => {
      let score = cand.category === tool.category ? 3 : 0;
      for (const kw of cand.keywords) {
        if (sourceKeywords.has(kw)) score += 2;
      }
      return { cand, score };
    })
    .sort((a, b) => b.score - a.score);

  for (const { cand } of candidates) {
    picked.push(cand);
    if (picked.length >= limit) break;
  }

  return picked;
}

export const TOOL_SEO_DETAILS: Record<string, ToolSeoDetail> = {
  ...FLAGSHIP_TOOL_SEO_DETAILS,
  ...TEXT_TOOLS_SEO,
  ...CASE_TOOLS_SEO,
  ...CODE_DATA_SEO,
  ...FONT_STYLES_SEO,
  ...RANDOM_GENERATORS_SEO,
};
