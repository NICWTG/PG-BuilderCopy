# Validation Register: Q3501 Correct Site and Warehouse on Purchase Agreement Lines

| Field | Value |
|---|---|
| QRG (editable source) | [`CLAUDE-Q3501-Correct Site and Warehouse on Purchase Agreement Lines QRG v0.1.docx`](CLAUDE-Q3501-Correct%20Site%20and%20Warehouse%20on%20Purchase%20Agreement%20Lines%20QRG%20v0.1.docx) |
| Markdown preview | [`QRG-Q3501-Correct Site and Warehouse on Purchase Agreement Lines-DRAFT.md`](QRG-Q3501-Correct%20Site%20and%20Warehouse%20on%20Purchase%20Agreement%20Lines-DRAFT.md) |
| Ticket | ADO [17942](https://dev.azure.com/wtg-finance/Atlas%20D365/_workitems/edit/17942) (QRG Creation - Q3501), linked 2026-12-21. |
| Status | **Working draft v0.1** (21 December 2026). Approved-source path (PG-Rules 11.6): the SOP is approved by the Procurement BPO. Round 1 drafted at the PG owner's request to close the blocking items; not sent. Next: close the blocking items, then the PG owner's `/final-check` at final level. |
| People | PG owner Nicholas Barnes; BPO Wayne Louys; approver Wayne Louys; SME Nicholas Barnes |
| Code | Q3501 (Provisional, 350–359 Purchase Agreements; D-129). Checked free in the board's copy of the original repository's register (v2.8) on 2026-12-21. |
| Template | QRG master template release 1.1, portrait |
| Items | 4 open, 3 blocking (Q3501-01 to -03) and 1 non-blocking (Q3501-04), each with its note to the author and review comment. |
| Last updated | 2026-12-21 |

This file is the QRG's question log (PG-Rules 6.1). Item IDs are stable and never reused. Each open item that still needs an answer has one Word review comment at the place it matters most, starting with its ID (6.3).

---

## 1. Sources

| Source | What the QRG takes from it |
|---|---|
| [`sources/PA_report_SOP.docx`](sources/PA_report_SOP.docx), *Daily PA Fulfillment Reports* SOP, draft v0.2 (the change table has no dates or approver); approved by the Procurement BPO (Wayne Louys), as the PG owner confirmed on 2026-12-21 | Who (Shared Services team), when, the mailbox, the seven process steps, the exception for Effective PAs, and the 99 Reports subfolder. Its one image is the company logo. |
| [350 Procurement (Purchase Agreements)](https://wisetechglobal.sharepoint.com/sites/Atlas/Training/D365%20Procedure%20Guides/350-Procurement%20(Purchase%20Agreements)%20PG.pdf), published (working copy v1.0 in `350-procurement-purchase-agreements/`) | The navigation path **Procurement and sourcing › Purchase Agreements › Purchase Agreements**; **Line details › Product dimensions**; the value **PA** for **Site** and **Warehouse**, and why (POs released from the PA inherit it; D365 does not enforce it); the statuses **On hold** and **Effective** (POs can be released only from an Effective PA). Topics 1 and 4 and the key concepts. Used under 1.2: no newer source covers the same case, and the SOP's exception note confirms PA as the value. The task of setting Site and Warehouse on a new PA stays in 350 topic 1 (2.1); this QRG is the daily correction from the report (11.1). |

## 2. Drafting decisions

Editorial and drafting choices made while writing, so they are not asked (8.2).

| # | Decision | Reason |
|---|---|---|
| 1 | Family **350–359 Purchase Agreements**, code Q3501, title *Correct Site and Warehouse on Purchase Agreement Lines*. | 11.5, D-129; the main business outcome is correct PA data. Confirmed by the PG owner. |
| 2 | Section 01 *Review the report* starts in the mailbox (SOP steps 1 to 4), 02 *Correct the PA in D365* (steps 5 and 6, with the 350 navigation and field location), 03 *Check POs released from an Effective PA* (the SOP's exception), 04 *File the report* (step 7), 05 *Final check*. | 11.3, 11.4, 3.8. |
| 3 | The SOP's step 6 (*Select Edit and update the Site and Warehouse fields in the line item's Product dimensions. Save your changes.*) is split into one action per step; Save comes once, after every line. | 3.1. |
| 4 | Watch out: an Effective PA may already have released POs, so correcting the PA is not enough. The 350 PG's Important box (D365 does not enforce the fields) is a Note under the Warehouse step. | 11.3, 11.4. |
| 5 | Section 03 opens with an If… \| Then… table on the PA Status, from the 350 statuses, so a PA that is On hold skips to section 04. | 3.6. |
| 6 | Need help holds only *Raise a D365 support ticket*: the SOP gives no other contact. The mailbox is where the work starts, not a help contact, so it is in Where and step 1, not in Need help. | 11.3, 4.2. |
| 7 | Left out: Key Roles, *What You'll Need* (mailbox and D365 access, 4.2), *Records / Outputs* (folded into the Final check), the change version table. | A QRG keeps what the reader acts on (11.1). |

---

## 3. Items (`Q3501`)

**Priority:** **B** = blocks publication. **N** = non-blocking. **Route** says how the item is closed.

| ID | Item to confirm | Location | Priority | Route | Status |
|---|---|---|---|---|---|
| Q3501-01 | Which Site and Warehouse values count as incorrect. The SOP's step 4 says to find lines where the values are missing, with the example "Site: PA" and "Warehouse: PA"; the 350 PG says both must be PA. Blank, any value other than PA, or both; and how such a line appears in the report. | Section 01 > step 4 (ACTION note and review comment); Section 05 > Report lines | B | Round 1, Q01 | Open |
| Q3501-02 | How to reach the POs released from an Effective PA, and where Site and Warehouse sit on a PO. The SOP's exception note says to check them but not how. | Section 03 > step 2 (ACTION note and review comment); step 3 | B | Round 1, Q02 | Open |
| Q3501-03 | What the reader does when a released PO does not show PA: correct it on the PO, or refer it on (to whom). | Section 03 > step 3 (ACTION note and review comment); Section 05 > Effective PAs | B | Round 1, Q03 | Open |
| Q3501-04 | A sender or subject line to find the report email, and whether there is one report per entity. | Section 01 > step 2 (ACTION note and review comment) | N | Round 1, Q04 | Open |

---

## 4. Question rounds

The path does not need one (approved source, PG-Rules 11.6), but the PG owner asked for questions to close the blocking items. **Round 1** (4 questions, Q01 to Q04) is drafted on the card and not sent; the recipient is the PG owner's choice.

| Q | Topic | Place | Items |
|---|---|---|---|
| Q01 | Lines to correct | Section 01 > step 4 | Q3501-01 |
| Q02 | Finding the POs released from an Effective PA | Section 03 > step 2 | Q3501-02 |
| Q03 | A released PO with the wrong values | Section 03 > step 3 | Q3501-03 |
| Q04 | The report email | Section 01 > step 2 | Q3501-04 |

---

## 5. Versions of the QRG

Release 1.x of the QRG template has no version history table, so versions are recorded here and on the card (11.5).

| Version | Date | What changed |
|---|---|---|
| 0.1 | 2026-12-21 | First draft, from the *Daily PA Fulfillment Reports* SOP (v0.2) and the 350 PG. Two pages. |
