DATA("risks", {
 "floors": [
  {
   "id": "f0",
   "n": "Jargon",
   "b": "blob",
   "c": "violet",
   "a": "glasses",
   "q": "Residual! Substantive! Attestation! Lost yet?",
   "do": "Buries simple ideas under long words, so people nod and miss the risk.",
   "beat": "Ask for every word in plain language. The whole job is one chain: objective, risk, control, test, finding.",
   "trick": "It hides an easy answer behind a grand word.",
   "pic": {
    "k": "flow",
    "i": [
     "Objective|what we want",
     "Risk|what could stop it",
     "Control|what reduces it",
     "Test|does it work?",
     "Finding|the gap"
    ],
    "n": "Everything in audit hangs on this chain."
   },
   "talk": [
    [
     0,
     "It is your first day at Duskmere Finance, a bank. You are Adam. You are curious and you like puzzles, but you have never worked in audit."
    ],
    [
     0,
     "The lights went out last night, and nobody knows why."
    ],
    [
     "daniel",
     "Morning, Adam. I'm Daniel, your manager. Take this stamp and this torch."
    ],
    [
     "daniel",
     "Something moved into this building. One thing on every floor. Learn what each one is, and you can beat it."
    ]
   ]
  },
  {
   "id": "f1",
   "n": "The Fog",
   "b": "cloud",
   "c": "grey",
   "a": "",
   "q": "Two answers look right, don't they?",
   "do": "Makes two or three options look true, so you pick a good answer and miss the best one.",
   "beat": "Find the key word (FIRST, BEST, MOST) and answer as the independent auditor, not as the engineer.",
   "trick": "It loves a fix that the auditor should never make.",
   "pic": {
    "k": "bars",
    "i": [
     [
      "1 Audit process",
      18
     ],
     [
      "2 Governance",
      18
     ],
     [
      "3 Building systems",
      12
     ],
     [
      "4 Operations and resilience",
      26
     ],
     [
      "5 Protecting information",
      26
     ]
    ],
    "u": "%",
    "n": "Domains 4 and 5 together are more than half of the exam."
   },
   "talk": [
    [
     0,
     "Daniel puts a thick book on your desk."
    ],
    [
     "daniel",
     "Get your CISA within a year. But don't memorise. Learn to think like us."
    ],
    [
     "adam",
     "Where do I start?"
    ],
    [
     "daniel",
     "Right here. Seventy-six floors, Adam. By the time you reach the roof, you will see the whole exam from above."
    ]
   ]
  },
  {
   "id": "f2",
   "n": "The Fixer",
   "b": "robot",
   "c": "blue",
   "a": "wrench",
   "q": "Let me repair that for you. Then you can audit it!",
   "do": "Tempts the auditor to fix, run or approve things. Then nobody independent is left to check them.",
   "beat": "Audit assesses, reports and recommends. Management decides and fixes.",
   "trick": "Any option where the auditor implements the control is its bait.",
   "pic": {
    "k": "vs",
    "a": [
     "Auditor",
     "tests",
     "reports",
     "recommends",
     "follows up"
    ],
    "b": [
     "Management",
     "owns the risk",
     "sets controls",
     "fixes weaknesses",
     "accepts risk"
    ],
    "n": "If audit fixes it, nobody is left to audit it."
   },
   "talk": [
    [
     "adam",
     "We found the problems. Why can't we simply fix them?"
    ],
    [
     "daniel",
     "If we fix it, who audits our fix?"
    ],
    [
     "daniel",
     "The board pays us to tell them the truth, independently. Management owns the fixing."
    ]
   ]
  },
  {
   "id": "f3",
   "n": "Residue",
   "b": "blob",
   "c": "lime",
   "a": "drip",
   "q": "You cleaned up? Some of me is always left.",
   "do": "Stays behind after the controls are in place, and grows when nobody measures it.",
   "beat": "Inherent risk less the effect of controls leaves residual risk. Compare it with risk appetite, then mitigate, transfer, avoid or accept.",
   "trick": "It says insurance makes the risk someone else's. Accountability never moves.",
   "pic": {
    "k": "sum",
    "i": [
     "Inherent risk|before controls",
     "−",
     "Controls|what they stop",
     "=",
     "Residual risk|what is left"
    ],
    "hi": 4,
    "n": "Management compares what is left with its risk appetite."
   },
   "talk": [
    [
     "daniel",
     "This is Loanfern, our loan system. What could go wrong here?"
    ],
    [
     "adam",
     "Hackers?"
    ],
    [
     "daniel",
     "Sure. But also a clerk keying the wrong amount, a developer changing code without approval, or a flood in the server room."
    ],
    [
     "daniel",
     "All of those are risks. Our job is to see whether the controls are good enough for each."
    ]
   ]
  },
  {
   "id": "f4",
   "n": "Layer Worm",
   "b": "worm",
   "c": "pink",
   "a": "",
   "q": "Your app is well guarded. I came in from underneath.",
   "do": "Goes under the application and changes the data in the database or the operating system.",
   "beat": "Check the controls on every layer, from hardware up to the application.",
   "trick": "It shows you one strong application and hopes you stop there.",
   "pic": {
    "k": "stack",
    "i": [
     "Application|what people use",
     "Database|where the data lives",
     "Operating system|runs the machine",
     "Hardware|the machine itself"
    ],
    "bot": "A weak layer below undoes a strong one above",
    "n": "Always look underneath the application."
   },
   "talk": [
    [
     0,
     "You follow one loan application through the bank. A customer fills in a web form. The request travels over the internet to the bank's network. A web server passes it to Loanfern, which stores it in a database."
    ],
    [
     "daniel",
     "Every hop is a place where something can go wrong, and a place for a control."
    ]
   ]
  },
  {
   "id": "f5",
   "n": "Triple Trouble",
   "b": "twin",
   "c": "red",
   "a": "three",
   "q": "I read it. I changed it. I broke it.",
   "do": "One head leaks secrets, one changes data and one takes systems down.",
   "beat": "Name which one is hit: confidentiality, integrity or availability. Then pick the control for that one.",
   "trick": "It offers you encryption when the problem is integrity.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Confidentiality",
      "only the right people see it"
     ],
     [
      "Integrity",
      "nobody changed it wrongly"
     ],
     [
      "Availability",
      "it works when you need it"
     ]
    ],
    "n": "First ask: which of the three is hit?"
   },
   "talk": [
    [
     "marcus",
     "Marcus Lee. I'm the chief information security officer here."
    ],
    [
     "adam",
     "What do you do all day?"
    ],
    [
     "marcus",
     "I keep the right information secret, correct and available, and I prove who did what."
    ]
   ]
  },
  {
   "id": "f6",
   "n": "Hearsay",
   "b": "ghost",
   "c": "pink",
   "a": "",
   "q": "Trust me. The manager said it's fine.",
   "do": "Passes off what people say as proof.",
   "beat": "Get it yourself, in writing, from an independent source.",
   "trick": "The more senior the speaker, the stronger it feels. It is still only inquiry.",
   "pic": {
    "k": "stack",
    "i": [
     "Confirmed by an outsider|sent straight to you",
     "Original document|from their files",
     "Photocopy|could be changed",
     "Spoken answer|only a starting point"
    ],
    "top": "Strongest",
    "bot": "Weakest",
    "n": "Independent, direct, original and written beats a confident voice."
   },
   "talk": [
    [
     0,
     "You bring Daniel a printed summary of access reviews from the IT team."
    ],
    [
     "daniel",
     "Did you see the system yourself? Who wrote this summary?"
    ],
    [
     "adam",
     "So evidence I cannot verify is weak evidence."
    ]
   ]
  },
  {
   "id": "d1a",
   "n": "Bias Bat",
   "b": "bat",
   "c": "violet",
   "a": "bow",
   "q": "We're friends, aren't we? Write something nice.",
   "do": "Whispers favours and friendships into the auditor's ear until the report leans.",
   "beat": "Disclose any threat to independence at once. The charter, approved by the board or audit committee, gives audit its authority.",
   "trick": "It says guidelines are mandatory. Only the standards are.",
   "pic": {
    "k": "stack",
    "i": [
     "Standards|you must",
     "Guidelines|you should, or explain why",
     "Tools and techniques|examples that help"
    ],
    "top": "Most binding",
    "bot": "Least binding",
    "n": "Mandatory means the standards."
   },
   "talk": [
    [
     "sarah",
     "Before anything else, Adam, read our audit charter."
    ],
    [
     "adam",
     "It's one page."
    ],
    [
     "sarah",
     "This page is why the CIO has to give you access to the systems. Without it, you're just a curious visitor."
    ]
   ]
  },
  {
   "id": "d1b",
   "n": "Old News",
   "b": "paper",
   "c": "grey",
   "a": "date",
   "q": "The controls were fine! On one day. Last year.",
   "do": "Hands you an assurance report with the wrong period, the wrong scope or a hidden exception.",
   "beat": "Read the scope, the period, the exceptions and the controls you must run yourself.",
   "trick": "A Type 1 report proves design on one date. It says nothing about the rest of the year.",
   "pic": {
    "k": "vs",
    "a": [
     "Type 1: a photo",
     "one date",
     "is the design good?"
    ],
    "b": [
     "Type 2: a film",
     "a whole period",
     "did it work all the time?"
    ],
    "n": "To rely on a supplier's controls all year, you need the film."
   },
   "talk": [
    [
     0,
     "Duskmere outsources its card payments to a company called Tarnwick."
    ],
    [
     "daniel",
     "We can't audit Tarnwick ourselves, so we use this independent report on their controls."
    ],
    [
     "daniel",
     "But first check that it covers what we rely on, and for the right period."
    ]
   ]
  },
  {
   "id": "d1c",
   "n": "Comfort Zone",
   "b": "blob",
   "c": "butter",
   "a": "sleepy",
   "q": "Audit the canteen again. It's so nice there.",
   "do": "Pulls audit time to easy, familiar areas while the risky ones go untested.",
   "beat": "Understand the business, rank the audit universe by risk, and have the audit committee approve the plan.",
   "trick": "Of the three parts of audit risk, you control only detection risk.",
   "pic": {
    "k": "sum",
    "i": [
     "Inherent|before controls",
     "×",
     "Control|controls miss it",
     "×",
     "Detection|you miss it",
     "=",
     "Audit risk"
    ],
    "hi": 4,
    "n": "Detection is the only part the auditor controls: test more, or test better."
   },
   "talk": [
    [
     0,
     "Sarah is building next year's plan. There are 140 areas to audit, and time for 25 audits."
    ],
    [
     "adam",
     "How do you choose?"
    ],
    [
     "sarah",
     "We rank them by risk. Not by what's easy, and not by what the CIO prefers."
    ]
   ]
  },
  {
   "id": "d1d",
   "n": "Paper Tiger",
   "b": "paper",
   "c": "orange",
   "a": "stripes",
   "q": "Look at my lovely procedure. Nobody follows it.",
   "do": "Looks like a control on paper and does nothing in real life.",
   "beat": "Test the design first: could it work? Then the operation: did it work all period?",
   "trick": "A log that nobody reads is not a detective control.",
   "pic": {
    "k": "flow",
    "i": [
     "Deter|warning sign",
     "Prevent|locked door",
     "Incident",
     "Detect|alarm",
     "Correct|restore"
    ],
    "hi": 2,
    "n": "Controls act before, during and after something goes wrong."
   },
   "talk": [
    [
     "tom",
     "Here you go. A report of every database change. It runs each day."
    ],
    [
     "adam",
     "Who reads this?"
    ],
    [
     0,
     "Tom shrugs. You write your first real finding: a detective control that does not operate."
    ]
   ]
  },
  {
   "id": "d1e",
   "n": "Cherry Picker",
   "b": "twin",
   "c": "red",
   "a": "cherry",
   "q": "I chose the best 25 for you. All perfect!",
   "do": "Lets the auditee choose the sample, so every item looks clean.",
   "beat": "The auditor selects. Attribute sampling answers yes or no, variable sampling gives amounts, discovery sampling hunts one rare fraud.",
   "trick": "Higher confidence means a bigger sample, not a smaller one.",
   "pic": {
    "k": "tree",
    "r": "What do you want to know?",
    "i": [
     [
      "Is the control followed?",
      "Attribute"
     ],
     [
      "How much money is wrong?",
      "Variable"
     ],
     [
      "Is there even one fraud?",
      "Discovery"
     ]
    ],
    "n": "The question decides the method."
   },
   "talk": [
    [
     "adam",
     "Thirty thousand payment approvals. I can't test them all."
    ],
    [
     "daniel",
     "You don't have to. Pick 60 at random, and you can still say something true about all 30,000."
    ],
    [
     "daniel",
     "As long as the selection is unbiased, and you choose the items, not the people you audit."
    ]
   ]
  },
  {
   "id": "d1f",
   "n": "Missing Rows",
   "b": "robot",
   "c": "teal",
   "a": "gap",
   "q": "Two million rows. Well, almost.",
   "do": "Gives your analysis an incomplete file, so the result looks clean and is wrong.",
   "beat": "Before any test, agree the record count and control totals with the source system.",
   "trick": "Testing everything removes sampling risk. It does not repair bad data.",
   "pic": {
    "k": "flow",
    "i": [
     "Ask a question",
     "Get the data",
     "Is it complete?|counts and totals",
     "Run the test",
     "Follow up exceptions"
    ],
    "hi": 2,
    "n": "Complete first, clever second."
   },
   "talk": [
    [
     "emily",
     "Here's your extract, Adam. Two million payment records."
    ],
    [
     "daniel",
     "Before you run anything: how do you know this file is complete?"
    ],
    [
     0,
     "You compare the record count and the total value with the system's own control totals. Only then do you start."
    ]
   ]
  },
  {
   "id": "d1g",
   "n": "Sugar Coat",
   "b": "blob",
   "c": "pink",
   "a": "bow",
   "q": "Let's call it 'an area for improvement'.",
   "do": "Softens findings until nobody acts, or lets an argument delete them.",
   "beat": "Keep a supported finding, print management's response beside it, and check the fix with evidence.",
   "trick": "The exit meeting confirms facts. It does not trade findings away.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Criteria",
      "what should be"
     ],
     [
      "Condition",
      "what is"
     ],
     [
      "Cause",
      "why it happened"
     ],
     [
      "Effect",
      "so what?"
     ],
     [
      "Recommendation",
      "what to do"
     ]
    ],
    "n": "Five parts, and every finding needs all of them."
   },
   "talk": [
    [
     "claire",
     "I disagree with this finding on missing patches."
    ],
    [
     "sarah",
     "Do you have new evidence, Claire?"
    ],
    [
     "claire",
     "No."
    ],
    [
     "sarah",
     "Then your response goes into the report, and the finding stays. Facts we correct. Substance stays."
    ]
   ]
  },
  {
   "id": "d1h",
   "n": "Late O'Clock",
   "b": "clock",
   "c": "orange",
   "a": "",
   "q": "See you at the yearly audit. In eleven months.",
   "do": "Lets errors sit in live transactions until the yearly audit finds them.",
   "beat": "Embedded audit modules, hooks, snapshots and an integrated test facility test while the system runs.",
   "trick": "Continuous monitoring is management's job. Continuous auditing is audit's.",
   "pic": {
    "k": "vs",
    "a": [
     "Continuous auditing",
     "done by audit",
     "gives assurance"
    ],
    "b": [
     "Continuous monitoring",
     "done by management",
     "runs the business"
    ],
    "n": "Same tools, different owner. They are easy to swap."
   },
   "talk": [
    [
     "sarah",
     "Adam, how long does a duplicate payment stay hidden here?"
    ],
    [
     "adam",
     "Until the yearly audit."
    ],
    [
     "sarah",
     "Then let's stop waiting a year."
    ]
   ]
  },
  {
   "id": "d1i",
   "n": "Phantom Order",
   "b": "ghost",
   "c": "sky",
   "a": "cart",
   "q": "Somebody ordered 500 chairs. It wasn't you.",
   "do": "Sends orders from computer to computer with no person to check them.",
   "beat": "Authenticate the partner, number the messages, look for gaps, and ask for an acknowledgement.",
   "trick": "In EDI the greatest risk is an unauthorised transaction, not a slow one.",
   "pic": {
    "k": "flow",
    "i": [
     "Buyer's system",
     "Standard format",
     "Secure line",
     "Supplier checks sender",
     "Acknowledgement"
    ],
    "hi": 4,
    "n": "The acknowledgement proves that the message arrived."
   },
   "talk": [
    [
     0,
     "In one month you audit an online shop, a supplier link and a payment service."
    ],
    [
     "adam",
     "Three different worlds."
    ],
    [
     "daniel",
     "Different screens, but the same questions. Who sent it? Did it all arrive? Was it changed?"
    ]
   ]
  },
  {
   "id": "d1j",
   "n": "Old Habit",
   "b": "golem",
   "c": "brown",
   "a": "moss",
   "q": "Test 25. Why? We always test 25.",
   "do": "Sets the sample size by habit, so the conclusion means nothing.",
   "beat": "Let four things decide the size: confidence, expected errors, tolerable errors and spread.",
   "trick": "Accepting a control that does not work is the worse mistake.",
   "pic": {
    "k": "updown",
    "ul": "Bigger sample",
    "up": [
     "Higher confidence",
     "More expected errors",
     "Wider spread of values"
    ],
    "dl": "Smaller sample",
    "dn": [
     "Higher tolerable error",
     "Strong internal controls"
    ],
    "n": "The more sure you must be, the more you must test."
   },
   "talk": [
    [
     "adam",
     "I'll test 25 items. We always do."
    ],
    [
     "daniel",
     "How sure do you want to be? How many errors do you expect? How many can you live with?"
    ],
    [
     0,
     "You start again."
    ]
   ]
  },
  {
   "id": "d1k",
   "n": "Surprise!",
   "b": "chest",
   "c": "coral",
   "a": "spring",
   "q": "They'll read it for the first time in the final report!",
   "do": "Springs a finding on management in the final report and starts a month of arguing.",
   "beat": "Share findings as you go and confirm the facts at the closing meeting.",
   "trick": "Adverse means 'I looked, and it is bad'. A disclaimer means 'I could not look'.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Unqualified",
      "all good"
     ],
     [
      "Qualified",
      "good, except for one thing"
     ],
     [
      "Adverse",
      "I looked, and it is bad"
     ],
     [
      "Disclaimer",
      "I could not find out"
     ]
    ],
    "n": "Four opinions. Disclaimer is not the same as adverse."
   },
   "talk": [
    [
     "adam",
     "The testing is finished. I'm sending the report."
    ],
    [
     "daniel",
     "Have you told them yet?"
    ],
    [
     "daniel",
     "If the first time they see a finding is in the report, you will spend a month arguing about facts."
    ]
   ]
  },
  {
   "id": "d2a",
   "n": "Two Captains",
   "b": "twin",
   "c": "navy",
   "a": "hats",
   "q": "Left! No, right! Who decides? Nobody!",
   "do": "Lets IT run with no clear owner, so projects serve departments and not the business.",
   "beat": "The board is accountable. It evaluates, directs and monitors, and IT strategy starts from business strategy.",
   "trick": "It blames the CIO. Accountability for governance stays with the board.",
   "pic": {
    "k": "loop",
    "i": [
     "Evaluate",
     "Direct",
     "Monitor"
    ],
    "c": "The board",
    "n": "Governance steers. Management rows."
   },
   "talk": [
    [
     0,
     "The board wants to grow digital lending."
    ],
    [
     "claire",
     "My plan for this year: upgrade the data centre."
    ],
    [
     "helen",
     "How does that help us lend online?"
    ],
    [
     0,
     "That one question is what strategic alignment is about."
    ]
   ]
  },
  {
   "id": "d2b",
   "n": "Loophole",
   "b": "cable",
   "c": "plum",
   "a": "ring",
   "q": "The policy says 'should'. I love 'should'.",
   "do": "Slips through rules that nobody approved, updated or enforced.",
   "beat": "First find which laws apply. Then link law to policy, standard, procedure and system setting.",
   "trick": "An exception is fine only if it is approved, risk-assessed, time-limited and tracked.",
   "pic": {
    "k": "stack",
    "i": [
     "Policy|what we want, from the top",
     "Standard|the exact rule",
     "Procedure|step by step",
     "Guideline|advice, not a must"
    ],
    "top": "General",
    "bot": "Detailed",
    "n": "Guidelines advise. The other three bind."
   },
   "talk": [
    [
     0,
     "A regulator asks for proof that customer data is kept only as long as the law allows."
    ],
    [
     "g2",
     "We have known about this rule for years.",
     "Legal"
    ],
    [
     "tom",
     "Nobody ever told IT."
    ],
    [
     "adam",
     "So compliance needs a working chain: from the law, to a policy, to a setting in the system."
    ]
   ]
  },
  {
   "id": "d2c",
   "n": "Silo",
   "b": "totem",
   "c": "sky",
   "a": "",
   "q": "Three databases. Three truths. No map.",
   "do": "Lets each department buy systems and judge risk alone, so nobody sees the whole.",
   "beat": "One architecture, one risk scale and a named owner for every risk.",
   "trick": "'The IT department' is not a risk owner. A named manager is.",
   "pic": {
    "k": "loop",
    "i": [
     "Context and appetite",
     "Identify",
     "Assess",
     "Treat",
     "Monitor"
    ],
    "c": "Risk",
    "n": "IT risk goes round the same wheel as every other business risk."
   },
   "talk": [
    [
     0,
     "Three departments each bought their own customer database. Nobody owns the big picture."
    ],
    [
     "daniel",
     "That is what enterprise architecture prevents. And enterprise risk management should have flagged it."
    ]
   ]
  },
  {
   "id": "d2d",
   "n": "Nosy",
   "b": "eye",
   "c": "mint",
   "a": "",
   "q": "You gave your address for a loan. I'll sell you socks with it.",
   "do": "Uses personal data for things people never agreed to.",
   "beat": "Collect less, use it only for the stated purpose, and let the data owner classify it.",
   "trick": "Security is not privacy. Well-protected data can still be misused.",
   "pic": {
    "k": "vs",
    "a": [
     "Data owner",
     "from the business",
     "decides the class",
     "decides who gets in"
    ],
    "b": [
     "Data custodian",
     "often IT",
     "protects it",
     "backs it up"
    ],
    "n": "The owner decides. The custodian does."
   },
   "talk": [
    [
     0,
     "Marketing wants to use the data of loan applicants to sell insurance."
    ],
    [
     "adam",
     "Did the customers agree to that purpose?"
    ],
    [
     "g2",
     "Now you're thinking like a privacy auditor.",
     "Privacy officer"
    ]
   ]
  },
  {
   "id": "d2e",
   "n": "Blame Shifter",
   "b": "mask",
   "c": "orange",
   "a": "",
   "q": "Ask the supplier. Or the supplier's supplier.",
   "do": "Makes a company believe that outsourced work is outsourced blame.",
   "beat": "Put service levels, security, right to audit and an exit plan in the contract. Then check the numbers yourself.",
   "trick": "Accountability never moves to the vendor.",
   "pic": {
    "k": "move",
    "from": "Your company",
    "to": "Vendor",
    "go": "The work",
    "stay": "Accountability",
    "n": "You can hand over the work. You keep the blame."
   },
   "talk": [
    [
     "ana",
     "This is our contract with Oxbarrow. They run the help desk and the servers."
    ],
    [
     "adam",
     "I see price and uptime. I see no right to audit. And how do we get out of it?"
    ],
    [
     "ana",
     "There is no exit clause."
    ]
   ]
  },
  {
   "id": "d2f",
   "n": "Vanity",
   "b": "puffer",
   "c": "butter",
   "a": "medal",
   "q": "99% of tickets closed! Solved? Who asked?",
   "do": "Reports numbers that look good and say nothing.",
   "beat": "Measure what the business needs, with clear targets, on a balanced scorecard.",
   "trick": "The best maturity level is the one the business needs, not always the highest.",
   "pic": {
    "k": "four",
    "i": [
     "Financial|does IT pay off?",
     "Customer|are users happy?",
     "Internal process|do we work well?",
     "Learning and growth|are we ready for tomorrow?"
    ],
    "n": "A balanced scorecard looks from four sides, not only at cost."
   },
   "talk": [
    [
     0,
     "Duskmere judges its IT on cost alone."
    ],
    [
     "helen",
     "Customers complain about the app. How bad is it?"
    ],
    [
     0,
     "Nobody has a measure."
    ],
    [
     "daniel",
     "Let's recommend a balanced scorecard."
    ]
   ]
  },
  {
   "id": "d2g",
   "n": "Gut Feeling",
   "b": "blob",
   "c": "red",
   "a": "belly",
   "q": "90,000 for a firewall? Feels right.",
   "do": "Spends money on feelings, so small risks get expensive controls.",
   "beat": "Work out the loss in a year and compare it with the cost of the control.",
   "trick": "A control that costs more than the yearly loss it prevents is usually not worth it.",
   "pic": {
    "k": "sum",
    "i": [
     "One loss|SLE",
     "×",
     "Times a year|ARO",
     "=",
     "Yearly loss|ALE"
    ],
    "hi": 4,
    "n": "Compare the yearly loss with the yearly cost of the control."
   },
   "talk": [
    [
     "claire",
     "We need this firewall. It costs 90,000. It is essential."
    ],
    [
     "adam",
     "What would we lose in a year without it?"
    ],
    [
     0,
     "The room goes quiet. Then someone opens a spreadsheet."
    ]
   ]
  },
  {
   "id": "d2h",
   "n": "Walkout",
   "b": "ghost",
   "c": "orange",
   "a": "badge",
   "q": "I resigned on Friday. My badge still works.",
   "do": "Leaves the company and keeps the badge, the laptop and the admin account.",
   "beat": "In a dismissal, access goes first, at the moment the person is told.",
   "trick": "The controller decides why data is used. The processor only follows instructions.",
   "pic": {
    "k": "flow",
    "i": [
     "Decide with HR",
     "Prepare",
     "Tell them and cut access",
     "Collect badge and laptop",
     "Inform the team"
    ],
    "hi": 2,
    "n": "Access goes at the same moment as the news."
   },
   "talk": [
    [
     0,
     "An engineer resigns on Friday. On Monday he still has his badge, a laptop and admin access."
    ],
    [
     "daniel",
     "Three controls failed over one weekend. Find out which ones."
    ]
   ]
  },
  {
   "id": "d2i",
   "n": "Many Hats",
   "b": "totem",
   "c": "coral",
   "a": "hats",
   "q": "I write it, I test it, I approve it. So efficient!",
   "do": "Gives one person jobs that should check each other.",
   "beat": "Keep building, running, approving and checking apart. If you cannot, add an independent review.",
   "trick": "The strategy committee advises the board. The steering committee chooses projects.",
   "pic": {
    "k": "apart",
    "i": [
     [
      "Writes the code",
      "Moves it live"
     ],
     [
      "Asks for access",
      "Approves access"
     ],
     [
      "Enters a payment",
      "Approves it"
     ],
     [
      "Runs the database",
      "Reviews its logs"
     ]
    ],
    "n": "Two jobs that check each other need two people."
   },
   "talk": [
    [
     0,
     "In the branch office, Omar runs the network, writes the scripts and also looks after security."
    ],
    [
     "g1",
     "Very efficient.",
     "Branch manager"
    ],
    [
     "adam",
     "Very risky."
    ]
   ]
  },
  {
   "id": "d2j",
   "n": "Long Distance",
   "b": "cable",
   "c": "teal",
   "a": "phone",
   "q": "It's a holiday here. Call back on Monday.",
   "do": "Answers nobody when the service sits in another country, another law and another time zone.",
   "beat": "Keep core skills at home, check local law, and pass your terms on to every subcontractor.",
   "trick": "A missing right to audit is serious when there is no independent report either.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "On site",
      "in your building"
     ],
     [
      "Offsite",
      "in the same region"
     ],
     [
      "Offshore",
      "in another country"
     ]
    ],
    "n": "The further away it is, the more the contract has to do."
   },
   "talk": [
    [
     0,
     "Duskmere moves its night support to another country. On the first public holiday there, nobody answers the phone."
    ],
    [
     "sarah",
     "Who read the calendar?"
    ]
   ]
  },
  {
   "id": "d2k",
   "n": "Buzzword",
   "b": "bug",
   "c": "butter",
   "a": "",
   "q": "Synergy! Kaizen! Data lake! Bzzzz!",
   "do": "Uses grand names so that nobody asks what they mean.",
   "beat": "Give each tool one plain line. SWOT looks inside and outside. Kaizen means small steps, all the time.",
   "trick": "A patent makes the idea public. A trade secret does the opposite.",
   "pic": {
    "k": "flow",
    "i": [
     "Source systems",
     "Data lake|raw",
     "Warehouse|clean, organised",
     "OLAP|slice and compare",
     "Decision"
    ],
    "n": "A lake holds raw data. A warehouse holds clean data."
   },
   "talk": [
    [
     0,
     "At a strategy day you hear SWOT, Kaizen, technical debt and data lake, all in one hour."
    ],
    [
     "adam",
     "I wrote them down. I have no idea what they mean."
    ],
    [
     "daniel",
     "Look them up tonight. Books about IT are full of words like these."
    ],
    [
     0,
     "That evening you find that each one is a simple idea with a grand name."
    ]
   ]
  },
  {
   "id": "d3a",
   "n": "Green Report",
   "b": "melon",
   "c": "mint",
   "a": "",
   "q": "Status: green! Please don't cut me open.",
   "do": "Reports green on the outside while the project is red inside.",
   "beat": "The sponsor owns the benefits, changes need formal approval, and the critical path shows the real delay.",
   "trick": "Any delay on the critical path delays the whole project.",
   "pic": {
    "k": "tri",
    "i": [
     "Scope",
     "Time",
     "Cost"
    ],
    "c": "Quality",
    "n": "Pull one corner and the other two move."
   },
   "talk": [
    [
     0,
     "Duskmere is replacing Loanfern. Lucas is the sponsor. The project is six months old."
    ],
    [
     "lucas",
     "Look, the status report says green."
    ],
    [
     "adam",
     "You are 40% over budget."
    ]
   ]
  },
  {
   "id": "d3b",
   "n": "Iceberg",
   "b": "berg",
   "c": "sky",
   "a": "",
   "q": "Only the price is showing. Nice and small, isn't it?",
   "do": "Shows the licence price and hides setup, training, support and exit.",
   "beat": "Count the total cost of ownership, and check the business case at every stage.",
   "trick": "If the business case no longer holds, stopping is a valid answer.",
   "pic": {
    "k": "berg",
    "top": "Purchase price",
    "under": [
     "Setup",
     "Training",
     "Support",
     "Upgrades",
     "Exit"
    ],
    "n": "Total cost of ownership is the whole iceberg."
   },
   "talk": [
    [
     0,
     "Duskmere approved a new loan system because of one number: the licence price."
    ],
    [
     "adam",
     "Where did implementation, training, support and upgrades go?"
    ],
    [
     "lucas",
     "Nobody added those."
    ]
   ]
  },
  {
   "id": "d3c",
   "n": "Code Cowboy",
   "b": "flame",
   "c": "orange",
   "a": "hat",
   "q": "Review? Documents? We're agile, partner!",
   "do": "Uses the word 'agile' as an excuse to skip controls.",
   "beat": "Every method needs controls. In agile they sit inside each sprint, and the product owner accepts the work.",
   "trick": "Waterfall suits stable needs. Agile suits changing ones.",
   "pic": {
    "k": "vs",
    "a": [
     "Waterfall",
     "one step after another",
     "needs are stable"
    ],
    "b": [
     "Agile",
     "short sprints, feedback",
     "needs change"
    ],
    "n": "Different rhythm, same need for control."
   },
   "talk": [
    [
     0,
     "The mobile team works in two-week sprints."
    ],
    [
     "g3",
     "We don't need documentation or code reviews. Working software is what matters.",
     "Developer"
    ],
    [
     0,
     "You disagree, politely."
    ]
   ]
  },
  {
   "id": "d3d",
   "n": "Fat Finger",
   "b": "finger",
   "c": "coral",
   "a": "",
   "q": "300 hours of overtime? Approved!",
   "do": "Types one wrong key, and the system pays it.",
   "beat": "Check data where it enters: limit, range, format, check digit. Then use control totals.",
   "trick": "A hash total means nothing as a number. It only shows that something changed.",
   "pic": {
    "k": "flow",
    "i": [
     "Input|limit, range, check digit",
     "Processing|run-to-run totals",
     "Output|review, safe delivery"
    ],
    "hi": 0,
    "n": "The cheapest place to stop an error is where it enters."
   },
   "talk": [
    [
     0,
     "A clerk keyed 300 hours of overtime for one week, and the payroll system paid it."
    ],
    [
     "adam",
     "A week has 168 hours."
    ],
    [
     "daniel",
     "So what do you recommend?"
    ],
    [
     "adam",
     "A limit check on hours, right where they are typed in."
    ]
   ]
  },
  {
   "id": "d3e",
   "n": "Works On My Machine",
   "b": "robot",
   "c": "butter",
   "a": "",
   "q": "It works on my machine! Ship it!",
   "do": "Sends untested code live and puts real customer data in the test room.",
   "beat": "Unit, integration, system, user acceptance. Then release an approved build, moved by someone else, with a way back.",
   "trick": "Regression testing asks one thing: did the change break what worked before?",
   "pic": {
    "k": "flow",
    "i": [
     "Unit|one piece",
     "Integration|pieces together",
     "System|the whole",
     "User acceptance|the business says yes"
    ],
    "hi": 3,
    "n": "The last yes belongs to the business users."
   },
   "talk": [
    [
     "g3",
     "To save time, we copied the whole customer database into the test system.",
     "Test lead"
    ],
    [
     "adam",
     "With real names and ID numbers? Who can get in there?"
    ],
    [
     "g3",
     "Forty contractors.",
     "Test lead"
    ],
    [
     0,
     "This finding writes itself."
    ]
   ]
  },
  {
   "id": "d3f",
   "n": "Lost Luggage",
   "b": "chest",
   "c": "sky",
   "a": "case",
   "q": "Two million accounts left. One point nine arrived.",
   "do": "Loses records on the way to the new system, and nobody counts.",
   "beat": "Compare record counts and balance totals on both sides, and let the data owner sign off.",
   "trick": "A post-implementation review starts from the original objectives and business case.",
   "pic": {
    "k": "stack",
    "i": [
     "Parallel|old and new run together",
     "Phased|part by part",
     "Pilot|one site first",
     "Direct cutover|all at once"
    ],
    "top": "Safest",
    "bot": "Riskiest",
    "n": "The less you overlap, the more you risk."
   },
   "talk": [
    [
     0,
     "Duskmere moved 2 million loan accounts to the new core system."
    ],
    [
     "tom",
     "It went fine."
    ],
    [
     "adam",
     "Can I see the record counts and the balance totals from both systems?"
    ],
    [
     0,
     "There are none."
    ]
   ]
  },
  {
   "id": "d3g",
   "n": "Guesstimate",
   "b": "puffer",
   "c": "blue",
   "a": "",
   "q": "Four months. Or nine. It depends!",
   "do": "Guesses the size of the software, so the budget breaks.",
   "beat": "Function points count what the user gets. A timebox fixes the date and lets the scope move.",
   "trick": "An escrow deposit that is never updated is almost worthless.",
   "pic": {
    "k": "flow",
    "i": [
     "Supplier",
     "Neutral third party|holds the source code",
     "You|get it if the supplier fails"
    ],
    "hi": 1,
    "n": "Escrow only helps if the deposit is updated with every release."
   },
   "talk": [
    [
     0,
     "Three suppliers quote for the same system. One says 4 months, one says 9 months, and one says it depends."
    ],
    [
     "adam",
     "How did you measure the size?"
    ],
    [
     0,
     "Only one of them has an answer."
    ],
    [
     "daniel",
     "Then you know which quote to trust."
    ]
   ]
  },
  {
   "id": "d3h",
   "n": "Half Done",
   "b": "blob",
   "c": "sky",
   "a": "half",
   "q": "Money left account A. Account B? Not yet!",
   "do": "Stops a transaction in the middle and leaves the data wrong.",
   "beat": "ACID keeps a transaction whole: all or nothing, by the rules, kept apart, saved for good.",
   "trick": "Certification is technical. Accreditation is management accepting the risk.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Atomic",
      "all or nothing"
     ],
     [
      "Consistent",
      "the rules still hold"
     ],
     [
      "Isolated",
      "no mixing with others"
     ],
     [
      "Durable",
      "saved for good"
     ]
    ],
    "n": "ACID. If money left but never arrived, atomicity failed."
   },
   "talk": [
    [
     0,
     "A payment file arrives with one digit changed. Nobody touched it."
    ],
    [
     "omar",
     "Lines drop bits."
    ],
    [
     "adam",
     "Then how did we catch it?"
    ]
   ]
  },
  {
   "id": "d3i",
   "n": "Shiny Brochure",
   "b": "paper",
   "c": "butter",
   "a": "star",
   "q": "Fast! New! Does it fit? Who knows!",
   "do": "Sells you what looks good instead of what you need.",
   "beat": "Write the requirements first, test against them, and pay the last part after acceptance.",
   "trick": "OBS shows the product. WBS shows the work.",
   "pic": {
    "k": "flow",
    "i": [
     "Requirements",
     "Invite offers",
     "Score them",
     "Contract",
     "Acceptance test",
     "Last payment"
    ],
    "hi": 4,
    "n": "No acceptance, no last payment."
   },
   "talk": [
    [
     0,
     "The new servers arrive. They are fast, new, and do not fit the racks."
    ],
    [
     "adam",
     "Who wrote the requirements?"
    ],
    [
     "g1",
     "We copied the brochure.",
     "Buyer"
    ]
   ]
  },
  {
   "id": "d3j",
   "n": "Scribble",
   "b": "scribble",
   "c": "violet",
   "a": "",
   "q": "Arrows! Boxes! What am I? Guess!",
   "do": "Draws diagrams nobody can read, so needs and tests drift apart.",
   "beat": "Ask what the picture shows: data moving, data linked, a user's goal or a rule.",
   "trick": "It swaps the data flow diagram and the entity relationship diagram.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Data moving",
      "data flow diagram"
     ],
     [
      "Data linked",
      "entity relationship diagram"
     ],
     [
      "A user's goal",
      "use case"
     ],
     [
      "Every mix of conditions",
      "decision table"
     ]
    ],
    "n": "Flow is movement. Entity is structure."
   },
   "talk": [
    [
     0,
     "The analyst puts four diagrams on the wall."
    ],
    [
     "adam",
     "I'm lost."
    ],
    [
     "daniel",
     "Ask one question of each. What does this show me: data moving, data stored, a user's goal or a rule?"
    ]
   ]
  },
  {
   "id": "d4a",
   "n": "Ghost Server",
   "b": "rack",
   "c": "grey",
   "a": "ghost",
   "q": "I'm not on your list. I'm still plugged in.",
   "do": "Runs forgotten, unpatched and without an owner, because no list shows it.",
   "beat": "One complete inventory with an owner for every asset, and certified wiping at the end of its life.",
   "trick": "Deleting files or formatting a disk does not destroy the data.",
   "pic": {
    "k": "loop",
    "i": [
     "Plan",
     "Buy",
     "Use and patch",
     "Retire and wipe"
    ],
    "c": "Inventory",
    "n": "You cannot protect what is not on the list."
   },
   "talk": [
    [
     "adam",
     "Can I have a list of our servers?"
    ],
    [
     0,
     "IT sends three spreadsheets that disagree. One lists a server that was scrapped two years ago. None lists the twelve laptops a branch bought on its own."
    ],
    [
     "daniel",
     "You can't protect what you don't know you have."
    ]
   ]
  },
  {
   "id": "d4b",
   "n": "Tab Forty",
   "b": "paper",
   "c": "mint",
   "a": "grid",
   "q": "Cell AQ4017 decides your profit. Only Emily knows why.",
   "do": "Feeds the accounts from a spreadsheet that one person understands and nobody checks.",
   "beat": "List the critical spreadsheets, control access and versions, and have someone else check the logic.",
   "trick": "'It is only Excel' does not lower the risk.",
   "pic": {
    "k": "flow",
    "i": [
     "System A|5,000 records out",
     "Interface",
     "System B|5,000 records in?"
    ],
    "hi": 1,
    "n": "Compare counts and totals at both ends, every time."
   },
   "talk": [
    [
     "emily",
     "I calculate our loan losses in this spreadsheet. It has 40 tabs, and it feeds the bank's financial statements."
    ],
    [
     "adam",
     "Who else understands it?"
    ],
    [
     "emily",
     "Only me."
    ],
    [
     0,
     "Nobody else checks the formulas."
    ]
   ]
  },
  {
   "id": "d4c",
   "n": "Payday",
   "b": "puffer",
   "c": "coral",
   "a": "",
   "q": "Everyone at once! On salary day!",
   "do": "Grows quietly for months and takes the app down on the busiest day.",
   "beat": "Watch the trend, forecast the peak and add capacity before it comes.",
   "trick": "An SLA is with the business. An OLA is between IT teams.",
   "pic": {
    "k": "trend",
    "lim": "Limit",
    "act": "Act here",
    "end": "Crash",
    "n": "Capacity management happens before the crash, not after it."
   },
   "talk": [
    [
     0,
     "It is salary day. Traffic triples, and the mobile app crashes."
    ],
    [
     "adam",
     "These capacity reports show storage and processor use climbing for months."
    ],
    [
     "omar",
     "Yes. We saw that."
    ],
    [
     0,
     "Nobody had acted on it."
    ]
   ]
  },
  {
   "id": "d4d",
   "n": "Groundhog",
   "b": "mole",
   "c": "brown",
   "a": "",
   "q": "You restarted me? See you tomorrow!",
   "do": "Comes back again and again, because everyone restarts and nobody asks why.",
   "beat": "Incident management restores the service. Problem management removes the root cause.",
   "trick": "A log that its own administrator can delete proves nothing.",
   "pic": {
    "k": "vs",
    "a": [
     "Incident",
     "restore the service fast",
     "'Get it running'"
    ],
    "b": [
     "Problem",
     "find the root cause",
     "'Never again'"
    ],
    "n": "Six restarts are six incidents and one problem."
   },
   "talk": [
    [
     0,
     "The payment gateway froze six times in a month."
    ],
    [
     "g3",
     "We restart it within minutes and close the ticket.",
     "Support"
    ],
    [
     "adam",
     "Did anyone ask why it keeps happening?"
    ]
   ]
  },
  {
   "id": "d4e",
   "n": "Midnight Fix",
   "b": "mask",
   "c": "navy",
   "a": "wrench",
   "q": "No ticket. No test. No trace.",
   "do": "Changes live code at night, alone, and changes more than it says.",
   "beat": "Approve, test, separate the duties and record. Then compare real system changes with approved tickets.",
   "trick": "Emergency changes are allowed, but they still need approval afterwards.",
   "pic": {
    "k": "flow",
    "i": [
     "Request",
     "Assess and approve",
     "Test",
     "Someone else releases",
     "Review"
    ],
    "hi": 3,
    "n": "The person who writes the change does not move it live."
   },
   "talk": [
    [
     0,
     "At midnight, a developer fixed a bug directly in production."
    ],
    [
     "g3",
     "It was urgent. And it worked.",
     "Developer"
    ],
    [
     "adam",
     "No ticket, no test, no approval. And it also changed how fees are calculated."
    ]
   ]
  },
  {
   "id": "d4f",
   "n": "Downtime",
   "b": "clock",
   "c": "blue",
   "a": "",
   "q": "Tick. Tock. How long can you live without me?",
   "do": "Stops the business for longer than it can bear, because IT guessed the target.",
   "beat": "Business owners set RTO and RPO in the impact analysis, and senior management approves them.",
   "trick": "RPO is about lost data. RTO is about lost time.",
   "pic": {
    "k": "line",
    "pts": [
     "Last good copy",
     "Disaster",
     "Running again"
    ],
    "spans": [
     "RPO|data you lose",
     "RTO|time you are down"
    ],
    "n": "RPO looks back. RTO looks forward, and must be shorter than the maximum tolerable downtime."
   },
   "talk": [
    [
     "tom",
     "We set a 4-hour recovery target for the payments system."
    ],
    [
     "adam",
     "Did you ask the business?"
    ],
    [
     "lucas",
     "Nobody asked me. Payments must be back in 1 hour, or we breach our obligations to the central bank."
    ]
   ]
  },
  {
   "id": "d4g",
   "n": "Empty Tape",
   "b": "tape",
   "c": "plum",
   "a": "",
   "q": "Backup successful! Restore? Never tried.",
   "do": "Reports success every night and restores nothing.",
   "beat": "Test your restores. Keep copies off site, and one that is offline or cannot be changed.",
   "trick": "Incremental is the fastest to back up and the slowest to restore.",
   "pic": {
    "k": "blocks",
    "rows": [
     [
      "Full",
      [
       "Full"
      ]
     ],
     [
      "Differential",
      [
       "Full",
       "Latest diff"
      ]
     ],
     [
      "Incremental",
      [
       "Full",
       "Inc 1",
       "Inc 2",
       "Inc 3"
      ]
     ]
    ],
    "n": "What you need in your hands to restore."
   },
   "talk": [
    [
     "tom",
     "We back up every night. Look, the report says success."
    ],
    [
     "adam",
     "Can I see a test restore?"
    ],
    [
     "tom",
     "Nobody has tried one in two years."
    ]
   ]
  },
  {
   "id": "d4h",
   "n": "Dusty Plan",
   "b": "book",
   "c": "brown",
   "a": "dust",
   "q": "In a flood, call Martin. Martin left in spring.",
   "do": "Sits on a shelf until the disaster, with old names and a cancelled office.",
   "beat": "Start with senior support and a BIA. People come first. Test the plan and keep it current.",
   "trick": "Buying a recovery site is never the first step.",
   "pic": {
    "k": "loop",
    "i": [
     "Senior support",
     "BIA",
     "Strategy",
     "Plan",
     "Train and test",
     "Update"
    ],
    "c": "BCP",
    "n": "The plan is a wheel, not a book on a shelf."
   },
   "talk": [
    [
     0,
     "A flood closes the Riverton office. Everyone reaches for the business continuity plan."
    ],
    [
     "adam",
     "These phone numbers belong to people who left a year ago."
    ],
    [
     0,
     "And the lease on the backup office has expired."
    ],
    [
     "daniel",
     "Now you know why we test plans, and don't just read them."
    ]
   ]
  },
  {
   "id": "d4i",
   "n": "Cold Site",
   "b": "golem",
   "c": "sky",
   "a": "scarf",
   "q": "An empty room! Ready in only six weeks!",
   "do": "Promises recovery with a room, a handshake or a plan nobody has tried.",
   "beat": "Match the site to the RTO, then test it. A parallel test is realistic and leaves production running.",
   "trick": "A reciprocal agreement fails on capacity, just when you need it.",
   "pic": {
    "k": "stack",
    "i": [
     "Hot site|ready in hours",
     "Warm site|ready in days",
     "Cold site|ready in weeks"
    ],
    "top": "Fast, expensive",
    "bot": "Slow, cheap",
    "n": "Hot, warm, cold: hours, days, weeks."
   },
   "talk": [
    [
     "claire",
     "If we go down, we use another bank's systems. They can use ours. We have an agreement."
    ],
    [
     "adam",
     "Can they run both banks at the same time?"
    ],
    [
     0,
     "Nobody knows."
    ]
   ]
  },
  {
   "id": "d4j",
   "n": "Static",
   "b": "cable",
   "c": "butter",
   "a": "spark",
   "q": "Kzzt! Did you say pay 100 or 1,000?",
   "do": "Bends signals, leaks them, and listens on old protocols.",
   "beat": "Fibre resists noise and tapping. A switch sends only where it should. SSH replaces Telnet.",
   "trick": "A hub repeats everything to everyone, so listening in is easy.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Hub",
      "repeats to everyone"
     ],
     [
      "Switch",
      "sends to the right device"
     ],
     [
      "Router",
      "finds the right network"
     ],
     [
      "Gateway",
      "translates between networks"
     ]
    ],
    "n": "From simple to clever."
   },
   "talk": [
    [
     0,
     "Every day at noon, the branch office loses its network line."
    ],
    [
     "omar",
     "I can't find anything wrong."
    ],
    [
     "adam",
     "The cable runs beside the lift motor. At lunch the lift gets busy, and the network gets sick."
    ]
   ]
  },
  {
   "id": "d4k",
   "n": "Free USB",
   "b": "usb",
   "c": "coral",
   "a": "",
   "q": "Plug me in. My label says 'Salaries'.",
   "do": "Lies in the car park and waits for someone curious.",
   "beat": "Block unknown USB devices, scan the rest, and encrypt the ones you allow.",
   "trick": "Encryption protects a lost stick. It does not stop malware coming in.",
   "pic": {
    "k": "vs",
    "a": [
     "NAS",
     "files over the normal network",
     "simple"
    ],
    "b": [
     "SAN",
     "its own fast storage network",
     "for large systems"
    ],
    "n": "NAS shares the road. SAN has its own."
   },
   "talk": [
    [
     0,
     "Someone leaves USB sticks marked Salaries in the car park. By 10 a.m., four have been plugged in."
    ],
    [
     "marcus",
     "They were mine. It was a test."
    ],
    [
     "marcus",
     "Four, Adam. In one hour."
    ]
   ]
  },
  {
   "id": "d4l",
   "n": "Overwriter",
   "b": "drum",
   "c": "orange",
   "a": "",
   "q": "You saved? So did I. Mine won.",
   "do": "Lets two people save the same record, so one change disappears.",
   "beat": "Concurrency control locks the record while someone changes it. Rollback undoes what was not finished.",
   "trick": "A lost update is a concurrency problem, not an access problem.",
   "pic": {
    "k": "flow",
    "i": [
     "Clerk A opens it",
     "Record locked",
     "Clerk A saves",
     "Lock opens",
     "Clerk B's turn"
    ],
    "hi": 1,
    "n": "One at a time, so no change is lost."
   },
   "talk": [
    [
     0,
     "Two clerks open the same loan at the same moment. Both save. One change disappears."
    ],
    [
     "g1",
     "The system lost it.",
     "Clerk"
    ],
    [
     "daniel",
     "No. The control that prevents this was missing."
    ]
   ]
  },
  {
   "id": "d4m",
   "n": "One Trench",
   "b": "mole",
   "c": "orange",
   "a": "hard",
   "q": "Two cables. One trench. One digger. Ha!",
   "do": "Cuts both lines at once, because they share one path.",
   "beat": "Diverse routing uses separate paths. Alternative routing uses a different medium.",
   "trick": "Two providers can still share one trench. Ask for the physical route.",
   "pic": {
    "k": "vs",
    "a": [
     "Diverse routing",
     "same kind of line",
     "separate paths"
    ],
    "b": [
     "Alternative routing",
     "another medium",
     "such as mobile or satellite"
    ],
    "n": "Diverse means another path. Alternative means another medium."
   },
   "talk": [
    [
     0,
     "A digger cuts a cable outside Duskmere. Both internet lines stop."
    ],
    [
     "claire",
     "But we paid for two!"
    ],
    [
     "omar",
     "Both ran through the same trench."
    ]
   ]
  },
  {
   "id": "d4n",
   "n": "Onion",
   "b": "onion",
   "c": "plum",
   "a": "",
   "q": "Peel one layer. I have six more!",
   "do": "Hides a fault in one of seven layers while you search another.",
   "beat": "Know who works where: cable on 1, switch on 2, router on 3, TCP on 4, applications on 7.",
   "trick": "UDP is not worse than TCP. It is quicker, for voice and video.",
   "pic": {
    "k": "stack",
    "i": [
     "7 Application|web, email",
     "6 Presentation|format, encryption",
     "5 Session|opens and closes",
     "4 Transport|TCP, UDP",
     "3 Network|router, IP",
     "2 Data link|switch, MAC",
     "1 Physical|cable, hub"
    ],
    "n": "From the bottom: Please Do Not Throw Sausage Pizza Away."
   },
   "talk": [
    [
     0,
     "Marcus writes seven words on the board, from bottom to top."
    ],
    [
     "marcus",
     "Think of a parcel. Each layer adds a wrapper."
    ],
    [
     "marcus",
     "At the other end, each layer takes one off."
    ]
   ]
  },
  {
   "id": "d4o",
   "n": "Redline",
   "b": "rack",
   "c": "red",
   "a": "gauge",
   "q": "97% for a month. I'm fine. FINE!",
   "do": "Runs at full power until it stops, while the chart still says green.",
   "beat": "Read the utilisation and error reports, and check the settings instead of trusting the defaults.",
   "trick": "Very low utilisation is a finding too: money is wasted.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Availability report",
      "when was it up?"
     ],
     [
      "Hardware error report",
      "what failed, how often?"
     ],
     [
      "Utilisation report",
      "how busy is it?"
     ],
     [
      "Asset report",
      "what do we own?"
     ]
    ],
    "n": "Each report answers one question."
   },
   "talk": [
    [
     "g1",
     "Everything is green.",
     "Operations manager"
    ],
    [
     "adam",
     "Utilisation has been 97% for a month."
    ],
    [
     "adam",
     "Green today, and red by Friday."
    ]
   ]
  },
  {
   "id": "d4p",
   "n": "Locked Key",
   "b": "lock",
   "c": "butter",
   "a": "",
   "q": "The key to the box is in the box.",
   "do": "Breaks a whole recovery with one small thing nobody checked.",
   "beat": "Named teams, one trained voice for the media, and an offsite store with no sign on it.",
   "trick": "In a pandemic the systems work and the people are missing.",
   "pic": {
    "k": "flow",
    "i": [
     "Emergency action|get people safe",
     "Damage assessment|how bad?",
     "Emergency management|decide",
     "Recovery teams|rebuild",
     "Relocation|move back"
    ],
    "n": "People first, then facts, then decisions."
   },
   "talk": [
    [
     0,
     "The alarm is a test, but nobody knows it yet. The backup tapes arrive in 40 minutes."
    ],
    [
     "tom",
     "The case is locked. The key is in the office. The office is locked too."
    ],
    [
     "daniel",
     "Write that down."
    ]
   ]
  },
  {
   "id": "d4q",
   "n": "Backlog",
   "b": "stack",
   "c": "coral",
   "a": "",
   "q": "System's back! Here are 4,000 paper forms.",
   "do": "Piles up while everyone works by hand, then waits to be typed in.",
   "beat": "Keep manual steps and forms ready. Then enter the backlog and check it.",
   "trick": "A preparedness test runs one part for real. A paper test only talks.",
   "pic": {
    "k": "flow",
    "i": [
     "Paper test|talk it through",
     "Preparedness test|one part, for real",
     "Full operational test|everything, for real"
    ],
    "n": "Three tests, each more real than the last."
   },
   "talk": [
    [
     0,
     "The hotel's booking system is down."
    ],
    [
     "g2",
     "How do we check in guests?",
     "Hotel manager"
    ],
    [
     0,
     "There is a folder called Manual Procedure. It is nine years old, and the paper forms ran out in the first year."
    ]
   ]
  },
  {
   "id": "d5a",
   "n": "Shiny Tool",
   "b": "robot",
   "c": "butter",
   "a": "star",
   "q": "Buy me first! Write the policy later!",
   "do": "Gets bought before anyone has said what matters.",
   "beat": "Start with senior management commitment and an approved policy. Measure behaviour, not attendance.",
   "trick": "The first element of a security program is never a product.",
   "pic": {
    "k": "flow",
    "i": [
     "Senior commitment",
     "Approved policy",
     "Risk assessment",
     "Controls and tools",
     "Awareness",
     "Measure"
    ],
    "hi": 0,
    "n": "Tools come fourth."
   },
   "talk": [
    [
     "marcus",
     "I have a large budget for tools this year."
    ],
    [
     "adam",
     "What does the board-approved security policy say the priorities are?"
    ],
    [
     "marcus",
     "There isn't one yet."
    ]
   ]
  },
  {
   "id": "d5b",
   "n": "Door Wedge",
   "b": "wedge",
   "c": "orange",
   "a": "",
   "q": "I hold the door open. I'm being helpful!",
   "do": "Keeps a secure door open, so anyone can walk in.",
   "beat": "A mantrap lets one person in at a time. Pre-action sprinklers need two triggers. UPS first, then the generator.",
   "trick": "A generator never tested under load is only a hope.",
   "pic": {
    "k": "flow",
    "i": [
     "Power fails",
     "UPS|minutes",
     "Generator|hours or days",
     "Power returns"
    ],
    "hi": 1,
    "n": "The UPS covers the gap until the generator runs."
   },
   "talk": [
    [
     0,
     "You tour the data centre. The door has a badge reader, but it is propped open with a box."
    ],
    [
     "g1",
     "So the cleaners can get in.",
     "Guard"
    ],
    [
     "adam",
     "And that water pipe runs right over the server racks."
    ]
   ]
  },
  {
   "id": "d5c",
   "n": "Old Account",
   "b": "ghost",
   "c": "violet",
   "a": "tie",
   "q": "I left in March. I logged in yesterday.",
   "do": "Stays open after people leave, with all their old rights.",
   "beat": "HR triggers the removal, owners approve access, and real reviews catch the rest.",
   "trick": "A yearly review alone is far too slow for leavers.",
   "pic": {
    "k": "flow",
    "i": [
     "Joiner|only what the job needs",
     "Mover|old rights out, new rights in",
     "Leaver|all rights out, at once"
    ],
    "hi": 2,
    "n": "Join, move, leave: access must follow the person."
   },
   "talk": [
    [
     0,
     "You pick 40 people who left Duskmere last quarter and look for their accounts."
    ],
    [
     "adam",
     "Twelve accounts are still active. One logged in to Loanfern two weeks after its owner left."
    ],
    [
     "marcus",
     "That should not be possible."
    ]
   ]
  },
  {
   "id": "d5d",
   "n": "Open Port",
   "b": "octo",
   "c": "pink",
   "a": "",
   "q": "It's only for the vendor. And for everyone else.",
   "do": "Leaves one door open to the whole internet.",
   "beat": "Default deny: block everything, then allow only what is needed. Remote access needs a VPN and MFA.",
   "trick": "An IDS tells you. An IPS can block.",
   "pic": {
    "k": "flow",
    "i": [
     "Internet",
     "Firewall",
     "DMZ|public web server",
     "Firewall",
     "Inside"
    ],
    "hi": 2,
    "n": "Public servers live in the middle, never inside."
   },
   "talk": [
    [
     "adam",
     "My scan found a remote desktop port that is open to the whole internet."
    ],
    [
     "omar",
     "It's just for the vendor."
    ],
    [
     "adam",
     "The whole internet is a lot of vendors."
    ]
   ]
  },
  {
   "id": "d5e",
   "n": "Leaky Bucket",
   "b": "bucket",
   "c": "sky",
   "a": "",
   "q": "20,000 customers in one attachment. Oops.",
   "do": "Lets data leave by email, USB or cloud while the alarm is set to silent.",
   "beat": "Classify, block and read the alerts. To send a secret, encrypt with the recipient's public key.",
   "trick": "Hashing proves integrity. It hides nothing.",
   "pic": {
    "k": "vs",
    "a": [
     "Keep it secret",
     "lock: recipient's PUBLIC key",
     "open: recipient's PRIVATE key"
    ],
    "b": [
     "Prove it was me",
     "sign: my PRIVATE key",
     "check: my PUBLIC key"
    ],
    "n": "Private keys never travel."
   },
   "talk": [
    [
     0,
     "An employee emailed a spreadsheet of 20,000 customers to his personal account. Then he resigned."
    ],
    [
     "adam",
     "Don't we have a data loss prevention tool for that?"
    ],
    [
     "elena",
     "It was only set to monitor, and nobody watched the alerts."
    ]
   ]
  },
  {
   "id": "d5f",
   "n": "Expired",
   "b": "paper",
   "c": "coral",
   "a": "seal",
   "q": "Click 'continue anyway'. Everyone does.",
   "do": "Teaches people to ignore warnings, so a fake site looks normal.",
   "beat": "A trusted authority binds a key to a name. Renew on time, and revoke at once if a private key leaks.",
   "trick": "A digital signature does not keep a message secret.",
   "pic": {
    "k": "flow",
    "i": [
     "Hash the message",
     "Sign with my private key",
     "Send both",
     "Open with my public key",
     "Compare the hashes"
    ],
    "n": "A match proves it is unchanged and really from me."
   },
   "talk": [
    [
     0,
     "A customer's browser warns that Duskmere's internet banking certificate has expired. Within an hour, the call centre is overwhelmed."
    ],
    [
     "marcus",
     "Certificate management is not glamorous, but it matters."
    ]
   ]
  },
  {
   "id": "d5g",
   "n": "Public By Mistake",
   "b": "cloud",
   "c": "sky",
   "a": "zip",
   "q": "Public? Only for testing. Since last spring.",
   "do": "Shows private storage to the whole world through one wrong setting.",
   "beat": "The provider secures the cloud. You secure your data, access and settings in it.",
   "trick": "Many cloud breaches come from the customer's own settings.",
   "pic": {
    "k": "share",
    "cols": [
     "IaaS",
     "PaaS",
     "SaaS"
    ],
    "rows": [
     [
      "Data and access",
      [
       1,
       1,
       1
      ]
     ],
     [
      "Application",
      [
       1,
       1,
       0
      ]
     ],
     [
      "Operating system",
      [
       1,
       0,
       0
      ]
     ],
     [
      "Hardware",
      [
       0,
       0,
       0
      ]
     ]
    ],
    "a": "You",
    "b": "Provider",
    "n": "Whatever you buy, data and access stay yours."
   },
   "talk": [
    [
     0,
     "Duskmere moved its customer analytics to the cloud. During testing, someone set a storage bucket to public."
    ],
    [
     "g3",
     "Only temporarily.",
     "Developer"
    ],
    [
     0,
     "Then it was forgotten."
    ],
    [
     "adam",
     "The provider's controls were fine. Our configuration was not."
    ]
   ]
  },
  {
   "id": "d5h",
   "n": "Fake Boss",
   "b": "fish",
   "c": "navy",
   "a": "tie",
   "q": "This is your CEO. Pay this now. Tell no one.",
   "do": "Uses a famous name and a hurry to move your money.",
   "beat": "Call back on a number you already know. Get written permission before any security test.",
   "trick": "A scan lists weaknesses. A penetration test proves them.",
   "pic": {
    "k": "vs",
    "a": [
     "Vulnerability scan",
     "wide and automatic",
     "lists known weaknesses"
    ],
    "b": [
     "Penetration test",
     "deep, done by people",
     "proves they can be used"
    ],
    "n": "A scan says 'maybe'. A penetration test says 'look, I'm in'."
   },
   "talk": [
    [
     "emily",
     "The CEO just emailed me. He wants an urgent payment to a new supplier."
    ],
    [
     "adam",
     "Call him back first. On the number you already know."
    ],
    [
     0,
     "It was not the CEO. One quick call stops a fraud of 2 million."
    ]
   ]
  },
  {
   "id": "d5i",
   "n": "Pull The Plug",
   "b": "cable",
   "c": "red",
   "a": "plug",
   "q": "Switch it off! Quick! Forget the evidence!",
   "do": "Panics people into destroying the proof.",
   "beat": "Contain first and protect the evidence. Memory before disk. Work on copies only.",
   "trick": "Eradicate comes after contain, never before.",
   "pic": {
    "k": "flow",
    "i": [
     "Prepare",
     "Detect",
     "Contain",
     "Eradicate",
     "Recover",
     "Learn"
    ],
    "hi": 2,
    "n": "Contain before you clean."
   },
   "talk": [
    [
     0,
     "It is 2 a.m. A server is sending large amounts of data to an unknown address."
    ],
    [
     "elena",
     "What I do in the next hour decides two things."
    ],
    [
     "elena",
     "Whether we contain the breach, and whether we can still prove what happened."
    ]
   ]
  },
  {
   "id": "d5j",
   "n": "Skeleton Key",
   "b": "key",
   "c": "butter",
   "a": "",
   "q": "One login. Nine doors. Thank you!",
   "do": "Steals one sign-on and opens everything behind it.",
   "beat": "Protect single sign-on with a second factor and guard the server that hands out the tickets.",
   "trick": "Single sign-on works inside one organisation. Federation joins several.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Mandatory",
      "the system decides, by labels"
     ],
     [
      "Discretionary",
      "the owner decides"
     ],
     [
      "Role-based",
      "your job decides"
     ],
     [
      "Attribute-based",
      "place, time, device decide"
     ]
    ],
    "n": "Ask: who decides?"
   },
   "talk": [
    [
     "adam",
     "I logged in once and opened nine systems. Magic."
    ],
    [
     "marcus",
     "Kerberos."
    ],
    [
     "marcus",
     "And if someone steals that one login, they open nine systems too."
    ]
   ]
  },
  {
   "id": "d5k",
   "n": "Wall Crawler",
   "b": "spider",
   "c": "violet",
   "a": "",
   "q": "One wall? I climb one before breakfast.",
   "do": "Gets through a single line of defence.",
   "beat": "A screened subnet puts two filters and a middle zone in the way. VPN tunnel mode hides inside addresses too.",
   "trick": "Hiding the Wi-Fi name is not security.",
   "pic": {
    "k": "stack",
    "i": [
     "Application-level|reads the content",
     "Circuit-level|checks the connection setup",
     "Stateful|remembers connections",
     "Packet filter|addresses and ports only"
    ],
    "top": "Most secure, slowest",
    "bot": "Fastest, easiest to fool",
    "n": "The deeper it looks, the slower it is."
   },
   "talk": [
    [
     "marcus",
     "Three boxes: internet, middle, inside. If they break the middle, what do they still have to break?"
    ],
    [
     "adam",
     "The second firewall."
    ],
    [
     "marcus",
     "Good. That's why it's there."
    ]
   ]
  },
  {
   "id": "d5l",
   "n": "Code Worm",
   "b": "worm",
   "c": "violet",
   "a": "code",
   "q": "Wklv lv hdvb! (Three letters back.)",
   "do": "Reads messages at every stop where they are unlocked.",
   "beat": "A digital envelope: a fast shared key locks the message, and the receiver's public key locks that key.",
   "trick": "DNSSEC proves an answer is genuine. It does not hide it.",
   "pic": {
    "k": "flow",
    "i": [
     "Message|locked with a new shared key",
     "That key|locked with the receiver's public key",
     "Send both",
     "Private key opens the key",
     "Key opens the message"
    ],
    "hi": 1,
    "n": "Fast lock for the letter, safe lock for the key."
   },
   "talk": [
    [
     "adam",
     "I want speed and safe key delivery."
    ],
    [
     0,
     "Marcus locks a letter in a box. Then he puts the box's key in a tiny envelope that only one person can open."
    ],
    [
     "marcus",
     "Digital envelope."
    ]
   ]
  },
  {
   "id": "d5m",
   "n": "Sprawl",
   "b": "crate",
   "c": "teal",
   "a": "",
   "q": "Which of us are still running? Good question!",
   "do": "Multiplies virtual machines and containers until nobody knows what is alive.",
   "beat": "Keep an inventory, use trusted and scanned images, and guard the hypervisor and the controller.",
   "trick": "Containers share one operating system, so their walls are thinner.",
   "pic": {
    "k": "vs",
    "a": [
     "Virtual machine",
     "its own operating system",
     "thicker walls"
    ],
    "b": [
     "Container",
     "shares the host's system",
     "light and fast, thinner walls"
    ],
    "n": "A container is a room. A virtual machine is a house."
   },
   "talk": [
    [
     0,
     "Duskmere's developers start 300 containers in one morning."
    ],
    [
     "adam",
     "Which ones are still running?"
    ],
    [
     "g3",
     "Nobody knows.",
     "Developer"
    ],
    [
     "adam",
     "Then I know what to write first."
    ]
   ]
  },
  {
   "id": "d5n",
   "n": "Two Coffees",
   "b": "cat",
   "c": "orange",
   "a": "coffee",
   "q": "My hands are full. Could you hold the door?",
   "do": "Walks through a secure door behind someone polite.",
   "beat": "One person, one badge, every time. Name the trick first, then pick the defence.",
   "trick": "Passive attacks change nothing, so prevent them with encryption. You will rarely detect them.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Follows you through the door",
      "tailgating"
     ],
     [
      "Watches you type",
      "shoulder surfing"
     ],
     [
      "Searches your rubbish",
      "dumpster diving"
     ],
     [
      "Takes a cent from everyone",
      "salami attack"
     ],
     [
      "Sends captured data again",
      "replay"
     ]
    ],
    "n": "The question describes it. You name it."
   },
   "talk": [
    [
     0,
     "A visitor with two coffees smiles at you, and you hold the door. At noon, Marcus shows you a photo."
    ],
    [
     "marcus",
     "She got to the server room. Thank you for your kindness."
    ]
   ]
  },
  {
   "id": "d5o",
   "n": "Pump Stopper",
   "b": "robot",
   "c": "brown",
   "a": "gear",
   "q": "Your office email is on my factory network.",
   "do": "Jumps from the office to machines that move real things.",
   "beat": "Separate industrial networks from the office. People's safety first, then availability.",
   "trick": "A medium weakness on a public server can matter more than a high one on an isolated machine.",
   "pic": {
    "k": "vs",
    "a": [
     "Office",
     "secrecy matters most"
    ],
    "b": [
     "Factory",
     "1. safety of people",
     "2. keep it running"
    ],
    "n": "When machines move things, safety comes first."
   },
   "talk": [
    [
     0,
     "Your last case. A pump at a water plant stops. The office network was hacked, and the pump was connected to it."
    ],
    [
     "marcus",
     "So here, security is about people's safety."
    ]
   ]
  },
  {
   "id": "d5p",
   "n": "Shapeshifter",
   "b": "blob",
   "c": "teal",
   "a": "morph",
   "q": "Abrupt changeover! Direct cutover! Same me!",
   "do": "Changes its name and hopes you panic.",
   "beat": "Read the description, not the label. The question often explains the word.",
   "trick": "The audit plan covers the year. The audit program covers one audit.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Direct cutover",
      "abrupt changeover"
     ],
     [
      "Compliance testing",
      "test of controls"
     ],
     [
      "Crossover error rate",
      "equal error rate"
     ],
     [
      "Mantrap",
      "deadman doors"
     ],
     [
      "Reciprocal agreement",
      "mutual aid agreement"
     ]
    ],
    "n": "Left and right are the same thing."
   },
   "talk": [
    [
     0,
     "A mock question asks: what is an abrupt changeover?"
    ],
    [
     "adam",
     "I have never heard that word."
    ],
    [
     "daniel",
     "You know it. You call it a direct cutover."
    ],
    [
     0,
     "You start a list that night."
    ]
   ]
  },
  {
   "id": "d5q",
   "n": "Fifth Door",
   "b": "spider",
   "c": "coral",
   "a": "doors",
   "q": "You locked one door. There are five.",
   "do": "Walks the whole path from laptop to data and finds the one door without a lock.",
   "beat": "Follow the path yourself and test the control at every step.",
   "trick": "Zero trust is a way of working, not a product you buy.",
   "pic": {
    "k": "flow",
    "i": [
     "Laptop",
     "Network",
     "Operating system",
     "Application",
     "Database"
    ],
    "hi": 4,
    "n": "Five doors. A strong fourth one is no use if the fifth is open."
   },
   "talk": [
    [
     "tom",
     "You asked about the controls on our database. Here they are."
    ],
    [
     0,
     "You draw the route from a laptop to the loan data: laptop, network, server, application, database."
    ],
    [
     "adam",
     "Five doors. You showed me the controls on one."
    ]
   ]
  },
  {
   "id": "d5r",
   "n": "Evil Twin",
   "b": "twin",
   "c": "sky",
   "a": "wifi",
   "q": "Free Wi-Fi! Same name as yours. Promise.",
   "do": "Copies a real network and waits for phones to join.",
   "beat": "Strong Wi-Fi encryption, managed phones, and encryption that is on before the phone is lost.",
   "trick": "Remote wipe needs a connection. Encryption works without one.",
   "pic": {
    "k": "vs",
    "a": [
     "Rogue access point",
     "not approved",
     "inside your building"
    ],
    "b": [
     "Evil twin",
     "a fake copy",
     "of a real network"
    ],
    "n": "One should not be there. The other pretends to be something else."
   },
   "talk": [
    [
     "ana",
     "I lost my phone in a taxi at 9:00. At 9:05 I called."
    ],
    [
     "marcus",
     "At 9:06 the company data was gone from it."
    ],
    [
     "ana",
     "And my holiday photos are still there."
    ],
    [
     "marcus",
     "That is a good design."
    ]
   ]
  },
  {
   "id": "d5s",
   "n": "Red Screen",
   "b": "virus",
   "c": "red",
   "a": "",
   "q": "48 hours. Then your files are gone.",
   "do": "Locks every file it can reach.",
   "beat": "Isolate first. Keep the evidence, close the hole, then restore from a clean copy.",
   "trick": "Paying is a decision for senior management with legal advice, not for IT.",
   "pic": {
    "k": "flow",
    "i": [
     "Isolate",
     "Call the team",
     "Find the way in",
     "Protect the backups",
     "Clean and restore",
     "Report and learn"
    ],
    "hi": 0,
    "n": "First, pull the network cable."
   },
   "talk": [
    [
     0,
     "Red screens at 6 a.m. They all say: pay in 48 hours."
    ],
    [
     0,
     "Everyone looks at Marcus. He looks at the network cable."
    ],
    [
     "marcus",
     "First, we pull this out."
    ]
   ]
  },
  {
   "id": "d5t",
   "n": "Polymorph",
   "b": "virus",
   "c": "lime",
   "a": "morph",
   "q": "You have my photo? I changed my face this morning.",
   "do": "Rewrites its own code so that signatures miss it.",
   "beat": "Watch what it does, not what it looks like. Secure boot checks software before it starts.",
   "trick": "An air gap can still be crossed by a USB stick.",
   "pic": {
    "k": "rows",
    "i": [
     [
      "Trusted platform module",
      "a chip that keeps keys safe"
     ],
     [
      "Secure boot",
      "checks software before it starts"
     ],
     [
      "Air gap",
      "no network connection at all"
     ],
     [
      "Watermark",
      "shows who leaked it"
     ],
     [
      "Hallucination",
      "a confident, false AI answer"
     ]
    ],
    "n": "One line each. That is all the exam needs."
   },
   "talk": [
    [
     "adam",
     "What does polymorphic mean?"
    ],
    [
     "elena",
     "It changes shape."
    ],
    [
     "elena",
     "So the photo you have of it is useless."
    ],
    [
     0,
     "You get it at once."
    ]
   ]
  }
 ],
 "bosses": {
  "f": [
   "The Blank",
   "mask",
   "white",
   "Question one. And your mind goes white.",
   "You know the words now. Use them."
  ],
  "d1": [
   "The Rubber Stamp",
   "stamp",
   "red",
   "Approved! Approved! What was it? Who cares!",
   "Evidence first, opinion second."
  ],
  "d2": [
   "King Override",
   "golem",
   "butter",
   "Rules are for other people.",
   "Nobody is above the control."
  ],
  "d3": [
   "Scope Creep",
   "plant",
   "mint",
   "Just one more small feature...",
   "Every change needs a request."
  ],
  "d4": [
   "The Blackout",
   "cloud",
   "navy",
   "Everything was running. Was.",
   "Know your RTO. Know your RPO."
  ],
  "d5": [
   "The Breach",
   "mask",
   "plum",
   "I have been inside for 200 days.",
   "Contain it before you clean it."
  ],
  "x": [
   "The Examiner",
   "clock",
   "violet",
   "150 questions. Four hours. No tools.",
   "This is the real thing."
  ]
 }
});
