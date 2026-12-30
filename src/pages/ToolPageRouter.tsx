import React, { Suspense, lazy } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TOOLS_BY_SLUG, TOOLS_REGISTRY, ToolMeta } from '../data/toolsRegistry';
import { usePageMeta } from '../utils/documentMeta';
import { DualPaneTool } from '../components/DualPaneTool';
import { convertUpperCase, convertLowerCase, convertCapitalizedCase, convertInverseCase } from '../utils/caseConverters';
import { trackToolEvent } from '../utils/analytics';
import { CodeFormatterTool } from '../components/CodeFormatterTool';
import { FontStyleTool } from '../components/FontStyleTool';
import { ToolHeader } from '../components/ToolHeader';
import { ToolSeoFooter } from '../components/ToolSeoFooter';
import {
  A1Z26CipherView,
  Base64ToolView,
  BinaryTranslatorView,
  CaesarCipherView,
  CsvJsonToolView,
  HexTranslatorView,
  HtmlMarkdownToolView,
  JsonStringifyToolView,
  JsonYamlToolView,
  Md5ToolView,
  ProgrammingCaseSimpleView,
  Rot13ToolView,
  SlugifyToolView,
  SnakeCaseToolView,
  UrlEncodeToolView,
  Utf8ToolView,
} from '../components/tools/ConfiguredCodeTools';
import {
  CharacterRemoverView,
  DuplicateLineRemoverView,
  EmDashRemoverView,
  EmailExtractorView,
  FindReplaceView,
  LoremIpsumView,
  NatoTranslatorView,
  NumberSorterView,
  NumberToWordsView,
  PigLatinView,
  PlainTextConverterView,
  RemoveLineBreaksView,
  RemoveUnderscoresView,
  RepeatTextView,
  ReverseTextView,
  SentenceCaseToolView,
  SimpleDualTextToolView,
  SortAlphabeticallyView,
  TitleCaseToolView,
  WhitespaceRemoverView,
} from '../components/tools/ConfiguredTextTools';
import {
  MarkdownTableTool,
  MorseCodeTool,
  RegexTesterTool,
  RomanNumeralTool,
  UtmGeneratorTool,
} from '../components/tools/InteractiveCodeTools';
import {
  ApaCitationTool,
  CompareTwoListsTool,
  CopyPasteSymbolsTool,
  InvisibleTextTool,
  SentenceCounterTool,
  WordAnalysisTool,
} from '../components/tools/InteractiveTextTools';
import {
  RandomGeneratorSuiteTool,
  StrongPasswordTool,
  YesNoWheelTool,
} from '../components/tools/RandomGeneratorTools';
import { TextCompareTool } from '../components/tools/TextCompareTool';
import { WordCloudTool } from '../components/tools/WordCloudTool';

const QrCodeTool = lazy(() =>
  import('../components/tools/QrCodeTool').then((m) => ({ default: m.QrCodeTool }))
);
const ImageToTextOcrTool = lazy(() =>
  import('../components/tools/DocumentOcrTools').then((m) => ({ default: m.ImageToTextOcrTool }))
);
const PdfToMarkdownTool = lazy(() =>
  import('../components/tools/DocumentOcrTools').then((m) => ({ default: m.PdfToMarkdownTool }))
);
const WordToMarkdownTool = lazy(() =>
  import('../components/tools/DocumentOcrTools').then((m) => ({ default: m.WordToMarkdownTool }))
);
const BigTextGeneratorTool = lazy(() =>
  import('../components/tools/AsciiAndBigTextTools').then((m) => ({
    default: m.BigTextGeneratorTool,
  }))
);
const AsciiArtTool = lazy(() =>
  import('../components/tools/AsciiAndBigTextTools').then((m) => ({ default: m.AsciiArtTool }))
);

const caseTools = {
  'uppercase-converter': { convert: convertUpperCase, mode: 'upper', label: 'Uppercase' },
  'lowercase-converter': { convert: convertLowerCase, mode: 'lower', label: 'Lowercase' },
  'capitalized-case-converter': { convert: convertCapitalizedCase, mode: 'capitalized', label: 'Capitalized Words' },
  'inverse-case-converter': { convert: convertInverseCase, mode: 'inverse', label: 'Inverse Case' },
};

