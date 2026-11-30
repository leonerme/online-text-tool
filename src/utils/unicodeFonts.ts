export interface FontStyleDef {
  id: string;
  name: string;
  transform: (text: string) => string;
  note?: string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function buildCharMap(
  src: string,
  destChars: string[]
): Map<string, string> {
  const map = new Map<string, string>();
  const srcArr = Array.from(src);
  for (let i = 0; i < srcArr.length && i < destChars.length; i++) {
    if (destChars[i] && destChars[i] !== srcArr[i]) {
      map.set(srcArr[i], destChars[i]);
    }
  }
  return map;
}

function mapWithTable(text: string, table: Map<string, string>): string {
  return Array.from(text)
    .map((ch) => table.get(ch) ?? ch)
    .join('');
}

function createAlphabetMap(
  upperStr: string,
  lowerStr: string,
  digitStr?: string
): Map<string, string> {
  const m = new Map<string, string>();
  const uArr = Array.from(upperStr);
  const lArr = Array.from(lowerStr);
  for (let i = 0; i < 26; i++) {
    if (uArr[i]) m.set(UPPER[i], uArr[i]);
    if (lArr[i]) m.set(LOWER[i], lArr[i]);
  }
  if (digitStr) {
    const dArr = Array.from(digitStr);
    for (let i = 0; i < 10; i++) {
      if (dArr[i]) m.set(DIGITS[i], dArr[i]);
    }
  }
  return m;
}

// ==================== UNICODE CHARACTER MAPS ====================
const BOLD_SERIF = createAlphabetMap(
  '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙',
  '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳',
  '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'
);

const ITALIC_SERIF = createAlphabetMap(
  '𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍',
  '𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧'
);

const BOLD_ITALIC_SERIF = createAlphabetMap(
  '𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁',
  '𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛'
);

const SANS_SERIF = createAlphabetMap(
  '𝖠𝖡𝖢𝖣𝖤𝖥𝖦𝖧𝖨𝖩𝖪𝖫𝖬𝖭𝖮𝖯𝖱𝖱𝖲𝖳𝖴𝖵𝖶𝖷𝖸𝖹'.replace('𝖱𝖱', '𝖰𝖱'),
  '𝖺𝖻𝖼𝖽𝖾𝖿𝗀𝗁𝗂𝗃𝗄𝗅𝗆𝗇𝗈𝗉𝗊𝗋𝗌𝗍𝗎𝗏𝗐𝗑𝗒𝗓',
  '𝟢𝟣𝟤𝟥𝟦𝟧𝟨𝟩𝟪𝟫'
);

const SANS_BOLD = createAlphabetMap(
  '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭',
  '𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇',
  '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵'
);

const SANS_ITALIC = createAlphabetMap(
  '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡',
  '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻'
);

const SANS_BOLD_ITALIC = createAlphabetMap(
  '𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕',
  '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯'
);

const SCRIPT = createAlphabetMap(
  '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
  '𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏'
);

const BOLD_SCRIPT = createAlphabetMap(
  '𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩',
  '𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃'
);

const FRAKTUR = createAlphabetMap(
  '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ',
  '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷'
);

const BOLD_FRAKTUR = createAlphabetMap(
  '𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅',
  '𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟'
);

const DOUBLE_STRUCK = createAlphabetMap(
  '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ',
  '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫',
  '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡'
);

const MONOSPACE = createAlphabetMap(
  '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆baseXYZ'.replace('base', '𝚆'.slice(0, 0) + '𝚆').slice(0, 26),
  '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣',
  '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿'
);
// Ensure exact Monospace uppercase map
const MONOSPACE_CLEAN = createAlphabetMap(
  '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉',
  '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣',
  '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿'
);
void MONOSPACE;

const CIRCLED = createAlphabetMap(
  'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ',
  'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
  '⓪①②③④⑤⑥⑦⑧⑨'
);

const NEGATIVE_CIRCLED = createAlphabetMap(
  '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
  '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
  '⓿❶❷❸❹❺❻❼❽❾'
);

const SQUARED = createAlphabetMap(
  '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉',
  '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉'
);

const NEGATIVE_SQUARED = createAlphabetMap(
  '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉',
  '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉'
);

const PARENTHESIZED = createAlphabetMap(
  '🄐🄑🄒🄓🄔🄕🄖🄗🄘🄙🄚🄛🄜🄝🄞🄟🄠🄡🄢🄣🄤🄥🄦🄧🄨🄩',
  '⒜⒝⒞⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵',
  '0⑴⑵⑶⑷⑸⑹⑺⑻⑼'
);

const SMALL_CAPS = buildCharMap(
  LOWER,
  Array.from('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ')
);

const SUPERSCRIPT = createAlphabetMap(
  'ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ',
  'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ',
  '⁰¹²³⁴⁵⁶⁷⁸⁹'
);

const SUBSCRIPT = createAlphabetMap(
  'ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz',
  'ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz',
  '₀₁₂₃₄₅₆₇₈₉'
);

const FULLWIDTH = createAlphabetMap(
  'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ',
  'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ',
  '０１２３４５６７８９'
);

const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ',
  i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd',
  q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x',
  y: 'ʎ', z: 'z',
  A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: '⅁', H: 'H',
  I: 'I', J: 'ſ', K: '⋊', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ',
  Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X',
  Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6',
  '.': '˙', ',': "'", '?': '¿', '!': '¡', "'": ',', '"': '„', '(': ')', ')': '(',
  '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾',
};

