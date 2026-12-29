import type { ToolSeoDetail } from '../toolSeoData';

export const CASE_TOOLS_SEO: Record<string, ToolSeoDetail> = {
  'uppercase-converter': {
    seoTitle: 'Uppercase Converter – Change Text to ALL CAPS Online',
    metaDescription: 'Turn lowercase or mixed text into ALL CAPS. Preview the result beside the original, keep line breaks and punctuation, then copy or save a text file.',
    keywords: ['uppercase converter', 'all caps', 'lowercase to uppercase'],
    introCopy: 'Paste text to see it in ALL CAPS. Copy the result or download it as a text file.',
    editorialRootHeading: 'How to make text uppercase',
    editorialSummary: 'Use all caps for short labels, inventory codes or headings that need to stand out. The input stays visible so you can check spelling and spacing before copying the result.',
    sections: [
      {
        heading: 'Prepare a column of product codes',
        orderedSteps: [
          'Copy the cells from one spreadsheet column without the header.',
          'Paste them into the input box. Each row keeps its own line.',
          'Check the prefixes and suffixes, then copy the output into an empty column for review.',
        ],
        examples: [{ before: 'sku-bLue-007', after: 'SKU-BLUE-007', note: 'The two leading zeros and both hyphens stay in place.' }],
      },
      {
        heading: 'Check the length of labels',
        paragraphs: ['Some letters expand during capitalization. If your label has a strict character limit, check the converted result before printing it.'],
        examples: [{ before: 'Straße 5', after: 'STRASSE 5', note: 'The German letter ß becomes two capital letters.' }],
      },
      {
        heading: 'Keep case-sensitive values separate',
        paragraphs: ['A product name can usually change case safely. A coupon code, file path or web address might stop working. Paste just the heading if the rest of your document contains those values.'],
      },
    ],
    faqs: [
      { q: 'Can I use this for text that is already in capitals?', a: 'Yes. Existing capital letters stay uppercase. Any remaining lowercase letters change to capitals.' },
      { q: 'Does the result keep bold or italic formatting?', a: 'The output is plain text. Apply your preferred font and formatting after pasting it into your document.' },
      { q: 'Can I restore the exact original capitalization?', a: 'The original stays in the input box. Save a copy before clearing it because the capitalized result no longer records which letters were lowercase.' },
    ],
    inlineLinks: [
      { label: 'Lowercase Converter', to: '/lowercase-converter/' },
      { label: 'Capitalize Each Word', to: '/capitalized-case-converter/' },
      { label: 'Compare Two Lists', to: '/compare-two-lists/' },
    ],
    lastUpdated: 'December 2026',
  },
  'lowercase-converter': {
    seoTitle: 'Lowercase Converter – Change Capital Letters to Lowercase',
    metaDescription: 'Change ALL CAPS or mixed text to lowercase online. Keep spaces, punctuation and line breaks, then copy your result or save it as plain text.',
    keywords: ['lowercase converter', 'uppercase to lowercase', 'lowercase online'],
    introCopy: 'Type or paste text to change every capital letter to lowercase. Compare the result with the original before copying it.',
    editorialRootHeading: 'Turn all caps into lowercase',
    editorialSummary: 'Lowercase works well for tags, search terms and lists where letter case varies from row to row. It also changes the first word of each sentence, names and acronyms.',
    sections: [
      {
        heading: 'Clean up a keyword list',
        orderedSteps: [
          'Copy your keywords with one phrase on each line.',
          'Paste the column into the input and check the lowercase version.',
          'Copy the result into Duplicate Line Remover if you also need a list of distinct phrases.',
        ],
        examples: [{ before: 'Blue Cotton T-Shirt (XL)', after: 'blue cotton t-shirt (xl)' }],
      },
      {
        heading: 'Check for duplicates after changing case',
        paragraphs: ['The phrases “Desk Lamp” and “DESK LAMP” both become “desk lamp”. Both lines remain in the output. Keep them if each line represents a separate order or search.'],
      },
      {
        heading: 'Repair an all-caps paragraph',
        paragraphs: ['If you want a readable email with capitals at sentence openings, try Sentence Case. Lowercase removes every capital, including the pronoun I and the first letter of a name.'],
        examples: [{ before: 'I MET SAM. WE TALKED.', after: 'i met sam. we talked.' }],
      },
    ],
    faqs: [
      { q: 'Will this remove extra spaces?', a: 'Spaces stay where you put them. Use the whitespace remover separately if you need to collapse repeated spaces.' },
      { q: 'Can I change a URL to lowercase?', a: 'Check the destination first. Paths and query values can be case-sensitive, so changing them may break a working link.' },
      { q: 'Can I keep acronyms in capitals?', a: 'This tool lowers acronyms too. Try Sentence Case with custom terms to preserve names and abbreviations in prose.' },
    ],
    inlineLinks: [
      { label: 'Sentence Case', to: '/sentence-case/' },
      { label: 'Uppercase Converter', to: '/uppercase-converter/' },
      { label: 'Duplicate Line Remover', to: '/duplicate-line-remover/' },
    ],
    lastUpdated: 'December 2026',
  },
  'capitalized-case-converter': {
    seoTitle: 'Capitalize Each Word Online – Capitalized Case Converter',
    metaDescription: 'Capitalize the first letter of each word in English names, labels and headings. See examples for apostrophes and hyphens, then copy your result.',
    keywords: ['capitalize each word', 'capitalized case', 'capitalize first letters'],
    introCopy: 'Give every word an initial capital, including short words like “a”, “of” and “the”. Other letters become lowercase.',
    editorialRootHeading: 'When to capitalize every word',
    editorialSummary: 'Uniform capitalization can make product categories, menu options and short labels easier to scan. This tool follows a simple word rule, so review names and branded spellings before publishing.',
    sections: [
      {
        heading: 'Format labels from a spreadsheet',
        orderedSteps: [
          'Copy the labels you want to clean up, one per row.',
          'Paste them into the input box and check the output for initials or abbreviations.',
          'Copy the finished text back into a new column so you can compare it with the source.',
        ],
        examples: [{ before: 'hOME and gARDEN', after: 'Home And Garden' }],
      },
      {
        heading: 'Handle hyphenated words and contractions',
        paragraphs: ['A hyphen starts another word. An apostrophe inside a word keeps the two parts together. This works for contractions but can miss a capital in a family name.'],
        examples: [{ before: "don't miss the year-end sale", after: "Don't Miss The Year-End Sale" }],
      },
      {
        heading: 'Choose the right style for a headline',
        paragraphs: ['Here “the art of writing” becomes “The Art Of Writing”. A title style guide may keep “of” lowercase. Use the Title Case tool if an editor requires a particular style.'],
      },
    ],
    faqs: [
      { q: 'Can I keep NASA in capitals?', a: 'NASA becomes Nasa here. Review acronyms and initials in the output and restore special spellings in your final document.' },
      { q: 'Does this handle every language?', a: 'The word-start rule focuses on English and Latin letters. Review mixed scripts and language-specific capitalization by hand.' },
      { q: 'Will this preserve names like McDonald?', a: 'McDonald becomes Mcdonald. Always check internal capitals against the spelling used by the person or brand.' },
    ],
    inlineLinks: [
      { label: 'Title Case Converter', to: '/title-case-converter/' },
      { label: 'Sentence Case', to: '/sentence-case/' },
      { label: 'Uppercase Converter', to: '/uppercase-converter/' },
    ],
    lastUpdated: 'December 2026',
  },
  'inverse-case-converter': {
    seoTitle: 'Inverse Case Converter – Swap Uppercase and Lowercase',
    metaDescription: 'Fix text typed with Caps Lock reversed. Swap uppercase and lowercase letters, compare the original with the result, then copy or download it.',
    keywords: ['inverse case converter', 'invert case', 'swap case', 'caps lock'],
    introCopy: 'Swap the case of each letter. Capitals become lowercase and lowercase letters become capitals. Try “hELLO” to get “Hello”.',
    editorialRootHeading: 'Fix a reversed Caps Lock mistake',
    editorialSummary: 'When Caps Lock is on, pressing Shift for the first letter of a sentence can produce a lowercase opening followed by capitals. Inverting the letters can recover the wording you intended.',
    sections: [
      {
        heading: 'Repair only the affected passage',
        orderedSteps: [
          'Select the part of your draft where the capitalization flipped.',
          'Paste that section into the input and compare both panes.',
          'Copy the corrected passage back over the original selection so the rest of the document stays intact.',
        ],
        examples: [{ before: 'tHE ORDER IS READY!', after: 'The order is ready!' }],
      },
      {
        heading: 'Inspect mixed-case names',
        paragraphs: ['Every letter flips independently. A name that was already correct will also change, so check brand names and initials before using the result.'],
        examples: [{ before: 'iPhone 15 Pro', after: 'IpHONE 15 pRO' }],
      },
      {
        heading: 'Distinguish inversion from alternating case',
        paragraphs: ['Inversion follows the case of each input letter. Alternating case follows character positions. For example, inverting “ABCDEF” gives “abcdef”, while alternating letters produces a repeating pattern.'],
      },
    ],
    faqs: [
      { q: 'Should I use this for a paragraph in all capitals?', a: 'Inverting a fully uppercase paragraph makes it entirely lowercase. Sentence Case is usually better for restoring sentence openings.' },
      { q: 'Does this reverse the order of the letters?', a: 'No. Letters stay in their original order, and punctuation and numbers keep their places.' },
      { q: 'Does swapping twice always undo the change?', a: 'It works for ordinary English letters. Some characters expand when capitalized, so keep the original for an exact backup.' },
    ],
    inlineLinks: [
      { label: 'Sentence Case', to: '/sentence-case/' },
      { label: 'Lowercase Converter', to: '/lowercase-converter/' },
      { label: 'Case Converter', to: '/' },
    ],
    lastUpdated: 'December 2026',
  },
};
