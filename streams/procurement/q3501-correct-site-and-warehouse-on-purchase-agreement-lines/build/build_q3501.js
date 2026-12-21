// Builds Q3501 Correct Site and Warehouse on Purchase Agreement Lines from the QRG master template's components (D-128).
//
//   node streams/procurement/q3501-correct-site-and-warehouse-on-purchase-agreement-lines/build/build_q3501.js
//   python3 templates/QRG/build/fix.py "<the CLAUDE- file>"
//   python3 templates/QRG/build/add_comments.py "<the CLAUDE- file>" streams/procurement/q3501-correct-site-and-warehouse-on-purchase-agreement-lines/build/comments_q3501.json
//
// The content comes from sources/PA_report_SOP.docx (Daily PA Fulfillment Reports, draft v0.2, approved by the
// Procurement BPO). The navigation path, the Line details › Product dimensions location, the value PA and the reason for
// it come from the published 350 Procurement (Purchase Agreements) PG, topics 1 and 4 (PG-Rules 1.2). The SOP has no
// screenshots (its one image is the logo). Items Q3501-01 to -04 are the SOP's gaps (1.1).
const fs = require('fs');
const path = require('path');
const Q = require('../../../../templates/QRG/build/build.js');
const { P, box, descriptionBox, heading, fieldTable, stepTable, link, FORM, Paragraph, TextRun, ExternalHyperlink, Packer } = Q;

const DIR = path.join(__dirname, '..');
const FILE = 'CLAUDE-Q3501-Correct Site and Warehouse on Purchase Agreement Lines QRG v0.1.docx';
const PG350 = 'https://wisetechglobal.sharepoint.com/sites/Atlas/Training/D365%20Procedure%20Guides/350-Procurement%20(Purchase%20Agreements)%20PG.pdf';
const ticket = (style) => new ExternalHyperlink({ link: FORM, children: [new TextRun({ text: 'Raise a D365 support ticket', style })] });

const spec = {
  docTitle: 'Q3501 Correct Site and Warehouse on Purchase Agreement Lines',
  docDescription: 'Quick Reference Guide Q3501, v0.1',
  code: 'Q3501', version: 'V0.1', bandTitle: 'Correct Site and Warehouse on Purchase Agreement Lines',
  sidebar: {
    who: ['Shared Services team.'],
    when: ['A daily PA fulfillment report arrives in the P2P Shared Services mailbox.'],
    where: ['P2P Shared Services mailbox; then Procurement and sourcing › Purchase Agreements › Purchase Agreements; Line details › Product dimensions'],
    help: () => [
      new TextRun('Something missing in D365? '),
      link('Raise a D365 support ticket', FORM, 'QRGSidebarLink'), new TextRun('.'),
    ],
    watch: ['An Effective PA may already have released POs. Correcting the PA is not enough: check its POs too (section 03).'],
    links: () => [
      [link('350 Procurement (Purchase Agreements)', PG350, 'QRGSidebarLink')],
    ],
  },
  page1: (w1) => [
    P('QRGTopLine', ['Quick Reference Guide · Q3501 · Procurement']),
    P('QRGTitle', ['Correct Site and Warehouse on Purchase Agreement Lines']),
    descriptionBox(w1, ['Each ', 'b:daily PA fulfillment report', ' lists the ', 'b:purchase agreements (PAs)', ' created for an entity and their line items. Use it to find lines with missing or incorrect ',
      'b:Site', ' and ', 'b:Warehouse', ' values and correct them in D365, so that ', 'b:purchase orders (POs)', ' released from the PA take the right values.']),
    heading('01', 'Review the report'),
    stepTable(w1, [
      { text: ['v:Open', ' the ', 'b:P2PSharedServices.mailbox@wisetechglobal.com', ' inbox.'] },
      { text: ['v:Open', ' the daily PA fulfillment report email for the entity. ', 'a:[Sender or subject to search for: item Q3501-04]'] },
      { text: ['v:Review', ' each PA in the report and the line items on it.'] },
      { text: ['v:Note', ' each line where ', 'b:Site', ' or ', 'b:Warehouse', ' is missing or incorrect. ', 'a:[Which values count as incorrect: item Q3501-01]'] },
    ]),
    heading('02', 'Correct the PA in D365'),
    stepTable(w1, [
      { text: ['v:Check', ' the ', 'b:Entity', ' matches the report.'] },
      { text: ['v:Click', ' ', 'b:Modules', ' › ', 'b:Procurement and sourcing', ' › ', 'b:Purchase Agreements', ' › ', 'b:Purchase Agreements', ', and ', 'v:open', ' the PA from the report.'] },
      { text: ['v:Click', ' ', 'b:Edit', '.'] },
      { text: ['v:Select', ' the line from the report.'] },
      { text: ['In ', 'b:Line details', ', ', 'v:open', ' ', 'b:Product dimensions', '.'] },
      { text: ['In ', 'b:Site', ', ', 'v:select', ' ', 'b:PA', '.'] },
      { text: ['In ', 'b:Warehouse', ', ', 'v:select', ' ', 'b:PA', '.'], extra: (w) => [
        ...box(w, ['k:Note', '  D365 does not enforce these fields. If Site and Warehouse are wrong, POs released from the PA can fail to release or process.']),
      ] },
      { text: ['v:Repeat', ' steps 4 to 7 for each line from the report, then ', 'v:click', ' ', 'b:Save', '.'] },
    ]),
  ],
  page2: (w2) => [
    heading('03', 'Check POs released from an Effective PA'),
    stepTable(w2, [
      { text: ['v:Check', ' the PA ', 'b:Status', '.'], extra: (w) => [
        fieldTable(w, ['If…', 'Then…'], [
          ['On hold', ['No PO can be released from it yet. Go to section 04.']],
          ['Effective', ['POs may already be released from it. Continue with step 2.']],
        ]),
        new Paragraph({ style: 'QRGSpacer' }),
      ] },
      { text: ['v:Find', ' the POs released from the PA. ', 'a:[How to find them, and where Site and Warehouse sit on a PO: item Q3501-02]'] },
      { text: ['v:Confirm', ' that ', 'b:Site', ' and ', 'b:Warehouse', ' show ', 'b:PA', ' on each PO. ', 'a:[What to do if a PO does not show PA: item Q3501-03]'] },
    ]),
    heading('04', 'File the report'),
    stepTable(w2, [
      { text: ['v:Confirm', ' that every correction is saved.'] },
      { text: ['v:Move', ' the report email to the ', 'b:99 Reports', ' subfolder.'] },
    ]),
    heading('05', 'Final check'),
    fieldTable(w2, ['Check', 'Confirm'], [
      ['Report lines', ['Every line the report shows with a missing or incorrect value is corrected.']],
      ['PA lines', ['b:Site', ' = ', 'b:PA', ' and ', 'b:Warehouse', ' = ', 'b:PA', ', saved.']],
      ['Effective PAs', ['Released POs show ', 'b:PA', ' in Site and Warehouse.']],
      ['Report email', ['Moved to ', 'b:99 Reports', '.']],
    ]),
    new Paragraph({ style: 'QRGSpacer', spacing: { before: 200 } }),
    ...box(w2, ['k:Need help?', '  Something missing in D365? ', ticket('QRGLink'), '.']),
  ],
};

(async () => {
  fs.writeFileSync(path.join(DIR, FILE), await Packer.toBuffer(Q.qrgDocument(false, spec)));
  console.log('wrote', FILE);
})();