const MIRROR_MAP: Record<string, string> = {
  a: 'ɒ', b: 'd', c: 'ɔ', d: 'b', e: 'ɘ', f: 'ꟻ', g: 'ǫ', h: 'ʜ',
  i: 'i', j: 'į', k: 'ʞ', l: 'l', m: 'm', n: 'n', o: 'o', p: 'q',
  q: 'p', r: 'ɿ', s: 'ꙅ', t: 'ƚ', u: 'u', v: 'v', w: 'w', x: 'x',
  y: 'γ', z: 'z',
  A: 'A', B: 'ᙠ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'ꟻ', G: 'ວ', H: 'H',
  I: 'I', J: 'ᒐ', K: 'ꓘ', L: '⅃', M: 'M', N: 'И', O: 'O', P: 'ꟼ',
  Q: 'Ọ', R: 'Я', S: 'Ƨ', T: 'T', U: 'U', V: 'V', W: 'W', X: 'X',
  Y: 'Y', Z: 'Z', '(': ')', ')': '(', '[': ']', ']': '[', '<': '>', '>': '<',
};

const COMBINING_STACKED: Record<string, string> = {
  a: '\u0363', c: '\u0368', d: '\u0369', e: '\u0364', h: '\u036A',
  i: '\u0365', m: '\u036B', o: '\u0366', r: '\u036C', t: '\u036D',
  u: '\u0367', v: '\u036E', x: '\u036F',
};

function addCombining(text: string, mark: string, skipSpaces = true): string {
  return Array.from(text)
    .map((ch) => (skipSpaces && /\s/.test(ch) ? ch : ch + mark))
    .join('');
}

export function toUpsideDown(text: string, reverseOrder = true): string {
  const flipped = Array.from(text).map((ch) => UPSIDE_DOWN_MAP[ch] ?? ch);
  return (reverseOrder ? flipped.reverse() : flipped).join('');
}

export function fromUpsideDown(text: string, reversed = true): string {
  const revMap: Record<string, string> = {};
  for (const [k, v] of Object.entries(UPSIDE_DOWN_MAP)) {
    if (!(v in revMap)) revMap[v] = k;
  }
  const chars = Array.from(text);
  const ordered = reversed ? chars.reverse() : chars;
  return ordered.map((ch) => revMap[ch] ?? ch).join('');
}

export function toMirrorText(text: string, reverseOrder = true): string {
  const mirrored = Array.from(text).map((ch) => MIRROR_MAP[ch] ?? ch);
  return (reverseOrder ? mirrored.reverse() : mirrored).join('');
}

// ==================== ZALGO / CURSED ====================
const ZALGO_UP = [
  '\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310',
  '\u0352', '\u0357', '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343',
  '\u0344', '\u034a', '\u034b', '\u034c', '\u0303', '\u0302', '\u030c', '\u0350',
];
const ZALGO_MID = [
  '\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327',
  '\u0328', '\u0334', '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e',
];
const ZALGO_DOWN = [
  '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f',
  '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c',
  '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0339',
];

