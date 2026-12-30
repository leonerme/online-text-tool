# Organic growth release checklist

Updated 31 December 2026. Checked items refer to work on the review branches. Check production separately. Keep private performance reports outside the repository.

## Before release

- [x] Compare complete Search Console weeks across current pages, old paths, host variants, queries, countries and devices. Keep a second baseline before the early December spike.
- [x] Review the rendered sitemap, links, page headings, titles, descriptions and canonical URLs. Run `npm test`, `npm run build`, then `node scripts/audit-render.mjs` with the audit branch included.
- [x] Test five separate APA source drafts, check preview behavior and verify that the public guide remains visible outside the editor.
- [x] Add practical examples to existing tools. Test the outputs before changing their descriptions. Leave URL paths and redirects stable.
- [x] Provide a workflow guide for spreadsheet users, writers and developers. Link to the extension policy and give existing users a way to work without installing anything.
- [ ] Check previews on narrow and wide screens, including keyboard navigation, controls, dark mode and Copy. Use synthetic examples only.
- [ ] Record the approved commit and release time for each change. Verify the domain binding in Cloudflare and the actual production response. A preview on a similarly named Worker does not confirm production.
- [ ] Check the homepage, sitemap, a legacy redirect, the APA and Slash Text pages, a missing URL and the four case pages on the production host. Roll back the affected change if rendering, navigation or editing breaks.

## How to judge recovery

1. In Search Console, compare Web search for 21–27 December with 14–20 December and 25 November–1 December. For a new release, wait for seven complete reported days after deployment, then repeat at 28 days. Record property impressions, clicks, CTR and number of canonical pages showing impressions. Check the reporting cutoff before comparing periods.
2. Keep a separate page table grouping the apex, www and retired paths by their intended destination. Use property totals for the headline. Track queries separately because Google hides some terms. Split mobile and desktop, then compare the US and India. Check Google-selected canonicals, last crawl, response and rendered content for affected pages.
3. Follow Slash Text, APA Citation Generator and Compare Two Lists first. Compare their changes with untreated pages such as Sort Alphabetically and Hex to Text. Look for impressions returning across pages before interpreting changes in CTR. A change in average position can reflect a different mix of queries.
4. Compare the Search for Agents job window on the bound Worker with GA4 direct sessions without a browser name. Convert UTC to the property time zone and include the previous and following hours. A decline during the crawl should coincide with normal page views and successful actions elsewhere. Check that the crawler still finishes. Never block a country or group of visitors based on this signal.
5. On the canonical host, use a made-up string once to convert, copy and download. Confirm the three corresponding events in DebugView. Check only fixed event names, known paths and approved modes. No source text, output, clipboard, filenames or custom terms belong in event parameters. Check that previews stay silent.
6. Use GA4 Organic Search users by day for the visitor goal. Review engaged sessions and completed tool actions alongside them. Keep Search Console clicks separate from users. If a page stays indexed but disappears from queries, compare the task, examples and search results before making further edits. Do not infer a penalty from timing alone.

