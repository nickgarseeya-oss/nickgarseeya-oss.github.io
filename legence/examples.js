/* Recorded results. 100% synthetic data for a fictional company. */
window.EXAMPLES = [
 {
  "invoice": "CW-55120",
  "kind": "price_variance",
  "title": "Billed above the PO price",
  "supplier": "Cottonwood Chiller Works",
  "po": "PO-7702",
  "job": "26-114",
  "cost_code": "23-64-00",
  "total": 196000.0,
  "receipts": [
   "RCV-3290"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "200-ton air-cooled chiller",
    "unit": "ea",
    "po_qty": 1,
    "po_price": 186400.0,
    "change_order": null,
    "received_qty": 1,
    "inv_qty": 1,
    "inv_price": 193850.0,
    "inv_amount": 193850.0,
    "off": 3
   },
   {
    "line": 2,
    "item": "Vibration isolator set",
    "unit": "ea",
    "po_qty": 1,
    "po_price": 2150.0,
    "change_order": null,
    "received_qty": 1,
    "inv_qty": 1,
    "inv_price": 2150.0,
    "inv_amount": 2150.0,
    "off": -1
   }
  ],
  "ai": {
   "explanation": "The invoice CW-55120 is $7,450.00 over the purchase order because it bills the 200-ton air-cooled chiller at $193,850.00 while PO-7702 line 1 specifies a price of $186,400.00 for that item. Although RCV-3290 line 1 confirms the quantity was received correctly, there is no approved change order to cover this price difference.",
   "citations": [
    "PO-7702 line 1",
    "RCV-3290 line 1"
   ],
   "next_step": "Confirm with the project manager or buyer that a corrected invoice at the PO price is required before contacting the supplier.",
   "note_subject": "Invoice CW-55120 Discrepancy",
   "note_body": "Hello,\n\nWe are reviewing your invoice CW-55120 for the 200-ton air-cooled chiller and have identified a pricing discrepancy against our purchase order. Please provide a corrected invoice reflecting the unit price of $186,400.00 as stated in PO-7702 line 1, or submit a copy of an approved change order that authorizes the higher billed amount. We appreciate your prompt attention to this matter so we may proceed with processing.\n\nAccounts Payable\nPrairie Mechanical Services"
  },
  "withheld": [],
  "facts": [
   "CW-55120 line 1 (200-ton air-cooled chiller): billed at $193,850.00 each. PO-7702 line 1 has $186,400.00.",
   "The invoice is $7,450.00 over the PO. No approved change order covers the difference.",
   "RCV-3290 line 1 confirms quantity 1 was received, so quantity is not in question."
  ],
  "waiting_on": "Waiting for an accountant"
 },
 {
  "invoice": "NA-3346",
  "kind": "short_shipment",
  "title": "Billed for more than arrived",
  "supplier": "Ninnescah Air Systems",
  "po": "PO-7719",
  "job": "26-121",
  "cost_code": "23-74-13",
  "total": 57100.0,
  "receipts": [
   "RCV-3312"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "10-ton packaged rooftop unit",
    "unit": "ea",
    "po_qty": 4,
    "po_price": 14275.0,
    "change_order": null,
    "received_qty": 3,
    "inv_qty": 4,
    "inv_price": 14275.0,
    "inv_amount": 57100.0,
    "off": 2
   }
  ],
  "ai": null,
  "withheld": [
   "mentions unknown record NA-7346"
  ],
  "facts": [
   "NA-3346 line 1 (10-ton packaged rooftop unit): billed for 4. PO-7719 line 1 ordered 4.",
   "RCV-3312 line 1 shows 3 received, so 1 has not arrived.",
   "Billed but not received: $14,275.00. Unit price $14,275.00 agrees with the PO."
  ],
  "waiting_on": "Waiting for an accountant"
 },
 {
  "invoice": "BC-20418-R",
  "kind": "duplicate",
  "title": "Possible duplicate",
  "supplier": "Big Bend Copper Supply",
  "po": "PO-7731",
  "job": "26-114",
  "cost_code": "23-21-13",
  "total": 6612.0,
  "receipts": [
   "RCV-3301"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "2 in. Type L copper pipe",
    "unit": "ft",
    "po_qty": 400,
    "po_price": 14.85,
    "change_order": null,
    "received_qty": 400,
    "inv_qty": 400,
    "inv_price": 14.85,
    "inv_amount": 5940.0,
    "off": -1
   },
   {
    "line": 2,
    "item": "2 in. copper 90-degree elbow",
    "unit": "ea",
    "po_qty": 60,
    "po_price": 11.2,
    "change_order": null,
    "received_qty": 60,
    "inv_qty": 60,
    "inv_price": 11.2,
    "inv_amount": 672.0,
    "off": -1
   }
  ],
  "ai": {
   "explanation": "The system has flagged that invoice BC-20418-R dated 2026-12-14 duplicates the details of invoice BC-20418 dated 2026-12-04 for PO-7731 line 1. Additionally, receipt RCV-3301 line 1 confirms only one delivery was made against this purchase order rather than two. This discrepancy requires clarification regarding the duplicate invoice BC-20418-R.",
   "citations": [
    "BC-20418",
    "PO-7731 line 1",
    "RCV-3301 line 1"
   ],
   "next_step": "Confirm with the project manager or buyer that this note is appropriate before sending it to the supplier.",
   "note_subject": "Invoice BC-20418-R Discrepancy",
   "note_body": "Hello,\n\nWe are reviewing invoice BC-20418-R dated 2026-12-14 and have identified that it appears to be a duplicate of the original invoice BC-20418 dated 2026-12-04 for PO-7731 line 1. Our records show only one delivery against this purchase order as indicated by receipt RCV-3301 line 1, so we request confirmation that this is a second copy or an explanation of any differences. Please void this invoice if it is indeed a duplicate or provide details on what distinguishes it from the original.\n\nAccounts Payable\nPrairie Mechanical Services"
  },
  "withheld": [],
  "facts": [
   "Invoice BC-20418-R dated 2026-12-14 has the same PO, lines and total ($6,612.00) as invoice BC-20418 dated 2026-12-04, which is already in the queue.",
   "Receipt RCV-3301 shows one delivery against PO-7731, not two."
  ],
  "waiting_on": "Waiting for an accountant"
 },
 {
  "invoice": "SP-1192",
  "kind": "missing_po",
  "title": "No PO number",
  "supplier": "Sandhill Pipe & Hanger",
  "po": null,
  "job": "26-121",
  "cost_code": "23-05-29",
  "total": 2110.0,
  "receipts": [],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "Clevis hanger, 2 in.",
    "unit": "ea",
    "po_qty": null,
    "po_price": null,
    "change_order": null,
    "received_qty": null,
    "inv_qty": 250,
    "inv_price": 6.4,
    "inv_amount": 1600.0,
    "off": 1
   },
   {
    "line": 2,
    "item": "Beam clamp",
    "unit": "ea",
    "po_qty": null,
    "po_price": null,
    "change_order": null,
    "received_qty": null,
    "inv_qty": 40,
    "inv_price": 12.75,
    "inv_amount": 510.0,
    "off": 1
   }
  ],
  "ai": {
   "explanation": "The program checked invoice SP-1192 and found one problem on SP-1192 line 1 because it shows no PO number. Additionally, there is no receiving record to match this invoice to an order for job 26-121.",
   "citations": [
    "SP-1192 line 1"
   ],
   "next_step": "Confirm with the project manager or buyer that the requested PO number and ordering contact name are verified before sending the note.",
   "note_subject": "Missing PO Number on Invoice SP-1192",
   "note_body": "Hello,\n\nWe received your invoice SP-1192 for job 26-121, but it does not show a PO number or a matching receiving record. Please provide the PO number and the name of the person who placed the order so we can match this invoice to an existing order.\n\nAccounts Payable\nPrairie Mechanical Services"
  },
  "withheld": [],
  "facts": [
   "Invoice SP-1192 for $2,110.00 shows no PO number.",
   "It names job 26-121, but there is no PO or receiving record to match it to."
  ],
  "waiting_on": "Waiting for an accountant"
 },
 {
  "invoice": "SV-8821",
  "kind": "incomplete",
  "title": "Fields can’t be read",
  "supplier": "Switchgrass Valve & Fitting",
  "po": "PO-7744",
  "job": "26-114",
  "cost_code": "23-05-23",
  "total": null,
  "receipts": [
   "RCV-3315"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "6 in. gate valve",
    "unit": "ea",
    "po_qty": 6,
    "po_price": 642.0,
    "change_order": null,
    "received_qty": 6,
    "inv_qty": null,
    "inv_price": 642.0,
    "inv_amount": null,
    "off": 3
   }
  ],
  "ai": {
   "explanation": "The program identified that the quantity and amount on SV-8821 line 1 along with the invoice total are unreadable, preventing a comparison with PO-7744 line 1.",
   "citations": [
    "SV-8821 line 1",
    "PO-7744 line 1"
   ],
   "next_step": "Confirm with the project manager or receiving clerk that a corrected invoice is required before proceeding.",
   "note_subject": "Invoice SV-8821 - Missing Information Required",
   "note_body": "Hello,\n\nWe are reviewing Invoice SV-8821 dated 2026-12-10 for Purchase Order PO-7744. The quantity, amount, and total on line 1 of this invoice cannot be read, which prevents us from matching it to our records. Please provide a clean, complete copy that clearly shows these missing fields.\n\nAccounts Payable\nPrairie Mechanical Services"
  },
  "withheld": [],
  "facts": [
   "These fields on invoice SV-8821 cannot be read: line 1 quantity, line 1 amount, invoice total.",
   "Without them the invoice cannot be compared with the PO or the receipt."
  ],
  "waiting_on": "Waiting for an accountant"
 },
 {
  "invoice": "CC-0917",
  "kind": "bank_detail_change",
  "title": "Bank details changed",
  "supplier": "Chisholm Trail Controls",
  "po": "PO-7750",
  "job": "26-121",
  "cost_code": "23-09-00",
  "total": 8960.0,
  "receipts": [
   "RCV-3320"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "Rooftop unit DDC controller",
    "unit": "ea",
    "po_qty": 8,
    "po_price": 1120.0,
    "change_order": null,
    "received_qty": 8,
    "inv_qty": 8,
    "inv_price": 1120.0,
    "inv_amount": 8960.0,
    "off": -1
   }
  ],
  "ai": null,
  "withheld": [],
  "facts": [
   "The invoice asks for payment to an account that does not match the supplier record on file."
  ],
  "waiting_on": "On hold for the AP manager"
 },
 {
  "invoice": "SP-1188",
  "kind": "arithmetic_error",
  "title": "Line total is wrong",
  "supplier": "Sandhill Pipe & Hanger",
  "po": "PO-7735",
  "job": "26-114",
  "cost_code": "23-05-29",
  "total": 3825.0,
  "receipts": [
   "RCV-3304"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "Strut channel, 10 ft",
    "unit": "ea",
    "po_qty": 120,
    "po_price": 21.5,
    "change_order": null,
    "received_qty": 120,
    "inv_qty": 120,
    "inv_price": 21.5,
    "inv_amount": 2580.0,
    "off": -1
   },
   {
    "line": 2,
    "item": "3/8 in. threaded rod, 6 ft",
    "unit": "ea",
    "po_qty": 300,
    "po_price": 3.15,
    "change_order": null,
    "received_qty": 300,
    "inv_qty": 300,
    "inv_price": 3.15,
    "inv_amount": 1245.0,
    "off": 3
   }
  ],
  "ai": {
   "explanation": "The program identified an error on SP-1188 line 2 where the calculated amount is incorrect despite the unit price matching PO-7735 line 2 and the quantity matching RCV-3304 line 2. This discrepancy means the invoice total must be recalculated to reflect the correct multiplication for that specific line item.",
   "citations": [
    "SP-1188 line 2",
    "PO-7735 line 2",
    "RCV-3304 line 2"
   ],
   "next_step": "Confirm with the project manager or buyer that the corrected invoice aligns with the job requirements before proceeding.",
   "note_subject": "Invoice Correction Request - SP-1188",
   "note_body": "Hello,\n\nWe are writing regarding your invoice SP-1188 dated 2026-12-04, which we have received for PO-7735. Our records indicate that the amount listed on line 2 requires recalculation to match the agreed unit price and quantity. Please issue a corrected invoice with the updated line total and revised grand total at your earliest convenience.\n\nAccounts Payable\nPrairie Mechanical Services"
  },
  "withheld": [],
  "facts": [
   "SP-1188 line 2 (3/8 in. threaded rod, 6 ft): 300 at $3.15 is $945.00, but the invoice shows $1,245.00.",
   "Line 2 is overstated by $300.00. With that line corrected, the invoice total would be $3,525.00.",
   "The unit price agrees with PO-7735 line 2 and the quantity agrees with RCV-3304 line 2. Only the multiplication on the invoice is wrong."
  ],
  "waiting_on": "Waiting for an accountant"
 },
 {
  "invoice": "CC-0921",
  "kind": "retainage_missing",
  "title": "Retainage not withheld",
  "supplier": "Chisholm Trail Controls",
  "po": "PO-7709",
  "job": "26-114",
  "cost_code": "23-09-00",
  "total": 24000.0,
  "receipts": [
   "RCV-3318"
  ],
  "retainage_pct": 10,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "Controls installation, progress billing no. 2",
    "unit": "lump sum",
    "po_qty": 1,
    "po_price": 24000.0,
    "change_order": null,
    "received_qty": 1,
    "inv_qty": 1,
    "inv_price": 24000.0,
    "inv_amount": 24000.0,
    "off": -1
   }
  ],
  "ai": {
   "explanation": "The program identified that Invoice CC-0921 bills the full amount without the required retainage found on PO-7709 line 1 and RCV-3318 line 1, so the net amount should be reduced to $21,600.00.",
   "citations": [
    "PO-7709 line 1",
    "RCV-3318 line 1"
   ],
   "next_step": "Confirm with the project manager or buyer that the note accurately reflects the retainage requirement before using it.",
   "note_subject": "Invoice CC-0921 Correction Required",
   "note_body": "Hello,\n\nWe are reviewing Invoice CC-0921 for PO-7709 and have noted that it does not include the 10% retainage required by your purchase order. Please issue a corrected invoice reflecting the net amount of $21,600.00 as specified in our records. We appreciate your prompt attention to this matter.\n\nAccounts Payable\nPrairie Mechanical Services"
  },
  "withheld": [],
  "facts": [
   "PO-7709 requires 10% retainage. On $24,000.00 that is $2,400.00.",
   "Invoice CC-0921 bills the full $24,000.00 and shows no retainage. The net amount should be $21,600.00.",
   "Price and progress agree with PO-7709 line 1 and RCV-3318 line 1."
  ],
  "waiting_on": "Waiting for an accountant"
 },
 {
  "invoice": "BC-20418",
  "kind": "none",
  "title": "Matched",
  "supplier": "Big Bend Copper Supply",
  "po": "PO-7731",
  "job": "26-114",
  "cost_code": "23-21-13",
  "total": 6612.0,
  "receipts": [
   "RCV-3301"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "2 in. Type L copper pipe",
    "unit": "ft",
    "po_qty": 400,
    "po_price": 14.85,
    "change_order": null,
    "received_qty": 400,
    "inv_qty": 400,
    "inv_price": 14.85,
    "inv_amount": 5940.0,
    "off": -1
   },
   {
    "line": 2,
    "item": "2 in. copper 90-degree elbow",
    "unit": "ea",
    "po_qty": 60,
    "po_price": 11.2,
    "change_order": null,
    "received_qty": 60,
    "inv_qty": 60,
    "inv_price": 11.2,
    "inv_amount": 672.0,
    "off": -1
   }
  ],
  "ai": null,
  "withheld": [],
  "facts": [],
  "waiting_on": "Waiting for accountant approval"
 },
 {
  "invoice": "SV-8807",
  "kind": "none",
  "title": "Matched",
  "supplier": "Switchgrass Valve & Fitting",
  "po": "PO-7738",
  "job": "26-114",
  "cost_code": "23-05-23",
  "total": 4011.0,
  "receipts": [
   "RCV-3307"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "4 in. butterfly valve",
    "unit": "ea",
    "po_qty": 12,
    "po_price": 218.0,
    "change_order": null,
    "received_qty": 12,
    "inv_qty": 12,
    "inv_price": 218.0,
    "inv_amount": 2616.0,
    "off": -1
   },
   {
    "line": 2,
    "item": "2 in. bronze ball valve",
    "unit": "ea",
    "po_qty": 30,
    "po_price": 46.5,
    "change_order": null,
    "received_qty": 30,
    "inv_qty": 30,
    "inv_price": 46.5,
    "inv_amount": 1395.0,
    "off": -1
   }
  ],
  "ai": null,
  "withheld": [],
  "facts": [],
  "waiting_on": "Waiting for accountant approval"
 },
 {
  "invoice": "CC-0902",
  "kind": "none",
  "title": "Matched",
  "supplier": "Chisholm Trail Controls",
  "po": "PO-7741",
  "job": "26-114",
  "cost_code": "23-09-00",
  "total": 5870.0,
  "receipts": [
   "RCV-3309"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "Duct temperature sensor",
    "unit": "ea",
    "po_qty": 40,
    "po_price": 68.0,
    "change_order": null,
    "received_qty": 40,
    "inv_qty": 40,
    "inv_price": 68.0,
    "inv_amount": 2720.0,
    "off": -1
   },
   {
    "line": 2,
    "item": "Control valve actuator",
    "unit": "ea",
    "po_qty": 10,
    "po_price": 315.0,
    "change_order": null,
    "received_qty": 10,
    "inv_qty": 10,
    "inv_price": 315.0,
    "inv_amount": 3150.0,
    "off": -1
   }
  ],
  "ai": null,
  "withheld": [],
  "facts": [],
  "waiting_on": "Waiting for accountant approval"
 },
 {
  "invoice": "NA-3339",
  "kind": "none",
  "title": "Matched",
  "supplier": "Ninnescah Air Systems",
  "po": "PO-7726",
  "job": "26-121",
  "cost_code": "23-34-00",
  "total": 11340.0,
  "receipts": [
   "RCV-3311"
  ],
  "retainage_pct": 0,
  "retainage_withheld": 0,
  "lines": [
   {
    "line": 1,
    "item": "Rooftop exhaust fan",
    "unit": "ea",
    "po_qty": 6,
    "po_price": 1890.0,
    "change_order": "CO-03",
    "received_qty": 6,
    "inv_qty": 6,
    "inv_price": 1890.0,
    "inv_amount": 11340.0,
    "off": -1
   }
  ],
  "ai": null,
  "withheld": [],
  "facts": [],
  "waiting_on": "Waiting for accountant approval"
 }
];