export function generateZalgoText(
  text: string,
  options: { intensity?: number; up?: boolean; mid?: boolean; down?: boolean } = {}
): string {
  const { intensity = 4, up = true, mid = true, down = true } = options;
  const pick = (arr: string[], count: number) => {
    let s = '';
    for (let i = 0; i < count; i++) {
      s += arr[Math.floor(Math.random() * arr.length)];
    }
    return s;
  };
  return Array.from(text)
    .map((ch) => {
      if (/\s/.test(ch)) return ch;
      let out = ch;
      if (up) out += pick(ZALGO_UP, Math.max(1, Math.floor(Math.random() * intensity) + 1));
      if (mid) out += pick(ZALGO_MID, Math.max(1, Math.floor(Math.random() * Math.ceil(intensity / 2))));
      if (down) out += pick(ZALGO_DOWN, Math.max(1, Math.floor(Math.random() * intensity) + 1));
      return out;
    })
    .join('');
}

// ==================== ALL 66+ FONT STYLES ====================
export const ALL_UNICODE_STYLES: FontStyleDef[] = [
  { id: 'bold-serif', name: 'Bold (Serif)', transform: (t) => mapWithTable(t, BOLD_SERIF) },
  { id: 'italic-serif', name: 'Italic (Serif)', transform: (t) => mapWithTable(t, ITALIC_SERIF) },
  { id: 'bold-italic-serif', name: 'Bold Italic (Serif)', transform: (t) => mapWithTable(t, BOLD_ITALIC_SERIF) },
  { id: 'sans-serif', name: 'Sans-Serif', transform: (t) => mapWithTable(t, SANS_SERIF) },
  { id: 'bold-sans', name: 'Bold (Sans-Serif)', transform: (t) => mapWithTable(t, SANS_BOLD) },
  { id: 'italic-sans', name: 'Italic (Sans-Serif)', transform: (t) => mapWithTable(t, SANS_ITALIC) },
  { id: 'bold-italic-sans', name: 'Bold Italic (Sans-Serif)', transform: (t) => mapWithTable(t, SANS_BOLD_ITALIC) },
  { id: 'cursive', name: 'Cursive / Script', transform: (t) => mapWithTable(t, SCRIPT) },
  { id: 'bold-cursive', name: 'Bold Cursive / Script', transform: (t) => mapWithTable(t, BOLD_SCRIPT) },
  { id: 'gothic', name: 'Gothic / Fraktur', transform: (t) => mapWithTable(t, FRAKTUR) },
  { id: 'bold-gothic', name: 'Bold Gothic / Fraktur', transform: (t) => mapWithTable(t, BOLD_FRAKTUR) },
  { id: 'double-struck', name: 'Double-Struck', transform: (t) => mapWithTable(t, DOUBLE_STRUCK) },
  { id: 'monospace', name: 'Monospace / Typewriter', transform: (t) => mapWithTable(t, MONOSPACE_CLEAN) },
  {
    id: 'small-caps',
    name: 'Small Caps',
    transform: (t) => mapWithTable(t, SMALL_CAPS),
    note: 'Unicode lacks a small-caps x, so x is left unchanged.',
  },
  {
    id: 'superscript',
    name: 'Superscript',
    transform: (t) => mapWithTable(t, SUPERSCRIPT),
    note: 'Unicode has no superscript Q or q, so they are left unchanged.',
  },
  {
    id: 'subscript',
    name: 'Subscript',
    transform: (t) => mapWithTable(t, SUBSCRIPT),
    note: 'Unicode only covers a subset of subscript letters (a, e, h, i, j, k, l, m, n, o, p, r, s, t, u, v, x); missing letters remain plain.',
  },
  { id: 'bubble', name: 'Bubble / Circled', transform: (t) => mapWithTable(t, CIRCLED) },
  { id: 'bubble-dark', name: 'Dark Bubble (Filled)', transform: (t) => mapWithTable(t, NEGATIVE_CIRCLED) },
  { id: 'squared', name: 'Squared', transform: (t) => mapWithTable(t, SQUARED) },
  { id: 'squared-dark', name: 'Dark Squared (Filled)', transform: (t) => mapWithTable(t, NEGATIVE_SQUARED) },
  { id: 'parenthesized', name: 'Parenthesized', transform: (t) => mapWithTable(t, PARENTHESIZED) },
  { id: 'wide', name: 'Vaporwave / Wide Text', transform: (t) => mapWithTable(t, FULLWIDTH) },
  { id: 'wide-spaced', name: 'Extra-Spaced Aesthetic', transform: (t) => Array.from(t).join(' ') },
  { id: 'upside-down', name: 'Upside Down', transform: (t) => toUpsideDown(t, true) },
  { id: 'mirror', name: 'Mirror Text', transform: (t) => toMirrorText(t, true) },
  // 8 Strikethrough styles
  { id: 'strike-long', name: 'Strikethrough (Long Stroke)', transform: (t) => addCombining(t, '\u0336') },
  { id: 'strike-short', name: 'Strikethrough (Short Stroke)', transform: (t) => addCombining(t, '\u0335') },
  { id: 'strike-slash-short', name: 'Slash Through (Short)', transform: (t) => addCombining(t, '\u0337') },
  { id: 'strike-slash-long', name: 'Slash Through (Long)', transform: (t) => addCombining(t, '\u0338') },
  { id: 'strike-tilde', name: 'Tilde Strike', transform: (t) => addCombining(t, '\u0334') },
  { id: 'strike-double', name: 'Double Strikethrough', transform: (t) => addCombining(t, '\u0336\u0335') },
  { id: 'strike-cross', name: 'Crossed Out (×)', transform: (t) => addCombining(t, '\u033D') },
  { id: 'strike-wave', name: 'Wavy Strike', transform: (t) => addCombining(t, '\u0330\u0336') },
  // Underlines
  { id: 'underline-single', name: 'Single Underline', transform: (t) => addCombining(t, '\u0332') },
  { id: 'underline-double', name: 'Double Underline', transform: (t) => addCombining(t, '\u0333') },
  { id: 'underline-wavy', name: 'Seagull / Wavy Underline', transform: (t) => addCombining(t, '\u033C') },
  { id: 'underline-arrow', name: 'Arrow Underline', transform: (t) => addCombining(t, '\u034E') },
  { id: 'underline-asterisk', name: 'Asterisk Underline', transform: (t) => addCombining(t, '\u0359') },
  { id: 'underline-dotted', name: 'Dotted Underline', transform: (t) => addCombining(t, '\u0324') },
  { id: 'overline', name: 'Overline', transform: (t) => addCombining(t, '\u0305') },
  // Stacked & Decorative
  {
    id: 'stacked',
    name: 'Stacked Letters',
    transform: (t) =>
      Array.from(t)
        .map((ch) => COMBINING_STACKED[ch.toLowerCase()] ? ch + COMBINING_STACKED[ch.toLowerCase()] : ch)
        .join(''),
  },
  { id: 'stacked-vertical', name: 'Vertical Stacked', transform: (t) => Array.from(t).join('\n') },
  { id: 'cursive-hearts', name: 'Cursive with Hearts', transform: (t) => `♡ ${mapWithTable(t, BOLD_SCRIPT)} ♡` },
  { id: 'cursive-underlined', name: 'Underlined Cursive', transform: (t) => addCombining(mapWithTable(t, SCRIPT), '\u0332') },
  { id: 'sparkle-cute', name: 'Sparkle Aesthetic', transform: (t) => `✨ ${mapWithTable(t, SANS_BOLD)} ✨` },
  { id: 'kawaii-bows', name: 'Kawaii Ribbon', transform: (t) => `🎀 ⋆｡°✩ ${mapWithTable(t, SMALL_CAPS)} ✩°｡⋆ 🎀` },
  { id: 'floral-cute', name: 'Floral Cute', transform: (t) => `✿ ${mapWithTable(t, SCRIPT)} ✿` },
  { id: 'star-frame', name: 'Starry Banner', transform: (t) => `★彡 ${mapWithTable(t, BOLD_SERIF)} 彡★` },
  { id: 'wings-frame', name: 'Angel Wings', transform: (t) => `꧁༺ ${mapWithTable(t, BOLD_SCRIPT)} ༻꧂` },
  { id: 'crown-frame', name: 'Royal Crown', transform: (t) => `👑 ${mapWithTable(t, BOLD_FRAKTUR)} 👑` },
  { id: 'sword-frame', name: 'Gamer Blades', transform: (t) => `⚔️ ${mapWithTable(t, SANS_BOLD)} ⚔️` },
  { id: 'jp-brackets', name: 'Japanese Brackets', transform: (t) => `『 ${mapWithTable(t, FULLWIDTH)} 』` },
  { id: 'heavy-brackets', name: 'Heavy Brackets', transform: (t) => `【 ${mapWithTable(t, SANS_BOLD)} 】` },
  { id: 'corner-brackets', name: 'Corner Frame', transform: (t) => `「 ${mapWithTable(t, SMALL_CAPS)} 」` },
  { id: 'arrow-wrap', name: 'Arrows Wrap', transform: (t) => `»»—— ${mapWithTable(t, BOLD_ITALIC_SERIF)} ——««` },
  { id: 'dot-spaced', name: 'Dot Spaced', transform: (t) => Array.from(mapWithTable(t, SMALL_CAPS)).join('·') },
  { id: 'dash-code', name: 'Code Brackets', transform: (t) => `[ ${mapWithTable(t, MONOSPACE_CLEAN)} ]` },
  { id: 'aesthetic-stars', name: 'Dreamy Stars', transform: (t) => `⋆⁺₊⋆ ${mapWithTable(t, ITALIC_SERIF)} ⋆⁺₊⋆` },
  { id: 'music-notes', name: 'Music Vibe', transform: (t) => `♫♪ ${mapWithTable(t, SANS_ITALIC)} ♪♫` },
  { id: 'lightning', name: 'Electric Bold', transform: (t) => `⚡ ${mapWithTable(t, SANS_BOLD_ITALIC)} ⚡` },
  { id: 'fire-frame', name: 'Flame Frame', transform: (t) => `🔥 ${mapWithTable(t, NEGATIVE_SQUARED)} 🔥` },
  { id: 'cursed-static', name: 'Cursed Static', transform: (t) => addCombining(mapWithTable(t, FRAKTUR), '\u0336\u0307') },
  { id: 'cursed-void', name: 'Haunted Void', transform: (t) => addCombining(mapWithTable(t, DOUBLE_STRUCK), '\u034f\u0323\u030a') },
  { id: 'cursed-glitch', name: 'Creepy Glitch', transform: (t) => generateZalgoText(t, { intensity: 3, up: true, mid: true, down: true }) },
  { id: 'slash-alt', name: 'Diagonal Slash', transform: (t) => Array.from(t).map((c) => (/\s/.test(c) ? c : `${c}/`)).join('') },
  { id: 'backslash-alt', name: 'Backslash Split', transform: (t) => Array.from(t).map((c) => (/\s/.test(c) ? c : `/${c}\\`)).join('') },
];