Sources for review include [Google's traffic drop guide](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) and the [ranking history](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history).

## Earn references with useful resources

| Audience | Useful destination | Evidence to check before promotion |
| --- | --- | --- |
| Spreadsheet trainers and inventory managers | [Compare Two Lists](https://onlinetexttool.net/compare-two-lists/) | Run the sample order and delivery lists. Confirm the example distinguishes missing SKUs from quantity discrepancies. |
| Writing tutors and librarians | [APA Citation Generator](https://onlinetexttool.net/apa-citation-generator/) | Check journal and webpage examples against the source. Explain plain text copying and manual review. |
| Developers maintaining feeds | [XML Formatter](https://onlinetexttool.net/xml-formatter/) | Test a mismatched tag and compare repeated spaces in attribute values before and after minifying. |
| Independent software directories | [Workspace guide](https://onlinetexttool.net/apps/) | Check whether the directory already includes a similar tool and requires a public repository, account or submission fee. |

Research candidates include the [no-login web apps list](https://github.com/aviaryan/awesome-no-login-web-apps) and [online tools list](https://github.com/kgohil/awesome-online-tools). These are research leads only. Review their current rules, relevance and duplicate listings first. Do not automate submissions or send outreach. Avoid paid links, exchanges and bulk directory listings. Check new referring domains in Search Console and engaged referral visits in GA4 by destination. See [Google's link spam policy](https://developers.google.com/search/docs/essentials/spam-policies#link-spam).

## Chrome listing copy for future review

**Name**  Online Text Tool

**Short description**  Change the case of selected text and check word and character counts in Chrome.

**Description**

Select text in an editable field on a site you allow. Right-click to change the capitalization, or use the floating toolbar. Check the word and character counts before you finish editing.

For example, select “summer reading list” and choose uppercase to get “SUMMER READING LIST”. Review your changes before saving the document.

The extension processes selections on your device. Some editors require a clipboard operation. Read the [extension privacy policy](https://onlinetexttool.net/extension-privacy-policy/) for details about site access, clipboard handling and settings.

- [ ] Reconcile every claim with the submitted version and permission disclosures. Prepare real screenshots of selection, conversion and settings using sample text. Avoid repeated keywords and unsupported compatibility claims. Check the [store listing guidance](https://developer.chrome.com/docs/webstore/best-listing).
- [x] Verified the [public listing](https://chromewebstore.google.com/detail/online-text-tool-%C2%B7-change/pgpfblogpbligaeklcdnogedlhmnjhla) on 30 December 2026. Version 1.7.0 links to onlinetexttool.net and the extension privacy policy.
- [ ] Track store-reported views and installs separately from outbound link clicks. Never count a click as an installation.

## Monetization readiness

- [x] Provide visible support, site privacy, extension privacy and terms links. Document current tool events.
- [ ] Confirm the support inbox works. Review disclosures and any consent requirements for the intended markets and ad provider before loading third-party code.
- [ ] Establish a clean baseline for organic engagement, completed actions and mobile layout stability. Keep all advertising disabled during diagnosis.
- [ ] If approved later, test one clearly labelled, fixed-size placement after the guide on a small page group. Keep ads away from input, results, navigation, Copy and Download. Check keyboard use, touch targets, layout shifts and accidental taps. Remove the placement if it interferes with the task or reduces completion.
- [ ] Review [AdSense placement policies](https://support.google.com/adsense/answer/1346295) and publisher-specific setup before any application. Never invent a publisher ID or add a speculative ads.txt entry.

## Phase 1 reference materials · 30 December 2026

PRs #10–#14 merged on 30 December. Cloudflare deployed `681d19f` as Worker version `7687cb4f` at 14:15 UTC (20:15 in Dhaka). The active version receives 100% of traffic.

- [x] Prepare PDF reflow, spreadsheet and reversible JSON examples on `references/cleanup-json`.
- [x] Compare whitespace counting with a letter-or-number rule on `references/word-count`.
- [x] Compare eight capitalization settings with a manual editing example on `references/capitalization`.
- [x] Explain extension access, shortcuts, clipboard behavior and support on `references/extension-guide`.
- [x] Provide four fixed UTF-8 text worksheets with answer keys on `references/worksheets`.
- [x] Verify all four worksheet links on the canonical host. The decoded text matches the static files on `main`. Each link has a fixed path independent of the editor contents.
- [x] Confirm that the extension guide links to the published Chrome Web Store listing.
- [x] Verified the counting worksheet on production after PR #15. Worker `5cb35468` served `e8a55dc` at 100% traffic. Chrome detected UTF-8 and showed the original dashes, emoji and Bangla.
- [ ] Confirm all four downloads save from the live pages. All four files opened directly and saved in local tests. The remote browser timed out waiting for download events.
- [ ] Check the published extension guide against the installed extension on an allowed site using fictional text.
- [ ] At four and eight weeks, compare new referring pages, engaged referrals and Web impressions separately for the four tools. Distinguish directory listings from independent references. Use aggregate data only.

## Phase 2 · Resources and referral measurement · 31 December 2026

- [x] Test the [PDF paragraph example](tutorials/pdf-line-breaks.md) with LF, CRLF, blank lines, whitespace, a split hyphen and a second pass.
- [x] Check the [JSON request-size example](https://github.com/leonerme/online-text-tool/pull/16) against the serializer and inverse. Review and merge each tutorial independently.
- [x] Review directory eligibility, collection rules and educational references. Keep listing drafts, target assessments and account metrics private. No third-party submissions or outreach.
- [x] Record a starting snapshot of Search Console external links and GA4 referral sources. Classify the extension store separately.
- [ ] For each new editorial link, open the source, check context and destination, and record the first observation. Deduplicate by referring domain. Exclude owned placements, submissions, directories and paid or exchanged links from earned totals.
- [ ] Recheck 27 January and 24 February 2027. Compare complete windows, account for reporting delays and record removals. Count engaged referral sessions separately from links.
