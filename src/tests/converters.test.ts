import { describe, expect, it } from 'vitest';
import {
  convertAlternatingCase,
  convertCapitalizedCase,
  convertInverseCase,
  convertLowerCase,
  convertSentenceCase,
  convertTitleCase,
  convertUpperCase,
  countTextStats,
} from '../utils/caseConverters';
import {
  slugifyText,
  toCamelCase,
  toDotCase,
  toKebabCase,
  toPascalCase,
  toSnakeCase,
} from '../utils/programmingCases';
import {
  a1z26Decode,
  a1z26Encode,
  base64Decode,
  base64Encode,
  binaryToText,
  caesarCipher,
  hexToText,
  jsonStringifyText,
  jsonUnstringifyText,
  md5Hash,
  morseToText,
  rotTransform,
  textToBinary,
  textToHex,
  textToMorse,
  urlDecodeText,
  urlEncodeText,
  utf8Decode,
  utf8Encode,
} from '../utils/encodersCiphers';
import {
  analyzeWordFrequency,
  compareTwoLists,
  extractEmails,
  findAndReplaceText,
  formatDateAsRoman,
  generateApaCitation,
  generateLoremIpsum,
  htmlToPlainTextPreserveLists,
  numberToRoman,
  numberToWords,
  removeCharacters,
  removeDuplicateLines,
  removeEmDashes,
  removeExtraWhitespace,
  removeLineBreaks,
  repeatText,
  reverseText,
  romanToNumber,
  sortNumbersText,
  sortTextItems,
  toPigLatin,
} from '../utils/textUtilities';
import {
  generatePhoneticSpelling,
  hieroglyphicsToText,
  natoToText,
  textToHieroglyphics,
  textToNato,
  textToWingdings,
  translateShakespeare,
  wingdingsToText,
} from '../utils/translators';
import {
  ALL_UNICODE_STYLES,
  fromUpsideDown,
  toUpsideDown,
  unicodeToPlainText,
} from '../utils/unicodeFonts';
import {
  buildMarkdownTable,
  buildUtmUrl,
  convertCsvToJson,
  convertHtmlToMarkdown,
  convertJsonToCsv,
  convertJsonToYaml,
  convertMarkdownToHtml,
  convertYamlToJson,
  formatCode,
  minifyCode,
} from '../utils/codeDataTools';
import {
  generatePasswords,
  generateRandomDates,
  generateRandomIps,
  generateRandomLetters,
  generateRandomMonths,
  generateRandomNumbers,
  generateUuidV4,
  generateUuidV7,
  pickRandomFromList,
  randomizeListLines,
} from '../utils/randomGenerators';

describe('Homepage Case Conversions (Online Text Tool)', () => {
  const sample = "hello world! this is a TEST string. how are you? i'm fine.";

  it('computes live text statistics accurately', () => {
    const stats = countTextStats(sample);
    expect(stats.characters).toBe(58);
    expect(stats.words).toBe(12);
    expect(stats.lines).toBe(1);
    expect(stats.sentences).toBe(4);
  });

  it('converts Sentence case with proper punctuation and standalone I', () => {
    expect(convertSentenceCase(sample)).toBe(
      "Hello world! This is a test string. How are you? I'm fine."
    );
  });

  it('respects auto-correct proper nouns and custom terms settings', () => {
    const input = 'nasa opened an office in london.\nsecond line i think? mycorp.';
    expect(
      convertSentenceCase(input, { autoCorrectProperNouns: true, customTerms: [] })
    ).toBe('NASA opened an office in London.\nSecond line I think? Mycorp.');

    expect(
      convertSentenceCase(input, { autoCorrectProperNouns: true, customTerms: ['MyCorp'] })
    ).toBe('NASA opened an office in London.\nSecond line I think? MyCorp.');

    expect(
      convertSentenceCase(input, { autoCorrectProperNouns: false, customTerms: ['MyCorp'] })
    ).toBe('Nasa opened an office in london.\nSecond line I think? Mycorp.');
  });

  it('converts lower, upper, capitalized, alternating, title, and inverse cases', () => {
    expect(convertLowerCase(sample)).toBe(
      "hello world! this is a test string. how are you? i'm fine."
    );
    expect(convertUpperCase(sample)).toBe(
      "HELLO WORLD! THIS IS A TEST STRING. HOW ARE YOU? I'M FINE."
    );
    expect(convertCapitalizedCase(sample)).toBe(
      "Hello World! This Is A Test String. How Are You? I'm Fine."
    );
    expect(convertAlternatingCase(sample)).toBe(
      "HeLlO WoRlD! tHiS Is a tEsT StRiNg. HoW ArE YoU? i'm fInE."
    );
    expect(convertTitleCase('the quick brown fox and the lazy dog', 'AP')).toBe(
      'The Quick Brown Fox and the Lazy Dog'
    );
    expect(convertInverseCase('Hello World!')).toBe('hELLO wORLD!');
  });
});

