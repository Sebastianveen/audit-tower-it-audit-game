DATA("more", {
 "labs": [
  {
   "id": "l1a",
   "d": "d1",
   "t": "Pick what to audit first",
   "e": "1A3",
   "b": "You have time for only two audits next quarter. Tap the two areas that should come first.",
   "h": [
    "Area",
    "Business impact",
    "Last audit",
    "Recent events"
   ],
   "r": [
    {
     "c": [
      "Staff canteen system",
      "Low",
      "5 years ago",
      "None"
     ],
     "x": 0,
     "w": "Old audit date, but little harm is possible."
    },
    {
     "c": [
      "Online payments",
      "Very high",
      "3 years ago",
      "Two outages, new software"
     ],
     "x": 1,
     "w": "High impact, big change, recent trouble and an old audit."
    },
    {
     "c": [
      "Meeting room booking",
      "Low",
      "Never",
      "None"
     ],
     "x": 0,
     "w": "Never audited does not mean high risk."
    },
    {
     "c": [
      "Customer data platform",
      "Very high",
      "Never",
      "Moved to the cloud this year"
     ],
     "x": 1,
     "w": "High impact, never audited and a major change."
    },
    {
     "c": [
      "Payroll",
      "High",
      "8 months ago",
      "No findings"
     ],
     "x": 0,
     "w": "Important, but checked recently with a clean result."
    },
    {
     "c": [
      "Company website text",
      "Low",
      "2 years ago",
      "New colours"
     ],
     "x": 0,
     "w": "A cosmetic change adds little risk."
    }
   ],
   "q": {
    "q": "The finance director asks you to audit the canteen system first, because he dislikes it. What is your BEST answer?",
    "o": [
     "Explain the risk ranking and take the request to the audit committee if he insists",
     "Start with the canteen system to keep a good relationship with him",
     "Refuse to discuss the plan, because audit is independent",
     "Add the canteen system and drop the payments audit"
    ],
    "a": 0,
    "x": [
     "The plan follows risk, and a disagreement goes to the body that approved it.",
     "A personal wish does not change risk.",
     "Independence does not mean silence. Input is welcome.",
     "This leaves the greatest risk untested."
    ]
   },
   "f": [
    "Two of the most critical systems have not been audited since major changes.",
    "The audit charter requires a risk-based plan, reviewed each year.",
    "The plan is copied from last year and does not use change or incident data.",
    "Serious control failures in payments or customer data may stay unseen.",
    "Update the risk ranking every quarter, using changes and incidents, and have the audit committee approve the plan."
   ]
  },
  {
   "id": "l1b",
   "d": "d1",
   "t": "Is this evidence good enough?",
   "e": "1B3",
   "b": "You must prove that managers reviewed user access in March. Tap the items that are NOT strong enough on their own.",
   "h": [
    "Evidence",
    "Source",
    "Form"
   ],
   "r": [
    {
     "c": [
      "'Yes, we do it every month'",
      "Manager interview",
      "Spoken"
     ],
     "x": 1,
     "w": "A statement needs support."
    },
    {
     "c": [
      "System log of reviews with dates",
      "You exported it yourself",
      "Record"
     ],
     "x": 0,
     "w": "You got it directly from the source."
    },
    {
     "c": [
      "Screenshot with no date or name",
      "Sent by the manager",
      "Picture"
     ],
     "x": 1,
     "w": "You cannot tell when, where or by whom it was made."
    },
    {
     "c": [
      "Signed list with 6 removals marked",
      "Document archive",
      "Document"
     ],
     "x": 0,
     "w": "Signed, and it shows real decisions."
    },
    {
     "c": [
      "Policy that says 'review monthly'",
      "Intranet",
      "Document"
     ],
     "x": 1,
     "w": "It shows what should happen, not what happened."
    },
    {
     "c": [
      "Your own test: the 6 accounts are gone",
      "Reperformance",
      "Test result"
     ],
     "x": 0,
     "w": "You checked the result yourself."
    }
   ],
   "q": {
    "q": "Which item is the MOST reliable?",
    "o": [
     "The test you did yourself",
     "The signed list from the archive",
     "The manager's statement",
     "The written policy"
    ],
    "a": 0,
    "x": [
     "Evidence you create directly is the strongest.",
     "Good, but someone else prepared it.",
     "Spoken statements are the weakest.",
     "A policy proves intent only."
    ]
   },
   "f": [
    "There is one reliable record of an access review in March. For the monthly claim, there is only a statement and an undated picture.",
    "The access policy requires a monthly review by the manager.",
    "Managers are not asked to keep proof, and nobody checks.",
    "People may keep access they no longer need.",
    "Record each review in one place, and send a reminder when a review is missing."
   ]
  },
  {
   "id": "l1c",
   "d": "d1",
   "t": "Test a sample of changes",
   "e": "1B2",
   "b": "Policy: every change needs approval BEFORE release, and the tester must not be the developer. Tap the changes that break the rules.",
   "h": [
    "Change",
    "Developer",
    "Tester",
    "Approved",
    "Released"
   ],
   "r": [
    {
     "c": [
      "C-101",
      "Marco",
      "Elena",
      "3 May",
      "4 May"
     ],
     "x": 0,
     "w": "All in order."
    },
    {
     "c": [
      "C-108",
      "Sofia",
      "Sofia",
      "6 May",
      "7 May"
     ],
     "x": 1,
     "w": "The developer tested her own work."
    },
    {
     "c": [
      "C-115",
      "Marco",
      "Kenji",
      "9 May",
      "9 May"
     ],
     "x": 0,
     "w": "The record shows approval two hours before release."
    },
    {
     "c": [
      "C-122",
      "Kenji",
      "Elena",
      "14 May",
      "12 May"
     ],
     "x": 1,
     "w": "Released two days before approval."
    },
    {
     "c": [
      "C-131",
      "Elena",
      "Marco",
      "(empty)",
      "18 May"
     ],
     "x": 1,
     "w": "No approval at all."
    },
    {
     "c": [
      "C-140",
      "Sofia",
      "Kenji",
      "20 May",
      "23 May"
     ],
     "x": 0,
     "w": "All in order."
    },
    {
     "c": [
      "C-152",
      "Kenji",
      "Marco",
      "27 May",
      "30 May"
     ],
     "x": 0,
     "w": "All in order."
    }
   ],
   "q": {
    "q": "Three of seven changes failed. The team expected none. What should you do FIRST?",
    "o": [
     "Find out why they failed and consider a larger sample",
     "Report that all changes in the company are unsafe",
     "Replace the three items with changes that passed",
     "Close the test, because most of the changes passed"
    ],
    "a": 0,
    "x": [
     "You need the cause and the size of the problem.",
     "A small sample does not prove this.",
     "This hides the result.",
     "The failure rate is far above what was expected."
    ]
   },
   "f": [
    "3 of 7 tested changes had no prior approval or were tested by their developer.",
    "The change policy requires approval before release and separate testing.",
    "The tool allows a release without an approval.",
    "Faulty or harmful code could reach production.",
    "Set the tool to block releases without approval and to refuse the developer as tester. Review all changes since January."
   ]
  },
  {
   "id": "l1d",
   "d": "d1",
   "t": "Find the payments that smell wrong",
   "e": "1B4",
   "b": "You run a data analysis on supplier payments. Second approval is needed from 10,000. Tap the ones to investigate.",
   "h": [
    "Payment",
    "Supplier",
    "Amount",
    "Day"
   ],
   "r": [
    {
     "c": [
      "P-01",
      "Office Paper Co",
      "1,240",
      "Tuesday"
     ],
     "x": 0,
     "w": "Normal."
    },
    {
     "c": [
      "P-02",
      "Bluwharf Ltd",
      "9,990",
      "Friday"
     ],
     "x": 1,
     "w": "Just under the approval limit."
    },
    {
     "c": [
      "P-03",
      "Bluwharf Ltd",
      "9,985",
      "Friday"
     ],
     "x": 1,
     "w": "Same supplier, same day, just under the limit. It may be one payment split in two."
    },
    {
     "c": [
      "P-04",
      "Dunmarsh Power",
      "14,300",
      "Monday"
     ],
     "x": 0,
     "w": "Large, but approved and expected."
    },
    {
     "c": [
      "P-05",
      "K. Moreau (employee's address)",
      "4,000",
      "Sunday"
     ],
     "x": 1,
     "w": "The address matches an employee, and it was paid on a Sunday."
    },
    {
     "c": [
      "P-06",
      "Office Paper Co",
      "1,240",
      "Wednesday"
     ],
     "x": 1,
     "w": "Same supplier and amount one day later. Possible duplicate."
    },
    {
     "c": [
      "P-07",
      "Brushmoor Cleaning",
      "3,115",
      "Thursday"
     ],
     "x": 0,
     "w": "Normal."
    }
   ],
   "q": {
    "q": "What should you do with the two payments of 9,990 and 9,985?",
    "o": [
     "Get the invoices and orders, and check if one purchase was split",
     "Tell the supplier that it is suspected of fraud",
     "Report fraud to the board on the same day",
     "Ignore them, because both are below the limit"
    ],
    "a": 0,
    "x": [
     "Red flags are leads. Evidence comes next.",
     "This warns the person and may be unfair.",
     "There is no proof yet.",
     "Being just below the limit is the warning sign."
    ]
   },
   "f": [
    "Two payments to one supplier on one day avoided the second approval.",
    "Payments from 10,000 need a second approval. Splitting is forbidden.",
    "The system checks single payments, not totals by supplier and day.",
    "Large payments can be made by one person.",
    "Add a check on daily totals per supplier, and review the last 12 months for the same pattern."
   ]
  },
  {
   "id": "l2a",
   "d": "d2",
   "t": "Who can do too much?",
   "e": "2A2",
   "b": "You receive the access list of the finance system. Tap the people whose duties clash.",
   "h": [
    "Person",
    "Can do 1",
    "Can do 2"
   ],
   "r": [
    {
     "c": [
      "Elena",
      "View reports",
      "Export reports"
     ],
     "x": 0,
     "w": "Read access only."
    },
    {
     "c": [
      "Marco",
      "Create supplier",
      "Approve payment"
     ],
     "x": 1,
     "w": "He could create a false supplier and pay it."
    },
    {
     "c": [
      "Sofia",
      "Enter invoice",
      "View supplier"
     ],
     "x": 0,
     "w": "No clash."
    },
    {
     "c": [
      "Kenji",
      "Write program code",
      "Release to production"
     ],
     "x": 1,
     "w": "He could put untested or harmful code live."
    },
    {
     "c": [
      "Daniel",
      "Approve payment",
      "View reports"
     ],
     "x": 0,
     "w": "No clash."
    },
    {
     "c": [
      "Amara",
      "Give user access",
      "Enter payments"
     ],
     "x": 1,
     "w": "She could give herself more rights and use them."
    },
    {
     "c": [
      "Lucas",
      "Run backups",
      "Read job log"
     ],
     "x": 0,
     "w": "Normal operator duties."
    }
   ],
   "q": {
    "q": "The team is too small to split Marco's duties this year. What is the BEST recommendation?",
    "o": [
     "A manager outside the process reviews all new suppliers and payments",
     "Marco signs a statement that he will act honestly",
     "Marco changes his password each week",
     "The system is replaced with a larger one"
    ],
    "a": 0,
    "x": [
     "An independent review can detect misuse.",
     "A promise is not a control.",
     "This protects against others.",
     "This is costly and does not solve it now."
    ]
   },
   "f": [
    "Three employees hold rights that let them start and finish a sensitive action alone.",
    "The policy requires separate people for creating, approving and releasing.",
    "Access was added over time and never compared with a list of clashes.",
    "Fraud or mistakes could stay hidden.",
    "Remove one of the two rights in each case, or add an independent review, and run a clash check every quarter."
   ]
  },
  {
   "id": "l2b",
   "d": "d2",
   "t": "Read the risk register",
   "e": "2A5",
   "b": "Good entries have an owner, a treatment and a date. Tap the entries with a problem.",
   "h": [
    "Risk",
    "Level",
    "Owner",
    "Treatment"
   ],
   "r": [
    {
     "c": [
      "Old payment server fails",
      "High",
      "Head of operations",
      "Replace by June"
     ],
     "x": 0,
     "w": "Owner, action and date are clear."
    },
    {
     "c": [
      "Customer data leak",
      "High",
      "IT department",
      "Reduce"
     ],
     "x": 1,
     "w": "'IT department' is not a person, and 'reduce' is not an action."
    },
    {
     "c": [
      "Supplier goes out of business",
      "High",
      "Purchasing manager",
      "Accepted by a junior buyer"
     ],
     "x": 1,
     "w": "A high risk was accepted by someone without the authority."
    },
    {
     "c": [
      "Office flood",
      "Low",
      "Facilities manager",
      "Accepted, review in January"
     ],
     "x": 0,
     "w": "Low risk, accepted by the owner, with a review date."
    },
    {
     "c": [
      "Unsupported database",
      "High",
      "(empty)",
      "Review later"
     ],
     "x": 1,
     "w": "No owner and no date."
    },
    {
     "c": [
      "Phishing",
      "Medium",
      "Security manager",
      "Monthly tests, target 5%"
     ],
     "x": 0,
     "w": "Clear owner and measure."
    }
   ],
   "q": {
    "q": "Who should accept a high risk to customer data?",
    "o": [
     "A senior business leader with that authority",
     "The security analyst who found it",
     "The internal auditor",
     "The supplier of the software"
    ],
    "a": 0,
    "x": [
     "Acceptance belongs to those who own the result.",
     "Analysts advise.",
     "This would end the auditor's independence.",
     "A supplier cannot accept your risk."
    ]
   },
   "f": [
    "3 of 6 high or medium risks have no real owner, action or proper acceptance.",
    "The risk policy requires a named owner, a dated action, and acceptance by a director for high risks.",
    "The register is filled in once a year, and nobody checks its quality.",
    "High risks may stay open while leaders believe they are managed.",
    "Name owners, add dates, and have the risk committee review high risks each quarter."
   ]
  },
  {
   "id": "l2c",
   "d": "d2",
   "t": "Check a supplier contract",
   "e": "2B2",
   "b": "A cloud supplier will hold customer data. Tap the clauses that should worry you.",
   "h": [
    "Topic",
    "What the contract says"
   ],
   "r": [
    {
     "c": [
      "Service level",
      "99.9% per month, measured by both sides"
     ],
     "x": 0,
     "w": "It can be measured."
    },
    {
     "c": [
      "Audit",
      "'The client trusts the supplier's own controls'"
     ],
     "x": 1,
     "w": "There is no right to audit and no independent report."
    },
    {
     "c": [
      "Subcontractors",
      "Must be approved and meet the same terms"
     ],
     "x": 0,
     "w": "Good protection."
    },
    {
     "c": [
      "Incidents",
      "'Will inform the client when convenient'"
     ],
     "x": 1,
     "w": "There must be a fixed time, because the law may set a deadline."
    },
    {
     "c": [
      "End of contract",
      "Nothing is written"
     ],
     "x": 1,
     "w": "No return of data, no deletion, no help to move."
    },
    {
     "c": [
      "Data location",
      "Two named countries only"
     ],
     "x": 0,
     "w": "Clear and can be checked."
    },
    {
     "c": [
      "Penalty",
      "'To be discussed after an outage'"
     ],
     "x": 1,
     "w": "Without agreed terms there is little pressure to perform."
    }
   ],
   "q": {
    "q": "The contract is already signed. What should the IS auditor recommend FIRST?",
    "o": [
     "Assess the risk and agree an amendment for the most serious gaps",
     "End the contract today and bring the service back",
     "Wait for the renewal in three years",
     "Accept the terms, since they are signed"
    ],
    "a": 0,
    "x": [
     "Terms can be changed by agreement. Start with the greatest risk.",
     "This may cause more harm than the gaps.",
     "The risk stays open for too long.",
     "Signed does not mean safe."
    ]
   },
   "f": [
    "The contract has no right to audit, no deadline for incident notice and no exit terms.",
    "The sourcing policy requires all three when customer data is involved.",
    "Legal and security did not review the contract before it was signed.",
    "The organisation could miss legal deadlines, or lose access to its data.",
    "Agree an amendment, and make legal and security review a required step."
   ]
  },
  {
   "id": "l2d",
   "d": "d2",
   "t": "Classify the data",
   "e": "2A7",
   "b": "Rule: Public, Internal, Confidential. Personal, health and payment data must be Confidential. Tap the wrong labels.",
   "h": [
    "Data",
    "Label",
    "Stored in"
   ],
   "r": [
    {
     "c": [
      "Press release from last year",
      "Public",
      "Website"
     ],
     "x": 0,
     "w": "Already published."
    },
    {
     "c": [
      "Staff medical notes",
      "Internal",
      "HR shared folder"
     ],
     "x": 1,
     "w": "Health data must be Confidential."
    },
    {
     "c": [
      "Office map for visitors",
      "Public",
      "Reception"
     ],
     "x": 0,
     "w": "Meant for visitors."
    },
    {
     "c": [
      "Customer card numbers",
      "Internal",
      "Sales spreadsheet"
     ],
     "x": 1,
     "w": "Payment data, with the wrong label in the wrong place."
    },
    {
     "c": [
      "Canteen menu",
      "Internal",
      "Intranet"
     ],
     "x": 0,
     "w": "Higher than needed, but harmless."
    },
    {
     "c": [
      "Merger plan",
      "(none)",
      "Email"
     ],
     "x": 1,
     "w": "Very sensitive, with no label at all."
    },
    {
     "c": [
      "Source code of the bank app",
      "Confidential",
      "Restricted store"
     ],
     "x": 0,
     "w": "Correct."
    }
   ],
   "q": {
    "q": "Who should decide the label of the staff medical notes?",
    "o": [
     "The data owner in HR",
     "The database administrator",
     "The employee who saved the file",
     "The internal auditor"
    ],
    "a": 0,
    "x": [
     "The owner knows the value and the legal duties.",
     "This is a custodian.",
     "This person may not know the rules.",
     "Audit checks, but does not decide."
    ]
   },
   "f": [
    "3 of 7 data sets have a wrong label or none.",
    "The data policy requires personal, health and payment data to be Confidential.",
    "Staff choose labels without guidance, and nobody checks them.",
    "Sensitive data gets weak protection and could leak.",
    "Owners correct the labels, card data leaves the spreadsheet, and a scan looks for unlabelled sensitive data."
   ]
  },
  {
   "id": "l3a",
   "d": "d3",
   "t": "Is the project healthy?",
   "e": "3A1",
   "b": "A project status report says 'green'. Tap the lines that do not support green.",
   "h": [
    "Item",
    "Plan",
    "Actual"
   ],
   "r": [
    {
     "c": [
      "Team size",
      "8",
      "8"
     ],
     "x": 0,
     "w": "As planned."
    },
    {
     "c": [
      "Money spent",
      "40%",
      "65%"
     ],
     "x": 1,
     "w": "Much more was spent than planned."
    },
    {
     "c": [
      "Work finished",
      "40%",
      "30%"
     ],
     "x": 1,
     "w": "Behind plan, and more was spent."
    },
    {
     "c": [
      "Sponsor meetings held",
      "4",
      "4"
     ],
     "x": 0,
     "w": "The sponsor is involved."
    },
    {
     "c": [
      "Approved scope changes",
      "All",
      "3 of 11"
     ],
     "x": 1,
     "w": "Eight changes came in without approval. This is scope creep."
    },
    {
     "c": [
      "Test plan",
      "Ready",
      "Ready"
     ],
     "x": 0,
     "w": "In place."
    },
    {
     "c": [
      "Open high risks",
      "0 without owner",
      "4 without owner"
     ],
     "x": 1,
     "w": "Nobody is working on them."
    }
   ],
   "q": {
    "q": "What should the IS auditor do FIRST?",
    "o": [
     "Take the facts to the project manager and sponsor",
     "Take over the planning of the project",
     "Recommend that the project be stopped at once",
     "Wait for the report after go-live"
    ],
    "a": 0,
    "x": [
     "The people in charge need the true picture now.",
     "This would end the auditor's independence.",
     "Leaders decide, after they know the facts.",
     "This is too late to help."
    ]
   },
   "f": [
    "The status is reported as green, but costs are 25 points over plan and work is 10 points behind.",
    "The project method requires amber or red when a limit of 10% is passed.",
    "The project manager sets the colour alone, without fixed rules.",
    "The sponsor may decide on wrong information.",
    "Link the colour to measured limits, approve or remove the 8 extra changes, and give each risk an owner."
   ]
  },
  {
   "id": "l3b",
   "d": "d3",
   "t": "Ready to go live?",
   "e": "3B1",
   "b": "It is Thursday. Go-live is on Monday. Tap the items that should stop it.",
   "h": [
    "Item",
    "Status"
   ],
   "r": [
    {
     "c": [
      "User training",
      "96% done"
     ],
     "x": 0,
     "w": "Close to complete."
    },
    {
     "c": [
      "User acceptance test",
      "2 critical defects open"
     ],
     "x": 1,
     "w": "Critical defects must be fixed or formally accepted."
    },
    {
     "c": [
      "Release notes",
      "Written"
     ],
     "x": 0,
     "w": "Done."
    },
    {
     "c": [
      "Rollback plan",
      "'We will not need it'"
     ],
     "x": 1,
     "w": "There must be a tested way back."
    },
    {
     "c": [
      "Test data",
      "Copy of real customers, not masked"
     ],
     "x": 1,
     "w": "A privacy breach in the test system."
    },
    {
     "c": [
      "Help desk informed",
      "Yes"
     ],
     "x": 0,
     "w": "Support is ready."
    },
    {
     "c": [
      "Sign-off by the business owner",
      "Missing"
     ],
     "x": 1,
     "w": "The business has not accepted the system."
    }
   ],
   "q": {
    "q": "The project manager says: 'We will fix the defects after go-live.' What is the BEST response?",
    "o": [
     "The business owner must see the risk and decide in writing",
     "The auditor should approve go-live with a warning",
     "The developers should fix them in production",
     "The defects should be renamed as minor"
    ],
    "a": 0,
    "x": [
     "The person who owns the risk decides, with facts.",
     "Auditors do not approve releases.",
     "This is uncontrolled change.",
     "This hides the risk."
    ]
   },
   "f": [
    "Go-live is planned with 2 critical defects, no way back and no business sign-off.",
    "The release policy requires all critical defects closed, a tested rollback and written acceptance.",
    "The date was promised to customers before testing was planned.",
    "A failure on Monday could stop sales, with no quick recovery.",
    "Delay the release, or have the business owner accept the risk in writing after a tested rollback plan exists."
   ]
  },
  {
   "id": "l3c",
   "d": "d3",
   "t": "Did all the data arrive?",
   "e": "3B3",
   "b": "Customer data moved from the old system to the new one. Tap the tables that do not reconcile.",
   "h": [
    "Table",
    "Old count",
    "New count",
    "Old total",
    "New total"
   ],
   "r": [
    {
     "c": [
      "Customers",
      "48,210",
      "48,210",
      "-",
      "-"
     ],
     "x": 0,
     "w": "Counts match."
    },
    {
     "c": [
      "Open invoices",
      "7,415",
      "7,415",
      "912,300",
      "902,300"
     ],
     "x": 1,
     "w": "Same number, but 10,000 is missing in value."
    },
    {
     "c": [
      "Payments",
      "31,008",
      "30,996",
      "2,204,118",
      "2,201,040"
     ],
     "x": 1,
     "w": "12 payments are missing."
    },
    {
     "c": [
      "Products",
      "1,120",
      "1,120",
      "-",
      "-"
     ],
     "x": 0,
     "w": "Counts match."
    },
    {
     "c": [
      "Addresses",
      "48,210",
      "96,420",
      "-",
      "-"
     ],
     "x": 1,
     "w": "Exactly double. The load ran two times."
    },
    {
     "c": [
      "Suppliers",
      "640",
      "640",
      "77,500",
      "77,500"
     ],
     "x": 0,
     "w": "Count and total match."
    }
   ],
   "q": {
    "q": "Counts and totals match for Suppliers. What else would give MORE confidence?",
    "o": [
     "Compare a sample of records field by field",
     "Run the same count again",
     "Ask the developer if it went well",
     "Check the size of the database"
    ],
    "a": 0,
    "x": [
     "Totals can match while names or accounts are mixed up.",
     "The same test gives the same answer.",
     "This is a statement.",
     "Size says little about content."
    ]
   },
   "f": [
    "Three of six tables do not match after the conversion.",
    "The conversion plan requires counts and totals to match before go-live.",
    "Results were not compared, because the job ended without an error.",
    "Customers could be billed wrongly, and payments could be lost.",
    "Correct and reload the three tables, reconcile all of them, and have the business owner sign the result."
   ]
  },
  {
   "id": "l3d",
   "d": "d3",
   "t": "Test the input screen",
   "e": "3A4",
   "b": "You typed bad data on purpose into the order screen. Tap the cases where the control failed.",
   "h": [
    "You typed",
    "System said"
   ],
   "r": [
    {
     "c": [
      "Quantity -5",
      "Rejected"
     ],
     "x": 0,
     "w": "The range check works."
    },
    {
     "c": [
      "Order date 31 February",
      "Accepted"
     ],
     "x": 1,
     "w": "No date check."
    },
    {
     "c": [
      "Unknown customer number",
      "Rejected"
     ],
     "x": 0,
     "w": "The existence check works."
    },
    {
     "c": [
      "Price 0.01 instead of 100.00",
      "Accepted"
     ],
     "x": 1,
     "w": "No reasonableness check against the price list."
    },
    {
     "c": [
      "Same order two times",
      "Accepted"
     ],
     "x": 1,
     "w": "No duplicate check."
    },
    {
     "c": [
      "Letters in the phone field",
      "Rejected"
     ],
     "x": 0,
     "w": "The format check works."
    },
    {
     "c": [
      "Discount of 95%",
      "Accepted, no approval"
     ],
     "x": 1,
     "w": "No limit and no approval step."
    }
   ],
   "q": {
    "q": "Where should these checks be placed to be MOST reliable?",
    "o": [
     "On the server that receives the order",
     "Only in the user's browser",
     "In the user manual",
     "In the monthly report"
    ],
    "a": 0,
    "x": [
     "A browser check can be avoided by an attacker.",
     "Helpful for users, but easy to go around.",
     "People do not always read it.",
     "It is too late by then."
    ]
   },
   "f": [
    "4 of 7 tests with invalid data were accepted.",
    "The design standard requires checks for dates, prices, duplicates and discount limits.",
    "The checks were in the design but were removed to meet the deadline.",
    "Wrong or dishonest orders can be processed.",
    "Add the four checks on the server, retest with the same cases, and search past orders for the same errors."
   ]
  },
  {
   "id": "l4a",
   "d": "d4",
   "t": "Read the backup log",
   "e": "4B3",
   "b": "Policy: daily backup, a copy offsite, and a restore test each quarter. Tap the problems.",
   "h": [
    "Night",
    "Result",
    "Offsite copy",
    "Note"
   ],
   "r": [
    {
     "c": [
      "Monday",
      "OK",
      "Yes",
      "-"
     ],
     "x": 0,
     "w": "As it should be."
    },
    {
     "c": [
      "Tuesday",
      "Failed",
      "No",
      "Disk full"
     ],
     "x": 1,
     "w": "No backup, and no one repeated it."
    },
    {
     "c": [
      "Wednesday",
      "Failed",
      "No",
      "Disk full"
     ],
     "x": 1,
     "w": "Same error again. Nobody read the log."
    },
    {
     "c": [
      "Thursday",
      "OK",
      "Yes",
      "Disk replaced"
     ],
     "x": 0,
     "w": "Back to normal."
    },
    {
     "c": [
      "Friday",
      "OK with warnings",
      "Yes",
      "Customer database skipped"
     ],
     "x": 1,
     "w": "'OK' hides the fact that the most important data is missing."
    },
    {
     "c": [
      "Saturday",
      "OK",
      "Yes",
      "-"
     ],
     "x": 0,
     "w": "As it should be."
    },
    {
     "c": [
      "Last restore test",
      "-",
      "-",
      "14 months ago"
     ],
     "x": 1,
     "w": "Nobody knows if these backups can be used."
    }
   ],
   "q": {
    "q": "The recovery point objective is 24 hours. A crash happens on Wednesday at noon. What is the problem?",
    "o": [
     "The last good copy is from Monday night",
     "The copy from Tuesday is slightly damaged",
     "The recovery site is too far away",
     "The network is too slow for a restore"
    ],
    "a": 0,
    "x": [
     "More than 24 hours of data would be lost.",
     "There is no copy from Tuesday.",
     "This is not known from the log.",
     "This would affect time, not data loss."
    ]
   },
   "f": [
    "Two backups failed without repeat, one skipped the customer database, and no restore was tested for 14 months.",
    "Policy requires a daily backup, an offsite copy and a restore test each quarter.",
    "The log is stored, but no one is responsible for reading it.",
    "Data could be lost beyond the agreed 24 hours.",
    "Send failures to a named person, repeat them the same day, and test a restore this month and then every quarter."
   ]
  },
  {
   "id": "l4b",
   "d": "d4",
   "t": "Review the change log",
   "e": "4A8",
   "b": "Tap the changes you would question.",
   "h": [
    "Change",
    "Type",
    "Approval",
    "Record"
   ],
   "r": [
    {
     "c": [
      "Update tax rate",
      "Normal",
      "Before",
      "Tested, documented"
     ],
     "x": 0,
     "w": "In order."
    },
    {
     "c": [
      "Fix login error",
      "Emergency",
      "None, 5 weeks later",
      "'Will do later'"
     ],
     "x": 1,
     "w": "An emergency change still needs approval soon after."
    },
    {
     "c": [
      "Restart print service",
      "Standard",
      "Pre-approved",
      "Logged"
     ],
     "x": 0,
     "w": "Standard changes are approved in advance."
    },
    {
     "c": [
      "New discount rule",
      "Emergency",
      "After",
      "Requested by sales for a campaign"
     ],
     "x": 1,
     "w": "Not an emergency. The fast lane was used to avoid testing."
    },
    {
     "c": [
      "(no record)",
      "-",
      "-",
      "File in production changed on Sunday"
     ],
     "x": 1,
     "w": "A change outside the process. The most serious one."
    },
    {
     "c": [
      "Add storage",
      "Normal",
      "Before",
      "Tested, documented"
     ],
     "x": 0,
     "w": "In order."
    }
   ],
   "q": {
    "q": "How was the Sunday change MOST likely found?",
    "o": [
     "By comparing production files with approved changes",
     "By asking the developers in a meeting",
     "By reading the change policy",
     "By counting the approved tickets"
    ],
    "a": 0,
    "x": [
     "A comparison finds what nobody reported.",
     "Someone who hides a change will not tell you.",
     "A policy shows no events.",
     "It is not among the tickets."
    ]
   },
   "f": [
    "One change has no record, one emergency was never approved, and one normal change was called an emergency.",
    "Every change needs a record. Emergencies must be approved within two working days.",
    "Developers can still write to production, and 'emergency' has no definition.",
    "Unauthorised or untested code may be running.",
    "Remove developer access to production, define what an emergency is, and compare files with tickets each week."
   ]
  },
  {
   "id": "l4c",
   "d": "d4",
   "t": "Set the recovery order",
   "e": "4B1",
   "b": "The recovery team can restore only a few systems at once. Tap the systems that CANNOT meet their target today.",
   "h": [
    "System",
    "RTO",
    "Last test took",
    "RPO",
    "Backup every"
   ],
   "r": [
    {
     "c": [
      "Email",
      "24 h",
      "9 h",
      "24 h",
      "12 h"
     ],
     "x": 0,
     "w": "Both targets are met."
    },
    {
     "c": [
      "Online payments",
      "2 h",
      "7 h",
      "5 min",
      "1 h"
     ],
     "x": 1,
     "w": "Too slow, and too much data would be lost."
    },
    {
     "c": [
      "Staff training portal",
      "5 days",
      "1 day",
      "1 day",
      "1 day"
     ],
     "x": 0,
     "w": "Both targets are met."
    },
    {
     "c": [
      "Order system",
      "4 h",
      "3 h",
      "15 min",
      "24 h"
     ],
     "x": 1,
     "w": "Fast enough, but a day of orders could be lost."
    },
    {
     "c": [
      "Call centre",
      "1 h",
      "Never tested",
      "1 h",
      "1 h"
     ],
     "x": 1,
     "w": "Without a test, the target is only a hope."
    },
    {
     "c": [
      "Archive",
      "10 days",
      "3 days",
      "7 days",
      "7 days"
     ],
     "x": 0,
     "w": "Both targets are met."
    }
   ],
   "q": {
    "q": "Who should decide that online payments need a 2-hour target?",
    "o": [
     "The business owner, based on impact",
     "The backup administrator",
     "The supplier of the storage",
     "The IS auditor"
    ],
    "a": 0,
    "x": [
     "Impact on the business sets the target. IT then says what it costs.",
     "This person delivers the solution.",
     "A supplier has an interest in selling.",
     "The auditor checks that it was done well."
    ]
   },
   "f": [
    "Three critical systems cannot meet or prove their recovery targets.",
    "The continuity policy requires a yearly test that shows RTO and RPO are met.",
    "Targets were set by the business, but nobody compared them with the technology in place.",
    "A failure of payments could last three times longer than the business can accept.",
    "Move payments to a standby system with near real-time copies, back up orders every 15 minutes, and test the call centre."
   ]
  },
  {
   "id": "l4d",
   "d": "d4",
   "t": "Follow the incident",
   "e": "4A7",
   "b": "A ticket history. Tap the steps that went wrong.",
   "h": [
    "Time",
    "What happened"
   ],
   "r": [
    {
     "c": [
      "09:02",
      "User reports that orders cannot be saved"
     ],
     "x": 0,
     "w": "Good, it was reported."
    },
    {
     "c": [
      "09:05",
      "Help desk opens a ticket, priority 1"
     ],
     "x": 0,
     "w": "Fast and rated correctly."
    },
    {
     "c": [
      "11:40",
      "First message to the business"
     ],
     "x": 1,
     "w": "More than two hours of silence for a priority 1."
    },
    {
     "c": [
      "11:45",
      "Service restarted, orders work"
     ],
     "x": 0,
     "w": "The service was restored."
    },
    {
     "c": [
      "11:50",
      "Ticket closed: 'solved by restart'"
     ],
     "x": 1,
     "w": "The cause is not known."
    },
    {
     "c": [
      "Next day 09:10",
      "Same failure"
     ],
     "x": 1,
     "w": "No problem record was opened, so it came back."
    },
    {
     "c": [
      "Next day 09:30",
      "Problem record opened"
     ],
     "x": 0,
     "w": "Late, but right."
    },
    {
     "c": [
      "Next day 15:00",
      "Developer changes production without a ticket"
     ],
     "x": 1,
     "w": "A fix is still a change."
    }
   ],
   "q": {
    "q": "What is the difference between the 11:45 step and the 'problem record' step?",
    "o": [
     "One restores service, the other removes the cause",
     "One is done by users, the other by suppliers",
     "One is for security, the other for hardware",
     "There is no difference between them"
    ],
    "a": 0,
    "x": [
     "This is the core of incident and problem management.",
     "Both are IT processes.",
     "Both cover all kinds of failure.",
     "This difference is worth knowing by heart."
    ]
   },
   "f": [
    "A priority 1 incident was closed without a cause, came back, and was fixed with an unrecorded change.",
    "The process requires updates every 30 minutes, a problem record for repeats, and a ticket for each change.",
    "The team is measured on how fast it closes tickets.",
    "Failures repeat, and fixes may add new faults.",
    "Measure repeat incidents, require a problem record for each priority 1, and block changes without a ticket."
   ]
  },
  {
   "id": "l4e",
   "d": "d4",
   "t": "Hunt for shadow IT",
   "e": "4A5",
   "b": "You compare the approved list with expense claims and network traffic. Tap the ones to follow up.",
   "h": [
    "Finding",
    "Where you saw it",
    "Detail"
   ],
   "r": [
    {
     "c": [
      "Payroll system",
      "Approved list",
      "Owner: HR"
     ],
     "x": 0,
     "w": "Known and owned."
    },
    {
     "c": [
      "'Filewhistle' cloud storage",
      "Network traffic",
      "40 GB sent by the sales team"
     ],
     "x": 1,
     "w": "Large amounts of data are going to an unknown service."
    },
    {
     "c": [
      "Video meetings",
      "Approved list",
      "Contract until June"
     ],
     "x": 0,
     "w": "Known."
    },
    {
     "c": [
      "Pricing spreadsheet",
      "Shared folder",
      "Sets all prices, one author, no backup"
     ],
     "x": 1,
     "w": "A critical tool with no control, known only by one person."
    },
    {
     "c": [
      "Free AI chatbot",
      "Browser logs",
      "Customer emails pasted in"
     ],
     "x": 1,
     "w": "Personal data was sent to an outside service."
    },
    {
     "c": [
      "Printer software",
      "Approved list",
      "Updated last month"
     ],
     "x": 0,
     "w": "Known and maintained."
    },
    {
     "c": [
      "Survey tool",
      "Credit card claim",
      "Paid by marketing, holds 9,000 names"
     ],
     "x": 1,
     "w": "Personal data with no contract or review."
    }
   ],
   "q": {
    "q": "What should be recommended FIRST about 'Filewhistle'?",
    "o": [
     "Find out what data was sent and why people needed it",
     "Block it and close the case",
     "Punish the sales team",
     "Buy it for the entire company"
    ],
    "a": 0,
    "x": [
     "You need the risk and the unmet need. Then you can fix both.",
     "Blocking alone sends people to the next tool.",
     "This makes people hide more.",
     "It has not been assessed."
    ]
   },
   "f": [
    "Four tools hold business or personal data outside IT control.",
    "Policy requires approval and a risk review before data leaves approved systems.",
    "Requests for new tools take months, so teams find their own.",
    "Personal data may leak, and pricing depends on one unprotected file.",
    "Assess the four tools, move the data to approved ones, and offer a fast way to request a new tool."
   ]
  },
  {
   "id": "l5a",
   "d": "d5",
   "t": "Leavers who never left",
   "e": "5A3",
   "b": "You match the HR leaver list with active accounts. Policy: disable on the last day. Tap the exceptions.",
   "h": [
    "Person",
    "Last day",
    "Account status",
    "Last login"
   ],
   "r": [
    {
     "c": [
      "A. Novak",
      "31 Mar",
      "Disabled 31 Mar",
      "30 Mar"
     ],
     "x": 0,
     "w": "On time."
    },
    {
     "c": [
      "B. Okafor",
      "15 Mar",
      "Active",
      "14 Mar"
     ],
     "x": 1,
     "w": "Still active, but not used since."
    },
    {
     "c": [
      "C. Lindqvist",
      "28 Feb",
      "Active",
      "19 Mar"
     ],
     "x": 1,
     "w": "Used after the last day. The most serious one."
    },
    {
     "c": [
      "D. Haddad",
      "10 Mar",
      "Disabled 10 Mar",
      "10 Mar"
     ],
     "x": 0,
     "w": "On time."
    },
    {
     "c": [
      "E. Costa (contractor)",
      "31 Jan",
      "Disabled 20 Mar",
      "2 Feb"
     ],
     "x": 1,
     "w": "Seven weeks late, and used after the end."
    },
    {
     "c": [
      "F. Tanaka",
      "moved to HR",
      "Active, HR role only",
      "today"
     ],
     "x": 0,
     "w": "Moved, and the old rights are gone."
    },
    {
     "c": [
      "svc_backup",
      "no owner",
      "Active",
      "today"
     ],
     "x": 1,
     "w": "A service account with no owner. Find out who controls it."
    }
   ],
   "q": {
    "q": "What should be done FIRST about C. Lindqvist's account?",
    "o": [
     "Disable it, keep the logs, and find out who used it",
     "Delete the account and all its logs",
     "Send an email to the account and wait",
     "Note it for next year's audit"
    ],
    "a": 0,
    "x": [
     "Stop the risk, keep the evidence, then investigate.",
     "This destroys evidence.",
     "This warns whoever is using it.",
     "The access is open now."
    ]
   },
   "f": [
    "4 of 7 accounts stayed active too long or have no owner, and two were used after the last day.",
    "The access policy requires accounts to be disabled on the last working day.",
    "HR sends the leaver list once a month. Contractors are not on it.",
    "Former staff could read or change data.",
    "Link HR and access systems, include contractors, and review all accounts now."
   ]
  },
  {
   "id": "l5b",
   "d": "d5",
   "t": "Review the firewall rules",
   "e": "5A4",
   "b": "Rules are read from top to bottom. Tap the ones to challenge.",
   "h": [
    "Rule",
    "From",
    "To",
    "Service",
    "Action"
   ],
   "r": [
    {
     "c": [
      "1",
      "Internet",
      "Web server",
      "HTTPS",
      "Allow"
     ],
     "x": 0,
     "w": "Needed for customers."
    },
    {
     "c": [
      "2",
      "Internet",
      "Database",
      "Any",
      "Allow"
     ],
     "x": 1,
     "w": "The database must never be open to the internet."
    },
    {
     "c": [
      "3",
      "Any",
      "Any",
      "Any",
      "Allow, 'temporary', 2 years old"
     ],
     "x": 1,
     "w": "It makes every rule below it useless."
    },
    {
     "c": [
      "4",
      "Office",
      "Internet",
      "HTTPS",
      "Allow"
     ],
     "x": 0,
     "w": "Normal use."
    },
    {
     "c": [
      "5",
      "Internet",
      "Router",
      "Telnet",
      "Allow"
     ],
     "x": 1,
     "w": "Passwords travel in clear text, and the router is open to the world."
    },
    {
     "c": [
      "6",
      "Web server",
      "Database",
      "SQL port",
      "Allow"
     ],
     "x": 0,
     "w": "Needed for the application."
    },
    {
     "c": [
      "7",
      "Any",
      "Any",
      "Any",
      "Deny"
     ],
     "x": 0,
     "w": "The right last rule, but rule 3 stops it from ever working."
    }
   ],
   "q": {
    "q": "Rule 7 denies everything. Why does it not protect the network?",
    "o": [
     "Rule 3 matches first, so rule 7 is never reached",
     "Rule 7 needs a second firewall to work",
     "Rule 7 works only during office hours",
     "Rule 6 cancels rule 7"
    ],
    "a": 0,
    "x": [
     "Order decides. The first match wins.",
     "One firewall is enough for the rule.",
     "Nothing suggests this.",
     "Rule 6 covers only one path."
    ]
   },
   "f": [
    "Three rules expose the database, the router and the whole network.",
    "The firewall standard requires 'deny by default' and a business reason and end date for each rule.",
    "Temporary rules have no end date, and nobody reviews the list.",
    "An attacker could reach customer data directly.",
    "Remove rules 2 and 3, replace Telnet with SSH from inside only, and review all rules twice a year."
   ]
  },
  {
   "id": "l5c",
   "d": "d5",
   "t": "Catch the attack in the logs",
   "e": "5B4",
   "b": "A login log from one night. Tap the lines that belong to the attack.",
   "h": [
    "Time",
    "User",
    "From",
    "Result"
   ],
   "r": [
    {
     "c": [
      "22:10",
      "elena",
      "Office network",
      "OK"
     ],
     "x": 0,
     "w": "Works late. Same place as usual."
    },
    {
     "c": [
      "02:14",
      "admin",
      "Unknown country",
      "Failed x 240"
     ],
     "x": 1,
     "w": "Automated guessing."
    },
    {
     "c": [
      "02:31",
      "marco",
      "Unknown country",
      "Failed x 1"
     ],
     "x": 1,
     "w": "One try each on many users is password spraying."
    },
    {
     "c": [
      "02:31",
      "sofia",
      "Unknown country",
      "Failed x 1"
     ],
     "x": 1,
     "w": "Same second, same place. Part of the spraying."
    },
    {
     "c": [
      "02:32",
      "kenji",
      "Unknown country",
      "OK"
     ],
     "x": 1,
     "w": "The attacker is in."
    },
    {
     "c": [
      "02:40",
      "kenji",
      "Unknown country",
      "Exported customer list"
     ],
     "x": 1,
     "w": "Data was taken."
    },
    {
     "c": [
      "06:00",
      "svc_backup",
      "Data centre",
      "OK"
     ],
     "x": 0,
     "w": "The daily job at its usual time."
    }
   ],
   "q": {
    "q": "It is 07:00. What should the team do FIRST?",
    "o": [
     "Block Kenji's account and its open sessions",
     "Send all staff a new password policy",
     "Delete the log, so nobody panics",
     "Call the press to explain the event"
    ],
    "a": 0,
    "x": [
     "Contain first. The attacker may still be inside.",
     "Useful later.",
     "This destroys evidence.",
     "Facts and an official spokesperson come first."
    ]
   },
   "f": [
    "An outsider guessed one password at 02:32 and exported the customer list. Nobody noticed until morning.",
    "Policy requires a second factor for outside access and alerts on repeated failures.",
    "The second factor was optional, and alerts went to an empty mailbox.",
    "Customer data was taken, and there may be a legal duty to report it.",
    "Require the second factor for everyone, send alerts to staff on duty, and start the breach process."
   ]
  },
  {
   "id": "l5d",
   "d": "d5",
   "t": "Is the evidence still good?",
   "e": "5B6",
   "b": "A laptop may prove fraud. Tap the steps that could spoil the case.",
   "h": [
    "Step",
    "What was done"
   ],
   "r": [
    {
     "c": [
      "1",
      "A manager switched the laptop on 'to have a look'"
     ],
     "x": 1,
     "w": "This changes files and dates."
    },
    {
     "c": [
      "2",
      "Security took the laptop and noted time, place and serial number"
     ],
     "x": 0,
     "w": "A proper start of the record."
    },
    {
     "c": [
      "3",
      "It spent the weekend on an open desk"
     ],
     "x": 1,
     "w": "Two days when anyone could touch it."
    },
    {
     "c": [
      "4",
      "A write blocker was connected"
     ],
     "x": 0,
     "w": "It stops changes to the disk."
    },
    {
     "c": [
      "5",
      "An exact copy was made and both hashes match"
     ],
     "x": 0,
     "w": "It proves the copy is equal."
    },
    {
     "c": [
      "6",
      "The analysis was done on the original disk"
     ],
     "x": 1,
     "w": "Always work on the copy."
    },
    {
     "c": [
      "7",
      "The handover to the lawyer was not written down"
     ],
     "x": 1,
     "w": "The chain of custody is broken."
    }
   ],
   "q": {
    "q": "What does the matching hash in step 5 prove?",
    "o": [
     "The copy is identical to the disk at that moment",
     "The laptop was never switched on by anyone",
     "The manager is innocent",
     "The fraud took place"
    ],
    "a": 0,
    "x": [
     "It says nothing about what happened before.",
     "Step 1 already changed the disk.",
     "A hash cannot judge people.",
     "This needs the content, not the hash."
    ]
   },
   "f": [
    "Four of seven steps weaken the evidence, and there are two gaps in the custody record.",
    "The incident plan requires isolation, a full custody record and work on copies only.",
    "Managers do not know what to do when they suspect fraud.",
    "A court or tribunal may reject the evidence.",
    "Teach managers one rule: do not touch, call security. Lock evidence away, and record each handover."
   ]
  },
  {
   "id": "l5e",
   "d": "d5",
   "t": "Check the cloud settings",
   "e": "5A8",
   "b": "The company uses rented servers and storage. The provider secures the building and hardware. Tap the settings that are the company's fault.",
   "h": [
    "Setting",
    "Value"
   ],
   "r": [
    {
     "c": [
      "Customer photo storage",
      "Public"
     ],
     "x": 1,
     "w": "Anyone can open it. Settings are the customer's part."
    },
    {
     "c": [
      "Storage encryption",
      "On"
     ],
     "x": 0,
     "w": "Good."
    },
    {
     "c": [
      "Main admin account",
      "No second factor"
     ],
     "x": 1,
     "w": "One stolen password opens everything."
    },
    {
     "c": [
      "Logging",
      "On, kept 1 year"
     ],
     "x": 0,
     "w": "Good."
    },
    {
     "c": [
      "Server patches",
      "7 months old"
     ],
     "x": 1,
     "w": "With rented servers, the customer patches the system."
    },
    {
     "c": [
      "Access keys",
      "Found in the program code"
     ],
     "x": 1,
     "w": "Anyone with the code has the key."
    },
    {
     "c": [
      "Data region",
      "As in the contract"
     ],
     "x": 0,
     "w": "Good."
    }
   ],
   "q": {
    "q": "Which should be fixed FIRST?",
    "o": [
     "The public storage with customer photos",
     "The age of the server patches",
     "The length of time that logs are kept",
     "The name of the data region"
    ],
    "a": 0,
    "x": [
     "Data is exposed right now, to everyone.",
     "Serious, but it still needs an attacker.",
     "This is already fine.",
     "This is already fine."
    ]
   },
   "f": [
    "Customer photos are public, the main account has no second factor, patches are 7 months late, and keys are in the code.",
    "The cloud standard forbids public storage and requires a second factor, monthly patches and a key vault.",
    "Teams believed that the provider takes care of security.",
    "Customer data is exposed, and the whole account could be taken over.",
    "Close the storage today, protect the main account, replace the keys, patch, and scan settings every day."
   ]
  }
 ],
 "days": [
  {
   "id": "s1",
   "d": "d1",
   "t": "Your first audit alone",
   "b": "Daniel is ill. You lead the audit of the leave and payroll system at Duskmere. Eight scenes. Every choice has a result.",
   "s": [
    {
     "t": "08:30. The payroll manager greets you warmly. 'We were audited two years ago. Nothing has changed. You can copy the old papers.'",
     "o": [
      [
       2,
       "Use the old papers to understand the process, then confirm what has changed",
       "He is surprised when you find that a new cloud tool was added last spring."
      ],
      [
       1,
       "Ignore the old papers and start from zero",
       "You get there, but lose a day on facts you already had."
      ],
      [
       0,
       "Copy the old conclusions",
       "The new cloud tool is never tested. It turns out to be the weak spot."
      ]
     ]
    },
    {
     "t": "09:15. You ask who can change salaries. He says, 'Only Clara.'",
     "o": [
      [
       2,
       "Thank him and ask for the access list from the system",
       "The list shows five people. He is as shocked as you are."
      ],
      [
       1,
       "Ask Clara if it is true",
       "She says yes. She does not know about the other four."
      ],
      [
       0,
       "Write it down as a fact",
       "Your report will be wrong."
      ]
     ]
    },
    {
     "t": "10:40. One of the five is Clara's husband, from IT. The manager whispers, 'Please leave that out. They are nice people.'",
     "o": [
      [
       2,
       "Explain that you report facts, not people, and keep it in",
       "He nods. He respects you more than before."
      ],
      [
       1,
       "Say you will think about it",
       "He tells the team that audit can be softened."
      ],
      [
       0,
       "Agree to leave it out",
       "You have broken the code of ethics."
      ]
     ]
    },
    {
     "t": "11:30. You need to test salary changes. There were 1,200 this year, and 40 were above 20%.",
     "o": [
      [
       2,
       "Test all 40 large changes, and a random sample of the rest",
       "You find two large changes with no approval."
      ],
      [
       1,
       "Take a random sample of 25 from all 1,200",
       "Your sample holds one large change. It looks fine."
      ],
      [
       0,
       "Ask the manager to choose 25 good examples",
       "All 25 are perfect. Of course they are."
      ]
     ]
    },
    {
     "t": "14:00. The two changes without approval were both made by Clara's husband. What now?",
     "o": [
      [
       2,
       "Tell your audit manager privately and protect the evidence",
       "The right people are informed, and nothing is deleted."
      ],
      [
       1,
       "Ask him directly why he did it",
       "By evening, some log entries are missing."
      ],
      [
       0,
       "Announce it in the team meeting",
       "Everyone knows. The case is now much harder."
      ]
     ]
    },
    {
     "t": "15:30. The finance director offers you a dinner for two, 'to say thank you'.",
     "o": [
      [
       2,
       "Decline politely and tell your manager",
       "She smiles. 'Good. That is how it starts.'"
      ],
      [
       1,
       "Accept, but pay for your own meal",
       "It looks bad when the report comes out."
      ],
      [
       0,
       "Accept with pleasure",
       "Your objectivity is now in doubt."
      ]
     ]
    },
    {
     "t": "Next week. At the closing meeting, the manager proves that one of your findings is wrong: that person left in June.",
     "o": [
      [
       2,
       "Check the proof, correct the finding and thank him",
       "Trust goes up. The other findings are accepted."
      ],
      [
       1,
       "Keep it, but in softer words",
       "He now questions every line of the report."
      ],
      [
       0,
       "Refuse to change anything after fieldwork",
       "He sends his proof to the director. You look careless."
      ]
     ]
    },
    {
     "t": "Three months later. The report says 'access will be corrected by June'. It is July.",
     "o": [
      [
       2,
       "Test the access list yourself",
       "Two people still have access. You report it as open."
      ],
      [
       1,
       "Ask the manager by email if it is done",
       "'Yes', he writes. It is not."
      ],
      [
       0,
       "Close the finding, because the date has passed",
       "The risk is still there, with your signature on it."
      ]
     ]
    }
   ]
  },
  {
   "id": "s2",
   "d": "d2",
   "t": "A week with the board",
   "b": "You advise the audit committee during a stormy week. Eight scenes.",
   "s": [
    {
     "t": "Monday. The chief information officer says: 'IT governance is my job. The board should not interfere.'",
     "o": [
      [
       2,
       "Explain that the board directs and oversees, and he manages",
       "He thinks about it, and asks for a regular slot at the board."
      ],
      [
       1,
       "Say nothing now and mention it in the report",
       "The point is right, but he feels attacked."
      ],
      [
       0,
       "Agree with him",
       "The board stays blind to IT risk."
      ]
     ]
    },
    {
     "t": "You ask for the IT strategy. He gives you a list of 60 projects.",
     "o": [
      [
       2,
       "Ask how each project supports a business goal",
       "19 have no link to any goal. One costs millions."
      ],
      [
       1,
       "Ask which projects are late",
       "Useful, but you miss the bigger question."
      ],
      [
       0,
       "Report that a strategy exists",
       "A list is not a strategy."
      ]
     ]
    },
    {
     "t": "Tuesday. A department has used an outdated policy for a year. The new one is on the intranet.",
     "o": [
      [
       2,
       "Find out why nobody told them, and check other departments",
       "There was no announcement at all. Six departments use the old one."
      ],
      [
       1,
       "Send them the new policy",
       "One department is fixed. Five are not."
      ],
      [
       0,
       "Blame the head of department",
       "The cause stays."
      ]
     ]
    },
    {
     "t": "Wednesday. The head of sales wants to accept the risk of an unprotected customer database. The risk is above the company's appetite.",
     "o": [
      [
       2,
       "Say that it must go to the level with that authority",
       "The executive committee funds the fix."
      ],
      [
       1,
       "Ask him to put it in writing",
       "You have paper, but from the wrong person."
      ],
      [
       0,
       "Accept it, since he owns the data",
       "His authority ends at the limit set by the board."
      ]
     ]
    },
    {
     "t": "Thursday. A cheap supplier wants the payroll contract. It sends its own security questionnaire, with 'yes' in every box.",
     "o": [
      [
       2,
       "Ask for an independent report and check it",
       "The report shows two serious exceptions."
      ],
      [
       1,
       "Ask three more questions by email",
       "Three more 'yes'."
      ],
      [
       0,
       "Accept the questionnaire",
       "You learn about the exceptions from the newspaper."
      ]
     ]
    },
    {
     "t": "The privacy officer finds that marketing kept data of people who left ten years ago.",
     "o": [
      [
       2,
       "Check the retention rule and delete what is not needed, with a record",
       "Risk falls and storage gets cheaper."
      ],
      [
       1,
       "Lock the data away",
       "It is safer, but you still keep it without a reason."
      ],
      [
       0,
       "Keep it in case it is useful",
       "This breaks the principle of storage limitation."
      ]
     ]
    },
    {
     "t": "Friday. The dashboard shows 40 measures, all green. Customers are angry.",
     "o": [
      [
       2,
       "Ask which measures show what customers feel",
       "None. The list is cut to nine that matter."
      ],
      [
       1,
       "Ask for more detail on the 40 measures",
       "Now there are 80."
      ],
      [
       0,
       "Tell the board that all is well",
       "The next customer survey tells them the truth."
      ]
     ]
    },
    {
     "t": "The chair asks: 'Can you take over IT risk management until we find someone?'",
     "o": [
      [
       2,
       "Explain the conflict and offer advice only, with safeguards",
       "She understands and appoints a temporary manager."
      ],
      [
       1,
       "Accept for one month",
       "Who will audit your month?"
      ],
      [
       0,
       "Accept, it is a promotion",
       "Audit has lost its independence."
      ]
     ]
    }
   ]
  },
  {
   "id": "s3",
   "d": "d3",
   "t": "The project that was 'almost done'",
   "b": "You join a project to build a new order system, ten weeks before go-live. Eight scenes.",
   "s": [
    {
     "t": "Week 1. You ask for the business case. 'We had one,' says the project manager. 'Two years ago.'",
     "o": [
      [
       2,
       "Ask that it be updated and confirmed by the sponsor",
       "Half of the benefits no longer exist. The scope is cut."
      ],
      [
       1,
       "Read the old one",
       "Interesting history."
      ],
      [
       0,
       "Skip it, the project is nearly finished",
       "Nobody notices that the main reason is gone."
      ]
     ]
    },
    {
     "t": "Week 2. Users ask for 'just one small thing' in each meeting.",
     "o": [
      [
       2,
       "Check if changes go through change control",
       "31 did not. Now each has a cost and a decision."
      ],
      [
       1,
       "Suggest saying no to everything",
       "One of the requests was a legal duty."
      ],
      [
       0,
       "Nothing, users should be happy",
       "The date moves by six weeks."
      ]
     ]
    },
    {
     "t": "Week 3. You are asked: 'You know controls. Could you design the approval step for us?'",
     "o": [
      [
       2,
       "Explain what a good control needs, and let the team design it",
       "They build it well, and you can still audit it."
      ],
      [
       1,
       "Sketch it, but ask them not to tell anyone",
       "It comes out later."
      ],
      [
       0,
       "Design it",
       "You cannot audit your own work."
      ]
     ]
    },
    {
     "t": "Week 5. The supplier wants the final payment before testing ends.",
     "o": [
      [
       2,
       "Check the contract, and link payment to acceptance",
       "The defects get fixed quickly after that."
      ],
      [
       1,
       "Suggest paying half",
       "The supplier sends half of its team."
      ],
      [
       0,
       "It is not an audit matter",
       "The supplier is paid and disappears."
      ]
     ]
    },
    {
     "t": "Week 7. Testers use a full copy of real customer data on laptops.",
     "o": [
      [
       2,
       "Recommend masked data and removal of the copies",
       "Done in three days. The tests still work."
      ],
      [
       1,
       "Ask them to lock the laptops",
       "One is stolen from a car."
      ],
      [
       0,
       "Fine, realistic data makes better tests",
       "A privacy breach in a test system is still a breach."
      ]
     ]
    },
    {
     "t": "Week 9. Three months of tests were planned, two weeks were done. The team says: 'Test the rest in production.'",
     "o": [
      [
       2,
       "Show the sponsor which risks were not tested",
       "She delays go-live by a month."
      ],
      [
       1,
       "Ask the team to work at weekends",
       "Tired testers miss the main defect."
      ],
      [
       0,
       "Agree, the date is important",
       "Orders are lost on the first day."
      ]
     ]
    },
    {
     "t": "Go-live. It is a direct changeover, and there are problems at 10:00. Who decides to go back?",
     "o": [
      [
       2,
       "The person named in the rollback plan, using agreed limits",
       "At 11:00 the old system is running again. Few customers notice."
      ],
      [
       1,
       "The developers, when they feel it is hopeless",
       "They feel hopeful until midnight."
      ],
      [
       0,
       "Nobody, you never go back",
       "Three days of chaos."
      ]
     ]
    },
    {
     "t": "Six months later. The team says the project was a success, because it was on time.",
     "o": [
      [
       2,
       "Compare the benefits with the business case",
       "Order costs fell by 4%, not 20%. Now you can find out why."
      ],
      [
       1,
       "Ask the users if they like it",
       "They like the colours."
      ],
      [
       0,
       "Agree and close",
       "Nobody learns anything."
      ]
     ]
    }
   ]
  },
  {
   "id": "s4",
   "d": "d4",
   "t": "Night of the flood",
   "b": "You are the auditor on site when water enters the data centre. Eight scenes.",
   "s": [
    {
     "t": "21:05. Water is on the floor. Two technicians want to carry out the servers.",
     "o": [
      [
       2,
       "Remind them that people come first, and get everyone out",
       "All are safe. The power is cut a minute later."
      ],
      [
       1,
       "Suggest that they carry only the small ones",
       "One slips. Luckily it is only a bruise."
      ],
      [
       0,
       "Help them carry",
       "You are standing in water next to live power."
      ]
     ]
    },
    {
     "t": "21:20. Who may declare a disaster? The plan names a director. He is on a plane.",
     "o": [
      [
       2,
       "Check the plan for his deputy",
       "The deputy declares at 21:30."
      ],
      [
       1,
       "Wait for the plane to land",
       "Four hours are lost."
      ],
      [
       0,
       "Declare it yourself",
       "You have no authority, and audit is now part of the operation."
      ]
     ]
    },
    {
     "t": "22:00. The recovery site is ready, but the backup tapes are in the flooded basement.",
     "o": [
      [
       2,
       "Ask for the offsite copies, as the plan says",
       "They arrive at 23:15. The basement was for a second copy."
      ],
      [
       1,
       "Try to dry the tapes",
       "Half of them can be read."
      ],
      [
       0,
       "Hope that the disks survive",
       "Hope is not a recovery strategy."
      ]
     ]
    },
    {
     "t": "23:30. The team starts with email, because it is easy.",
     "o": [
      [
       2,
       "Ask what the impact analysis says",
       "Payments first. The team changes the order."
      ],
      [
       1,
       "Let them finish email first",
       "Payments miss their target by two hours."
      ],
      [
       0,
       "Suggest the staff portal",
       "Nobody needs it at midnight."
      ]
     ]
    },
    {
     "t": "01:10. A journalist calls the operator and asks what happened.",
     "o": [
      [
       2,
       "Pass the call to the named spokesperson",
       "One clear message goes out."
      ],
      [
       1,
       "Say 'no comment'",
       "The headline: 'Bank refuses to comment'."
      ],
      [
       0,
       "Explain honestly what you saw",
       "By morning there are three versions of the story."
      ]
     ]
    },
    {
     "t": "03:00. The database is restored from last night's backup. A day of payments is missing.",
     "o": [
      [
       2,
       "Ask if the transaction log can be applied",
       "All but four minutes are recovered."
      ],
      [
       1,
       "Ask staff to type them in from memory",
       "Some are missed, some are doubled."
      ],
      [
       0,
       "Accept the loss",
       "The customers do not accept it."
      ]
     ]
    },
    {
     "t": "07:00. An engineer fixes a fault directly in production. 'No time for a ticket.'",
     "o": [
      [
       2,
       "Accept the emergency fix, but have it recorded and reviewed today",
       "Fast and still under control."
      ],
      [
       1,
       "Stop him until the full process is done",
       "The branch opening is delayed."
      ],
      [
       0,
       "Let it go, it was a hard night",
       "In March nobody knows why this setting is different."
      ]
     ]
    },
    {
     "t": "Two weeks later. Everyone is tired, and wants to forget it.",
     "o": [
      [
       2,
       "Hold a review, and give each lesson an owner and a date",
       "The second copy moves out of the basement."
      ],
      [
       1,
       "Send a thank-you email",
       "Kind. The basement stays the same."
      ],
      [
       0,
       "Close the file",
       "It rains again next year."
      ]
     ]
    }
   ]
  },
  {
   "id": "s5",
   "d": "d5",
   "t": "The email at 08:12",
   "b": "You advise the security team at Duskmere on a very bad day. Eight scenes.",
   "s": [
    {
     "t": "08:12. Amara in finance clicked a link and typed her password. She calls you, ashamed.",
     "o": [
      [
       2,
       "Thank her for calling, and have the account locked at once",
       "She was the only one of nine who reported it."
      ],
      [
       1,
       "Tell her to change her password later",
       "The attacker is faster."
      ],
      [
       0,
       "Tell her she should have known better",
       "The other eight now stay silent."
      ]
     ]
    },
    {
     "t": "08:30. Eight more people clicked. Two servers show strange activity.",
     "o": [
      [
       2,
       "Separate the two servers from the network, but leave them on",
       "The attack stops spreading, and evidence in memory is safe."
      ],
      [
       1,
       "Switch the servers off",
       "It stops, but the memory is lost."
      ],
      [
       0,
       "Watch for an hour to learn more",
       "By 09:30 there are eleven servers."
      ]
     ]
    },
    {
     "t": "09:10. Files are being encrypted. A message asks for money within 24 hours.",
     "o": [
      [
       2,
       "Follow the response plan and inform senior management and legal",
       "Roles are clear. Decisions are quick."
      ],
      [
       1,
       "Look on the internet for a free key",
       "An hour is gone. No key."
      ],
      [
       0,
       "Pay quietly, before anyone notices",
       "No guarantee, and possibly illegal."
      ]
     ]
    },
    {
     "t": "10:00. The administrator wants to wipe the servers and restore them now.",
     "o": [
      [
       2,
       "Take copies for evidence first, and find how the attacker got in",
       "An open remote support account is found."
      ],
      [
       1,
       "Restore first, investigate later",
       "At 16:00 it is encrypted again."
      ],
      [
       0,
       "Wipe everything, including the logs",
       "Now nobody will ever know."
      ]
     ]
    },
    {
     "t": "11:30. The backups on the network drive are encrypted too.",
     "o": [
      [
       2,
       "Use the offline copy",
       "It is two days old, and it works."
      ],
      [
       1,
       "Try to repair the encrypted ones",
       "It does not work."
      ],
      [
       0,
       "Give up on the data",
       "There was an offline copy. Nobody asked."
      ]
     ]
    },
    {
     "t": "13:00. Customer data was copied before the encryption. The director wants to wait 'until we know more'.",
     "o": [
      [
       2,
       "Check the legal deadline with the privacy officer, and prepare the notice",
       "The regulator is told in time, with the facts known so far."
      ],
      [
       1,
       "Tell only the largest customers",
       "The others hear it on the news."
      ],
      [
       0,
       "Say nothing and hope",
       "The attacker publishes it."
      ]
     ]
    },
    {
     "t": "17:00. All systems are back. The team wants to go home.",
     "o": [
      [
       2,
       "Watch the systems closely for signs of a return",
       "At 02:00 a second hidden account is found and closed."
      ],
      [
       1,
       "Change all passwords and go home",
       "Good, but nobody is watching."
      ],
      [
       0,
       "Declare victory",
       "The attacker still has a door."
      ]
     ]
    },
    {
     "t": "One week later. What should change first?",
     "o": [
      [
       2,
       "The causes: open support account, no second factor, network-connected backups",
       "Three fixes, three owners, three dates."
      ],
      [
       1,
       "Buy the most expensive security tool",
       "It arrives in a box and stays there."
      ],
      [
       0,
       "Punish the nine who clicked",
       "Next time nobody calls at 08:12."
      ]
     ]
    }
   ]
  }
 ],
 "links": {
  "f0": [
   [
    "f3",
    "Words such as risk and control are used on every floor from here"
   ],
   [
    "f2",
    "Knowing the people makes the audit easy to follow"
   ]
  ],
  "f1": [
   [
    "f6",
    "The exam format explains why keywords like FIRST and BEST matter"
   ],
   [
    "d5p",
    "The exam may use a different word for the same idea"
   ]
  ],
  "f2": [
   [
    "d1a",
    "The basic idea of audit becomes a set of formal standards"
   ],
   [
    "d2i",
    "Independence starts with who reports to whom"
   ]
  ],
  "f3": [
   [
    "d1c",
    "Risk decides what gets audited first"
   ],
   [
    "d1d",
    "Preventive, detective and corrective controls return in detail"
   ]
  ],
  "f4": [
   [
    "d4a",
    "The layers of a system become a list of things to audit"
   ],
   [
    "d4n",
    "The simple network picture grows into the seven layers"
   ]
  ],
  "f5": [
   [
    "d5c",
    "Who you are and what you may do becomes access management"
   ],
   [
    "d5e",
    "Encryption in one minute becomes encryption in full"
   ]
  ],
  "f6": [
   [
    "d1f",
    "Strong evidence depends on how you collect it"
   ],
   [
    "d1g",
    "A conclusion is only useful when it is reported well"
   ]
  ],
  "d1a": [
   [
    "d1g",
    "The standards require quality checks and clear reports"
   ],
   [
    "d2b",
    "Standards work the same way in audit and in IT policy"
   ]
  ],
  "d1b": [
   [
    "d2e",
    "Outside reports are how you check a supplier"
   ],
   [
    "d1k",
    "Type 1 and Type 2 reports are read in the closing details"
   ]
  ],
  "d1c": [
   [
    "d2c",
    "The audit plan should follow the organisation's own risk work"
   ],
   [
    "d1e",
    "Risk sets the scope, then the project plan delivers it"
   ]
  ],
  "d1d": [
   [
    "d3d",
    "Control types become real checks inside applications"
   ],
   [
    "d5b",
    "Physical controls also prevent, detect and correct"
   ]
  ],
  "d1e": [
   [
    "d1j",
    "Sampling basics lead to the numbers behind them"
   ],
   [
    "d3a",
    "An audit is a project, with the same limits of time and people"
   ]
  ],
  "d1f": [
   [
    "d5i",
    "Audit evidence and legal evidence both need protection"
   ],
   [
    "d1h",
    "Data analytics run all the time becomes continuous auditing"
   ]
  ],
  "d1g": [
   [
    "d1k",
    "A good report starts with a good closing meeting"
   ],
   [
    "d2f",
    "Audit quality uses the same ideas as IT quality"
   ]
  ],
  "d1h": [
   [
    "d5m",
    "AI in audit has the same risks as AI in business"
   ],
   [
    "d3c",
    "Agile auditing borrows its sprints from agile development"
   ]
  ],
  "d1i": [
   [
    "d3d",
    "Business systems rely on input, processing and output controls"
   ],
   [
    "d4l",
    "A data warehouse is a database built for questions"
   ]
  ],
  "d1j": [
   [
    "d1k",
    "The strength of assurance leads to the kind of opinion"
   ],
   [
    "d2g",
    "Both floors use numbers to support a judgement"
   ]
  ],
  "d1k": [
   [
    "d3d",
    "Input checks by name are part of application controls"
   ],
   [
    "d2j",
    "Supplier reports support the right to audit"
   ]
  ],
  "d2a": [
   [
    "d2i",
    "Governance needs committees and clear roles"
   ],
   [
    "d2k",
    "ISO/IEC 38500 puts board duties into three verbs"
   ]
  ],
  "d2b": [
   [
    "d5a",
    "Security policy sits inside the wider policy family"
   ],
   [
    "d2d",
    "Privacy law is an outside requirement that shapes data rules"
   ]
  ],
  "d2c": [
   [
    "d2g",
    "Risk management uses loss numbers and indicators"
   ],
   [
    "d4f",
    "Business impact analysis is risk thinking about time"
   ]
  ],
  "d2d": [
   [
    "d5e",
    "Classification decides what must be encrypted and watched"
   ],
   [
    "d2h",
    "Privacy principles become rights for real people"
   ]
  ],
  "d2e": [
   [
    "d2j",
    "Managing vendors starts with the choice of sourcing"
   ],
   [
    "d4c",
    "A supplier is measured by its service level agreement"
   ]
  ],
  "d2f": [
   [
    "d2g",
    "KPIs and KRIs work together"
   ],
   [
    "d3e",
    "Quality is built in, and testing proves it"
   ]
  ],
  "d2g": [
   [
    "d4m",
    "Loss numbers help you choose recovery options and insurance"
   ],
   [
    "d3b",
    "Money measures also decide if a project should start"
   ]
  ],
  "d2h": [
   [
    "d5c",
    "Joining, moving and leaving must match access rights"
   ],
   [
    "d5s",
    "Trained people are a security control"
   ]
  ],
  "d2i": [
   [
    "d3e",
    "The person who writes code must not release it"
   ],
   [
    "d4l",
    "The database administrator needs watching, not blind trust"
   ]
  ],
  "d2j": [
   [
    "d5g",
    "Cloud is outsourcing with new words"
   ],
   [
    "d3g",
    "Escrow protects you if the supplier disappears"
   ]
  ],
  "d2k": [
   [
    "d2f",
    "Quality ideas support performance measures"
   ],
   [
    "d1i",
    "Lakes and warehouses feed decision systems"
   ]
  ],
  "d3a": [
   [
    "d3i",
    "Good starts and closings frame project control"
   ],
   [
    "d3b",
    "The business case is checked at every project gate"
   ]
  ],
  "d3b": [
   [
    "d3f",
    "After go-live you check if the promised benefits arrived"
   ],
   [
    "d2e",
    "Build or buy leads to vendor selection"
   ]
  ],
  "d3c": [
   [
    "d3g",
    "Methods of building need ways to estimate size"
   ],
   [
    "d3j",
    "Designs are shown in diagrams before the build"
   ]
  ],
  "d3d": [
   [
    "d3h",
    "Input checks and data integrity protect the same data"
   ],
   [
    "d4b",
    "Interfaces need the same completeness checks"
   ]
  ],
  "d3e": [
   [
    "d4e",
    "Release management continues as change management"
   ],
   [
    "d3h",
    "More test names, same goal"
   ]
  ],
  "d3f": [
   [
    "d4g",
    "Before a changeover you need a tested backup"
   ],
   [
    "d3i",
    "The post-implementation review closes the loop"
   ]
  ],
  "d3g": [
   [
    "d5h",
    "Weak code is what attackers look for"
   ],
   [
    "d4b",
    "Easy tools can lead to shadow IT"
   ]
  ],
  "d3h": [
   [
    "d5f",
    "A digital signature finds deliberate change, a checksum does not"
   ],
   [
    "d4l",
    "ACID keeps database transactions reliable"
   ]
  ],
  "d3i": [
   [
    "d2j",
    "Buying hardware and buying services use similar steps"
   ],
   [
    "d4o",
    "Capacity needs decide which hardware to buy"
   ]
  ],
  "d3j": [
   [
    "d4e",
    "Library control enforces the change process"
   ],
   [
    "d3d",
    "Diagrams show where controls belong"
   ]
  ],
  "d4a": [
   [
    "d2e",
    "Assets are resources that must be owned and paid for"
   ],
   [
    "d5o",
    "You cannot patch what is not on the asset list"
   ]
  ],
  "d4b": [
   [
    "d4l",
    "Databases have their own controls behind the application"
   ],
   [
    "d2i",
    "Shadow IT avoids the usual separation of duties"
   ]
  ],
  "d4c": [
   [
    "d4f",
    "Availability targets come from business impact"
   ],
   [
    "d4o",
    "Utilisation reports warn you before capacity runs out"
   ]
  ],
  "d4d": [
   [
    "d5i",
    "A security incident is an incident with an attacker"
   ],
   [
    "d4e",
    "Problems are often solved through a change"
   ]
  ],
  "d4e": [
   [
    "d5o",
    "Patches close the weaknesses that scans find"
   ],
   [
    "d3j",
    "Program libraries support safe change"
   ]
  ],
  "d4f": [
   [
    "d4i",
    "RTO and RPO decide the recovery site and the backup method"
   ],
   [
    "d4h",
    "Impact analysis is the first real step of continuity planning"
   ]
  ],
  "d4g": [
   [
    "d4m",
    "Mirroring and vaulting go beyond normal backup"
   ],
   [
    "d5s",
    "A separate backup is the best answer to ransomware"
   ]
  ],
  "d4h": [
   [
    "d4p",
    "The plan needs teams, contacts and tests"
   ],
   [
    "d4i",
    "DR restores IT so that business continuity can work"
   ]
  ],
  "d4i": [
   [
    "d4q",
    "Recovery sites are proved by three levels of test"
   ],
   [
    "d4m",
    "Recovery also needs lines and data at the second site"
   ]
  ],
  "d4j": [
   [
    "d4n",
    "Cables and boxes sit in the lower layers"
   ],
   [
    "d5d",
    "Every network box is also a place for a security control"
   ]
  ],
  "d4k": [
   [
    "d5o",
    "Correct time makes forensic logs reliable"
   ],
   [
    "d4a",
    "Storage and USB devices are assets to control"
   ]
  ],
  "d4l": [
   [
    "d5q",
    "Direct database access goes around the application"
   ],
   [
    "d1i",
    "Clean databases feed good decisions"
   ]
  ],
  "d4m": [
   [
    "d4c",
    "Failover keeps the service available"
   ],
   [
    "d4j",
    "Two routes only help if they do not share one cable"
   ]
  ],
  "d4n": [
   [
    "d5k",
    "Each firewall type works at a certain layer"
   ],
   [
    "d5n",
    "Attacks also happen layer by layer"
   ]
  ],
  "d4o": [
   [
    "d4d",
    "The help desk is where incidents are first heard"
   ],
   [
    "d5q",
    "System parameters decide who can get in"
   ]
  ],
  "d4p": [
   [
    "d4q",
    "Teams and tests need clear communication"
   ],
   [
    "d5b",
    "The offsite store needs the same physical controls"
   ]
  ],
  "d4q": [
   [
    "d4b",
    "Job schedules restart the night work after recovery"
   ],
   [
    "d3f",
    "Entering the backlog is like a small data conversion"
   ]
  ],
  "d5a": [
   [
    "d2b",
    "Security standards are part of the policy hierarchy"
   ],
   [
    "d5s",
    "Awareness programs train people against real attacks"
   ]
  ],
  "d5b": [
   [
    "d5o",
    "Doors, locks and fire systems return in detail"
   ],
   [
    "d4c",
    "Power control protects availability"
   ]
  ],
  "d5c": [
   [
    "d5j",
    "Access models and single sign-on in more depth"
   ],
   [
    "d5q",
    "Every access path needs the same identity rules"
   ]
  ],
  "d5d": [
   [
    "d5k",
    "Firewalls and wireless in more depth"
   ],
   [
    "d5t",
    "EDR grows into XDR"
   ]
  ],
  "d5e": [
   [
    "d5l",
    "Encryption basics lead to key agreement and envelopes"
   ],
   [
    "d5f",
    "Public keys need PKI to be trusted"
   ]
  ],
  "d5f": [
   [
    "d5l",
    "DNSSEC and DKIM are digital signatures at work"
   ],
   [
    "d5t",
    "Root keys belong in a hardware security module"
   ]
  ],
  "d5g": [
   [
    "d5m",
    "Cloud models and containers in more depth"
   ],
   [
    "d5r",
    "Phones and small devices in more depth"
   ]
  ],
  "d5h": [
   [
    "d5n",
    "Attack names in more depth"
   ],
   [
    "d5s",
    "Testing copies what attackers do"
   ]
  ],
  "d5i": [
   [
    "d5o",
    "Evidence handling in more depth"
   ],
   [
    "d4h",
    "A large incident may start the continuity plan"
   ]
  ],
  "d5j": [
   [
    "d5t",
    "Strong sign-in methods and how they fail"
   ],
   [
    "d2j",
    "Federation extends trust to other organisations"
   ]
  ],
  "d5k": [
   [
    "d5r",
    "Wi-Fi at the office and on the road"
   ],
   [
    "d4n",
    "The layer explains what a firewall can see"
   ]
  ],
  "d5l": [
   [
    "d5b",
    "Even strong encryption fails if keys are left lying around"
   ],
   [
    "d3h",
    "Hashes and signatures prove data was not changed"
   ]
  ],
  "d5m": [
   [
    "d2d",
    "Data given to AI tools must follow classification rules"
   ],
   [
    "d4k",
    "Virtual machines and containers still depend on one kernel"
   ]
  ],
  "d5n": [
   [
    "d5d",
    "Detectors are placed where attacks can be seen"
   ],
   [
    "d1d",
    "Each attack needs a control that prevents or detects it"
   ]
  ],
  "d5o": [
   [
    "d4d",
    "Fixing weaknesses follows the same priority thinking as incidents"
   ],
   [
    "d1f",
    "Forensics is evidence collection for a court"
   ]
  ],
  "d5p": [
   [
    "d4f",
    "Recovery words have twins"
   ],
   [
    "d1j",
    "Sampling words have twins too"
   ]
  ],
  "d5q": [
   [
    "d2h",
    "Contractors and leavers need access that ends on time"
   ],
   [
    "d5c",
    "Point of entry thinking completes access management"
   ]
  ],
  "d5r": [
   [
    "d2h",
    "Personal phones hold personal data, so privacy rules apply"
   ],
   [
    "d4k",
    "RFID and NFC are close-range radio"
   ]
  ],
  "d5s": [
   [
    "d4g",
    "Restoring from backup is the last line after ransomware"
   ],
   [
    "d5i",
    "Containment comes before clean-up"
   ]
  ],
  "d5t": [
   [
    "d4g",
    "An offline copy of the backup is an air gap"
   ],
   [
    "d1h",
    "AI output is a lead to check, not evidence"
   ]
  ]
 },
 "eco": [
  {
   "c": "1A1",
   "n": "Rules and ethics an auditor works by",
   "f": [
    "d1a",
    "f2"
   ]
  },
  {
   "c": "1A2",
   "n": "Kinds of audits and other checks",
   "f": [
    "d1b"
   ]
  },
  {
   "c": "1A3",
   "n": "Planning audits by risk",
   "f": [
    "d1c",
    "f3"
   ]
  },
  {
   "c": "1A4",
   "n": "Kinds of controls, and how to look at them",
   "f": [
    "d1d",
    "f3",
    "d1i"
   ]
  },
  {
   "c": "1B1",
   "n": "Running an audit like a project",
   "f": [
    "d1e"
   ]
  },
  {
   "c": "1B2",
   "n": "Tests and samples",
   "f": [
    "d1e",
    "d1j"
   ]
  },
  {
   "c": "1B3",
   "n": "Ways to collect proof",
   "f": [
    "d1f",
    "f6"
   ]
  },
  {
   "c": "1B4",
   "n": "Letting data do the work",
   "f": [
    "d1f",
    "d1h"
   ]
  },
  {
   "c": "1B5",
   "n": "Telling people the result",
   "f": [
    "d1g",
    "d1k"
   ]
  },
  {
   "c": "1B6",
   "n": "Checking the quality of our own audits",
   "f": [
    "d1g"
   ]
  },
  {
   "c": "2A1",
   "n": "Laws and rules from outside",
   "f": [
    "d2b",
    "d2h"
   ]
  },
  {
   "c": "2A2",
   "n": "Who leads IT, and where it is going",
   "f": [
    "d2a",
    "d2i",
    "d2k"
   ]
  },
  {
   "c": "2A3",
   "n": "House rules, from policy to work steps",
   "f": [
    "d2b"
   ]
  },
  {
   "c": "2A4",
   "n": "The map of the company's systems",
   "f": [
    "d2c"
   ]
  },
  {
   "c": "2A5",
   "n": "The risks of the whole company",
   "f": [
    "d2c",
    "d2g",
    "f3"
   ]
  },
  {
   "c": "2A6",
   "n": "Protecting personal data",
   "f": [
    "d2d",
    "d2h"
   ]
  },
  {
   "c": "2A7",
   "n": "Looking after data, and labelling it",
   "f": [
    "d2d",
    "d2k"
   ]
  },
  {
   "c": "2B1",
   "n": "People, money and equipment of IT",
   "f": [
    "d2e",
    "d2h"
   ]
  },
  {
   "c": "2B2",
   "n": "Choosing and watching suppliers",
   "f": [
    "d2e",
    "d2j"
   ]
  },
  {
   "c": "2B3",
   "n": "Measuring how well IT does",
   "f": [
    "d2f",
    "d2g"
   ]
  },
  {
   "c": "2B4",
   "n": "Quality in IT",
   "f": [
    "d2f",
    "d2k"
   ]
  },
  {
   "c": "3A1",
   "n": "Steering a project",
   "f": [
    "d3a",
    "d3i",
    "d3j"
   ]
  },
  {
   "c": "3A2",
   "n": "Is it worth it, and can it be done?",
   "f": [
    "d3b"
   ]
  },
  {
   "c": "3A3",
   "n": "Ways to build software",
   "f": [
    "d3c",
    "d3g"
   ]
  },
  {
   "c": "3A4",
   "n": "Choosing and designing controls early",
   "f": [
    "d3d",
    "d1k",
    "d3j"
   ]
  },
  {
   "c": "3B1",
   "n": "Testing before the start",
   "f": [
    "d3e",
    "d3h"
   ]
  },
  {
   "c": "3B2",
   "n": "Versions and releases",
   "f": [
    "d3e",
    "d3j"
   ]
  },
  {
   "c": "3B3",
   "n": "Moving systems and data to a new home",
   "f": [
    "d3f",
    "d3i"
   ]
  },
  {
   "c": "3B4",
   "n": "Looking back after the start",
   "f": [
    "d3f",
    "d3i"
   ]
  },
  {
   "c": "4A1",
   "n": "What IT is made of",
   "f": [
    "d4a",
    "d4j",
    "d4k",
    "d4n",
    "d4o",
    "f4"
   ]
  },
  {
   "c": "4A2",
   "n": "Knowing what you own",
   "f": [
    "d4a",
    "d4o"
   ]
  },
  {
   "c": "4A3",
   "n": "Night jobs and automation",
   "f": [
    "d4b",
    "d4q"
   ]
  },
  {
   "c": "4A4",
   "n": "How systems hand data to each other",
   "f": [
    "d4b"
   ]
  },
  {
   "c": "4A5",
   "n": "Tools that teams build or buy without IT",
   "f": [
    "d4b"
   ]
  },
  {
   "c": "4A6",
   "n": "Staying up, and being big enough",
   "f": [
    "d4c",
    "d4o"
   ]
  },
  {
   "c": "4A7",
   "n": "When something breaks, and why",
   "f": [
    "d4d",
    "d4o"
   ]
  },
  {
   "c": "4A8",
   "n": "Changes, settings and updates",
   "f": [
    "d4e"
   ]
  },
  {
   "c": "4A9",
   "n": "Keeping and protecting logs",
   "f": [
    "d4d"
   ]
  },
  {
   "c": "4A10",
   "n": "Promises about service",
   "f": [
    "d4c"
   ]
  },
  {
   "c": "4A11",
   "n": "Running databases",
   "f": [
    "d4b",
    "d4l"
   ]
  },
  {
   "c": "4B1",
   "n": "What hurts most when work stops",
   "f": [
    "d4f"
   ]
  },
  {
   "c": "4B2",
   "n": "Going on when a part fails",
   "f": [
    "d4f",
    "d4m"
   ]
  },
  {
   "c": "4B3",
   "n": "Backups, and getting data back",
   "f": [
    "d4g",
    "d4m"
   ]
  },
  {
   "c": "4B4",
   "n": "Keeping the business going in a crisis",
   "f": [
    "d4h",
    "d4p",
    "d4q"
   ]
  },
  {
   "c": "4B5",
   "n": "Bringing IT back after a disaster",
   "f": [
    "d4i",
    "d4p",
    "d4q"
   ]
  },
  {
   "c": "5A1",
   "n": "The rule book for security",
   "f": [
    "d5a",
    "f5"
   ]
  },
  {
   "c": "5A2",
   "n": "Doors, fire, water and power",
   "f": [
    "d5b",
    "d5o"
   ]
  },
  {
   "c": "5A3",
   "n": "Who are you, and what may you do?",
   "f": [
    "d5c",
    "d5j",
    "d5q",
    "d5t"
   ]
  },
  {
   "c": "5A4",
   "n": "Protecting networks and devices",
   "f": [
    "d5d",
    "d5k",
    "d5t"
   ]
  },
  {
   "c": "5A5",
   "n": "Stopping data from leaking out",
   "f": [
    "d5e"
   ]
  },
  {
   "c": "5A6",
   "n": "Encryption: data that only the right people can read",
   "f": [
    "d5e",
    "d5l"
   ]
  },
  {
   "c": "5A7",
   "n": "Certificates, and who vouches for them",
   "f": [
    "d5f",
    "d5l"
   ]
  },
  {
   "c": "5A8",
   "n": "Cloud and virtual machines",
   "f": [
    "d5g",
    "d5m"
   ]
  },
  {
   "c": "5A9",
   "n": "Phones, Wi-Fi and smart things",
   "f": [
    "d5g",
    "d5r"
   ]
  },
  {
   "c": "5B1",
   "n": "Teaching people to spot danger",
   "f": [
    "d5a",
    "d5s"
   ]
  },
  {
   "c": "5B2",
   "n": "How attackers get in",
   "f": [
    "d5h",
    "d5n",
    "d5t"
   ]
  },
  {
   "c": "5B3",
   "n": "Testing your own defences",
   "f": [
    "d5h",
    "d5s"
   ]
  },
  {
   "c": "5B4",
   "n": "Watching for trouble",
   "f": [
    "d5i",
    "d5n",
    "d5t"
   ]
  },
  {
   "c": "5B5",
   "n": "Reacting to an attack in the right order",
   "f": [
    "d5i",
    "d5o"
   ]
  },
  {
   "c": "5B6",
   "n": "Proof that holds up later",
   "f": [
    "d5i",
    "d5o"
   ]
  }
 ],
 "story": {
  "f": [
   [
    "Risk",
    "Something can go wrong with an asset",
    "f3"
   ],
   [
    "Control",
    "So we put a control in place",
    "f3"
   ],
   [
    "Technology",
    "Most controls live inside IT systems",
    "f4"
   ],
   [
    "Security",
    "They protect secrecy, correctness and access",
    "f5"
   ],
   [
    "Audit",
    "Someone independent checks that they work",
    "f2"
   ],
   [
    "Judgement",
    "And decides what the evidence really shows",
    "f6"
   ]
  ],
  "d1": [
   [
    "Charter",
    "The board gives audit its authority",
    "d1a"
   ],
   [
    "Risk",
    "Risk decides what to audit first",
    "d1c"
   ],
   [
    "Plan",
    "Scope, people and time are agreed",
    "d1e"
   ],
   [
    "Controls",
    "You find out which controls should exist",
    "d1d"
   ],
   [
    "Test",
    "You test them, often on a sample",
    "d1j"
   ],
   [
    "Evidence",
    "You collect proof that stands on its own",
    "d1f"
   ],
   [
    "Report",
    "You agree facts, then report",
    "d1k"
   ],
   [
    "Follow-up",
    "You check that the fix was made",
    "d1g"
   ]
  ],
  "d2": [
   [
    "Direction",
    "The board sets direction and risk appetite",
    "d2a"
   ],
   [
    "Rules",
    "Laws and policies turn direction into rules",
    "d2b"
   ],
   [
    "Risk",
    "Risks are found, measured and owned",
    "d2c"
   ],
   [
    "Data",
    "Data gets an owner and a class",
    "d2d"
   ],
   [
    "People",
    "Roles are split so no one can do it all",
    "d2i"
   ],
   [
    "Suppliers",
    "Some work goes outside, accountability stays",
    "d2j"
   ],
   [
    "Measure",
    "Results are measured and improved",
    "d2f"
   ]
  ],
  "d3": [
   [
    "Idea",
    "A business case explains why",
    "d3b"
   ],
   [
    "Project",
    "A sponsor, a plan and a budget",
    "d3a"
   ],
   [
    "Method",
    "A way of building is chosen",
    "d3c"
   ],
   [
    "Controls",
    "Controls are designed in, not added later",
    "d3d"
   ],
   [
    "Test",
    "Users confirm it does what they need",
    "d3e"
   ],
   [
    "Move",
    "Data and users move, with a way back",
    "d3f"
   ],
   [
    "Review",
    "Did the promised benefits arrive?",
    "d3i"
   ]
  ],
  "d4": [
   [
    "Assets",
    "Know what you have",
    "d4a"
   ],
   [
    "Run",
    "Jobs, interfaces and databases do the work",
    "d4b"
   ],
   [
    "Fix",
    "Incidents are restored, problems are removed",
    "d4d"
   ],
   [
    "Change",
    "Every change is approved, tested and recorded",
    "d4e"
   ],
   [
    "Impact",
    "Decide how long you can wait and what you can lose",
    "d4f"
   ],
   [
    "Backup",
    "Copy data often enough to meet that limit",
    "d4g"
   ],
   [
    "Continue",
    "Keep the business going, by hand if needed",
    "d4h"
   ],
   [
    "Recover",
    "Bring IT back at another place",
    "d4i"
   ]
  ],
  "d5": [
   [
    "Policy",
    "Rules and awareness come first",
    "d5a"
   ],
   [
    "Doors",
    "Protect the building and the power",
    "d5b"
   ],
   [
    "People",
    "Give the right access, remove it on time",
    "d5c"
   ],
   [
    "Network",
    "Filter, separate and watch traffic",
    "d5d"
   ],
   [
    "Data",
    "Classify, encrypt and stop leaks",
    "d5e"
   ],
   [
    "Trust",
    "Certificates prove who owns a key",
    "d5f"
   ],
   [
    "Attack",
    "Know how attackers work and test yourself",
    "d5h"
   ],
   [
    "Respond",
    "Detect, contain, clean, recover, learn",
    "d5i"
   ]
  ]
 }
});