// Build reverse Unicode -> Plain ASCII lookup from all alphabetic Unicode tables
const UNICODE_TO_PLAIN_MAP: Map<string, string> = (() => {
  const rev = new Map<string, string>();
  const tables = [
    BOLD_SERIF, ITALIC_SERIF, BOLD_ITALIC_SERIF,
    SANS_SERIF, SANS_BOLD, SANS_ITALIC, SANS_BOLD_ITALIC,
    SCRIPT, BOLD_SCRIPT, FRAKTUR, BOLD_FRAKTUR,
    DOUBLE_STRUCK, MONOSPACE_CLEAN, CIRCLED, NEGATIVE_CIRCLED,
    SQUARED, NEGATIVE_SQUARED, PARENTHESIZED, SMALL_CAPS,
    SUPERSCRIPT, SUBSCRIPT, FULLWIDTH,
  ];
  for (const tbl of tables) {
    for (const [plain, styled] of tbl.entries()) {
      if (!rev.has(styled)) rev.set(styled, plain);
    }
  }
  return rev;
})();

export function unicodeToPlainText(input: string): string {
  // Strip combining diacritical marks (strikethrough, underline, zalgo, stacked, etc.)
  const stripped = input.replace(/[\u0300-\u036f\u0483-\u0489\u1AB0-\u1AFF\u1DC0-\u1DFF\u20D0-\u20FF]/g, '');
  return Array.from(stripped)
    .map((ch) => UNICODE_TO_PLAIN_MAP.get(ch) ?? ch)
    .join('');
}

