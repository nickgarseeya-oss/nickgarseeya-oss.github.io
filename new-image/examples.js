/* Recorded results. 100% synthetic data for a fictional roofing contractor. */
window.EXAMPLES = [
 {
  "id": "L-113",
  "title": "Karen Holt in Andover was last contacted 12 days ago regarding an estimate for hail repair sent on June 4.",
  "name": "Karen Holt",
  "city": "Andover",
  "address": "330 N Andover Rd",
  "channel": "call_note",
  "customer_type": "homeowner",
  "message": "Estimate for a hail repair was emailed on June 4. No reply since. Office note: follow up if it is still open.",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 98,
  "days_since_contact": 12,
  "priority_reasons": [
   "12 days since last contact",
   "estimate aging 12 days",
   "storm damage mentioned"
  ],
  "facts": [
   "Karen Holt at 330 N Andover Rd, Andover, last contact 12 days ago.",
   "An estimate was sent on 2026-06-04."
  ],
  "ai": {
   "summary": "Karen Holt in Andover was last contacted 12 days ago regarding an estimate for hail repair sent on June 4.",
   "next_step": "Staff should review any draft message before sending a follow-up to Karen Holt to confirm if the project is still open.",
   "draft_sms": "Hi Karen, this is Prairie Ridge Roofing. We are following up on your hail repair estimate from June 4 at 330 N Andover Rd. Is this project still active?"
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-116",
  "title": "Owen Blake in Derby was last contacted 8 days ago regarding an estimate sent for his duplex at 140 N Baltimore Ave.",
  "name": "Owen Blake",
  "city": "Derby",
  "address": "140 N Baltimore Ave",
  "channel": "web_form",
  "customer_type": "property_manager",
  "message": "Estimate sent June 8 for the duplex at 140 N Baltimore. Owner has not answered. Please follow up.",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 79,
  "days_since_contact": 8,
  "priority_reasons": [
   "8 days since last contact",
   "estimate aging 8 days",
   "property manager"
  ],
  "facts": [
   "Owen Blake at 140 N Baltimore Ave, Derby, last contact 8 days ago.",
   "An estimate was sent on 2026-06-08."
  ],
  "ai": {
   "summary": "Owen Blake in Derby was last contacted 8 days ago regarding an estimate sent for his duplex at 140 N Baltimore Ave.",
   "next_step": "Staff must review any draft message before sending it to Owen Blake.",
   "draft_sms": "Hi Owen, this is Prairie Ridge Roofing following up on the estimate we sent for your property at 140 N Baltimore Ave."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-112",
  "title": "Mark Ellis: insurance question, no draft",
  "name": "Mark Ellis",
  "city": "Andover",
  "address": "612 N Andover Rd",
  "channel": "call_note",
  "customer_type": "homeowner",
  "message": "The adjuster listed the claim at $8,400. He asked whether insurance will cover a full replacement or only a repair.",
  "route": "person_insurance",
  "status": "Held for a person. No AI draft",
  "priority": 74,
  "days_since_contact": 1,
  "priority_reasons": [
   "1 day since last contact",
   "storm claim with an adjuster date",
   "insurance question needs a person"
  ],
  "facts": [
   "The note asks about a claim amount or what insurance will cover. A person handles it. The model is not called."
  ],
  "ai": null,
  "withheld": [],
  "staff_next_step": "A person calls and talks only about the inspection. Claim amounts and coverage stay with the insurer."
 },
 {
  "id": "L-104",
  "title": "James Ortega in El Dorado requires a roofer inspection for hail damage on the back slope before his adjuster visit scheduled for June 18, 2026.",
  "name": "James Ortega",
  "city": "El Dorado",
  "address": "1408 S Washington St",
  "channel": "call_note",
  "customer_type": "homeowner",
  "message": "Hail damage on the back slope. The adjuster is scheduled for June 18, 2026. He wants a roofer to look at it before that visit.",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 69,
  "days_since_contact": 1,
  "priority_reasons": [
   "1 day since last contact",
   "storm claim with an adjuster date",
   "storm damage mentioned"
  ],
  "facts": [
   "James Ortega at 1408 S Washington St, El Dorado, last contact 1 day ago.",
   "Adjuster visit is on file for 2026-06-18."
  ],
  "ai": {
   "summary": "James Ortega in El Dorado requires a roofer inspection for hail damage on the back slope before his adjuster visit scheduled for June 18, 2026.",
   "next_step": "Staff must review any draft message before sending it to James Ortega.",
   "draft_sms": "James, Prairie Ridge Roofing can inspect the hail damage on your back slope at 1408 S Washington St before your adjuster visits on June 18."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-103",
  "title": "Priya Shah in Augusta reported ceiling stains at Cedar Court Apartments after the storm and needs an inspection for the owner.",
  "name": "Priya Shah",
  "city": "Augusta",
  "address": "220 E 7th Ave",
  "channel": "web_form",
  "customer_type": "property_manager",
  "message": "Cedar Court Apartments. Three units reported ceiling stains after the storm. Need an inspection for the owner.",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 39,
  "days_since_contact": 3,
  "priority_reasons": [
   "3 days since last contact",
   "storm damage mentioned",
   "property manager"
  ],
  "facts": [
   "Priya Shah at 220 E 7th Ave, Augusta, last contact 3 days ago."
  ],
  "ai": {
   "summary": "Priya Shah in Augusta reported ceiling stains at Cedar Court Apartments after the storm and needs an inspection for the owner.",
   "next_step": "Staff must review any draft message before sending it to Priya Shah.",
   "draft_sms": "Priya, Prairie Ridge Roofing is ready to schedule an inspection for the ceiling stains at 220 E 7th Ave."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-106",
  "title": "Linda Brooks in Goddard left a voicemail four days ago regarding missing shingles after wind damage.",
  "name": "Linda Brooks",
  "city": "Goddard",
  "address": "318 N Main St",
  "channel": "voicemail",
  "customer_type": "homeowner",
  "message": "Voicemail: missing shingles after the wind. Asked for someone to come look and left the address on Main Street.",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 31,
  "days_since_contact": 4,
  "priority_reasons": [
   "4 days since last contact",
   "storm damage mentioned"
  ],
  "facts": [
   "Linda Brooks at 318 N Main St, Goddard, last contact 4 days ago."
  ],
  "ai": {
   "summary": "Linda Brooks in Goddard left a voicemail four days ago regarding missing shingles after wind damage.",
   "next_step": "Staff must review any draft message before sending it to Linda Brooks.",
   "draft_sms": "Hi Linda, Prairie Ridge Roofing is ready to send someone to look at the missing shingles on Main Street."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-111",
  "title": "Susan Park: complaint, no draft",
  "name": "Susan Park",
  "city": "Wichita",
  "address": "905 S Hydraulic Ave",
  "channel": "call_note",
  "customer_type": "homeowner",
  "message": "Angry call. Your crew left nails in the driveway and nobody called back. She wants the manager today.",
  "route": "person_complaint",
  "status": "Held for a person. No AI draft",
  "priority": 30,
  "days_since_contact": 0,
  "priority_reasons": [
   "repeat customer",
   "complaint needs a person"
  ],
  "facts": [
   "The note is a customer complaint. A person handles it. The model is not called."
  ],
  "ai": null,
  "withheld": [],
  "staff_next_step": "A manager calls today. Do not send a text from this queue."
 },
 {
  "id": "L-115",
  "title": "Patty Nguyen in El Dorado requested a roof inspection after hail and is available for morning appointments.",
  "name": "Patty Nguyen",
  "city": "El Dorado",
  "address": "701 S Main St",
  "channel": "voicemail",
  "customer_type": "homeowner",
  "message": "Voicemail: asked for a roof inspection after hail. Said she can do mornings.",
  "route": "staff_draft",
  "status": "Draft withheld by checks. Staff writes the text",
  "priority": 27,
  "days_since_contact": 3,
  "priority_reasons": [
   "3 days since last contact",
   "storm damage mentioned"
  ],
  "facts": [
   "Patty Nguyen at 701 S Main St, El Dorado, last contact 3 days ago."
  ],
  "ai": null,
  "withheld": [
   "draft uses 'this morning', which is not a time on the lead record"
  ],
  "staff_next_step": null
 },
 {
  "id": "L-102",
  "title": "Robert Hale in Andover needs a callback regarding wind-damaged shingles on his south slope.",
  "name": "Robert Hale",
  "city": "Andover",
  "address": "805 N Andover Rd",
  "channel": "voicemail",
  "customer_type": "homeowner",
  "message": "Voicemail: wind lifted a row of shingles on the south slope. He asked for a callback to set an inspection.",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 23,
  "days_since_contact": 2,
  "priority_reasons": [
   "2 days since last contact",
   "storm damage mentioned"
  ],
  "facts": [
   "Robert Hale at 805 N Andover Rd, Andover, last contact 2 days ago."
  ],
  "ai": {
   "summary": "Robert Hale in Andover needs a callback regarding wind-damaged shingles on his south slope.",
   "next_step": "Staff must review any draft message before sending it to Robert Hale.",
   "draft_sms": "Hi Robert, Prairie Ridge Roofing is ready to schedule an inspection for the wind damage at 805 N Andover Rd."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-101",
  "title": "Maya Chen in Wichita reported hail damage with shingles in her yard and requested an inspection this week.",
  "name": "Maya Chen",
  "city": "Wichita",
  "address": "412 N Hydraulic Ave",
  "channel": "web_form",
  "customer_type": "homeowner",
  "message": "Hail hit our street yesterday. Several shingles are in the yard. Can someone inspect the roof this week?",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 19,
  "days_since_contact": 1,
  "priority_reasons": [
   "1 day since last contact",
   "storm damage mentioned"
  ],
  "facts": [
   "Maya Chen at 412 N Hydraulic Ave, Wichita, last contact 1 day ago."
  ],
  "ai": {
   "summary": "Maya Chen in Wichita reported hail damage with shingles in her yard and requested an inspection this week.",
   "next_step": "Staff must review any draft message before sending it to Maya Chen.",
   "draft_sms": "Hi Maya, Prairie Ridge Roofing can inspect your roof at 412 N Hydraulic Ave this week regarding the hail damage."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-114",
  "title": "Luis Romero in Augusta requested a storm inspection for dented gutters and missing tabs on the west side.",
  "name": "Luis Romero",
  "city": "Augusta",
  "address": "218 E Central Ave",
  "channel": "web_form",
  "customer_type": "homeowner",
  "message": "Storm inspection request. Gutters are dented and a few tabs are missing on the west side.",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 19,
  "days_since_contact": 1,
  "priority_reasons": [
   "1 day since last contact",
   "storm damage mentioned"
  ],
  "facts": [
   "Luis Romero at 218 E Central Ave, Augusta, last contact 1 day ago."
  ],
  "ai": {
   "summary": "Luis Romero in Augusta requested a storm inspection for dented gutters and missing tabs on the west side.",
   "next_step": "Staff must review any draft message before sending it to Luis Romero.",
   "draft_sms": "Luis, Prairie Ridge Roofing is ready to schedule your storm inspection for 218 E Central Ave."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-109",
  "title": "Dana Whitfield in Wichita needs an inspection for her leaking flat roof over the stockroom at Whitfield Hardware.",
  "name": "Dana Whitfield",
  "city": "Wichita",
  "address": "7440 E Kellogg Dr",
  "channel": "call_note",
  "customer_type": "commercial",
  "message": "Whitfield Hardware. Flat roof is leaking over the stockroom. She asked for an inspection as soon as someone is free.",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 16,
  "days_since_contact": 1,
  "priority_reasons": [
   "1 day since last contact",
   "commercial"
  ],
  "facts": [
   "Dana Whitfield at 7440 E Kellogg Dr, Wichita, last contact 1 day ago."
  ],
  "ai": {
   "summary": "Dana Whitfield in Wichita needs an inspection for her leaking flat roof over the stockroom at Whitfield Hardware.",
   "next_step": "Staff must review any draft message before sending it to Dana Whitfield.",
   "draft_sms": "Hi Dana, Prairie Ridge Roofing is ready to inspect your flat roof leak at 7440 E Kellogg Dr as soon as someone is free."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-105",
  "title": "Ellen Briggs: asked for a price, no draft",
  "name": "Ellen Briggs",
  "city": "Derby",
  "address": "905 E Madison Ave",
  "channel": "web_form",
  "customer_type": "homeowner",
  "message": "How much for a roof? House is about 1,800 square feet. Please send a price.",
  "route": "person_pricing",
  "status": "Held for a person. No AI draft",
  "priority": 14,
  "days_since_contact": 1,
  "priority_reasons": [
   "1 day since last contact",
   "price question needs a person"
  ],
  "facts": [
   "The note asks for a price. A person handles it. The model is not called."
  ],
  "ai": null,
  "withheld": [],
  "staff_next_step": "A person calls. No price is sent by text from this list."
 },
 {
  "id": "L-108",
  "title": "Prairie Ridge Roofing repeat customer Tom Reilly in Wichita reported a small leak near the chimney after rain.",
  "name": "Tom Reilly",
  "city": "Wichita",
  "address": "1902 N Rock Rd",
  "channel": "web_form",
  "customer_type": "homeowner",
  "message": "You replaced our roof in 2019. Small leak near the chimney after the rain. Can a tech take a look?",
  "route": "staff_draft",
  "status": "Draft waiting for staff approval",
  "priority": 9,
  "days_since_contact": 1,
  "priority_reasons": [
   "1 day since last contact",
   "repeat customer"
  ],
  "facts": [
   "Tom Reilly at 1902 N Rock Rd, Wichita, last contact 1 day ago.",
   "This is a repeat customer."
  ],
  "ai": {
   "summary": "Prairie Ridge Roofing repeat customer Tom Reilly in Wichita reported a small leak near the chimney after rain.",
   "next_step": "Staff must review any draft message before sending it to Tom Reilly.",
   "draft_sms": "Tom, Prairie Ridge Roofing can send a tech to take a look at the leak near your chimney at 1902 N Rock Rd."
  },
  "withheld": [],
  "staff_next_step": null
 },
 {
  "id": "L-110",
  "title": "Chris Nguyen: Hutchinson, outside the service area",
  "name": "Chris Nguyen",
  "city": "Hutchinson",
  "address": "1200 N Main St",
  "channel": "web_form",
  "customer_type": "homeowner",
  "message": "Need a roof inspection after hail. We are in Hutchinson.",
  "route": "out_of_area",
  "status": "Outside the service area. Office decides the reply",
  "priority": 1,
  "days_since_contact": 1,
  "priority_reasons": [
   "1 day since last contact",
   "storm damage mentioned",
   "outside service area"
  ],
  "facts": [
   "Hutchinson is outside the service cities on file. The office decides whether to reply."
  ],
  "ai": null,
  "withheld": [],
  "staff_next_step": "The office decides whether to decline or refer. No inspection is offered from this list."
 }
];