describe('Programming Cases & Slugify', () => {
  it('converts identifiers to camel, pascal, snake, screaming, kebab, dot, and slug', () => {
    expect(toCamelCase('hello_world-example')).toBe('helloWorldExample');
    expect(toPascalCase('hello_world-example')).toBe('HelloWorldExample');
    expect(toSnakeCase('helloWorldExample')).toBe('hello_world_example');
    expect(toSnakeCase('helloWorldExample', true)).toBe('HELLO_WORLD_EXAMPLE');
    expect(toKebabCase('HelloWorldExample')).toBe('hello-world-example');
    expect(toDotCase('HelloWorldExample')).toBe('hello.world.example');
    expect(slugifyText('Café & Crème 2026!')).toBe('cafe-creme-2026');
  });
});

describe('Encoders, Ciphers, Morse & MD5', () => {
  it('encodes and decodes A1Z26, Base64, Binary, Hex, Caesar, ROT, URL, UTF-8, JSON Stringify', () => {
    expect(a1z26Encode('ABC')).toBe('1-2-3');
    expect(a1z26Decode('1-2-3')).toBe('ABC');

    const b64 = base64Encode('Hello € 🚀');
    expect(base64Decode(b64).output).toBe('Hello € 🚀');

    const bin = textToBinary('Hi');
    expect(bin).toBe('01001000 01101001');
    expect(binaryToText(bin).output).toBe('Hi');

    const hx = textToHex('Hi', { uppercase: true });
    expect(hx).toBe('48 69');
    expect(hexToText(hx).output).toBe('Hi');

    expect(caesarCipher('ABC', 3)).toBe('DEF');
    expect(caesarCipher('DEF', 3, true)).toBe('ABC');
    expect(rotTransform('Hello 123', 'ROT13')).toBe('Uryyb 123');
    expect(rotTransform('Hello 123', 'ROT18')).toBe('Uryyb 678');

    expect(urlDecodeText(urlEncodeText('a b&c')).output).toBe('a b&c');
    expect(utf8Decode(utf8Encode('€', 'hex-spaced')).output).toBe('€');

    const esc = jsonStringifyText('a\n"b"');
    expect(jsonUnstringifyText(esc).output).toBe('a\n"b"');
  });

  it('computes RFC 1321 MD5 hashes and Morse round-trip', () => {
    expect(md5Hash('')).toBe('d41d8cd98f00b204e9800998ecf8427e');
    expect(md5Hash('abc')).toBe('900150983cd24fb0d6963f7d28e17f72');
    const morse = textToMorse('SOS HELP');
    expect(morse).toBe('... --- ... / .... . .-.. .--.');
    expect(morseToText(morse)).toBe('SOS HELP');
  });
});

