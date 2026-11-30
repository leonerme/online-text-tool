// ==================== NATO PHONETIC ALPHABET ====================
const NATO_WORDS: Record<string, string> = {
  A: 'Alfa', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot',
  G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima',
  M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo',
  S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray',
  Y: 'Yankee', Z: 'Zulu',
  '0': 'Zero', '1': 'One', '2': 'Two', '3': 'Three', '4': 'Four',
  '5': 'Five', '6': 'Six', '7': 'Seven', '8': 'Eight', '9': 'Niner',
};

const REVERSE_NATO: Record<string, string> = {
  ...Object.fromEntries(Object.entries(NATO_WORDS).map(([k, v]) => [v.toLowerCase(), k])),
  alpha: 'A',
  juliet: 'J',
  xray: 'X',
  nine: '9',
};

export function textToNato(
  text: string,
  options: { format?: 'inline' | 'lines'; includeChar?: boolean } = {}
): string {
  const { format = 'inline', includeChar = false } = options;
  return text
    .split(/\r?\n/)
    .map((line) => {
      const tokens: string[] = [];
      for (const ch of line) {
        if (ch === ' ') {
          if (format === 'inline') tokens.push('/');
          continue;
        }
        const upper = ch.toUpperCase();
        const nato = NATO_WORDS[upper];
        if (nato) {
          tokens.push(includeChar ? `${ch} — ${nato}` : nato);
        } else {
          tokens.push(ch);
        }
      }
      return tokens.join(format === 'lines' ? '\n' : ' ');
    })
    .join('\n');
}

export function natoToText(natoInput: string): string {
  return natoInput
    .split(/\r?\n/)
    .map((line) =>
      line
        .trim()
        .split(/\s*\/\s*/)
        .map((wordGroup) =>
          wordGroup
            .trim()
            .split(/\s+/)
            .map((tok) => {
              const lower = tok.toLowerCase().replace(/[.,;:!?]+$/, '');
              return REVERSE_NATO[lower] ?? tok;
            })
            .join('')
        )
        .join(' ')
    )
    .join('\n');
}

// ==================== EGYPTIAN HIEROGLYPHICS ====================
const HIEROGLYPH_SINGLE: Record<string, string> = {
  a: '𓄿', b: '𓃀', c: '𓎡', d: '𓂧', e: '𓇋', f: '𓆑', g: '𓎼', h: '𓉔',
  i: '𓇋', j: '𓆓', k: '𓎡', l: '𓃭', m: '𓅓', n: '𓈖', o: '𓍯', p: '𓊪',
  q: '𓈎', r: '𓂋', s: '𓋴', t: '𓏏', u: '𓅱', v: '𓆑', w: '𓅱', x: '𓎡𓋴',
  y: '𓇌', z: '𓊃',
};

const HIEROGLYPH_DIGRAPHS: Array<[string, string]> = [
  ['sh', '𓈙'],
  ['kh', '𓐍'],
  ['ch', '𓍿'],
  ['th', '𓍿'],
];

const REVERSE_HIEROGLYPHS: Record<string, string> = {
  '𓄿': 'a', '𓃀': 'b', '𓎡': 'k', '𓂧': 'd', '𓇋': 'e', '𓆑': 'f', '𓎼': 'g',
  '𓉔': 'h', '𓆓': 'j', '𓃭': 'l', '𓅓': 'm', '𓈖': 'n', '𓍯': 'o', '𓊪': 'p',
  '𓈎': 'q', '𓂋': 'r', '𓋴': 's', '𓏏': 't', '𓅱': 'w', '𓇌': 'y', '𓊃': 'z',
  '𓈙': 'sh', '𓐍': 'kh', '𓍿': 'th',
};

export function textToHieroglyphics(text: string): string {
  const lower = text.toLowerCase();
  let out = '';
  let i = 0;
  while (i < lower.length) {
    const pair = lower.slice(i, i + 2);
    const dig = HIEROGLYPH_DIGRAPHS.find(([k]) => k === pair);
    if (dig) {
      out += dig[1];
      i += 2;
      continue;
    }
    const ch = lower[i];
    out += HIEROGLYPH_SINGLE[ch] ?? ch;
    i++;
  }
  return out;
}

export function hieroglyphicsToText(input: string): string {
  const glyphs = Array.from(input);
  let out = '';
  for (let i = 0; i < glyphs.length; i++) {
    if (glyphs[i] === '𓎡' && glyphs[i + 1] === '𓋴') {
      out += 'x';
      i++;
      continue;
    }
    out += REVERSE_HIEROGLYPHS[glyphs[i]] ?? glyphs[i];
  }
  return out;
}

