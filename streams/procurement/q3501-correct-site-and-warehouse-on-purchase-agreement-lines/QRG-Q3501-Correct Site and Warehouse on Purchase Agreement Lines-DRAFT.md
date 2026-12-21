# Correct Site and Warehouse on Purchase Agreement Lines

QUICK REFERENCE GUIDE · Q3501 · PROCUREMENT

> Markdown preview of [`CLAUDE-Q3501-Correct Site and Warehouse on Purchase Agreement Lines QRG v0.1.docx`](CLAUDE-Q3501-Correct%20Site%20and%20Warehouse%20on%20Purchase%20Agreement%20Lines%20QRG%20v0.1.docx). The Word file is the source.

| Sidebar | |
|---|---|
| **Who** | Shared Services team. |
| **When** | A daily PA fulfillment report arrives in the P2P Shared Services mailbox. |
| **Where** | P2P Shared Services mailbox; then Procurement and sourcing › Purchase Agreements › Purchase Agreements; Line details › Product dimensions |
| **Need help?** | Something missing in D365? Raise a D365 support ticket. |
| **Watch out** | An Effective PA may already have released POs. Correcting the PA is not enough: check its POs too (section 03). |
| **Links** | Procedure Guides · Raise a D365 support ticket · 350 Procurement (Purchase Agreements) |

**Description.** Each **daily PA fulfillment report** lists the **purchase agreements (PAs)** created for an entity and their line items. Use it to find lines with missing or incorrect **Site** and **Warehouse** values and correct them in D365, so that **purchase orders (POs)** released from the PA take the right values.

## 01 Review the report

1. *Open* the **P2PSharedServices.mailbox@wisetechglobal.com** inbox.
2. *Open* the daily PA fulfillment report email for the entity. <mark>[Sender or subject to search for: item Q3501-04]</mark>
3. *Review* each PA in the report and the line items on it.
4. *Note* each line where **Site** or **Warehouse** is missing or incorrect. <mark>[Which values count as incorrect: item Q3501-01]</mark>

## 02 Correct the PA in D365

1. *Check* the **Entity** matches the report.
2. *Click* **Modules** › **Procurement and sourcing** › **Purchase Agreements** › **Purchase Agreements**, and *open* the PA from the report.
3. *Click* **Edit**.
4. *Select* the line from the report.
5. In **Line details**, *open* **Product dimensions**.
6. In **Site**, *select* **PA**.
7. In **Warehouse**, *select* **PA**.

   > **NOTE** D365 does not enforce these fields. If Site and Warehouse are wrong, POs released from the PA can fail to release or process.
8. *Repeat* steps 4 to 7 for each line from the report, then *click* **Save**.

---

*Page 2*

## 03 Check POs released from an Effective PA

1. *Check* the PA **Status**.

   | If… | Then… |
   |---|---|
   | **On hold** | No PO can be released from it yet. Go to section 04. |
   | **Effective** | POs may already be released from it. Continue with step 2. |
2. *Find* the POs released from the PA. <mark>[How to find them, and where Site and Warehouse sit on a PO: item Q3501-02]</mark>
3. *Confirm* that **Site** and **Warehouse** show **PA** on each PO. <mark>[What to do if a PO does not show PA: item Q3501-03]</mark>

## 04 File the report

1. *Confirm* that every correction is saved.
2. *Move* the report email to the **99 Reports** subfolder.

## 05 Final check

| Check | Confirm |
|---|---|
| **Report lines** | Every line the report shows with a missing or incorrect value is corrected. |
| **PA lines** | **Site** = **PA** and **Warehouse** = **PA**, saved. |
| **Effective PAs** | Released POs show **PA** in Site and Warehouse. |
| **Report email** | Moved to **99 Reports**. |

> **NEED HELP?** Something missing in D365? Raise a D365 support ticket.