function renderTool(tool: ToolMeta): React.ReactElement {
  switch (tool.id) {
    // Text Tools (40)
    case 'uppercase-converter':
    case 'lowercase-converter':
    case 'capitalized-case-converter':
    case 'inverse-case-converter': {
      const { convert, mode, label } = caseTools[tool.id];
      return (
        <DualPaneTool
          key={tool.id}
          tool={tool}
          convert={convert}
          outputLabel={label}
          onStart={() => trackToolEvent('text_converted', mode)}
        />
      );
    }
    case 'apa-citation-generator':
      return <ApaCitationTool tool={tool} />;
    case 'ascii-art-generator':
      return <AsciiArtTool tool={tool} />;
    case 'letter-character-removal-tool':
      return <CharacterRemoverView tool={tool} />;
    case 'compare-two-lists':
      return <CompareTwoListsTool tool={tool} />;
    case 'copy-and-paste-symbols':
      return <CopyPasteSymbolsTool tool={tool} />;
    case 'duplicate-line-remover':
      return <DuplicateLineRemoverView tool={tool} />;
    case 'duplicate-word-finder':
      return <WordAnalysisTool tool={tool} duplicatesOnly />;
    case 'em-dash-remover':
      return <EmDashRemoverView tool={tool} />;
    case 'email-extractor':
      return <EmailExtractorView tool={tool} />;
    case 'replace-text':
      return <FindReplaceView tool={tool} />;
    case 'hieroglyphics-translator':
    case 'phonetic-spelling-generator':
    case 'shakespeare-translator':
    case 'wingdings-converter':
      return <SimpleDualTextToolView tool={tool} />;
    case 'image-to-text-converter':
      return <ImageToTextOcrTool tool={tool} />;
    case 'invisible-text-generator':
      return <InvisibleTextTool tool={tool} />;
    case 'lorem-ipsum-generator':
      return <LoremIpsumView tool={tool} />;
    case 'nato-alphabet-translator':
      return <NatoTranslatorView tool={tool} />;
    case 'number-sorter':
      return <NumberSorterView tool={tool} />;
    case 'number-to-words-converter':
      return <NumberToWordsView tool={tool} />;
    case 'online-sentence-counter':
      return <SentenceCounterTool tool={tool} />;
    case 'pig-latin-translator':
      return <PigLatinView tool={tool} />;
    case 'plain-text-converter':
      return <PlainTextConverterView tool={tool} />;
    case 'remove-line-breaks':
      return <RemoveLineBreaksView tool={tool} />;
    case 'remove-text-formatting':
      return <PlainTextConverterView tool={tool} stripAllFormatting />;
    case 'remove-underscores':
      return <RemoveUnderscoresView tool={tool} />;
    case 'repeat-text':
      return <RepeatTextView tool={tool} />;
    case 'reverse-text-generator':
      return <ReverseTextView tool={tool} />;
    case 'roman-numeral-date-converter':
      return <RomanNumeralTool tool={tool} />;
    case 'sentence-case':
      return <SentenceCaseToolView tool={tool} />;
    case 'sort-alphabetically':
      return <SortAlphabeticallyView tool={tool} />;
    case 'text-compare':
      return <TextCompareTool tool={tool} />;
    case 'title-case-converter':
      return <TitleCaseToolView tool={tool} />;
    case 'whitespace-remover':
      return <WhitespaceRemoverView tool={tool} />;
    case 'word-cloud-generator':
      return <WordCloudTool tool={tool} />;
    case 'word-frequency-counter':
      return <WordAnalysisTool tool={tool} />;

    // Code & Data (37)
    case 'a1z26-cipher':
      return <A1Z26CipherView tool={tool} />;
    case 'base64-decode-encode':
      return <Base64ToolView tool={tool} />;
    case 'binary-code-translator':
      return <BinaryTranslatorView tool={tool} />;
    case 'caesar-cipher-encryption':
      return <CaesarCipherView tool={tool} />;
    case 'camel-case-converter':
    case 'dot-case-converter':
    case 'kebab-case-converter':
    case 'pascal-case-converter':
      return <ProgrammingCaseSimpleView tool={tool} />;
    case 'snake-case-converter':
      return <SnakeCaseToolView tool={tool} />;
    case 'css-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="css"
          extension="css"
          sampleCode={`.container{display:flex;gap:12px;color:#06294e;}`}
        />
      );
    case 'scss-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="scss"
          extension="scss"
          sampleCode={`$accent:#cd5019;.card{padding:16px;&:hover{border-color:$accent;}}`}
        />
      );
    case 'html-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="html"
          extension="html"
          sampleCode={`<div class="card"><h2>Online Text Tool</h2><p>Fast formatting</p></div>`}
        />
      );
    case 'javascript-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="javascript"
          extension="js"
          sampleCode={`function greet(name){return "Hello, "+name+"!";}`}
        />
      );
    case 'typescript-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="typescript"
          extension="ts"
          supportsMinify={false}
          sampleCode={`interface Tool{id:string;name:string;}const t:Tool={id:"case",name:"Online Text Tool"};`}
        />
      );
    case 'json-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="json"
          extension="json"
          sampleCode={`{"app":"Online Text Tool","tools":${TOOLS_REGISTRY.length},"features":["case","fonts","code"]}`}
        />
      );
    case 'graphql-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="graphql"
          extension="graphql"
          sampleCode={`query GetTools($cat:String){tools(category:$cat){id name slug}}`}
        />
      );
    case 'markdown-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="markdown"
          extension="md"
          supportsMinify={false}
          showMarkdownPreview
          sampleCode={`## Online Text Tool\n\nFormat **Markdown** and preview rendered _HTML_ side by side.`}
        />
      );
    case 'xml-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="xml"
          extension="xml"
          sampleCode={`<tools count="1"><tool id="1"><name>Online Text Tool</name></tool></tools>`}
        />
      );
    case 'yaml-formatter':
      return (
        <CodeFormatterTool
          tool={tool}
          lang="yaml"
          extension="yaml"
          sampleCode={`app: Online Text Tool\ntools: ${TOOLS_REGISTRY.length}\ncategories:\n  - Text Tools\n  - Code & Data`}
        />
      );
    case 'csv-to-json':
      return <CsvJsonToolView tool={tool} />;
    case 'hex-to-text-converter':
      return <HexTranslatorView tool={tool} />;
    case 'html-markdown-converter':
      return <HtmlMarkdownToolView tool={tool} />;
    case 'json-stringify-text':
      return <JsonStringifyToolView tool={tool} defaultMode="stringify" />;
    case 'json-unstringifier':
      return <JsonStringifyToolView tool={tool} defaultMode="unstringify" />;
    case 'json-to-yaml-converter':
      return <JsonYamlToolView tool={tool} />;
    case 'markdown-table-generator':
      return <MarkdownTableTool tool={tool} />;
    case 'md5-hash-generator':
      return <Md5ToolView tool={tool} />;
    case 'morse-code-translator':
      return <MorseCodeTool tool={tool} />;
    case 'pdf-to-markdown-converter':
      return <PdfToMarkdownTool tool={tool} />;
    case 'qr-code-generator':
      return <QrCodeTool tool={tool} />;
    case 'regex-tester-tool':
      return <RegexTesterTool tool={tool} />;
    case 'rot13-encoder-decoder':
      return <Rot13ToolView tool={tool} />;
    case 'slugify-url-handle-generator':
      return <SlugifyToolView tool={tool} />;
    case 'url-encode-decode':
      return <UrlEncodeToolView tool={tool} />;
    case 'utf8-encoding':
      return <Utf8ToolView tool={tool} />;
    case 'utm-generator':
      return <UtmGeneratorTool tool={tool} />;
    case 'word-to-markdown-converter':
      return <WordToMarkdownTool tool={tool} />;

    // Font Styles (32)
    case 'big-text-generator':
      return <BigTextGeneratorTool tool={tool} />;
    case 'unicode-to-text-converter':
      return <SimpleDualTextToolView tool={tool} />;

    // Random Generators (10)
    case 'strong-password-generator':
      return <StrongPasswordTool tool={tool} />;
    case 'yes-or-no-wheel':
      return <YesNoWheelTool tool={tool} />;
    case 'list-randomizer':
    case 'random-choice-generator':
    case 'random-date-generator':
    case 'random-ip-address-generator':
    case 'random-letter-generator':
    case 'random-month-generator':
    case 'random-number-generator':
    case 'uuid-generator':
      return <RandomGeneratorSuiteTool tool={tool} />;

    default:
      if (tool.category === 'Font Styles') {
        return <FontStyleTool tool={tool} />;
      }
      return <SimpleDualTextToolView tool={tool} />;
  }
}

export const ToolRouteResolver: React.FC = () => {
  const { pathname } = useLocation();
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const tool = TOOLS_BY_SLUG.get(normalized);

  if (!tool) {
    return <NotFoundToolView pathname={pathname} />;
  }

  return (
    <>
      <Suspense
        fallback={
          <div>
            <ToolHeader tool={tool} />
            <div className="editor-shell">Loading tool...</div>
          </div>
        }
      >
        {renderTool(tool)}
      </Suspense>
      <ToolSeoFooter tool={tool} />
    </>
  );
};

const NotFoundToolView: React.FC<{ pathname: string }> = ({ pathname }) => {
  usePageMeta('Page Not Found — Online Text Tool', undefined, undefined, { noIndex: true });
  return (
    <div className="editor-shell" style={{ textAlign: 'center', padding: 40 }}>
      <h1>Page Not Found</h1>
      <p style={{ color: 'var(--color-text-secondary)' }}>
        No tool matches <code>{pathname}</code>.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 18 }}>
        <Link to="/" className="action-btn primary">
          Go to Case Converter
        </Link>
        <Link to="/online-text-tools/" className="action-btn">
          Browse All Tools
        </Link>
      </div>
    </div>
  );
};