describe('Text Utilities & Translators', () => {
  it('handles list comparison, deduplication, word frequency, em-dash, emails, find-replace', () => {
    const cmp = compareTwoLists('a\nb\nc', 'b\nc\nd');
    expect(cmp.onlyA).toEqual(['a']);
    expect(cmp.onlyB).toEqual(['d']);
    expect(cmp.both).toEqual(['b', 'c']);

    expect(removeCharacters('Hello! 123', { preset: 'numbers' })).toBe('Hello! ');
    expect(removeCharacters('Hello! 123', { preset: 'custom', target: 'l!' })).toBe('Heo 123');
    expect(removeDuplicateLines('a\nb\na').uniqueLines).toBe(2);
    expect(analyzeWordFrequency('one two one').entries[0]).toMatchObject({ word: 'one', count: 2 });
    expect(removeEmDashes('AI—text—here', { mode: 'comma' }).output).toBe('AI, text, here');
    expect(extractEmails('a@b.com and a@b.com, c@d.org').emails).toEqual(['a@b.com', 'c@d.org']);
    expect(findAndReplaceText('cat bat', 'cat', 'dog').output).toBe('dog bat');
    expect(findAndReplaceText('hello 123', '(\\d+)', '[$1]', { useRegex: true }).output).toBe('hello [123]');
    expect(findAndReplaceText('cost price', 'price', '$10', { useRegex: false }).output).toBe('cost $10');
  });

  it('handles numbers, words, pig latin, plain text, line breaks, repeat, reverse, roman, sort, whitespace, lorem, APA', () => {
    const sorted = sortNumbersText('10, 2, 5');
    expect(sorted.sum).toBe(17);
    expect(sorted.output).toBe('2\n5\n10');

    expect(numberToWords('123456', { system: 'indian' }).output).toBe(
      'one lakh twenty-three thousand four hundred fifty-six'
    );
    expect(numberToWords('123456', { system: 'international' }).output).toBe(
      'one hundred twenty-three thousand four hundred fifty-six'
    );

    expect(toPigLatin('Hello apple!')).toBe('Ellohay appleway!');
    expect(htmlToPlainTextPreserveLists('<ul><li>One</li><li>Two</li></ul>')).toBe('• One\n• Two');
    expect(removeLineBreaks('a\nb\nc', { separator: ',' })).toBe('a,b,c');
    expect(repeatText('hi', 3, { separator: '-' })).toBe('hi-hi-hi');
    expect(reverseText('abc def', 'each-word')).toBe('cba fed');
    expect(numberToRoman(2026)).toBe('MMXXVI');
    expect(romanToNumber('MMXXVI')).toBe(2026);
    expect(formatDateAsRoman('2026-11-26', 'MM/DD/YYYY', '.').output).toBe('XI.XXVI.MMXXVI');
    expect(sortTextItems('b\na\nc', { order: 'az' })).toBe('a\nb\nc');
    expect(removeExtraWhitespace('  a   b  ')).toBe('a b');
    expect(generateLoremIpsum(5, 'words')).toBe('Lorem ipsum dolor sit amet');
    expect(
      generateApaCitation({
        sourceType: 'book',
        authors: [{ first: 'Jane', last: 'Doe' }],
        year: '2026',
        title: 'Text guide',
        sourceName: 'Press',
      }).inText
    ).toBe('(Doe, 2026)');
  });

  it('translates NATO, Hieroglyphics, Wingdings, Shakespeare, Phonetic', () => {
    expect(natoToText(textToNato('AB'))).toBe('AB');
    expect(hieroglyphicsToText(textToHieroglyphics('shat'))).toBe('shat');
    expect(wingdingsToText(textToWingdings('HELLO'))).toBe('HELLO');
    expect(translateShakespeare('Hello friend, you are kind', 'to-shakespeare')).toContain(
      'thou art'
    );
    expect(generatePhoneticSpelling('hello')).toBe('huh-LOH');
  });
});

describe('Unicode Font Styles', () => {
  it('provides 60+ styles and normalizes styled Unicode back to plain text', () => {
    expect(ALL_UNICODE_STYLES.length).toBeGreaterThanOrEqual(60);
    const bold = ALL_UNICODE_STYLES.find((s) => s.id === 'bold-serif')!.transform('Hello');
    expect(bold).toBe('𝐇𝐞𝐥𝐥𝐨');
    expect(unicodeToPlainText(bold)).toBe('Hello');

    const flipped = toUpsideDown('hello');
    expect(fromUpsideDown(flipped)).toBe('hello');
  });
});