// ==================== WINGDINGS TRANSLATOR ====================
const WINGDINGS_MAP: Record<string, string> = {
  '!': '✏', '"': '✂', '#': '✁', '$': '👓', '%': '🕭', '&': '🕮', "'": '🕯',
  '(': '☎', ')': '✆', '*': '✉', '+': '📪', ',': '📫', '-': '📬', '.': '📭', '/': '📂',
  '0': '📁', '1': '📄', '2': '🗏', '3': '🗐', '4': '🗄', '5': '⏳', '6': '🖮', '7': '🖰',
  '8': '🖲', '9': '🖳', ':': '🖴', ';': '🖫', '<': '🖬', '=': '✇', '>': '✍', '?': '🖎',
  '@': '🖎',
  A: '✌', B: '👌', C: '👍', D: '👎', E: '☜', F: '☞', G: '☝', H: '☟',
  I: '✋', J: '☺', K: '😐', L: '☹', M: '💣', N: '☠', O: '🏳', P: '🏱',
  Q: '✈', R: '☼', S: '💧', T: '❄', U: '🕆', V: '✞', W: '🕈', X: '✠',
  Y: '✡', Z: '☪', '[': '☯', '\\': 'ॐ', ']': '☸', '^': '♈', '_': '♉', '`': '♊',
  a: '♋', b: '♌', c: '♍', d: '♎', e: '♏', f: '♐', g: '♑', h: '♒',
  i: '♓', j: '🙰', k: '🙵', l: '●', m: '❍', n: '■', o: '□', p: '❑',
  q: '❒', r: '❖', s: '⬥', t: '◆', u: '❖', v: '❖', w: '⌧', x: '⮹',
  y: '⌘', z: '🏵', '{': '❀', '|': '✿', '}': '❝', '~': '❞',
};

const REVERSE_WINGDINGS: Record<string, string> = Object.fromEntries(
  Object.entries(WINGDINGS_MAP).map(([k, v]) => [v, k])
);

export function textToWingdings(text: string): string {
  return Array.from(text)
    .map((ch) => WINGDINGS_MAP[ch] ?? ch)
    .join('');
}

export function wingdingsToText(input: string): string {
  return Array.from(input)
    .map((ch) => REVERSE_WINGDINGS[ch] ?? ch)
    .join('');
}

