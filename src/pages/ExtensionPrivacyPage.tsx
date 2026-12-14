import { Link } from 'react-router-dom';
import { ToolHeader } from '../components/ToolHeader';
import {
  EXTENSION_PRIVACY_DESCRIPTION,
  EXTENSION_PRIVACY_TITLE,
  SITE_CONTACT_EMAIL,
} from '../config/site';

export function ExtensionPrivacyPage() {
  return (
    <article className="extension-privacy">
      <ToolHeader title={EXTENSION_PRIVACY_TITLE} description={EXTENSION_PRIVACY_DESCRIPTION} />
      <div className="editor-shell">
        <p className="policy-date">Last updated <time dateTime="2026-12-14">December 14, 2026</time> · Version 1.7.0</p>
        <p>
          Online Text Tool processes your text in Chrome on your device. The extension does
          not send your selections, clipboard contents or dictionary to us or to an external
          service for processing. You do not need an account.
        </p>

        <h2>What happens when you select text</h2>
        <p>
          On sites you allow, the extension reads selected text to count characters, words,
          sentences and lines. It updates the right-click menu with those counts and can
          show a floating toolbar. This can happen before you choose a command. The
          extension changes text only when you ask it to.
        </p>
        <p>
          To find the active editor, the extension checks the page address and the focused
          field or embedded frame. It uses selection, pointer and keyboard events to position
          the toolbar, handle commands and cancel an edit if the selection changes. It does
          not keep a browsing history or a log of your keystrokes.
        </p>
        <p>
          Text and formatting information may stay in page memory to complete an edit or
          support undo. The extension does not save a history of selections or edits. When
          you edit an online document, the site you are using may save or sync your changes
          under its own privacy policy.
        </p>

        <h2>When the extension uses your clipboard</h2>
        <p>
          Some document and spreadsheet editors require a copy and paste operation. During
          a command, the extension may read the current clipboard, hold supported contents
          in memory and temporarily write the selection and result. It tries to restore the
          previous contents if the clipboard has not changed. If a format cannot be restored,
          you can cancel or follow the prompt to replace it with the selected text.
        </p>
        <p>
          If you enable <strong>Copy After Conversion</strong>, the converted text stays on
          your clipboard. The extension does not keep a clipboard history. Your device may
          have its own clipboard history or sync settings.
        </p>

        <h2>What Chrome saves and how to remove it</h2>
        <p>
          Chrome stores your custom dictionary, theme, toolbar choices, menu preferences
          and copy setting in local extension storage. You can change them in Settings.
          To delete your dictionary, clear the entries and choose <strong>Save dictionary</strong>.
          You can restrict site access in Chrome’s extension settings or uninstall Online
          Text Tool to remove its local extension storage.
        </p>

        <h2>Sharing and Limited Use</h2>
        <p>
          Online Text Tool uses extension data only to provide its text editing and counting
          features. We do not sell this data, share it with advertisers, use it for profiling
          or allow people to read your selections. The extension contains no analytics or
          advertising trackers. Our use of information received through Google APIs complies
          with the{' '}
          <a href="https://developer.chrome.com/docs/webstore/program-policies/limited-use">
            Chrome Web Store User Data Policy, including its Limited Use requirements
          </a>.
        </p>
        <p>
          This website uses Google Analytics for page visits. The{' '}
          <Link to="/privacy/">website privacy policy</Link> covers visits to this page
          and other pages you open on onlinetexttool.net.
        </p>

        <h2>Questions and changes</h2>
        <p>
          We will post updates here and revise the date above. For privacy questions, email{' '}
          <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>.
          Please leave private text and clipboard contents out of your message.
        </p>
      </div>
    </article>
  );
}