const STYLE_BY_ID = new Map(ALL_UNICODE_STYLES.map((s) => [s.id, s]));

function pickStyles(ids: string[]): FontStyleDef[] {
  return ids.map((id) => STYLE_BY_ID.get(id)).filter((s): s is FontStyleDef => Boolean(s));
}

export function getFontStylesForTool(toolId: string): FontStyleDef[] {
  switch (toolId) {
    case 'unicode-text-converter':
      return ALL_UNICODE_STYLES;
    case 'small-text-generator':
      return pickStyles(['small-caps', 'superscript', 'subscript']);
    case 'subscript-generator':
      return pickStyles(['subscript']);
    case 'superscript-generator':
      return pickStyles(['superscript']);
    case 'bold-text-generator':
      return pickStyles(['bold-serif', 'bold-sans', 'bold-italic-serif', 'bold-italic-sans', 'bold-cursive', 'bold-gothic', 'double-struck']);
    case 'italic-text-generator':
      return pickStyles(['italic-serif', 'italic-sans', 'bold-italic-serif', 'bold-italic-sans', 'cursive', 'bold-cursive']);
    case 'cursive-text-generator':
      return pickStyles(['cursive', 'bold-cursive', 'cursive-hearts', 'cursive-underlined', 'floral-cute']);
    case 'gothic-font-generator':
      return pickStyles(['gothic', 'bold-gothic', 'crown-frame', 'wings-frame']);
    case 'double-struck-text-generator':
      return pickStyles(['double-struck']);
    case 'bubble-text-generator':
      return pickStyles(['bubble', 'bubble-dark', 'squared', 'squared-dark', 'parenthesized']);
    case 'typewriter-text-generator':
      return pickStyles(['monospace', 'dash-code']);
    case 'vaporwave-wide-text-generator':
      return pickStyles(['wide', 'wide-spaced', 'jp-brackets']);
    case 'strikethrough-text-generator':
      return pickStyles([
        'strike-long', 'strike-short', 'strike-slash-short', 'strike-slash-long',
        'strike-tilde', 'strike-double', 'strike-cross', 'strike-wave',
      ]);
    case 'underline-text':
      return pickStyles([
        'underline-single', 'underline-double', 'underline-wavy',
        'underline-arrow', 'underline-asterisk', 'underline-dotted', 'overline',
      ]);
    case 'slash-text-generator':
      return pickStyles(['strike-slash-short', 'strike-slash-long', 'slash-alt', 'backslash-alt']);
    case 'stacked-text-generator':
      return pickStyles(['stacked', 'stacked-vertical']);
    case 'cursed-text':
      return pickStyles(['cursed-glitch', 'cursed-static', 'cursed-void', 'bold-gothic', 'strike-cross', 'upside-down']);
    case 'aesthetic-text-generator':
      return pickStyles([
        'wide', 'wide-spaced', 'cursive', 'bold-cursive', 'italic-serif',
        'small-caps', 'aesthetic-stars', 'sparkle-cute', 'jp-brackets', 'corner-brackets',
      ]);
    case 'cute-font-generator':
      return pickStyles([
        'kawaii-bows', 'cursive-hearts', 'floral-cute', 'sparkle-cute',
        'bubble', 'small-caps', 'cursive', 'bold-cursive', 'aesthetic-stars',
      ]);
    case 'fancy-text-generator':
      return ALL_UNICODE_STYLES.slice(0, 32);
    case 'instagram-fonts':
    case 'discord-fonts-generator':
    case 'facebook-font-generator':
    case 'tiktok-font-generator':
    case 'twitter-font-generator':
    case 'whatsapp-font-generator':
      return pickStyles([
        'bold-sans', 'italic-sans', 'bold-italic-sans', 'bold-serif', 'italic-serif',
        'cursive', 'bold-cursive', 'gothic', 'double-struck', 'monospace',
        'small-caps', 'bubble', 'bubble-dark', 'squared', 'wide',
        'underline-single', 'strike-long', 'sparkle-cute', 'wings-frame', 'heavy-brackets',
      ]);
    default:
      return ALL_UNICODE_STYLES;
  }
}