// ==================== SHAKESPEARE TRANSLATOR ====================
const MODERN_TO_SHAKESPEARE: Array<[RegExp, string]> = [
  [/\bhello\b/gi, 'hail'],
  [/\bhi\b/gi, 'well met'],
  [/\bgoodbye\b/gi, 'farewell'],
  [/\bbye\b/gi, 'fare thee well'],
  [/\bplease\b/gi, 'prithee'],
  [/\bthank you\b/gi, 'gramercy'],
  [/\bthanks\b/gi, 'gramercy'],
  [/\byou are\b/gi, 'thou art'],
  [/\byou're\b/gi, "thou'rt"],
  [/\byou have\b/gi, 'thou hast'],
  [/\byou had\b/gi, 'thou hadst'],
  [/\byou will\b/gi, 'thou wilt'],
  [/\byou shall\b/gi, 'thou shalt'],
  [/\byou do\b/gi, 'thou dost'],
  [/\byou did\b/gi, 'thou didst'],
  [/\byou can\b/gi, 'thou canst'],
  [/\byou should\b/gi, 'thou shouldst'],
  [/\byou would\b/gi, 'thou wouldst'],
  [/\bare you\b/gi, 'art thou'],
  [/\bdo you\b/gi, 'dost thou'],
  [/\bhave you\b/gi, 'hast thou'],
  [/\bwill you\b/gi, 'wilt thou'],
  [/\byour\b/gi, 'thy'],
  [/\byours\b/gi, 'thine'],
  [/\byourself\b/gi, 'thyself'],
  [/\byou\b/gi, 'thee'],
  [/\bdoes\b/gi, 'doth'],
  [/\bhas\b/gi, 'hath'],
  [/\byes\b/gi, 'aye'],
  [/\bno\b/gi, 'nay'],
  [/\bmaybe\b/gi, 'perchance'],
  [/\bperhaps\b/gi, 'peradventure'],
  [/\bwhy\b/gi, 'wherefore'],
  [/\bwhere\b/gi, 'whither'],
  [/\bhere\b/gi, 'hither'],
  [/\bthere\b/gi, 'thither'],
  [/\bbefore\b/gi, 'ere'],
  [/\bsoon\b/gi, 'anon'],
  [/\bnow\b/gi, 'presently'],
  [/\boften\b/gi, 'oft'],
  [/\balways\b/gi, 'evermore'],
  [/\bnever\b/gi, 'ne’er'],
  [/\bevening\b/gi, 'eve'],
  [/\btomorrow\b/gi, 'on the morrow'],
  [/\btoday\b/gi, 'this day'],
  [/\byesterday\b/gi, 'on yestereve'],
  [/\bfriend\b/gi, 'good fellow'],
  [/\bfriends\b/gi, 'companions'],
  [/\bmoney\b/gi, 'coin'],
  [/\bfool\b/gi, 'knave'],
  [/\bidiot\b/gi, 'coxcomb'],
  [/\bvery\b/gi, 'most'],
  [/\breally\b/gi, 'in truth'],
  [/\btruly\b/gi, 'verily'],
  [/\bthink\b/gi, 'methinks'],
  [/\blisten\b/gi, 'hark'],
  [/\blook\b/gi, 'behold'],
  [/\bspeak\b/gi, 'parley'],
  [/\bwish\b/gi, 'would fain'],
  [/\bwant\b/gi, 'desire'],
  [/\bgive\b/gi, 'bestow'],
  [/\bgo\b/gi, 'hie'],
  [/\bcome\b/gi, 'hie thee'],
];

const SHAKESPEARE_TO_MODERN: Array<[RegExp, string]> = [
  [/\bgramercy\b/gi, 'thank you'],
  [/\bprithee\b/gi, 'please'],
  [/\bwell met\b/gi, 'hello'],
  [/\bhail\b/gi, 'hello'],
  [/\bfare thee well\b/gi, 'goodbye'],
  [/\bfarewell\b/gi, 'goodbye'],
  [/\bthou art\b/gi, 'you are'],
  [/\bthou'rt\b/gi, "you're"],
  [/\bthou hast\b/gi, 'you have'],
  [/\bthou hadst\b/gi, 'you had'],
  [/\bthou wilt\b/gi, 'you will'],
  [/\bthou shalt\b/gi, 'you shall'],
  [/\bthou dost\b/gi, 'you do'],
  [/\bthou didst\b/gi, 'you did'],
  [/\bthou canst\b/gi, 'you can'],
  [/\bart thou\b/gi, 'are you'],
  [/\bdost thou\b/gi, 'do you'],
  [/\bhast thou\b/gi, 'have you'],
  [/\bwilt thou\b/gi, 'will you'],
  [/\bthyself\b/gi, 'yourself'],
  [/\bthine\b/gi, 'yours'],
  [/\bthy\b/gi, 'your'],
  [/\bthee\b/gi, 'you'],
  [/\bthou\b/gi, 'you'],
  [/\bdoth\b/gi, 'does'],
  [/\bhath\b/gi, 'has'],
  [/\baye\b/gi, 'yes'],
  [/\bnay\b/gi, 'no'],
  [/\bperchance\b/gi, 'maybe'],
  [/\bperadventure\b/gi, 'perhaps'],
  [/\bwherefore\b/gi, 'why'],
  [/\bwhither\b/gi, 'where'],
  [/\bhither\b/gi, 'here'],
  [/\bthither\b/gi, 'there'],
  [/\bere\b/gi, 'before'],
  [/\banon\b/gi, 'soon'],
  [/\boft\b/gi, 'often'],
  [/\bverily\b/gi, 'truly'],
  [/\bmethinks\b/gi, 'I think'],
  [/\bhark\b/gi, 'listen'],
  [/\bbehold\b/gi, 'look'],
  [/\bknave\b/gi, 'scoundrel'],
  [/\bon the morrow\b/gi, 'tomorrow'],
];

function matchWordCase(source: string, target: string): string {
  if (source === source.toUpperCase() && source.length > 1) return target.toUpperCase();
  if (source[0] === source[0].toUpperCase()) {
    return target.charAt(0).toUpperCase() + target.slice(1);
  }
  return target;
}

export function translateShakespeare(text: string, direction: 'to-shakespeare' | 'to-modern'): string {
  const rules = direction === 'to-shakespeare' ? MODERN_TO_SHAKESPEARE : SHAKESPEARE_TO_MODERN;
  let result = text;
  for (const [pattern, replacement] of rules) {
    result = result.replace(pattern, (matched) => matchWordCase(matched, replacement));
  }
  return result;
}

// ==================== PHONETIC SPELLING GENERATOR ====================
const PHONETIC_LEXICON: Record<string, string> = {
  the: 'thuh', a: 'uh', an: 'an', and: 'and', are: 'ahr', as: 'az', at: 'at',
  be: 'bee', been: 'bin', because: 'bih-KUZ', before: 'bih-FOR', by: 'bye',
  can: 'kan', could: 'kood', come: 'kum', do: 'doo', does: 'duz', done: 'dun',
  enough: 'ih-NUF', english: 'ING-glish', every: 'EV-ree', eye: 'eye',
  for: 'for', from: 'frum', friend: 'frend', future: 'FYOO-chur',
  give: 'giv', go: 'goh', goes: 'gohz', good: 'good', great: 'grayt',
  have: 'hav', he: 'hee', hello: 'huh-LOH', her: 'hur', here: 'heer',
  high: 'hye', his: 'hiz', how: 'how', hour: 'owr',
  i: 'eye', in: 'in', into: 'IN-too', is: 'iz', it: 'it',
  just: 'just', know: 'noh', knowledge: 'NOL-ij',
  language: 'LANG-gwij', laugh: 'laf', light: 'lyte', like: 'lyke', listen: 'LIS-un',
  love: 'luv', make: 'mayk', many: 'MEN-ee', me: 'mee', more: 'mor',
  much: 'much', my: 'mye',
  name: 'naym', nature: 'NAY-chur', new: 'noo', night: 'nyte', no: 'noh',
  not: 'not', now: 'now',
  of: 'uv', on: 'on', one: 'wun', only: 'OHN-lee', or: 'or', other: 'UTH-ur',
  our: 'owr', out: 'owt', over: 'OH-vur',
  people: 'PEE-pul', phonetic: 'fuh-NET-ik', phone: 'fohn', please: 'pleez',
  pronunciation: 'pruh-nun-see-AY-shun', psychology: 'sye-KOL-uh-jee',
  question: 'KWES-chun', quick: 'kwik', quite: 'kwyte',
  read: 'reed', really: 'REE-lee', right: 'ryte', rough: 'ruf',
  said: 'sed', say: 'say', says: 'sez', school: 'skool', science: 'SYE-uns',
  see: 'see', she: 'shee', should: 'shood', sight: 'syte', sign: 'syne',
  so: 'soh', some: 'sum', sound: 'sownd', speak: 'speek', spelling: 'SPEL-ing',
  string: 'string', sure: 'shoor',
  take: 'tayk', test: 'test', than: 'than', thank: 'thangk', that: 'that',
  their: 'thair', them: 'them', then: 'then', there: 'thair', these: 'theez',
  they: 'thay', thing: 'thing', think: 'thingk', this: 'this', those: 'thohz',
  though: 'thoh', thought: 'thawt', through: 'throo', time: 'tyme', to: 'too',
  today: 'tuh-DAY', together: 'tuh-GETH-ur', two: 'too',
  under: 'UN-dur', up: 'up', use: 'yooz',
  very: 'VER-ee', voice: 'voys',
  want: 'wont', was: 'wuz', water: 'WAW-tur', way: 'way', we: 'wee',
  were: 'wur', what: 'wut', when: 'wen', where: 'wair', which: 'wich',
  who: 'hoo', why: 'wye', will: 'wil', with: 'with', woman: 'WOOM-un',
  women: 'WIM-in', word: 'wurd', work: 'wurk', world: 'wurld', would: 'wood',
  write: 'ryte', wrong: 'rong',
  you: 'yoo', your: 'yor', yes: 'yes',
};

function ruleBasedPhonetic(word: string): string {
  let w = word.toLowerCase();
  w = w
    .replace(/^kn/, 'n')
    .replace(/^wr/, 'r')
    .replace(/^ps/, 's')
    .replace(/^ph/, 'f')
    .replace(/ph/g, 'f')
    .replace(/tion\b/g, '-shun')
    .replace(/sion\b/g, '-zhun')
    .replace(/igh/g, 'ye')
    .replace(/ough/g, 'ow')
    .replace(/eigh/g, 'ay')
    .replace(/oo/g, 'oo')
    .replace(/ee/g, 'ee')
    .replace(/ea/g, 'ee')
    .replace(/ai/g, 'ay')
    .replace(/ay\b/g, 'ay')
    .replace(/oa/g, 'oh')
    .replace(/qu/g, 'kw')
    .replace(/ck/g, 'k')
    .replace(/c(?=[eiy])/g, 's')
    .replace(/c/g, 'k')
    .replace(/x/g, 'ks');
  if (w.length > 3 && w.endsWith('e') && !w.endsWith('ee')) {
    w = w.slice(0, -1);
  }
  return w;
}

export function generatePhoneticSpelling(text: string): string {
  return text.replace(/\b([a-zA-Z]+)\b/g, (word) => {
    const lower = word.toLowerCase();
    return PHONETIC_LEXICON[lower] ?? ruleBasedPhonetic(lower);
  });
}