describe('Code Formatters, Data Converters & Random Generators', () => {
  it('formats & minifies JSON/XML/CSS and converts CSV/YAML/HTML/MD/Table/UTM', async () => {
    const jsonFmt = await formatCode('{"a":1}', 'json', { useTabs: false, tabWidth: 2 });
    expect(jsonFmt.output).toBe('{\n  "a": 1\n}');
    expect(minifyCode('{\n  "a": 1\n}', 'json').output).toBe('{"a":1}');
    expect(minifyCode('body { color: red; }', 'css').output).toBe('body{color:red}');
    expect((await formatCode('<a><b>1</b></a>', 'xml', { useTabs: false, tabWidth: 2 })).output).toContain(
      '  <b>1</b>'
    );

    const jsFmt = await formatCode('function f(x){return x+1}', 'javascript', { useTabs: false, tabWidth: 2 });
    expect(jsFmt.error).toBeUndefined();
    expect(jsFmt.output).toContain('return x + 1;');

    const tsFmt = await formatCode('const x:number=1', 'typescript', { useTabs: false, tabWidth: 2 });
    expect(tsFmt.error).toBeUndefined();
    expect(tsFmt.output).toContain('const x: number = 1;');

    const htmlFmt = await formatCode('<div><span>hi</span></div>', 'html', { useTabs: false, tabWidth: 2 });
    expect(htmlFmt.error).toBeUndefined();
    expect(htmlFmt.output).toContain('<span>hi</span>');

    const cssFmt = await formatCode('body{color:red;}', 'css', { useTabs: false, tabWidth: 2 });
    expect(cssFmt.error).toBeUndefined();
    expect(cssFmt.output).toContain('color: red;');

    const scssFmt = await formatCode('$c:#fff;.a{color:$c;}', 'scss', { useTabs: false, tabWidth: 2 });
    expect(scssFmt.error).toBeUndefined();
    expect(scssFmt.output).toContain('$c: #fff;');

    const gqlFmt = await formatCode('query{user{id}}', 'graphql', { useTabs: false, tabWidth: 2 });
    expect(gqlFmt.error).toBeUndefined();
    expect(gqlFmt.output).toContain('user {');

    const yamlFmt = await formatCode('a:   1\nb:  2', 'yaml', { useTabs: false, tabWidth: 2 });
    expect(yamlFmt.error).toBeUndefined();
    expect(yamlFmt.output).toContain('a: 1');

    const mdFmt = await formatCode('#   Title\n\n* item', 'markdown', { useTabs: false, tabWidth: 2 });
    expect(mdFmt.error).toBeUndefined();
    expect(mdFmt.output).toContain('# Title');

    const jsonFromCsv = convertCsvToJson('a,b\n1,2');
    expect(JSON.parse(jsonFromCsv.output)).toEqual([{ a: 1, b: 2 }]);
    expect(convertJsonToCsv('[{"a":1,"b":2}]').output.replace(/\r/g, '')).toBe('a,b\n1,2');

    const yamlOut = convertJsonToYaml('{"k":"v"}').output;
    expect(yamlOut).toContain('k: v');
    expect(JSON.parse(convertYamlToJson(yamlOut).output)).toEqual({ k: 'v' });

    expect(convertHtmlToMarkdown('<h1>Hi</h1>')).toBe('# Hi');
    expect(convertMarkdownToHtml('# Hi')).toContain('<h1>Hi</h1>');
    expect(buildMarkdownTable([['A', 'B'], ['1', '2']], ['left', 'right'])).toContain('| A');
    expect(
      buildUtmUrl({
        baseUrl: 'https://example.com',
        source: 'x',
        medium: 'social',
        campaign: 'test',
        term: '',
        content: '',
      }).url
    ).toBe('https://example.com/?utm_source=x&utm_medium=social&utm_campaign=test');
  });

  it('generates cryptographically valid random values & UUID v4/v7', () => {
    expect(randomizeListLines('a\nb\nc')).toHaveLength(3);
    expect(pickRandomFromList(['a', 'b', 'c'], 2)).toHaveLength(2);
    expect(generateRandomDates('2025-01-01', '2025-12-31', 4).dates).toHaveLength(4);
    expect(generateRandomIps('ipv4', 'public', 3)).toHaveLength(3);
    expect(generateRandomLetters({ count: 5 })).toHaveLength(5);
    expect(generateRandomMonths(3)).toHaveLength(3);
    expect(generateRandomNumbers(1, 10, 4).numbers).toHaveLength(4);

    const pw = generatePasswords({
      type: 'password',
      length: 20,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
      excludeLookAlikes: true,
      wordCount: 4,
      separator: '-',
      capitalizeWords: true,
      includeNumberInPassphrase: false,
      quantity: 2,
    });
    expect(pw.items).toHaveLength(2);
    expect(pw.items[0]).toHaveLength(20);
    expect(pw.entropyBits).toBeGreaterThan(80);

    expect(generateUuidV4()).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
    );
    expect(generateUuidV7()).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
    );
  });
});
