DATA("floors-domain2", [
 {
  "id": "d2a",
  "d": "d2",
  "n": "2.1",
  "title": "Who steers IT, and where it is going",
  "why": "Who is accountable, who decides, and does IT help the business to reach its goals? This whole domain comes back to these three questions.",
  "story": "Duskmere's board wants to grow digital lending. Claire Bennett, the CIO, has a plan to upgrade the data centre. Helen Park, audit committee chair, asks one question: 'How does that help us lend online?' That is strategic alignment.",
  "body": [
   [
    "Governance versus management",
    [
     "**IT governance** is the board's job: it **evaluates** options, **directs** IT through strategy and policy, and **monitors** results, so that IT creates value and risks stay within appetite. **IT management** plans, builds, runs and monitors IT day to day, within that direction. Governance steers; management rows.",
     "IT governance is part of enterprise governance, so accountability sits with the **board and executive management**, never with the IT department alone."
    ]
   ],
   [
    "What good governance aims for",
    [
     "Five focus areas are commonly used: **strategic alignment** (IT plans support business plans), **value delivery** (investments return the promised benefits), **risk management**, **resource management** (people, money, technology used well) and **performance measurement**."
    ]
   ],
   [
    "IT strategy",
    [
     "The **IT strategy** is a medium- to long-term plan for how IT will enable the business strategy. It starts from business objectives, assesses current IT capability, defines the target state and gaps, and prioritises initiatives. It is approved at senior level and reviewed regularly, and whenever the business strategy changes."
    ]
   ],
   [
    "Committees and roles",
    [
     "- **IT strategy committee**: board level; advises the board on IT strategy and alignment.\n- **IT steering committee**: senior business and IT managers; prioritises projects, approves investments, monitors delivery. It does not run daily operations.\n- **CIO**: leads IT management. **CISO**: leads information security, ideally with enough independence from IT operations to challenge it.\n- **RACI** charts show who is Responsible, Accountable (one person), Consulted and Informed."
    ]
   ],
   [
    "Segregation of duties in IT",
    [
     "Keep incompatible IT functions apart: systems development, change migration to production, IT operations, security administration, database administration and quality assurance. A developer who can deploy their own code, or a security administrator who can grant and use their own access, is a classic finding. In small teams use compensating controls such as independent review of logs and changes."
    ]
   ]
  ],
  "terms": [
   [
    "IT governance",
    "The board's responsibility to evaluate, direct and monitor IT so it delivers value and manages risk."
   ],
   [
    "Strategic alignment",
    "IT goals and plans support business goals."
   ],
   [
    "Value delivery",
    "IT investments achieve the benefits promised in their business cases."
   ],
   [
    "IT strategy committee",
    "Board-level committee advising on IT strategy and alignment."
   ],
   [
    "IT steering committee",
    "Management committee of business and IT leaders that prioritises projects and monitors delivery."
   ],
   [
    "RACI chart",
    "Matrix of who is Responsible, Accountable, Consulted and Informed for each task."
   ],
   [
    "CISO",
    "Chief information security officer, leading the security program."
   ]
  ],
  "tests": [
   "Trace IT initiatives to business objectives and check business approval.",
   "Read steering committee minutes: does it meet, include business leaders and make decisions?",
   "Compare system access rights with an approved SoD matrix."
  ],
  "traps": [
   "IT strategy is based FIRST on business strategy, not technology trends or the IT budget.",
   "The board, not the CIO, is ultimately accountable for IT governance.",
   "The steering committee prioritises projects; it does not approve individual server changes."
  ],
  "recap": [
   "Governance activities::evaluate, direct, monitor",
   "Steering committee::prioritises IT projects and monitors delivery",
   "IT strategy based on::business strategy and objectives"
  ],
  "order": [
   [
    "Order the steps to build an IT strategy",
    [
     "Understand business strategy and objectives",
     "Assess current IT capability",
     "Define target IT state and gaps",
     "Plan and prioritise initiatives",
     "Monitor and review regularly"
    ],
    "Start from the business, see where IT is, decide where it needs to be, plan the journey, then keep checking."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the GREATEST concern for the IS auditor?",
    "o": [
     "The IT strategy is not aligned with the business strategy",
     "The IT strategy covers a period that is difficult to predict",
     "The IT strategy requires large investments in hardware",
     "The IT strategy was prepared without external advice"
    ],
    "a": 0,
    "x": [
     "Correct. IT works on something else than what the bank wants. The money goes in the wrong direction.",
     "Five years are normal for a plan. It can be changed on the way.",
     "Money for machines is fine if they help the bank with its plan.",
     "Outside help can be useful. What is missing here is the bank itself."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank's five-year plan focuses on digital lending. The IT strategy, prepared by the IT department alone, focuses on replacing the hardware in the data centre."
   },
   {
    "q": "Which of the following is MOST appropriate to set the priorities?",
    "o": [
     "The IT steering committee",
     "The IT strategy committee",
     "The chief information officer",
     "The business unit with the largest budget"
    ],
    "a": 0,
    "x": [
     "Correct. Heads of the departments and of IT sit there together and look at the whole company.",
     "It helps the board with the long way. It does not choose single projects.",
     "He knows the technology. But he can't decide alone what the company needs most.",
     "Then the richest one wins, not the most useful project."
    ],
    "e": 1,
    "n": 1,
    "s": "Five business units have requested five IT projects. The budget is sufficient for two of them."
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "An independent review of the administrator's activity",
     "The recruitment of a second database administrator",
     "The removal of the administrator's access to production",
     "A documented procedure for changes to the database"
    ],
    "a": 0,
    "x": [
     "Correct. This can start tomorrow, and it makes hidden changes much harder.",
     "A good idea for later. But it takes months, and until then nobody looks.",
     "Then nobody could look after the database any more.",
     "He would still be alone with it. Nobody would see whether he follows it."
    ],
    "e": 1,
    "n": 1,
    "s": "A database administrator can approve and implement his own changes in production. Nobody reviews his activity."
   },
   {
    "q": "Which of the following is the PRIMARY objective of IT governance?",
    "o": [
     "To ensure that IT creates value while its risk is managed",
     "To ensure that IT costs decrease while services are maintained",
     "To ensure that IT uses current technology before competitors do",
     "To ensure that IT complies with all laws and internal policies"
    ],
    "a": 0,
    "x": [
     "Correct. Both belong together: use and risk.",
     "Saving is good. But the cheapest IT is not always the most useful one.",
     "New is not the same as useful.",
     "This is one part of it. But IT that only follows rules does not yet help the company."
    ],
    "e": 1,
    "n": 1,
    "s": "A newly appointed board member asks the IS auditor what IT governance should achieve."
   },
   {
    "q": "Which of the following is the BEST response by the IS auditor?",
    "o": [
     "The board remains accountable, even with the CIO's support",
     "The CIO is accountable if he reports to the board regularly",
     "The IT steering committee is accountable instead of the CIO",
     "Internal audit is accountable, because it is independent"
    ],
    "a": 0,
    "x": [
     "Correct. It can ask for explanations. But it can't give this duty away.",
     "Reports are good. But they don't move the duty to him.",
     "It helps to choose projects. It does not answer for the whole.",
     "Audit looks at the steering. It must not do the steering itself."
    ],
    "e": 1,
    "n": 1,
    "s": "The chief information officer (CIO) states that IT governance is his responsibility, because the board does not understand technology."
   },
   {
    "q": "What is the MOST likely danger?",
    "o": [
     "Warnings about security lose against the wish to be fast",
     "Warnings about security come too often, and slow down everything",
     "Warnings about security are not understood by the head of IT",
     "Warnings about security are sent straight to the board"
    ],
    "a": 0,
    "x": [
     "Correct. His boss wants to finish. \"Let's do security later\" is quickly said.",
     "If this happens, at least the danger is seen.",
     "He knows IT. He understands them, but he has other goals.",
     "That would be good. Here they stop at the head of IT."
    ],
    "n": 1,
    "s": "The person responsible for security works under the head of IT. The head of IT is paid for finishing projects quickly."
   },
   {
    "q": "What makes up for this BEST?",
    "o": [
     "Somebody from outside the team looks at the rules and the records",
     "The same person writes a reason next to every rule that is changed",
     "The firewall is replaced by a newer one that needs fewer rules",
     "The person signs every month that everything was done correctly"
    ],
    "a": 0,
    "x": [
     "Correct. A neutral look replaces the separation that a small team can't have.",
     "A good habit. But he can also write a wrong reason.",
     "A newer firewall also has rules, and one person who can change them.",
     "Then he confirms his own work."
    ],
    "n": 1,
    "s": "In a team of three, the same person sets the rules of the firewall and reads its records."
   },
   {
    "q": "When should it look at this plan again?",
    "o": [
     "Regularly, and also when the company changes its goals",
     "Only when the time of the plan is over, for example after five years",
     "Only when something in IT breaks down or a project fails",
     "Every week, so that it always fits the newest technology"
    ],
    "a": 0,
    "x": [
     "Correct. The plan serves the goals. If these change, it must change too.",
     "Then the company may have been going the wrong way for years.",
     "This is one reason to look. But then the damage is already done.",
     "A plan for the long way does not follow every fashion."
    ],
    "n": 1,
    "s": "A company has a plan for its IT."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "Money is spent on things that don't help the company",
     "Money is spent faster than it was planned",
     "The projects are finished later than expected",
     "The projects don't fit the computers that are already there"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody has asked: what do we need this for?",
     "Perhaps. But even slowly, it would go to the wrong place.",
     "Late is annoying. Useless is worse.",
     "A possible problem. But first: do we need them at all?"
    ],
    "n": 1,
    "s": "There are IT projects in the budget that are not in the IT plan. Nobody has written down what they are good for."
   },
   {
    "q": "Who should approve it?",
    "o": [
     "The top managers and the board",
     "The head of IT and his team",
     "The steering committee for IT projects",
     "The head of internal audit"
    ],
    "a": 0,
    "x": [
     "Correct. It is about the way and the money of the whole company.",
     "They write it and carry it out. Approving their own plan is not enough.",
     "It chooses projects that fit the plan. The plan itself belongs higher up.",
     "He looks at how the plan was made. If he approved it, he could no longer judge it."
    ],
    "n": 1,
    "s": "The plan for the company's IT in the next years is ready."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Tell the board what IT achieves and where the dangers are",
     "Tell the board more details about each single project",
     "Tell the board every week instead of every month",
     "Tell the board how much money each project has used so far"
    ],
    "a": 0,
    "x": [
     "Correct. Only then can the board steer. Green and yellow is not enough.",
     "More details about the same thing don't answer the important questions.",
     "More often, but still the wrong thing.",
     "Money is one part. It does not show what we get for it, or where the dangers are."
    ],
    "n": 1,
    "s": "Every month the board gets a list: project A is green, project B is yellow. It hears nothing about dangers or about what the projects have achieved."
   },
   {
    "q": "What shows BEST that IT works for the goals of the company?",
    "o": [
     "The heads of the departments help to decide what IT does next",
     "The IT team says in its yearly report that it works for the company",
     "The computers run without a break the whole year",
     "The IT team spends exactly as much money as it was given"
    ],
    "a": 0,
    "x": [
     "Correct. They know what the business needs. So IT does the right things.",
     "Everybody says that. It must show in the decisions.",
     "Then IT works well. But does it work on the right things?",
     "This shows good planning, not that the money was used for the right things."
    ],
    "n": 1
   },
   {
    "q": "What is the MAIN concern?",
    "o": [
     "Nobody from the business has a say in what is important",
     "Nobody from outside the company looks at the projects",
     "The head of IT has too much to do with all these projects",
     "The head of IT may approve projects that are too difficult"
    ],
    "a": 0,
    "x": [
     "Correct. The committee should bring all sides together. Here one side decides.",
     "This is normal. A steering committee is made of people from inside.",
     "Perhaps, but this is his problem, not the main danger.",
     "He knows best what is possible. He does not know best what is needed."
    ],
    "n": 1,
    "s": "The head of IT leads the steering committee. He approves all projects alone, also those that bring his own department more money."
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Revising the IT strategy together with the business units",
     "Obtaining a second opinion on the cost of the upgrade",
     "Assigning additional staff to the development of the app",
     "Postponing the mobile banking plans until the upgrade ends"
    ],
    "a": 0,
    "x": [
     "Correct. The two plans don't lead to the same goal. First they must be brought together.",
     "A cheaper upgrade still doesn't bring the app to the villages.",
     "More people help only when the plan says that they should build the app.",
     "Then IT would decide where the bank goes. It should be the other way round."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank's strategy is to reach customers in rural areas through mobile banking. The IT strategy, prepared by IT alone, is to upgrade the main computer."
   },
   {
    "q": "What should he read FIRST?",
    "o": [
     "The goals of the company and the plan for its IT",
     "The records of the last IT problems and how they were solved",
     "The contracts with the most important IT suppliers",
     "The list of all people in IT and what they are paid"
    ],
    "a": 0,
    "x": [
     "Correct. Then he can see whether the two fit together. Everything else follows from this.",
     "They show the daily work, not the direction.",
     "They come later, when he knows what they are needed for.",
     "It does not show where IT is going."
    ],
    "n": 1,
    "s": "An auditor should find out how well the IT of a company is steered."
   },
   {
    "q": "Which part of governance is weak here?",
    "o": [
     "Value delivery",
     "Risk management",
     "Resource management",
     "Strategic alignment"
    ],
    "a": 0,
    "x": [
     "Correct. It asks: did we get what we were promised?",
     "It asks: what could go wrong, and what do we do about it?",
     "It asks: do we use people, money and machines well?",
     "It asks: does the project fit our goals? Here the question comes afterwards: did it work?"
    ],
    "n": 1,
    "s": "Two years ago a company bought a program that should bring more sales. Nobody has ever looked whether it did."
   },
   {
    "q": "Which proof shows BEST that IT and the company want the same thing?",
    "o": [
     "For each IT project it says which goal it serves, and a manager has signed",
     "In the first sentence of the IT plan it says: \"We work for the business\"",
     "In the last three years no IT project was more expensive than planned",
     "In a survey, most people say that IT solves their problems quickly"
    ],
    "a": 0,
    "x": [
     "Correct. You can follow the line from the goal to the project.",
     "A nice sentence is no proof.",
     "This shows good planning, but not that the projects were useful.",
     "Good service in small things does not show that the big direction is right."
    ],
    "n": 1
   },
   {
    "q": "What does good IT governance need MOST?",
    "o": [
     "Top managers who really want it and take part",
     "A well-known model such as COBIT",
     "An IT team with very good technicians",
     "A tool that shows all the numbers on one page"
    ],
    "a": 0,
    "x": [
     "Correct. Without them, all the rules stay on paper.",
     "A good help. But a model on the shelf steers nothing.",
     "They build well. But somebody must tell them what to build.",
     "Practical. But somebody must also act on the numbers."
    ],
    "n": 1
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Look at the IT plan again, and make it fit the new goals",
     "Keep the IT plan until its five years are over, and then write a new one",
     "Drop the IT plan, and decide about each project when it comes up",
     "Ask the IT team to write a plan of its own as soon as possible"
    ],
    "a": 0,
    "x": [
     "Correct. A plan for an old goal leads to the wrong place.",
     "For a whole year, IT would go in the old direction.",
     "Without a plan, everybody pulls in his own direction.",
     "Not alone. The business has to say where it wants to go."
    ],
    "n": 1,
    "s": "Last year a company joined with another one and has new goals. Its IT plan is four years old, and nobody has looked at it since then."
   },
   {
    "q": "What is the GREATEST danger?",
    "o": [
     "The projects are interesting, but the company doesn't need them",
     "The projects are difficult, and take longer than planned",
     "The projects are so new that nobody can look after them later",
     "The projects are so many that none of them is finished in time"
    ],
    "a": 0,
    "x": [
     "Correct. The choice should follow the goals, not the fun.",
     "This may happen. But a quick useless project would be no better.",
     "A real danger, but only the second question. First: what is it for?",
     "Nobody has said that there are too many."
    ],
    "n": 1,
    "s": "The head of IT chooses the projects. He likes to take the ones with interesting technology."
   },
   {
    "q": "What is TRUE about IT governance?",
    "o": [
     "It is a part of how the whole company is steered",
     "It is a part of the daily work of the IT team",
     "It is the same as the rules for using computers",
     "It is only needed in companies that sell technology"
    ],
    "a": 0,
    "x": [
     "Correct. IT is not an island. The same people at the top answer for it.",
     "The daily work is IT management. Governance stands above it.",
     "Such rules are one result of it, not the thing itself.",
     "Every company that depends on computers needs it."
    ],
    "n": 1
   },
   {
    "q": "What is the difference between governance and management?",
    "o": [
     "Governance says where to go, and management goes there",
     "Governance does the daily work, and management looks at the result",
     "Governance is for the money, and management is for the people",
     "Governance is done by auditors, and management by the board"
    ],
    "a": 0,
    "x": [
     "Correct. One chooses the goal and looks at the result, the other does the work.",
     "It is the other way round.",
     "Both deal with money and people.",
     "Auditors look from outside. The board is responsible for governance."
    ],
    "n": 1
   },
   {
    "q": "Three words say what a board does with IT. Which ones?",
    "o": [
     "Evaluate, direct, monitor",
     "Plan, build, run",
     "Prevent, detect, correct",
     "Identify, assess, treat"
    ],
    "a": 0,
    "x": [
     "Correct. Think about the choices, say where to go, look whether it works.",
     "This is the work of the managers.",
     "These are the three kinds of controls.",
     "These are the steps for dealing with a risk."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the PRIMARY role of the IT strategy committee?",
    "o": [
     "To advise the board on the long-term direction of IT",
     "To set the priority of the approved IT projects",
     "To approve changes to systems in production",
     "To assess whether IT controls operate effectively"
    ],
    "a": 0,
    "x": [
     "Correct. It thinks ahead and belongs to the level of the board.",
     "That is the work of the steering committee.",
     "That is daily work, much closer to the technology.",
     "That is the work of internal audit."
    ],
    "e": 1,
    "n": 1,
    "s": "A board establishes an IT strategy committee in addition to the existing IT steering committee."
   },
   {
    "q": "What does \"strategic alignment\" mean?",
    "o": [
     "IT helps the company to reach its goals",
     "IT gets as much money as the other departments",
     "IT uses the same programs in all branches",
     "IT is asked before the company chooses its goals"
    ],
    "a": 0,
    "x": [
     "Correct. Both look in the same direction.",
     "This is about sharing money, not about the direction.",
     "This is about having one standard.",
     "A good idea. But the word means that both go the same way."
    ],
    "n": 1
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Changes that nobody has tested get into the real system unseen",
     "Changes that he makes are missing in the manual of the system",
     "Changes that others need have to wait because he has no time",
     "Changes that he makes are not so good as those of a whole team"
    ],
    "a": 0,
    "x": [
     "Correct. One small mistake, and all customers feel it. And nobody knows why.",
     "A problem too. But a wrong change hurts more than a missing page.",
     "Annoying, but a small problem compared with the first one.",
     "Perhaps they are even better. But nobody can say."
    ],
    "n": 1,
    "s": "A programmer has full rights on the real system \"to repair things quickly\". Nobody looks at what he changes."
   },
   {
    "q": "Which of the following is the BEST control for this situation?",
    "o": [
     "An emergency account that is time-limited, logged and reviewed",
     "A permanent account with full rights for each senior developer",
     "A shared emergency account whose password is known to the team",
     "A ban on access by developers until a formal change is approved"
    ],
    "a": 0,
    "x": [
     "Correct. He can help quickly, and the next day somebody sees what he did.",
     "Then the door is always open, not only when it burns.",
     "Later nobody knows who it was.",
     "At night this can take too long, and the customers wait."
    ],
    "e": 1,
    "n": 1,
    "s": "Developers occasionally need access to production at night in order to correct urgent errors."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "The manager regularly looks at the records of what they change",
     "The office hires three more people, so that the work can be split",
     "The two people check each other's work and sign for each other",
     "The office accepts the danger, because there is no other way"
    ],
    "a": 0,
    "x": [
     "Correct. His look replaces the separation that is not possible here.",
     "Too expensive for a small office. There is an easier way.",
     "Better than nothing. But two good friends don't see everything.",
     "There is another way, and it costs only a little time."
    ],
    "n": 1,
    "s": "A small office has only two IT people. They can't split the work so that nobody does everything alone."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "The money doesn't go where the company needs it most",
     "The money is spent more quickly than in the years before",
     "The IT team has more projects at once than it can finish",
     "The departments learn about the new projects too late"
    ],
    "a": 0,
    "x": [
     "Correct. Loud is not the same as important.",
     "Nobody has said that. The wrong place is the problem.",
     "Nobody has said that. The projects may be the wrong ones, even if they are few.",
     "Better news would not help. The wrong projects would still be chosen."
    ],
    "n": 1,
    "s": "The committee that chooses the IT projects has not met for 14 months. Since then, the loudest manager gets what he wants."
   },
   {
    "q": "What shows BEST that everybody in an IT team knows what he may do?",
    "o": [
     "The job descriptions, if they fit the rights that people really have",
     "The job descriptions, if they are new and signed by everybody",
     "The chart with all names and boxes, if it is up to date",
     "The answers of the people, if all of them say that it is clear to them"
    ],
    "a": 0,
    "x": [
     "Correct. Paper and reality say the same. That is the point.",
     "Signed is good. But perhaps people have quite different rights.",
     "It shows who reports to whom. It does not show who may do what.",
     "Everybody may believe something different."
    ],
    "n": 1
   },
   {
    "q": "Which of the following should the auditor do FIRST?",
    "o": [
     "Determine whether the rights were misused and what else is checked",
     "Recommend that one of the two rights be removed immediately",
     "Report the conflict to the audit committee as a possible fraud",
     "Interview the employee about the reason for having both rights"
    ],
    "a": 0,
    "x": [
     "Correct. First understand how bad it is. Perhaps somebody else checks each payment.",
     "This will probably come. But first he needs to know what has happened.",
     "A chance to cheat is not yet a case of cheating.",
     "If he has cheated, he is warned now."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor finds that one employee can create new suppliers and also approve payments to them."
   },
   {
    "q": "Which of the following combinations presents the GREATEST risk?",
    "o": [
     "Security administrator and system operator",
     "Help desk analyst and hardware coordinator",
     "Technical writer and user trainer",
     "Project manager and quality assurance analyst"
    ],
    "a": 0,
    "x": [
     "Correct. He could give himself any right, use it, and hide it.",
     "He helps users and hands out laptops. He can't give himself any rights.",
     "He writes and explains. He changes nothing in the systems.",
     "He would judge his own project. Not good, but he can't change data unseen."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor reviews a small IT department in which several employees hold two roles."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "The departments can't say what they need most",
     "The departments learn about the decisions later than IT",
     "The board gets no minutes about the decisions",
     "The head of IT may be ill, and then nobody decides"
    ],
    "a": 0,
    "x": [
     "Correct. An email afterwards is no say. The committee has lost its purpose.",
     "A symptom. Even a quick email would not give them a say.",
     "Good to have. But minutes of a one-man meeting don't help either.",
     "True, but even when he is healthy, the wrong person decides alone."
    ],
    "n": 1,
    "s": "The IT steering committee has only one member: the head of IT. The other departments get an email about his decisions."
   },
   {
    "q": "Which of the following provides the BEST evidence that duties are segregated in practice?",
    "o": [
     "A comparison of access rights with a matrix of conflicting duties",
     "An organisation chart that shows separate teams for each function",
     "Signed statements from managers that no conflicts exist",
     "Job descriptions that assign each duty to a different role"
    ],
    "a": 0,
    "x": [
     "Correct. Here you see what is really possible, not only what should be.",
     "People can sit in different boxes and still have the same rights.",
     "They may not know what rights their people have.",
     "Paper says one thing. The computer may allow another."
    ],
    "e": 1,
    "n": 1,
    "s": "The segregation of duties policy has been approved, and management states that it is followed."
   },
   {
    "q": "Which parts should be done by different people?",
    "o": [
     "Allowing it, writing it down, holding the goods, and comparing at the end",
     "Writing the order, sending it, and asking when the goods will come",
     "Planning a system, building it, testing it, and looking after it",
     "Unpacking the goods, counting them, and putting them on the shelf"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever has all four in his hand can steal and hide it.",
     "One person can do all this. Nothing can be stolen as long as others allow and pay.",
     "These are steps for a new system, not for an order.",
     "This is one job in the warehouse. Somebody else compares the number with the order."
    ],
    "n": 1,
    "s": "Goods are ordered, received, paid for and written into the books."
   },
   {
    "q": "What is this rule good for above all?",
    "o": [
     "It can bring to light that somebody has been cheating",
     "It makes it impossible for people to cheat",
     "It repairs the damage after somebody has cheated",
     "It keeps people healthy, so that they make fewer mistakes"
    ],
    "a": 0,
    "x": [
     "Correct. A trick that needs care every day falls apart when somebody else sits there.",
     "They can still try. It is only more likely that it is noticed.",
     "For this you need other steps, for example getting the money back.",
     "A nice extra. But banks do it because of cheating."
    ],
    "n": 1,
    "s": "In some banks, everybody must take two weeks of holiday in one go. Somebody else does the work then."
   },
   {
    "q": "Who should sit in an IT steering committee?",
    "o": [
     "Senior people from the departments and from IT",
     "Senior people from IT only, because they know the technology",
     "Members of the board only, because it is about a lot of money",
     "Senior people from IT and from internal audit"
    ],
    "a": 0,
    "x": [
     "Correct. Together they know what is needed and what is possible.",
     "Then nobody says what the business needs.",
     "The board has its own group for the long way. This is about projects.",
     "Audit may listen. But if it decides too, it can't judge it later."
    ],
    "n": 1
   },
   {
    "q": "What makes up for this BEST?",
    "o": [
     "Somebody neutral regularly looks at what this person does",
     "This person signs the rules of the company again each year",
     "This person writes down a reason for each step that he takes",
     "Somebody neutral shows this person how to do both jobs well"
    ],
    "a": 0,
    "x": [
     "Correct. A second pair of eyes is the best replacement.",
     "A signature reminds him. It does not find a mistake or a trick.",
     "He could write down anything. Somebody else must look at it.",
     "Knowing more does not prevent cheating."
    ],
    "n": 1,
    "s": "In a small company, one person must do two jobs that should be separate."
   },
   {
    "q": "What should happen with his work?",
    "o": [
     "It should be recorded, and somebody else should read the records",
     "It should be recorded, and he should keep the records himself",
     "It should be done only at night, when no customer is using the system",
     "It should be recorded, but only when something has gone wrong"
    ],
    "a": 0,
    "x": [
     "Correct. He needs these rights. So others must be able to see what he does.",
     "Then he could change the records too.",
     "Then even fewer people would notice something.",
     "Then nobody would ever see a hidden change."
    ],
    "n": 1,
    "s": "The person who looks after the database can see and change everything."
   },
   {
    "q": "Which of the following is the BEST indicator?",
    "o": [
     "The benefits of IT investments are measured afterwards",
     "The IT budget has been kept within its limits for three years",
     "The IT policies are reviewed and approved every twelve months",
     "The IT projects are all managed with the same methodology"
    ],
    "a": 0,
    "x": [
     "Correct. The company learns, and money goes to where it helps.",
     "You can save money and still buy the wrong things.",
     "Tidy papers are good. They don't show that IT brings a benefit.",
     "Then all projects look alike. But are they the right ones?"
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor assesses whether the IT governance of a company is effective."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "Poor investment decisions may be repeated",
     "Project documentation may be incomplete",
     "Project teams may exceed their budgets",
     "Users may need additional training"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever never looks back does not learn from mistakes.",
     "Annoying for those who come later. But the wrong choices cost more.",
     "This is seen while the project is running, not after it.",
     "That comes out quickly, because they ask for it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IT steering committee approves projects carefully, but nobody reviews the results after go-live (the start of real use)."
   },
   {
    "q": "Which of the following is MOST important for the success of the strategy?",
    "o": [
     "It is derived from the business strategy",
     "It is approved by the head of IT",
     "It is based on current technology trends",
     "It is supported by a detailed project plan"
    ],
    "a": 0,
    "x": [
     "Correct. If the root is wrong, the best plan doesn't help.",
     "He must stand behind it. But his yes does not make it fit the company.",
     "A trend may be useless for this company.",
     "Details help later. First the direction has to be right."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews the process by which a company develops its IT strategy."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "Security matters may be given less priority than system availability",
     "Security matters may be communicated to operations with a delay",
     "Security matters may be decided without knowledge of the systems",
     "Security matters may be charged to the budget of operations"
    ],
    "a": 0,
    "x": [
     "Correct. \"We can't switch it off now.\" This boss will always say that.",
     "The other way round: the two sit close together.",
     "Just here, people know the systems very well.",
     "That is a question of bookkeeping, not of safety."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "The chief information security officer (CISO) reports to the head of IT operations."
   },
   {
    "q": "Which of the following should concern the auditor MOST? The same person:",
    "o": [
     "develops programs and moves them to production",
     "develops programs and trains the users in them",
     "tests programs and documents the errors found",
     "performs backups and restores data on request"
    ],
    "a": 0,
    "x": [
     "Correct. He could put anything in, and nobody would have looked at it.",
     "Who has built it can explain it well. No danger here.",
     "This belongs together. A tester has to write down what he finds.",
     "Both are the daily work of an operator."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "During a review of segregation of duties, an IS auditor finds four employees who each hold two functions."
   },
   {
    "q": "Which of the following is the BEST approach?",
    "o": [
     "Compare the benefits achieved with the approved business cases",
     "Compare the IT costs with those of similar companies",
     "Compare the number of completed projects with the plan",
     "Compare the availability of systems with the agreed targets"
    ],
    "a": 0,
    "x": [
     "Correct. Promise and result next to each other: this is the clearest way.",
     "It shows whether you spend much or little, not what you get for it.",
     "Many finished projects may still be useless ones.",
     "Systems that run well are good. But do they help the company to earn money?"
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "The board asks how it can determine whether investments in IT have created value."
   },
   {
    "q": "Which of the following is the MOST significant weakness?",
    "o": [
     "Business units start major IT projects without common approval",
     "The IT steering committee meets quarterly instead of monthly",
     "One major project was completed two months late",
     "The head of IT approves small purchases without the committee"
    ],
    "a": 0,
    "x": [
     "Correct. Then the same thing is bought three times, and nothing fits together.",
     "Four times a year can be enough.",
     "This happens. One late project is not a weakness in the steering.",
     "That is normal. The committee should have time for the large things."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor summarises the observations of an IT governance review."
   }
  ],
  "deep": [
   [
    "Governance in practice: evaluate, direct, monitor",
    [
     "The board does not manage IT, but it must be able to answer: Is IT spending aligned with strategy? Are major IT risks within appetite? Are investments delivering value? To do that it uses mechanisms such as an **IT strategy committee**, regular reporting (an IT balanced scorecard, risk reports, major project status), independent assurance from internal audit, and clear policies.",
     "|Level|Body|Typical decisions\n|Board|Board of directors, IT strategy committee|Approve IT strategy, set risk appetite, approve major investments, oversee IT risk\n|Executive|CEO, CIO, CISO, executive committee|Translate strategy into plans, allocate budget, approve policies\n|Management|IT steering committee|Prioritise and monitor projects and portfolio\n|Operational|IT teams, process owners|Run services, implement controls"
    ]
   ],
   [
    "IT strategy: what the auditor looks for",
    [
     "A sound IT strategy: is derived from the business strategy and approved by senior business leaders; states the current state, target state and roadmap; links each initiative to business objectives and benefits; includes risks, resources and funding; sets measurable goals; and is reviewed at least annually and after major business changes (mergers, new regulation, new markets).",
     "Red flags: a strategy written only by IT, a technology wish list with no business links, no review in years, or initiatives that appear in the budget but not in the strategy.",
     "Long-range plans (3 to 5 years) set direction; short-range plans (annual) turn them into projects and budgets. Both should be consistent."
    ]
   ],
   [
    "Organisation of the IT function",
    [
     "Typical IT roles: application development, systems programming, database administration, network administration, security administration, IT operations (including job scheduling), quality assurance, service desk, and vendor management. Where the CISO reports matters: reporting to the CIO can create conflicts between delivery speed and security; many organisations have the CISO report to the CEO, CRO or another executive to protect independence.",
     "**Segregation of duties matrix**: auditors compare actual system access with an approved matrix of incompatible functions. Classic incompatible pairs in IT: developer and production migration; security administration and application use with high privilege; DBA and approval of own changes; operations and program changes; data entry and approval of the same transactions."
    ]
   ],
   [
    "Compensating controls for small IT teams",
    [
     "When an IT team is too small to separate duties, the risk is managed by: independent review of logs and change records by a manager outside IT; automated alerts on privileged actions; mandatory vacation and job rotation; reconciliation of system changes to approved tickets; and periodic independent reviews. The exam usually prefers the compensating control that provides **independent review** of the person's actions."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Duskmere's CISO reports to the CIO. The CISO has repeatedly raised concerns that project deadlines override security testing, but the CIO has overruled her each time and these concerns never reach the board.",
    "q": "What should the IS auditor recommend?",
    "o": [
     "Increase the security budget",
     "Change the CISO's reporting line or create direct access to senior management and the board for security risk reporting",
     "Ask the CIO to be more careful",
     "Move security testing to the audit team"
    ],
    "a": 1,
    "steps": [
     "Identify the root cause: a **structural conflict of interest**. The person accountable for delivery (CIO) controls the person raising security risk (CISO), and the board never hears it.",
     "Budget (A) does not solve the reporting conflict. Asking the CIO to be careful (C) is not a control. Audit performing security testing (D) breaches audit's independence and does not fix escalation.",
     "B fixes the structure: an independent reporting path ensures security risks reach those who set risk appetite."
    ],
    "why": [
     "Money does not fix who hears the risk.",
     "",
     "Exhortation is not a control.",
     "Audit should not take an operational security role."
    ],
    "rule": "When the problem is that risks are suppressed, fix the reporting line and escalation path."
   },
   {
    "q": "Which is the BEST evidence that an IT steering committee is effective?",
    "o": [
     "The committee has a written charter",
     "The CIO chairs every meeting",
     "Meetings are held monthly",
     "Minutes show decisions on project priorities, funding and corrective action, with business leaders participating"
    ],
    "a": 3,
    "steps": [
     "Effectiveness means the committee actually performs its role: prioritising, deciding and monitoring.",
     "A charter (A) and meeting frequency (C) show design or activity, not outcomes. A CIO-only chair (B) may even weaken business involvement.",
     "Minutes showing real decisions with business participation (D) are evidence of operation."
    ],
    "why": [
     "Shows design, not operation.",
     "Says nothing about decisions or business involvement.",
     "Frequency is activity, not effectiveness.",
     ""
    ],
    "rule": "Effectiveness evidence shows decisions and outcomes, not just existence or activity."
   }
  ],
  "case": {
   "title": "An IT strategy review",
   "text": [
    "Duskmere's IT strategy (written by IT, 2022) lists 14 initiatives: data centre upgrade, new email platform, AI chatbot, migration to cloud, and others. The 2025 business strategy, after merging with a smaller lender, focuses on digital lending and reducing cost per loan by 30%. The steering committee last met 10 months ago. Projects are now approved by the CIO alone. The IT budget has grown 25% while the business case for most initiatives cannot be found."
   ],
   "tasks": [
    "List the governance weaknesses.",
    "What should the IS auditor recommend, in priority order?"
   ],
   "answer": [
    "Weaknesses: IT strategy is outdated and not aligned with the post-merger business strategy; written without business involvement; steering committee inactive; project approval concentrated in the CIO without business prioritisation; no business cases, so value delivery cannot be measured; budget growth without justification.",
    "Recommendations: (1) Update the IT strategy with business leaders to support digital lending and cost reduction, approved at senior level. (2) Re-establish the steering committee with business representation to prioritise the portfolio. (3) Require approved business cases with measurable benefits for all significant initiatives, and review existing ones. (4) Report IT value and risk to the board regularly, for example through a balanced scorecard."
   ]
  }
 },
 {
  "id": "d2b",
  "d": "d2",
  "n": "2.2",
  "title": "Laws, house rules and how-to papers",
  "why": "Policies and laws are the criteria you audit against. Expect questions on approval, hierarchy, exceptions and identifying applicable laws.",
  "story": "A regulator asks Duskmere for proof that customer data is retained only as long as the law allows. Legal knew about the rule; IT never heard of it. Adam learns that compliance needs a working chain from law to policy to system setting.",
  "body": [
   [
    "External requirements",
    [
     "Organisations must meet **laws and regulations** (for example data protection laws such as the EU GDPR or India's DPDP Act, financial reporting rules such as SOX for US-listed companies, sector rules for banking, health or payments) and may choose or be required to follow **industry standards** such as PCI DSS for card data or ISO/IEC 27001 for security management.",
     "Management, helped by legal and compliance, must **identify** which requirements apply, assign **owners**, turn them into policies and controls, and **monitor** changes. The auditor checks that this process exists and works. When auditing compliance, the FIRST step is to identify the applicable requirements."
    ]
   ],
   [
    "The policy hierarchy",
    [
     "- **Policy**: high-level statement of management's intent and direction, approved by senior management or the board. Changes rarely.\n- **Standard**: mandatory, specific rule supporting a policy (minimum password length 14).\n- **Procedure**: detailed step-by-step instructions.\n- **Guideline**: recommended practice, not mandatory.",
     "Policies should be communicated to staff (with acknowledgement), reviewed periodically and when risks change. **Top-down** policy development starts from strategy and aligns better; **bottom-up** starts from existing procedures, which is quicker but may miss business risks."
    ]
   ],
   [
    "Exceptions",
    [
     "Exceptions to policy should be formally requested, risk-assessed, approved at the right level, time-limited and tracked. Many open, undated exceptions mean the policy is being quietly abandoned."
    ]
   ],
   [
    "Frameworks",
    [
     "**COBIT** for governance and management of enterprise IT; **ISO/IEC 27001** for an information security management system; **ITIL** for IT service management; **NIST Cybersecurity Framework** for cybersecurity outcomes; **COSO** for internal control. Organisations tailor frameworks to their needs."
    ]
   ]
  ],
  "terms": [
   [
    "Policy",
    "High-level statement of management intent, approved by senior management or the board."
   ],
   [
    "Standard",
    "Mandatory, specific rule supporting a policy."
   ],
   [
    "Procedure",
    "Detailed step-by-step instructions for a task."
   ],
   [
    "Guideline",
    "Recommended practice; not mandatory."
   ],
   [
    "Policy exception",
    "Formally approved, risk-assessed, time-limited permission to depart from a policy."
   ],
   [
    "Regulatory compliance",
    "Meeting the laws, regulations and binding rules that apply to the organisation."
   ],
   [
    "PCI DSS",
    "Industry security standard for organisations handling payment card data."
   ],
   [
    "COSO",
    "A widely used internal control framework."
   ]
  ],
  "tests": [
   "Check a register of applicable laws exists with owners and evidence of monitoring changes.",
   "Check policies are approved, current, communicated and acknowledged.",
   "Sample exceptions for approval, risk assessment and expiry."
  ],
  "traps": [
   "Policy review: check approval by appropriate management and alignment with business objectives FIRST.",
   "Guidelines are not mandatory; standards are.",
   "Compliance FIRST step: identify which laws apply."
  ],
  "recap": [
   "Hierarchy::policy, standard, procedure, guideline",
   "Compliance audit first step::identify applicable laws and regulations",
   "Exceptions::approved, risk-assessed, time-limited, tracked"
  ],
  "order": [
   [
    "Order these documents from most general to most detailed",
    [
     "Policy",
     "Standard",
     "Procedure"
    ],
    "Policy sets intent, standards set specific mandatory rules, procedures give the steps."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following should the IS auditor verify FIRST?",
    "o": [
     "Applicable laws are identified and assigned to someone",
     "Contracts and the website have been adapted for the new customers",
     "Customer data will be stored on servers inside the European Union",
     "Employees have been trained in dealing with foreign customers"
    ],
    "a": 0,
    "x": [
     "Correct. Without this list, nobody knows what has to be done.",
     "How do they know what to change, if nobody has listed the laws?",
     "This may be one of the demands. First somebody has to find out.",
     "Useful later. But the training must teach the right rules."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank plans to offer loans to customers in the European Union for the first time."
   },
   {
    "q": "In which kind of paper does this rule belong?",
    "o": [
     "In a standard",
     "In a policy",
     "In a guideline",
     "In a procedure"
    ],
    "a": 0,
    "x": [
     "Correct. It is exact and a must. This is what a standard is for.",
     "It would only say: \"Passwords must be strong.\" The number does not belong there.",
     "A guideline is only advice. This rule is a must.",
     "It describes the steps, for example how to change a password."
    ],
    "n": 1,
    "s": "Every password must have at least 14 letters. Nobody may do it differently."
   },
   {
    "q": "What is the GREATEST risk?",
    "o": [
     "The company lives with dangers that nobody has thought about",
     "The permissions are spread over many emails, and no list shows them all",
     "The company has a rule that is too strict for its departments",
     "The company has given one team too much work with permissions"
    ],
    "a": 0,
    "x": [
     "Correct. A permission without a look at the danger is only a guess.",
     "Untidy, and it should be changed. Worse is that nobody has thought about the dangers.",
     "Perhaps. This should be found out, but it is not the greatest risk.",
     "Sixty emails in two years are not much work."
    ],
    "n": 1,
    "s": "In two years, the security team has allowed 60 departments to break the rule about secret writing. It did this by email. Nobody has looked at the danger, and nobody has set an end date."
   },
   {
    "q": "Which of the following should the auditor determine FIRST?",
    "o": [
     "Whether they are approved and support business goals",
     "Whether they are acknowledged in writing by all employees",
     "Whether they describe each task in sufficient detail",
     "Whether they follow the same template and numbering"
    ],
    "a": 0,
    "x": [
     "Correct. A paper without this has no power, however well it is written.",
     "Important later. But first the policy itself must count.",
     "Steps belong in a procedure, not in a policy.",
     "This looks nice. It does not make a policy right."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor reviews the IT policies of a company."
   },
   {
    "q": "Which of the following is the GREATEST weakness of this approach?",
    "o": [
     "The policies may not reflect the business strategy",
     "The policies may not be known to the employees yet",
     "The policies may contain more detail than is usual",
     "The policies may have to be updated more frequently"
    ],
    "a": 0,
    "x": [
     "Correct. They say what the team does today, not what the company needs.",
     "Every new policy starts like this. It can be explained to them.",
     "True, and it is not good. But the wrong direction is worse.",
     "That is work. The real trouble is that nobody asked what the company needs."
    ],
    "e": 1,
    "n": 1,
    "s": "To save time, the security team converted its existing procedures into policies."
   },
   {
    "q": "What is the MAIN mistake?",
    "o": [
     "The exact number stands in the policy, where it does not belong",
     "The standard asks for more letters than people can remember",
     "The policy is older than the standard, so it does not count any more",
     "The standard should be deleted, because the policy stands above it"
    ],
    "a": 0,
    "x": [
     "Correct. Exact numbers belong in the standard. Then two papers can't say different things.",
     "14 letters can be learned. The mistake is that two papers disagree.",
     "Age does not decide. Both papers are in force, and people are confused.",
     "Then the weak number would stay. It is the number in the policy that is wrong."
    ],
    "n": 1,
    "s": "The policy says: \"Passwords have 8 letters.\" The standard says: \"Passwords have 14 letters.\""
   },
   {
    "q": "Which of the following approaches is BEST?",
    "o": [
     "Derive the policies from the business strategy and its risks",
     "Derive the policies from the procedures that are currently in use",
     "Derive the policies from those of a leading company in the industry",
     "Derive the policies from the findings of the latest audit reports"
    ],
    "a": 0,
    "x": [
     "Correct. This is called top-down. It takes longer, but the direction is right.",
     "This is bottom-up. You write down what you do, not what you should do.",
     "They fit the goals and dangers of the other company.",
     "Then you close old holes only, and miss everything that audit did not look at."
    ],
    "e": 1,
    "n": 1,
    "s": "Management wants to ensure that new security policies support the objectives of the business."
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Review the exceptions and the realism of the standard",
     "Close the exceptions and enforce the standard in all departments",
     "Close the register and replace the standard with a guideline",
     "Extend the exceptions by one year and inform the departments"
    ],
    "a": 0,
    "x": [
     "Correct. So many of them can mean: the danger is large, or the rule does not work.",
     "Then 150 systems might stop on the same day.",
     "A guideline is only advice. Then nobody has to encrypt any more.",
     "Then all goes on as before, and nobody has looked at the danger."
    ],
    "e": 1,
    "n": 1,
    "s": "The exception register contains 150 open exceptions to the encryption standard. Many of them are older than two years."
   },
   {
    "q": "What should he do FIRST?",
    "o": [
     "Find out what the law demands, and what the company does about it",
     "Pick 25 cases, and look whether the company did everything right",
     "Ask the lawyers to confirm that the company follows the law",
     "Tell the managers what the law could cost them if they break it"
    ],
    "a": 0,
    "x": [
     "Correct. He can only compare when he knows both sides.",
     "This comes later. He does not know yet what \"right\" means.",
     "Their word is no proof. And the check is his job.",
     "This may be useful one day. It is not the start of an audit."
    ],
    "n": 1,
    "s": "A new law has come. The auditor should check whether the company follows it."
   },
   {
    "q": "Which company must follow PCI DSS?",
    "o": [
     "Every company that works with the data of bank cards",
     "Every company that sells something over the internet",
     "Every company that keeps names and addresses of customers",
     "Every company that has its own computers in a computer room"
    ],
    "a": 0,
    "x": [
     "Correct. Large or small: if card numbers go through its hands, the rules count.",
     "Not if it never touches cards, for example if people pay on delivery.",
     "Laws about personal data are made for this.",
     "What counts is the card data, not the room."
    ],
    "n": 1
   },
   {
    "q": "What should the company in this country do?",
    "o": [
     "Delete after five years, and write down why it differs from the group",
     "Keep the data for ten years, because the rule of the group counts everywhere",
     "Keep the data for seven years, as a middle way between the two",
     "Keep the data for ten years, but lock it away after five"
    ],
    "a": 0,
    "x": [
     "Correct. A law stands above the rules of a company.",
     "A company rule can't allow what a law forbids.",
     "The law does not know a middle way.",
     "Locked away is not deleted. The law says: delete."
    ],
    "n": 1,
    "s": "A group of companies says: \"We keep customer data for ten years.\" In one country the law says: \"After five years it must be deleted.\""
   },
   {
    "q": "What helps MOST?",
    "o": [
     "A short training, a signature, and later a look whether it is done",
     "An email to all employees with the policy as an attachment",
     "A place on the internal website where everybody can find it",
     "A signature from everybody on the last page of the policy"
    ],
    "a": 0,
    "x": [
     "Correct. People learn it, confirm it, and somebody checks.",
     "Many people don't open it. Nobody knows who has read it.",
     "Good for looking it up. But who looks without a reason?",
     "Many people sign without reading."
    ],
    "n": 1,
    "s": "There is a new policy. All employees should know it and live by it."
   },
   {
    "q": "What is the difference between PCI DSS and a law?",
    "o": [
     "PCI DSS was made by the card companies, and it counts through contracts",
     "PCI DSS is only good advice, and nobody has to follow it",
     "PCI DSS was made by the authorities for banks, and it counts in all countries",
     "PCI DSS counts only for banks, and laws count for everybody"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever wants to take cards signs that he follows it.",
     "It is a must for everybody who works with cards. The contract says so.",
     "No authority made it. The large card companies did.",
     "It also counts for shops, hotels and many others."
    ],
    "n": 1
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "It has no answer to the dangers of today",
     "It has too many rules for things that nobody uses any more",
     "It was perhaps approved by managers who have left the company",
     "It is perhaps not known to the people who joined later"
    ],
    "a": 0,
    "x": [
     "Correct. The largest part of the company's IT is not protected by any rule.",
     "Unnecessary, but it does no harm. What is missing does harm.",
     "Possible. But a policy stays in force when people go.",
     "This may be so. But even if they knew it, it would not help with the cloud."
    ],
    "n": 1,
    "s": "A company's security policy is seven years old. It says a lot about fax machines and nothing about the cloud. Today nearly everything runs in the cloud."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Show the rules to all employees, and let them confirm it",
     "Write the rules again, in shorter and easier words",
     "Punish employees who break the rules, so that others learn from it",
     "Let the computers block everything that the rules forbid"
    ],
    "a": 0,
    "x": [
     "Correct. You can't follow a rule that you don't know.",
     "Perhaps later. First people must get to see them at all.",
     "This would be unfair. Nobody has told them.",
     "A computer can't block everything. And people still would not know why."
    ],
    "n": 1,
    "s": "The rules say what employees may do with the company's computers. Most employees have never seen these rules."
   },
   {
    "q": "What should he compare them with?",
    "o": [
     "With the password standard that the company has approved",
     "With the settings that he knows from his last company",
     "With the settings that came with the program when it was bought",
     "With the answers of the administrator, who knows them best"
    ],
    "a": 0,
    "x": [
     "Correct. This is the company's own exact rule. It is the fairest measure.",
     "Another company, other dangers. This would only be his own taste.",
     "The maker does not know the company.",
     "He can explain the settings. But he is not the measure."
    ],
    "n": 1,
    "s": "An auditor wants to judge whether the password settings of a company are good."
   },
   {
    "q": "What should the auditor expect?",
    "o": [
     "The company takes what fits its size and its goals",
     "The company takes everything, exactly as it stands in the book",
     "The company takes COBIT, and throws all its own rules away",
     "The company takes only the parts that the auditors know best"
    ],
    "a": 0,
    "x": [
     "Correct. A model is a help. It is made to be adapted.",
     "A small company would drown in it.",
     "Its own rules stay. COBIT helps to put them in order.",
     "What counts is the need of the company, not of the auditors."
    ],
    "n": 1,
    "s": "A company wants to work with COBIT, a large collection of good practice for IT."
   },
   {
    "q": "What should the auditor do?",
    "o": [
     "Tell the managers about the difference, so that they can solve it",
     "Tell the people that they must follow the policy from today on",
     "Change the steps himself, so that they fit the policy again",
     "Leave it out of the report, as long as nothing bad has happened"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps the steps are wrong, perhaps the policy is too old. They decide.",
     "He can't give orders. And perhaps the policy is the wrong one.",
     "Then he would do the managers' work, and could not judge it later.",
     "The difference is a danger, even without damage."
    ],
    "n": 1,
    "s": "The policy says one thing. The steps that people follow every day say something else."
   },
   {
    "q": "What shows BEST that a security policy really works?",
    "o": [
     "People do what it says, and somebody regularly checks this",
     "People have signed it, and the signatures are complete",
     "It was approved by the board, and it is looked at every year",
     "It is longer and more exact than the policies of other companies"
    ],
    "a": 0,
    "x": [
     "Correct. What counts is the daily life, not the paper.",
     "A signature shows that they got it. Not that they follow it.",
     "This makes it a good policy. Whether it works must be seen in daily life.",
     "Long papers are often read less."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the PRIMARY purpose of this policy?",
    "o": [
     "To state management's direction and commitment regarding security",
     "To describe the tasks to be performed after a security incident",
     "To define the technical settings required for all systems",
     "To document the security incidents and the lessons learned"
    ],
    "a": 0,
    "x": [
     "Correct. It gives the direction. All other papers follow from it.",
     "These steps belong in a procedure.",
     "Exact settings belong in a standard.",
     "That is a record of the past, not a policy."
    ],
    "e": 1,
    "n": 1,
    "s": "A company is preparing its first information security policy."
   },
   {
    "q": "What should be done?",
    "o": [
     "Look at the danger, let the right person say yes, and set an end date",
     "Say yes at once if the head of the department has a good reason",
     "Say no, because a rule must count for everybody in the same way",
     "Say yes for as long as the old machine is running"
    ],
    "a": 0,
    "x": [
     "Correct. These three things make it an exception. Without them it is just a broken rule.",
     "A reason is a start. But somebody must look at the danger.",
     "Sometimes it is not possible. For this there are exceptions.",
     "\"As long as it runs\" can mean ten years. An end date is missing."
    ],
    "n": 1,
    "s": "A department wants to break a rule for a while, because its old machine can't follow it."
   },
   {
    "q": "Which of the following should the company do FIRST?",
    "o": [
     "Determine which data and processes are affected",
     "Obtain software that locates and protects personal data",
     "Train all employees in the requirements of the law",
     "Update the privacy policy and submit it to the board"
    ],
    "a": 0,
    "x": [
     "Correct. Only then does it know what has to be changed.",
     "A tool can help later. First you must know what you need it for.",
     "What should they learn, if nobody knows yet what the law changes here?",
     "This comes when you know what has to be in it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company becomes subject to a data protection law for the first time."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Reassess the risk of each exception at regular intervals",
     "Withdraw all exceptions that have no expiry date",
     "Obtain new approval from a higher level of management",
     "Change the policy so that exceptions are not required"
    ],
    "a": 0,
    "x": [
     "Correct. What was fine three years ago can be dangerous today.",
     "Perhaps some of them are still needed. First look at each one.",
     "A higher signature does not tell you whether the danger has changed.",
     "Then the rule bends to 14 cases, and the danger is still there."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A department has 14 exceptions to the security policy. All of them were approved, but none has an expiry date."
   },
   {
    "q": "Which of the following is the MOST significant risk?",
    "o": [
     "Staff consistently perform tasks in the wrong way",
     "Staff perform the same tasks in different ways",
     "Staff need more time than necessary for their tasks",
     "Staff may question the need for a security policy"
    ],
    "a": 0,
    "x": [
     "Correct. The better they follow the old steps, the further they are from the policy.",
     "No, they all follow the same written steps.",
     "Perhaps. But doing the wrong thing is worse than doing it slowly.",
     "They may not even notice the difference. That is just the danger."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "IT staff follow detailed written procedures. However, the procedures do not reflect the current security policy."
   },
   {
    "q": "Which of the following documents would the auditor expect to change MOST frequently?",
    "o": [
     "Procedures",
     "Policies",
     "Standards",
     "The audit charter"
    ],
    "a": 0,
    "x": [
     "Correct. They describe the steps. A new program or a new form is enough to change them.",
     "They say what the top managers want. That stays the same for years.",
     "They change sometimes, for example when passwords must be longer. But not with each new form.",
     "It says what audit may do. It is one of the calmest papers in the company."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor plans how frequently to check different types of documents for changes."
   },
   {
    "q": "Which of the following is the MOST likely result?",
    "o": [
     "Password rules differ from system to system",
     "Password rules are stricter than necessary",
     "Password rules are ignored by most users",
     "Password rules cannot be checked by IT"
    ],
    "a": 0,
    "x": [
     "Correct. Each administrator decides for himself what \"strong\" means.",
     "This may happen on one system. On the next one they are too weak.",
     "Users have to do what the system asks. The trouble is that each system asks for something else.",
     "IT can check them. But against what? Every system has its own rule."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company's policy requires \"strong passwords\". No standard defines what this means."
   },
   {
    "q": "Which of the following should the company do FIRST?",
    "o": [
     "Compare the requirements of the law with current practice",
     "Request additional time from the responsible authority",
     "Implement the changes that can be completed quickly",
     "Update the policies and communicate them to employees"
    ],
    "a": 0,
    "x": [
     "Correct. Then it sees the gaps and can plan the three months.",
     "The law counts for everybody from the same day.",
     "Quick is not the same as important. First look what is missing.",
     "A new text helps only when you know what has to be in it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A new law will take effect in three months."
   }
  ],
  "deep": [
   [
    "Key laws and standards an IS auditor meets",
    [
     "|Requirement|What it covers|IT audit relevance\n|Data protection laws (GDPR, India's DPDP Act 2023, others)|Personal data rights, lawful processing, security, breach notification|Data inventories, consent, access, breach response, cross-border transfers\n|SOX (US-listed companies)|Internal control over financial reporting|ITGCs over financially significant systems\n|PCI DSS|Security of payment card data|Network segmentation, encryption, access, logging, testing\n|Banking regulators' IT and cyber rules|IT governance, outsourcing, resilience, cyber|Board oversight, incident reporting, BCP\n|Intellectual property and licensing|Software licences, copyright|Licence compliance, reverse engineering\n|E-commerce and electronic signatures laws|Validity of electronic records|Audit trails, record retention",
     "Auditors are not lawyers: they check that management has a process to identify applicable laws, interpret them with legal advice, assign owners, implement controls, monitor changes and evidence compliance. Significant non-compliance is reported."
    ]
   ],
   [
    "Policy development and lifecycle",
    [
     "Lifecycle: draft (aligned to strategy, risk and law), consult stakeholders, approve at the right level, publish and communicate, obtain acknowledgement, train, enforce, monitor compliance, handle exceptions, and review periodically (often annually) or when risks change.",
     "|Approach|How|Strength|Weakness\n|Top-down|Policy derived from strategy and risk assessment|Aligned with business objectives|Slower; may miss operational detail\n|Bottom-up|Policy built from existing procedures|Fast; reflects reality|May not align with strategy or cover new risks",
     "Good policies are short, clear, technology-neutral where possible, and assign responsibility. Detailed technical values go in standards, so the policy need not change often."
    ]
   ],
   [
    "Measuring compliance and handling exceptions",
    [
     "Compliance is measured through monitoring (automated configuration checks, access reviews, attestations) and periodic reviews. An exception process requires: a documented request with business justification, risk assessment, compensating controls, approval by someone with authority for that risk, an expiry date, and a register reviewed regularly. A growing exception register may mean the policy is unrealistic and should be revisited formally."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Duskmere's acceptable use policy was last approved four years ago. Since then the bank adopted cloud collaboration tools and personal devices for email. Staff have never been asked to acknowledge the policy.",
    "q": "What should the IS auditor recommend FIRST?",
    "o": [
     "Block all cloud tools until the policy is updated",
     "Discipline staff who use personal devices",
     "Update the policy to cover current technology and risks, have it approved, and communicate it with acknowledgement",
     "Install monitoring software on all devices"
    ],
    "a": 2,
    "steps": [
     "Find the root cause: the policy is outdated and not communicated, so staff cannot be expected to follow rules that do not cover their tools.",
     "Blocking tools (A) disrupts the business and treats a symptom. Discipline (B) is unfair when the policy does not cover the behaviour. Monitoring (D) may be useful later, but without a current policy there is nothing to monitor against.",
     "C fixes the root cause: a current, approved, communicated policy."
    ],
    "why": [
     "Disruptive and a symptom fix.",
     "Unfair without a current policy.",
     "",
     "Monitoring needs a policy as its criteria."
    ],
    "rule": "Policy first: approved, current, communicated. Then enforce and monitor."
   }
  ],
  "case": {
   "title": "Regulatory change nobody tracked",
   "text": [
    "A new data protection regulation requires Duskmere to delete loan applicants' data 24 months after rejection. Legal circulated a memo eight months ago. IT was not on the distribution list. The loan system keeps all applications indefinitely. Marketing uses rejected applicants' data for campaigns."
   ],
   "tasks": [
    "What process failures do you see?",
    "What should be done now, and what should change for the future?"
   ],
   "answer": [
    "Failures: no process to translate regulatory change into IT requirements; no owner assigned; IT and data owners not informed; retention rules not implemented in systems; data used for marketing possibly without a lawful basis (purpose limitation).",
    "Now: assess the legal exposure with legal counsel; stop or review marketing use; plan deletion or anonymisation of expired records; consider reporting obligations. Future: maintain a register of applicable laws with owners; route regulatory changes to impacted business and IT owners; track implementation to completion; and monitor compliance."
   ]
  }
 },
 {
  "id": "d2c",
  "d": "d2",
  "n": "2.3",
  "title": "The map of the company, and its risks",
  "why": "Is IT risk managed the same way as every other business risk? Who owns a risk? And why does a map of the company's systems matter?",
  "story": "Three departments at Duskmere each bought their own customer database. Nobody owns the big picture. Daniel tells Adam: 'That's what enterprise architecture prevents, and what ERM should have flagged.'",
  "body": [
   [
    "Enterprise architecture (EA)",
    [
     "**Enterprise architecture** documents how the organisation's business processes, data, applications and technology fit together, today (baseline) and in the future (target), with a roadmap between them. Frameworks include **TOGAF** and the **Zachman framework**.",
     "EA helps avoid duplicate systems, inconsistent data and wasted spend, and lets management check new projects against the target. An EA document that is outdated or ignored adds little value."
    ]
   ],
   [
    "Enterprise risk management (ERM)",
    [
     "**ERM** is an organisation-wide, consistent approach to risk: set context and **risk appetite** (board), identify risks, assess likelihood and impact, treat (mitigate, transfer, avoid, accept), monitor and report. Results live in a **risk register**, each risk with a named **risk owner**: a manager accountable for treating it.",
     "**IT risk** should be part of ERM, using the same methods and scales, so management can compare IT risks with other business risks. **Key risk indicators (KRIs)** give early warning that a risk is rising. Frameworks include ISO 31000 and COSO ERM."
    ]
   ],
   [
    "The auditor's role",
    [
     "Audit gives independent assurance on how well risks are managed. It does not own risks, set appetite or accept risks. Audit also uses the risk register as an input to its own risk-based plan, but forms its own view."
    ]
   ]
  ],
  "terms": [
   [
    "Enterprise architecture",
    "A blueprint of business, data, applications and technology, current and target (EA)."
   ],
   [
    "TOGAF",
    "A widely used enterprise architecture framework and method."
   ],
   [
    "Enterprise risk management",
    "An organisation-wide, consistent approach to managing risk (ERM)."
   ],
   [
    "Risk register",
    "Record of risks with ratings, owners and treatments."
   ],
   [
    "Risk owner",
    "Manager accountable for a risk and its treatment."
   ],
   [
    "Key risk indicator",
    "Metric that warns a risk is increasing (KRI)."
   ],
   [
    "ISO 31000",
    "International guidance standard for risk management."
   ]
  ],
  "tests": [
   "Check IT risks use the enterprise method and scales.",
   "Sample register entries: named owner, current rating, treatment, review date.",
   "Check new projects are assessed against the target architecture."
  ],
  "traps": [
   "The risk owner is an accountable manager, never the auditor, and 'IT' as a department is not an owner.",
   "FIRST step in reviewing risk management: understand the risk appetite and framework."
  ],
  "recap": [
   "Risk owner::an accountable manager with authority to treat the risk",
   "IT risk::managed within ERM using the same scales",
   "EA value::alignment, less duplication, a roadmap for change"
  ],
  "order": [
   [
    "Order the risk management process",
    [
     "Set context and risk appetite",
     "Identify risks",
     "Assess likelihood and impact",
     "Treat the risks",
     "Monitor and report"
    ],
    "You need context before you can identify, size before you can treat, and ongoing monitoring because risk changes."
   ]
  ],
  "qs": [
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "No single person feels responsible, and nobody works on this danger",
     "No single number shows how much money such an attack would cost",
     "The danger is marked as high, although it has never happened here",
     "The danger is on the list of IT, and not on the list of the board"
    ],
    "a": 0,
    "x": [
     "Correct. A department can't be an owner. And 18 months without a change show that nothing is happening.",
     "A number would help. But first somebody must take care of the danger at all.",
     "High can be right even if nothing has happened yet.",
     "High dangers should reach the board. But first they need an owner."
    ],
    "n": 1,
    "s": "On the list of dangers it says: \"Attack that locks all our data. High. Owner: IT department.\" The line was changed for the last time 18 months ago."
   },
   {
    "q": "Why should IT use the same method and the same marks for dangers as the rest of the company?",
    "o": [
     "So that a danger in IT can be compared with other dangers",
     "So that IT can no longer make its dangers look larger than they are",
     "So that the auditors have less work when they read the lists",
     "So that every department gets the same amount of money for safety"
    ],
    "a": 0,
    "x": [
     "Correct. Then the managers can decide what comes first.",
     "The aim is not to catch IT out. The aim is to compare.",
     "A pleasant side effect. It is made for the managers.",
     "It is the other way round: the greatest dangers get the most money."
    ],
    "n": 1
   },
   {
    "q": "What is the MAIN concern?",
    "o": [
     "Nobody keeps the map up to date or uses it for decisions",
     "Nobody in the company can change the map without the consultants",
     "Nobody has checked whether the map was drawn with a known method",
     "Nobody has compared the map with the maps of other companies"
    ],
    "a": 0,
    "x": [
     "Correct. A map in the drawer helps nobody. And after three years it is wrong.",
     "This can be learned. First somebody must want to use the map at all.",
     "A known method helps. But even the best map is useless in a drawer.",
     "Other companies look different. That would bring little."
    ],
    "n": 1,
    "s": "Three years ago, consultants drew a large map of all programs and computers of the company. Since then, no project has looked at it."
   },
   {
    "q": "Which of the following is the BEST recommendation by the IS auditor?",
    "o": [
     "Further risk treatment or a formal decision by the board",
     "An increase of the risk appetite to the current risk level",
     "Another assessment at the next annual risk review",
     "Acceptance of the risk by the manager of the platform"
    ],
    "a": 0,
    "x": [
     "Correct. Both are clean ways. Saying nothing is not one.",
     "Then you move the limit instead of the danger.",
     "Until then the danger is too great, and nobody has decided about it.",
     "He may not accept more than the board allows."
    ],
    "e": 1,
    "n": 1,
    "s": "The residual risk of a bank's payment platform exceeds the risk appetite approved by the board."
   },
   {
    "q": "Which of the following BEST describes the role of internal audit in this process?",
    "o": [
     "Providing independent assurance that the process is effective",
     "Coordinating the process and maintaining the risk register",
     "Deciding which risks are acceptable to the company",
     "Taking ownership of risks that have no responsible manager"
    ],
    "a": 0,
    "x": [
     "Correct. Audit tells the board honestly how good it is.",
     "That is the second line, for example the risk team. Audit would later judge its own work.",
     "Only the managers and the board may decide this.",
     "A risk needs an owner who can act. Audit can't be that."
    ],
    "e": 1,
    "n": 1,
    "s": "A company has established an enterprise risk management (ERM) process."
   },
   {
    "q": "How large is the average loss per year (ALE)?",
    "o": [
     "40,000",
     "400,000",
     "100,000",
     "4,000,000"
    ],
    "a": 0,
    "x": [
     "Correct. One accident costs 400,000. Spread over 10 years, this is 40,000 a year.",
     "This is the loss from one accident (SLE). It must still be spread over 10 years.",
     "Here the 40 percent were forgotten.",
     "Here 400,000 was multiplied by 10 and not divided by 10."
    ],
    "n": 1,
    "s": "A machine is worth 1,000,000. An accident would destroy 40 percent of its value. Such an accident happens about once in 10 years."
   },
   {
    "q": "What does \"risk appetite\" mean?",
    "o": [
     "How much risk the board is ready to take to reach the goals",
     "How much risk the company could bear before it breaks down",
     "How much risk is left after all the protection is in place",
     "How much risk there was before anybody did something about it"
    ],
    "a": 0,
    "x": [
     "Correct. It sets the frame. Everybody else moves inside it.",
     "This is called risk capacity. The appetite should be well below it.",
     "This is called residual risk.",
     "This is called inherent risk."
    ],
    "n": 1
   },
   {
    "q": "What is this layer called?",
    "o": [
     "Data architecture",
     "Business architecture",
     "Application architecture",
     "Technology architecture"
    ],
    "a": 0,
    "x": [
     "Correct. It is about the information itself.",
     "It shows the work: for example giving loans or serving customers.",
     "It shows the programs and how they talk to each other.",
     "It shows computers, networks and the cloud."
    ],
    "n": 1,
    "s": "A map of the company has four layers. One of them shows which information there is, where it flows and who is responsible for it."
   },
   {
    "q": "Which of the following is the BEST response?",
    "o": [
     "Decline to set it, but offer advice on the process",
     "Agree to set it, subject to approval by the board",
     "Agree to set it for one year until management is trained",
     "Decline any involvement in order to remain independent"
    ],
    "a": 0,
    "x": [
     "Correct. The decision belongs to the board. Audit stays neutral and still helps.",
     "Then audit has made the first proposal, and it would later judge its own idea.",
     "One year is enough to lose the neutral view.",
     "Too strict. Giving advice is allowed."
    ],
    "e": 1,
    "n": 1,
    "s": "Management asks internal audit to set the company's risk appetite, because audit \"knows the risks best\"."
   },
   {
    "q": "Which number warns of a growing danger, and does not only show how well the work is going?",
    "o": [
     "Important computers without repairs for 30 days",
     "Calls that the help desk has answered within one minute",
     "Projects that were finished on time this year",
     "Customers who are happy with the new website"
    ],
    "a": 0,
    "x": [
     "Correct. The higher this number, the easier it is for attackers.",
     "This shows how quick the help desk is.",
     "This shows how well the projects are going.",
     "This shows how much people like it."
    ],
    "n": 1
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "The managers don't notice how large this danger is",
     "The managers think that IT has judged its dangers badly",
     "The managers have to learn two kinds of marks",
     "The managers give IT more money than it needs"
    ],
    "a": 0,
    "x": [
     "Correct. They see \"medium\" and turn to other things.",
     "IT used its own marks. The danger lies in the wrong picture.",
     "Annoying. But worse: they put things in the wrong order.",
     "It is more likely that they give too little."
    ],
    "n": 1,
    "s": "IT gives a danger the mark \"medium\". With the marks of the whole company, the same danger would be \"high\"."
   },
   {
    "q": "What are these four hours?",
    "o": [
     "Risk tolerance",
     "Risk appetite",
     "Risk capacity",
     "Residual risk"
    ],
    "a": 0,
    "x": [
     "Correct. It says how far one goal may be missed.",
     "It says in general how much risk the board wants to take.",
     "It says how much the company could bear at the very most.",
     "It says what is left when all the protection is in place."
    ],
    "n": 1,
    "s": "The board says: \"The web shop should always be open.\" It adds: \"Up to four hours a month without it are still all right.\""
   },
   {
    "q": "Where is the answer MOST likely found?",
    "o": [
     "In the enterprise architecture",
     "In the risk register",
     "In the manual of the database",
     "In the contract with the maker of the database"
    ],
    "a": 0,
    "x": [
     "Correct. This map shows which programs depend on each other.",
     "It lists dangers, not connections between programs.",
     "It explains this one program, not its neighbours.",
     "It is about price and service."
    ],
    "n": 1,
    "s": "A company wants to change its customer database. Somebody asks: \"Which other programs will notice this?\""
   },
   {
    "q": "What would a map of the whole company have prevented here?",
    "o": [
     "That the same thing is bought and looked after three times",
     "That the databases are attacked by somebody from outside",
     "That the databases were bought from the wrong maker",
     "That one of the three databases breaks down and stands still"
    ],
    "a": 0,
    "x": [
     "Correct. With the map, the second department would have seen: we already have this.",
     "A map does not keep anybody out.",
     "The map shows what is there, not which maker is good.",
     "A map doesn't stop a machine from breaking down."
    ],
    "n": 1,
    "s": "Three departments have each bought their own customer database. Nobody knew about the others."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "IT uses the method of the whole company from now on",
     "The whole company uses the method of IT from now on",
     "Each side keeps its own method, and writes it down more clearly",
     "The auditor turns the marks of IT into the other marks each year"
    ],
    "a": 0,
    "x": [
     "Correct. Then there is one language, and everything can be compared.",
     "Everybody would have to change because of one department.",
     "Even with clear words, a 3 can't be compared with \"high\".",
     "Then he would do the managers' work. And next year the problem is back."
    ],
    "n": 1,
    "s": "IT gives dangers marks from 1 to 5. The other departments say \"low, medium, high\". Nobody knows what a 3 would be."
   },
   {
    "q": "What should he do FIRST?",
    "o": [
     "Find out how much risk the board allows, and how it is measured",
     "Find out which dangers IT has forgotten, and write a list of his own",
     "Look for holes in the systems with a special program",
     "Look at the last five problems, and see what they have cost"
    ],
    "a": 0,
    "x": [
     "Correct. Without this measure he can't say what is good or bad.",
     "This can come later. First he needs the measure.",
     "This finds technical holes. It does not show how the company deals with danger.",
     "Useful later, as an example. Without the limit of the board you can't judge the cost."
    ],
    "n": 1,
    "s": "An auditor should check how IT deals with its dangers."
   },
   {
    "q": "Which of the following would be MOST helpful?",
    "o": [
     "The target architecture of the company",
     "The current architecture of the company",
     "The results of the latest IT risk assessment",
     "The estimated cost of each of the projects"
    ],
    "a": 0,
    "x": [
     "Correct. It shows how IT should look in some years. What does not lead there can go.",
     "It shows where you are today, not where you want to go.",
     "It shows dangers. It does not say which project fits the future.",
     "A cheap project can still lead in the wrong direction."
    ],
    "e": 1,
    "n": 1,
    "s": "Management has received ten proposals for IT projects and wants to know which of them fit the future of the company."
   },
   {
    "q": "What is the MOST important result?",
    "o": [
     "Money and work go to the greatest dangers first",
     "All dangers stand on one list, and it is complete",
     "All dangers have the right mark, exact to the last point",
     "All dangers will be gone by the end of the year"
    ],
    "a": 0,
    "x": [
     "Correct. This is what the whole effort is for.",
     "The list is the tool. It must lead to action.",
     "\"High\" or \"low\" is often enough to decide.",
     "This never happens. Some dangers always stay."
    ],
    "n": 1,
    "s": "A company has looked at all its dangers and given them marks."
   },
   {
    "q": "Which of the following is the BEST approach?",
    "o": [
     "At regular intervals and after significant changes",
     "At regular intervals determined by internal audit",
     "After each incident that has caused a loss",
     "Before each audit by an external party"
    ],
    "a": 0,
    "x": [
     "Correct. New systems bring new dangers. They don't wait until next year.",
     "A fixed rhythm is good. But a large change in between would be missed.",
     "Then you always come too late.",
     "You do it for the company, not for the visitors."
    ],
    "e": 1,
    "n": 1,
    "s": "A company is defining how often its IT risk should be assessed."
   },
   {
    "q": "What stands in a risk register?",
    "o": [
     "Each danger, how bad it is, and who answers for it",
     "Each accident, when it happened, and what it cost",
     "Each computer, where it stands, and who uses it",
     "Each audit, what was found, and when it was repaired"
    ],
    "a": 0,
    "x": [
     "Correct. So everybody can see what is open and whom to ask.",
     "This is a list of past cases. The register looks ahead.",
     "This is a list of things (asset inventory).",
     "This is the list for following up audits."
    ],
    "n": 1
   },
   {
    "q": "What is a key risk indicator (KRI) good for?",
    "o": [
     "It warns while a danger is still growing",
     "It counts the damage after something has happened",
     "It shows who has caused a danger",
     "It makes sure that a danger can't grow any more"
    ],
    "a": 0,
    "x": [
     "Correct. So there is time to do something.",
     "This looks back. A KRI should look ahead.",
     "A number does not look for people to blame.",
     "It only warns. People must act."
    ],
    "n": 1
   },
   {
    "q": "Which name belongs to a well-known method for drawing the map of a company's work, data, programs and computers?",
    "o": [
     "TOGAF",
     "COSO",
     "PCI DSS",
     "ISO 31000"
    ],
    "a": 0,
    "x": [
     "Correct. It is the best-known method for enterprise architecture.",
     "It is a model for good checks inside a company.",
     "These are the rules for the data of bank cards.",
     "This is advice on how to deal with dangers."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the PRIMARY purpose of the register?",
    "o": [
     "To support decisions on how the risks are treated",
     "To demonstrate to regulators that risks are known",
     "To provide the basis for the annual audit plan",
     "To document who is to blame if a risk materialises"
    ],
    "a": 0,
    "x": [
     "Correct. A list that leads to no decision is only paper.",
     "A nice extra. But the list is made for the company itself.",
     "Audit is glad to use it. But that is not why it exists.",
     "An owner takes care of a danger. The list is not about blame."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has recorded its main risks, their ratings and their owners in an enterprise risk register."
   },
   {
    "q": "Which of the following is the BEST course of action?",
    "o": [
     "Escalate the risk for a decision by those with authority",
     "Implement the additional controls so that the appetite is respected",
     "Accept the risk, because additional controls are not justified",
     "Lower the rating of the risk to the level of the risk appetite"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps they accept it. But this must be a clear decision by the right people.",
     "You don't pay 100 to save 50 without asking first.",
     "The thought is right. But not everybody may decide this.",
     "Then the list is a lie, and the danger is the same."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "After controls were applied, a risk still exceeds the approved risk appetite. Additional controls would cost more than the expected loss."
   },
   {
    "q": "Which of the following is the BEST key risk indicator (KRI)?",
    "o": [
     "Percentage of leavers' accounts active after 24 hours",
     "Number of access incidents reported in the last year",
     "Number of access requests processed each month",
     "Percentage of users satisfied with the access process"
    ],
    "a": 0,
    "x": [
     "Correct. Every open account is a door that nobody watches.",
     "This counts the damage after it has happened. It does not warn.",
     "This shows how much work there is, not how great the danger is.",
     "Happy users can still have far too many rights."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company wants an early warning of unauthorised access to its systems."
   },
   {
    "q": "Which of the following is the GREATEST consequence?",
    "o": [
     "IT risks cannot be compared with other business risks",
     "IT risks are rated higher than other business risks",
     "IT risks are assessed less frequently than other risks",
     "IT risks are no longer owned by business managers"
    ],
    "a": 0,
    "x": [
     "Correct. So the money may go to the wrong place.",
     "Perhaps higher, perhaps lower. Nobody can tell.",
     "The scale says nothing about how often somebody looks.",
     "Who is responsible has nothing to do with the marks."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "The IT department rates its risks on a different scale from the rest of the company."
   },
   {
    "q": "Which of the following is the BEST recommendation by the IS auditor?",
    "o": [
     "Make an architecture review a mandatory step before purchase",
     "Make the architecture more detailed before the next purchase",
     "Record each new system in the architecture after purchase",
     "Train all purchasing staff in architecture methods"
    ],
    "a": 0,
    "x": [
     "Correct. Then the look can't be forgotten. It is a fixed step on the way.",
     "It is detailed enough. The trouble is that nobody looks at it.",
     "Then the map is up to date, but the wrong system has been bought.",
     "They can forget it again. A fixed step can't be forgotten."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has a detailed enterprise architecture. However, new systems are often purchased without reference to it."
   },
   {
    "q": "Which of the following is the PRIMARY reason?",
    "o": [
     "To align IT with the business and to guide change",
     "To maintain a complete inventory of IT assets",
     "To reduce the number of suppliers and licences",
     "To document the current state for the auditors"
    ],
    "a": 0,
    "x": [
     "Correct. The map is a tool for decisions.",
     "A list of machines is useful, but you don't need an architecture for it.",
     "This can be a nice result. It is not the reason.",
     "Auditors like it. But it is made for the company's future."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The board asks why the company should invest in an enterprise architecture."
   },
   {
    "q": "Which of the following is the BEST next step?",
    "o": [
     "Develop a plan to consolidate them by cost and risk",
     "Retain the newest one and discontinue the others",
     "Retain all five until their licences have expired",
     "Replace all five with one new standard application"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps two are needed. This must be thought through.",
     "New is not always best. And the data of the others would be lost.",
     "Then the company pays five times for years.",
     "Perhaps one of the five is good enough. First compare."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An architecture review identifies five applications that support the same business function."
   },
   {
    "q": "Which of the following should be done FIRST?",
    "o": [
     "Understand the strategy and objectives of the business",
     "Document the applications and infrastructure in use",
     "Select the framework and the modelling software",
     "Identify technologies expected to be standard in five years"
    ],
    "a": 0,
    "x": [
     "Correct. The map should show the way there. So you need to know the goal.",
     "This comes soon after. But first you must know what the map is for.",
     "A tool does not know where the company wants to go.",
     "Choose the technology when you know what it should do."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company starts to develop its first enterprise architecture."
   },
   {
    "q": "Which of the following is the PRIMARY use of the gap analysis?",
    "o": [
     "To plan the projects that lead to the target state",
     "To adjust the target state to the current state",
     "To measure the performance of the IT department",
     "To determine the risk appetite of the company"
    ],
    "a": 0,
    "x": [
     "Correct. Each project closes a piece of the gap.",
     "Then the company would give up its goal.",
     "The gap does not say who works well. It says what is still missing.",
     "The board decides that. The gap in the map has no part in it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An enterprise architecture describes the current state and the target state in five years. A gap analysis has been completed."
   },
   {
    "q": "Which control was MOST likely missing?",
    "o": [
     "A look at the map of the company before the purchase",
     "A test of the program after it was put in place",
     "A comparison of prices from three makers",
     "A training for the people who use the program"
    ],
    "a": 0,
    "x": [
     "Correct. This look would have shown that it does not fit.",
     "Then it is already bought.",
     "It would have been cheaper, but it still would not fit.",
     "They learn to use it. It still does not fit the rest."
    ],
    "n": 1,
    "s": "A department has bought a program that fits nothing else in the company."
   },
   {
    "q": "Which of the following is the MOST important condition for granting an exception?",
    "o": [
     "It is justified, approved and limited in time",
     "It is funded from the department's own budget",
     "It affects only a small number of users",
     "It has been requested by a senior manager"
    ],
    "a": 0,
    "x": [
     "Correct. These are the same three things as for each exception.",
     "Who pays does not change whether it fits.",
     "Even a small program can open a hole or cost much later.",
     "A high boss alone is not a reason."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A department requests an application that does not comply with the enterprise architecture."
   },
   {
    "q": "Which of the following is the MOST significant weakness?",
    "o": [
     "Projects are approved without reference to the architecture",
     "Projects are recorded in the architecture after completion",
     "Projects may deviate from the architecture with approval",
     "Projects are sometimes rejected because of the architecture"
    ],
    "a": 0,
    "x": [
     "Correct. For exactly this moment it was made.",
     "This keeps the map up to date. It is a good sign.",
     "That is a clean exception, not a weakness.",
     "This shows that the map is really used."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor assesses whether an enterprise architecture is used in practice."
   },
   {
    "q": "Which of the following is the BEST course of action?",
    "o": [
     "Reassess the risk without waiting for the annual review",
     "Retain the rating until the next annual risk review",
     "Change the rating to high without further analysis",
     "Transfer the risk to the provider of the internet access"
    ],
    "a": 0,
    "x": [
     "Correct. The world around the system has changed. So the old mark is worth nothing.",
     "Until then, strangers can knock at the door, and nobody has thought about it.",
     "Perhaps it is high, perhaps not. A guess is not a judgement.",
     "He only brings the line. The danger stays with the company."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Two years ago, the risk of an internal system was rated as low. Last month, the system was made accessible from the internet."
   },
   {
    "q": "Which answer SHARES the risk with somebody else?",
    "o": [
     "It buys an insurance",
     "It buys a better firewall for its network",
     "It closes its web shop for good",
     "It writes down that it will live with the risk"
    ],
    "a": 0,
    "x": [
     "Correct. If something happens, the insurance pays a part.",
     "This makes the risk smaller (mitigate).",
     "This gets rid of the risk (avoid).",
     "This is called accepting the risk."
    ],
    "n": 1,
    "s": "A company is afraid of attacks from the internet."
   }
  ],
  "deep": [
   [
    "Enterprise architecture layers and frameworks",
    [
     "|Layer|Describes|Example at a bank\n|Business architecture|Capabilities, processes, organisation|Loan origination, payments, customer onboarding\n|Data (information) architecture|Data entities, flows, ownership|Customer master, loan ledger, data lineage\n|Application architecture|Systems and their interactions|Loanfern, CRM, payment hub, APIs\n|Technology architecture|Infrastructure and platforms|Cloud, data centres, networks, security services",
     "**TOGAF** offers an Architecture Development Method (ADM) cycle and governance; **Zachman** is a classification matrix of perspectives (planner, owner, designer...) against questions (what, how, where, who, when, why). Value for audit: EA shows dependencies (useful for BIA and change risk), duplicates (waste) and gaps (unmet needs), and provides criteria for reviewing projects."
    ]
   ],
   [
    "Risk management: the full cycle with numbers",
    [
     "Risk can be assessed **qualitatively** (high, medium, low on a heat map) or **quantitatively**. Quantitative basics: **single loss expectancy (SLE)** = asset value × exposure factor; **annualised rate of occurrence (ARO)** = expected events per year; **annualised loss expectancy (ALE)** = SLE × ARO. Example: a server room flood causes 400,000 of loss (SLE) and is expected once every 20 years (ARO 0.05), so ALE = 20,000 a year. A control costing 50,000 a year to prevent it is not cost-justified on these numbers alone.",
     "**Risk appetite** is the broad amount of risk the board accepts; **risk tolerance** is the acceptable variation around specific objectives; **risk capacity** is the maximum risk the organisation can bear. Treatment options, residual risk and owners are recorded in the register and reported."
    ]
   ],
   [
    "IT risk scenarios and indicators",
    [
     "IT risk is often analysed through **risk scenarios**: a threat, exploiting a vulnerability, affecting an asset, causing a business impact (for example, 'ransomware encrypts Loanfern, stopping lending for 5 days'). Each scenario gets a likelihood, impact, owner and treatment. **Key risk indicators** track exposure, for example percentage of critical servers unpatched beyond 30 days, number of privileged accounts, or failed backups. Thresholds trigger escalation."
    ]
   ],
   [
    "Three lines and ERM roles",
    [
     "First line (business and IT management) owns and manages risks; second line (risk management, compliance, information security) sets frameworks, challenges and monitors; third line (internal audit) independently assures the board that risk management works. Audit may advise on ERM design but must not own risks, set appetite or make risk decisions."
    ]
   ]
  ],
  "walk": [
   {
    "s": "A data centre outage would cost an estimated 2 million per event (SLE). Historical data suggests one such outage every 4 years. A redundant power and cooling upgrade costs 300,000 per year and would almost eliminate the risk.",
    "q": "Based on annualised loss expectancy, what is the BEST conclusion?",
    "o": [
     "The upgrade is not justified because ALE is 200,000",
     "The upgrade is justified because SLE exceeds 300,000",
     "The upgrade is justified because ALE (500,000) exceeds its annual cost (300,000)",
     "No conclusion can be drawn without a qualitative assessment"
    ],
    "a": 2,
    "steps": [
     "Calculate ARO: once every 4 years = 0.25.",
     "ALE = SLE × ARO = 2,000,000 × 0.25 = 500,000 a year.",
     "Compare: the control costs 300,000 a year and reduces expected loss by about 500,000, so it is cost-justified on these figures.",
     "A miscalculates. B compares the wrong figure (SLE, not ALE). D ignores that the question asks for the ALE-based conclusion, although in practice qualitative factors also matter."
    ],
    "why": [
     "Wrong arithmetic: 2,000,000 × 0.25 = 500,000.",
     "Compare annual figures: ALE, not SLE, against annual cost.",
     "",
     "The question asks for the ALE-based conclusion, which is clear here."
    ],
    "rule": "ALE = SLE × ARO; justify a control when expected annual loss reduced exceeds its annual cost."
   }
  ],
  "case": {
   "title": "The risk register review",
   "text": [
    "Duskmere's IT risk register has 85 risks. 30 have 'IT' as owner. Ratings use a 1 to 5 scale, while the enterprise register uses Low, Medium, High with financial thresholds. 12 risks rated 5 have no treatment plan. There are no key risk indicators. The register was last presented to the risk committee 14 months ago."
   ],
   "tasks": [
    "List the weaknesses.",
    "Recommend improvements."
   ],
   "answer": [
    "Weaknesses: departments named as owners instead of accountable individuals; inconsistent rating scales with the enterprise method, so IT risks cannot be compared; high risks without treatment; no KRIs for early warning; no recent governance reporting.",
    "Recommendations: assign named owners with authority; align IT risk assessment with the enterprise method and appetite; require treatment plans or formal acceptance for high risks; define KRIs with thresholds; report IT risk to the risk committee regularly and track actions."
   ]
  }
 },
 {
  "id": "d2d",
  "d": "d2",
  "n": "2.4",
  "title": "Personal data, and who looks after data",
  "why": "Expect questions on the rules for personal data, on data owners and custodians, and on how a label decides the protection.",
  "story": "Duskmere's marketing team wants to use loan applicants' data to sell insurance. Adam asks: 'Did customers agree to that purpose?' The privacy officer smiles. 'Now you're thinking like a privacy auditor.'",
  "body": [
   [
    "Privacy in plain words",
    [
     "**Privacy** is about how personal information is collected, used, shared, kept and deleted, and the rights of the people it describes. Security protects data; privacy decides what you may do with it at all."
    ]
   ],
   [
    "Common privacy principles",
    [
     "Most laws and frameworks share principles such as: **lawfulness, fairness and transparency** (tell people what you do); **purpose limitation** (use data only for stated purposes); **data minimisation** (collect only what is needed); **accuracy**; **storage limitation** (keep it only as long as needed); **integrity and confidentiality** (protect it); and **accountability** (be able to prove compliance). People usually have rights to access, correct and in some cases erase their data, and consent must be meaningful where it is the legal basis."
    ]
   ],
   [
    "A privacy program",
    [
     "A program includes: a privacy policy and notices; an inventory of personal data and where it flows (data mapping); a responsible role such as a **data protection officer** where required; **privacy impact assessments (PIAs)** before new processing; **privacy by design** in new systems; handling of individuals' requests; contracts with processors; training; breach handling, including notifying regulators and people within legal deadlines; and monitoring."
    ]
   ],
   [
    "Data governance and classification",
    [
     "**Data governance** sets who decides about data, its quality, and how it is used. Key roles: the **data owner** (a business manager accountable for the data, who decides classification and who may access it), the **data custodian** (usually IT, who stores and protects it as the owner decides), and **data stewards** (who manage quality and definitions).",
     "**Data classification** labels data by sensitivity and criticality (for example public, internal, confidential, restricted). Classification drives handling rules: encryption, access, retention, disposal. Without classification, the organisation cannot protect data in proportion to its value. The FIRST step is usually an inventory of data assets with owners."
    ]
   ]
  ],
  "terms": [
   [
    "Purpose limitation",
    "Using personal data only for the purposes stated when it was collected."
   ],
   [
    "Data minimisation",
    "Collecting and keeping only the personal data that is necessary."
   ],
   [
    "Privacy impact assessment",
    "An assessment of privacy risks before new or changed processing (PIA)."
   ],
   [
    "Privacy by design",
    "Building privacy protections into systems from the start."
   ],
   [
    "Data owner",
    "Business manager accountable for data, deciding classification and access."
   ],
   [
    "Data custodian",
    "Role, often IT, that stores and protects data as the owner directs."
   ],
   [
    "Data classification",
    "Labelling data by sensitivity and criticality to set protection levels."
   ],
   [
    "Data protection officer",
    "Role overseeing privacy compliance, required by some laws (DPO)."
   ]
  ],
  "tests": [
   "Check a personal data inventory and data flow maps exist and are current.",
   "Sample new projects for completed PIAs.",
   "Check classification labels are assigned by owners and drive actual controls such as encryption and access."
  ],
  "traps": [
   "The data OWNER (business), not IT, decides classification and who gets access.",
   "Using data for a new purpose without a lawful basis breaches purpose limitation, even if it is secure.",
   "Classification comes before choosing protection controls."
  ],
  "recap": [
   "Owner vs custodian::owner decides classification and access; custodian implements protection",
   "PIA timing::before new or changed processing of personal data",
   "Classification drives::encryption, access, retention and disposal rules"
  ],
  "order": [
   [
    "Put the life of personal data in order",
    [
     "Collect it with notice",
     "Use it for the stated purpose",
     "Store it securely",
     "Keep it only as long as needed",
     "Destroy it safely"
    ],
    "Privacy controls are needed at every stage, right up to safe disposal."
   ]
  ],
  "qs": [
   {
    "q": "Which privacy principle is MOST in danger here?",
    "o": [
     "Purpose limitation",
     "Data minimisation",
     "Storage limitation",
     "Accuracy"
    ],
    "a": 0,
    "x": [
     "Correct. The data was given for the loan. Insurance is a new purpose.",
     "This is about collecting too much. Here the question is what it is used for.",
     "This is about keeping data too long.",
     "This is about wrong or old data."
    ],
    "n": 1,
    "s": "Customers gave the bank their data to get a loan. Now the marketing team wants to use it to sell them insurance."
   },
   {
    "q": "Who decides how secret the data of loan customers is?",
    "o": [
     "The manager of the loan department, as the data owner",
     "The IT team, because it stores and protects the data",
     "The internal auditors, because they know the rules best",
     "The security team, because it knows the dangers best"
    ],
    "a": 0,
    "x": [
     "Correct. She knows what the data is worth and answers for it.",
     "IT is the custodian. It does what the owner decides.",
     "They look whether somebody has decided. They don't decide.",
     "It gives advice and makes the rules for each mark. The owner chooses the mark."
    ],
    "n": 1
   },
   {
    "q": "What should happen FIRST?",
    "o": [
     "A look at what this could mean for the customers (PIA)",
     "A test with a hundred customers who have the app already",
     "A search for a safe place where the data can be stored",
     "A new text on the website that tells customers about it"
    ],
    "a": 0,
    "x": [
     "Correct. Before the start, the danger can still be avoided.",
     "Even a small test uses real people's data. First comes the look at the danger.",
     "This comes later. Perhaps the data should not be collected at all.",
     "Right, but first the bank must know what it may do."
    ],
    "n": 1,
    "s": "Duskmere wants to use its phone app to find out where customers go every day."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "Data cannot be protected in line with its sensitivity",
     "Data cannot be archived in the most economical way",
     "Data cannot be recovered as quickly as the business needs",
     "Data cannot be analysed for the benefit of marketing"
    ],
    "a": 0,
    "x": [
     "Correct. You can't protect what you don't know about. Perhaps there is a copy on an old computer that nobody thinks of.",
     "Then the bank pays a little more. That does not hurt any customer.",
     "Backups are made for whole systems. They don't need this list first of all.",
     "That is a lost chance, not a danger for the customers."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank has no inventory that shows where personal data of its customers is stored."
   },
   {
    "q": "What is this role called?",
    "o": [
     "Data custodian",
     "Data owner",
     "Data steward",
     "Data user"
    ],
    "a": 0,
    "x": [
     "Correct. He looks after the data as the owner has decided.",
     "This is the head of sales. She decides.",
     "He takes care that the data is right and that words mean the same everywhere.",
     "He works with the data, for example when he calls customers."
    ],
    "n": 1,
    "s": "The head of sales has decided that only her team may open the customer list. Somebody must now set this up in the system and make copies of the list."
   },
   {
    "q": "In India there is a law about personal data, the DPDP Act. What does it call the person whom the data is about?",
    "o": [
     "Data principal",
     "Data fiduciary",
     "Data subject",
     "Data processor"
    ],
    "a": 0,
    "x": [
     "Correct. This is you, when a shop stores your name.",
     "This is the company that decides why and how the data is used.",
     "This is the word in the European law, the GDPR. It means the same person.",
     "This is a company that works with the data for somebody else."
    ],
    "n": 1
   },
   {
    "q": "Who may decide this?",
    "o": [
     "The data owner",
     "The data custodian",
     "The data protection officer",
     "The head of the new colleague"
    ],
    "a": 0,
    "x": [
     "Correct. She answers for this data. So she says who may see it.",
     "He opens the door, but only when the owner has said yes.",
     "He looks whether the law is followed. He does not decide about each person.",
     "He can ask for it. But the data does not belong to him."
    ],
    "n": 1,
    "s": "A new colleague would like to see the list of all customers with their income."
   },
   {
    "q": "Which privacy principle does it break MOST clearly?",
    "o": [
     "Storage limitation",
     "Data minimisation",
     "Purpose limitation",
     "Transparency"
    ],
    "a": 0,
    "x": [
     "Correct. You may keep personal data only as long as you need it.",
     "This is about collecting only what you need. Here the problem is the time.",
     "This is about using the data for something else.",
     "This is about telling people openly what you do."
    ],
    "n": 1,
    "s": "A company never deletes anything. \"You never know what it will be good for\", says the boss."
   },
   {
    "q": "What does \"privacy by default\" mean here?",
    "o": [
     "The app collects as little as possible about you",
     "The app asks you ten questions about your wishes first",
     "The app collects everything until you switch it off",
     "The app shows you a long text, and you must accept it"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever wants to share more must switch it on.",
     "The protection must be there even if you answer nothing.",
     "This is the opposite of it.",
     "A text does not make the settings any safer."
    ],
    "n": 1,
    "s": "You download a new app. You change nothing in the settings."
   },
   {
    "q": "Which of the following is the GREATEST weakness?",
    "o": [
     "The labels do not lead to any protective measures",
     "The labels do not distinguish between enough levels",
     "The labels are applied by employees and not automatically",
     "The labels reveal to everyone which documents are valuable"
    ],
    "a": 0,
    "x": [
     "Correct. Without rules, \"confidential\" is only a stamp.",
     "Three levels are enough for many companies.",
     "People can do this well, if they know what each label means.",
     "This can happen. But without rules nobody protects these documents either."
    ],
    "e": 1,
    "n": 1,
    "s": "A company labels its documents as public, internal or confidential. No handling rules exist for these labels."
   },
   {
    "q": "What is the BEST answer?",
    "o": [
     "Delete what may be deleted, lock the rest away, and explain why",
     "Delete everything, because the wish of the customer comes first",
     "Delete nothing, because the law about loan papers comes first",
     "Delete everything after seven years, and don't answer before that"
    ],
    "a": 0,
    "x": [
     "Correct. This respects the customer and the law.",
     "The law about loan papers counts too. The wish can't cancel it.",
     "It covers only the loan papers, not her birthday or her hobbies.",
     "She has a right to an answer now."
    ],
    "n": 1,
    "s": "A customer writes: \"Please delete everything about me.\" But the law says: loan papers must be kept for seven years."
   },
   {
    "q": "What is this called?",
    "o": [
     "Pseudonymisation",
     "Anonymisation",
     "Encryption",
     "Classification"
    ],
    "a": 0,
    "x": [
     "Correct. With the second list you can find the person again. So it is still personal data.",
     "Then nobody could ever find the person again. Here it is still possible.",
     "Then the whole text would be unreadable without a key.",
     "Then the list would get a mark that shows how secret it is."
    ],
    "n": 1,
    "s": "In a list, each name is replaced by a number. Another list, kept somewhere else, shows which number belongs to which name."
   },
   {
    "q": "Who is MOST appropriate to approve the schedule?",
    "o": [
     "The data owner, with advice from the legal department",
     "The database administrator, with advice from the data owner",
     "The legal department, with advice from internal audit",
     "The head of IT, with advice from the storage provider"
    ],
    "a": 0,
    "x": [
     "Correct. The owner knows what the business needs, the lawyers know what the law says.",
     "He looks after the data. He does not decide about it.",
     "The lawyers know the law. But they don't know what the business needs the data for.",
     "Then the price of the storage would decide, not the need or the law."
    ],
    "e": 1,
    "n": 1,
    "s": "A company is preparing a retention schedule that defines how long customer records are kept."
   },
   {
    "q": "Which of the following would BEST protect the privacy of the patients?",
    "o": [
     "Removing all details that could identify a patient",
     "Obtaining a confidentiality agreement from the university",
     "Encrypting the data during transmission to the university",
     "Restricting access to named researchers at the university"
    ],
    "a": 0,
    "x": [
     "Correct. The university needs the illness and the medicine, not the names.",
     "A promise helps. But the names are still in the data.",
     "It is safe on the way. At the end, somebody can read all the names.",
     "Fewer people see it. But they still see who is ill."
    ],
    "e": 1,
    "n": 1,
    "s": "A hospital intends to provide patient data to a university for medical research."
   },
   {
    "q": "Which privacy principle does it break?",
    "o": [
     "Data minimisation",
     "Storage limitation",
     "Purpose limitation",
     "Accuracy"
    ],
    "a": 0,
    "x": [
     "Correct. For selling shoes you don't need a birthday.",
     "This would be about keeping it too long.",
     "This would be about using it for something else. Here there is no purpose at all yet.",
     "This would be about wrong dates."
    ],
    "n": 1,
    "s": "A shop for shoes asks its customers for their date of birth. \"Perhaps we will need it one day.\""
   },
   {
    "q": "What is the difference between a data owner and a data custodian?",
    "o": [
     "The owner decides about the data, the custodian looks after it",
     "The owner has bought the data, the custodian has sold it",
     "The owner works in IT, the custodian works in the business",
     "The owner writes the data down, the custodian reads it"
    ],
    "a": 0,
    "x": [
     "Correct. Like the owner of a ring and the bank with the safe.",
     "It is not about buying and selling. It is about who is responsible.",
     "It is usually the other way round.",
     "Both are not meant. Whoever only works with it is a data user."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The company may violate the rights of the person",
     "The company may send documents to an incorrect address",
     "The company may lose the customer to a competitor",
     "The company may store the same data in several systems"
    ],
    "a": 0,
    "x": [
     "Correct. People may ask for wrong data to be corrected. So there must be a way.",
     "That can happen here. But the greater trouble is that nobody can fulfil her right.",
     "A pity, but not the main point when it comes to privacy.",
     "This makes a correction harder. But first there must be a process at all."
    ],
    "e": 1,
    "n": 1,
    "s": "A customer asks a company to correct her personal data. The company has no process for such requests."
   },
   {
    "q": "Why does a company give its data marks such as \"public\" or \"secret\"?",
    "o": [
     "So that each piece of data gets the protection that it needs",
     "So that all data can be found again more quickly",
     "So that all data gets the same strong protection",
     "So that everybody can see who has written which paper"
    ],
    "a": 0,
    "x": [
     "Correct. Much for the secret, little for the rest.",
     "A good order helps with this. The marks are about protection.",
     "Then you wouldn't need any marks.",
     "A name would be enough for this."
    ],
    "n": 1
   },
   {
    "q": "Which of the following should be determined FIRST?",
    "o": [
     "Whether the data may be used for the new purpose",
     "Whether the data is accurate enough for the model",
     "Whether the data can be encrypted during the training",
     "Whether the model will increase the company's sales"
    ],
    "a": 0,
    "x": [
     "Correct. If the answer is no, all other questions are over.",
     "This matters for good results. First comes the question whether it is allowed.",
     "Encryption keeps thieves away. It does not make a forbidden use allowed.",
     "More sales are no reason to break a promise to customers."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company collected customer addresses in order to deliver parcels. It now plans to use this data to train a marketing model."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "Protection is not focused on the most important data",
     "Protection is not applied to data shared with partners",
     "Protection is not approved by the legal department",
     "Protection is not possible within the available budget"
    ],
    "a": 0,
    "x": [
     "Correct. If everything is secret, people soon treat nothing as secret.",
     "The label says nothing about partners. The trouble starts inside the company.",
     "The data owners decide about the label, not the lawyers.",
     "It costs too much, that is true. But even with much money, nobody would see what matters."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor finds that all data of a company, including the canteen menu, is classified as confidential."
   },
   {
    "q": "Who has PRIMARY accountability for the protection of the data according to its classification?",
    "o": [
     "The data owner",
     "The data custodian",
     "The security administrator",
     "The data user"
    ],
    "a": 0,
    "x": [
     "Correct. She can hand over the work, but not the duty.",
     "IT does the technical work that the owner asks for.",
     "He sets up what the rules say. He does not decide how important the data is.",
     "He must follow the rules. He does not answer for all of the data."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Customer data is classified as confidential. IT stores it, the security team writes the rules, and the sales staff use it every day."
   },
   {
    "q": "When is the BEST time to perform a privacy impact assessment (PIA)?",
    "o": [
     "While the requirements are being defined",
     "While user acceptance tests are being performed",
     "Before the application is moved to production",
     "After the first months of use in production"
    ],
    "a": 0,
    "x": [
     "Correct. Then changes cost nearly nothing. And the protection is built in.",
     "Then the program is finished. Changes are expensive now.",
     "Better than never. But a large change would now stop the whole start.",
     "By then the harm for the customers may have happened."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company plans to develop an application that will process personal data of its customers."
   },
   {
    "q": "Who is MOST appropriate to approve the request?",
    "o": [
     "The data owner",
     "The project manager",
     "The database administrator",
     "The security manager"
    ],
    "a": 0,
    "x": [
     "Correct. It is her data. She knows whether the reason is good enough.",
     "He wants his project to go well. He is not neutral.",
     "He opens the access when somebody has said yes. He does not say yes himself.",
     "He knows the dangers. But he doesn't know whether the business wants this."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An employee of another department requests access to confidential customer data for a project."
   },
   {
    "q": "Which of the following is the BEST way to respect the privacy of the customers?",
    "o": [
     "Use data in which individuals can no longer be identified",
     "Use data of former customers whose contracts have ended",
     "Use real data and delete it as soon as the test is completed",
     "Use real data and obtain confidentiality agreements from testers"
    ],
    "a": 0,
    "x": [
     "Correct. Then it does not matter who sees it in the test.",
     "They are people too, and their data needs the same protection.",
     "Until then, every tester could read it.",
     "They promise not to talk. But they still see names and addresses."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company needs realistic customer data in order to test a new system."
   }
  ],
  "deep": [
   [
    "Privacy principles compared across frameworks",
    [
     "Different laws word them differently, but the core ideas match:",
     "|Principle|Meaning|Control examples\n|Lawfulness, fairness, transparency|Have a legal basis, be fair, tell people|Privacy notices, records of processing\n|Purpose limitation|Use data only for specified purposes|Purpose tagging, approval for new uses\n|Data minimisation|Collect only what is needed|Form field reviews, PIAs\n|Accuracy|Keep data correct and up to date|Validation, correction requests\n|Storage limitation|Keep only as long as needed|Retention schedules, automated deletion\n|Integrity and confidentiality|Protect against misuse and loss|Access control, encryption, DLP\n|Accountability|Prove compliance|Policies, DPO, audits, training",
     "Individuals' rights commonly include access, correction, erasure (in some cases), objection or withdrawal of consent, and complaints. India's DPDP Act uses the terms **data principal** (the individual) and **data fiduciary** (the organisation deciding purpose and means), with consent managers and duties around notice, consent and breach reporting. GDPR uses **data subject**, **controller** and **processor**."
    ]
   ],
   [
    "Building and auditing a privacy program",
    [
     "Audit steps: confirm governance (privacy policy, accountable role such as a DPO where required, reporting to senior management); check a **record of processing** or data inventory with legal bases; test that notices match actual processing; test consent capture and withdrawal; sample individual requests for timely handling; check **privacy impact assessments** for new projects; review processor contracts (instructions, security, sub-processors, breach notification, return or deletion); test retention and deletion; review breach handling and notification timelines; and check training.",
     "**Privacy by design and by default**: privacy built into systems from the start; the default settings collect the least data and share nothing optional."
    ]
   ],
   [
    "Data governance roles and classification",
    [
     "|Role|Responsibility\n|Data owner (business)|Accountable for data; classifies it; approves access; sets retention\n|Data steward|Manages definitions, quality rules and metadata day to day\n|Data custodian (often IT)|Stores, backs up and protects data as directed\n|Data user|Uses data as authorised",
     "A classification scheme is simple enough to use (often 3 to 5 levels), defines criteria for each level and handling rules (who can access, encryption, labelling, sharing, retention, disposal). Classification is reviewed because sensitivity can change, for example a product launch plan becomes public after launch.",
     "Data quality dimensions: accuracy, completeness, consistency, timeliness, validity and uniqueness. Poor data quality undermines analytics, reporting and decisions."
    ]
   ],
   [
    "Data lifecycle",
    [
     "Create or collect, store, use, share, archive, and destroy. Controls apply at each stage: minimise at collection; classify at creation; protect in storage and use; control sharing with agreements; archive with retention rules; destroy securely with evidence. Data lineage shows where data came from and how it changed, which supports both quality and privacy."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Duskmere's IT department classified all customer data as 'internal' so that every employee could use it for analysis. The business owners were not consulted.",
    "q": "What is the GREATEST concern?",
    "o": [
     "Employees may not need the data",
     "Analysis tools are expensive",
     "Classification was set by the custodian instead of the data owners, likely under-protecting sensitive personal data",
     "The classification scheme has too many levels"
    ],
    "a": 2,
    "steps": [
     "Ask who should classify data: the **data owner** in the business, who understands its sensitivity and legal obligations.",
     "Here IT (a custodian) set the classification, and set it low, so personal data may be accessed far beyond need: a privacy and security risk.",
     "A is a symptom of the bigger problem. B and D are irrelevant to the risk described.",
     "C identifies the root cause (wrong role deciding) and the consequence (under-protection)."
    ],
    "why": [
     "True but a consequence of the real issue.",
     "Irrelevant.",
     "",
     "Not indicated."
    ],
    "rule": "Owners classify and approve access; custodians protect as directed."
   }
  ],
  "case": {
   "title": "A new analytics project",
   "text": [
    "Marketing plans to combine loan applicants' income data, mobile app location data and social media profiles to predict who will need a personal loan. The project starts next month. No privacy impact assessment has been done. A cloud analytics vendor will process the data in another country. The data owner for customer data has not been asked."
   ],
   "tasks": [
    "What privacy risks and principles are involved?",
    "What should happen before the project starts?"
   ],
   "answer": [
    "Risks: purpose limitation (data collected for loan applications and app use reused for profiling); data minimisation (social media data may be excessive); transparency (customers not told); lawful basis or consent; cross-border transfer rules; processor security; profiling concerns; owner not consulted.",
    "Before starting: complete a PIA with the privacy officer; get data owner approval; confirm a lawful basis and update notices or obtain consent as required; minimise data; assess cross-border transfer requirements; contract with the vendor covering security, sub-processors, breach notification, data return and deletion; and plan retention."
   ]
  }
 },
 {
  "id": "d2e",
  "d": "d2",
  "n": "2.5",
  "title": "People, money and suppliers of IT",
  "why": "You can hand over the work, but never the responsibility. This floor covers contract clauses, the right to audit, SLAs and the people behind IT.",
  "story": "Ana Costa manages Duskmere's contract with Oxbarrow Solutions, which runs the help desk and servers. Adam finds the contract covers price and uptime but has no right to audit and no exit clause.",
  "body": [
   [
    "Managing IT resources",
    [
     "IT resources are people, money, technology and information. Good management covers: **budgeting** and investment **portfolio management** linked to business value; **people** (skills, training, succession, avoiding key-person dependency); **asset and licence** management; and sourcing decisions (in-house, outsourced, cloud). Key-person risk is reduced by cross-training, documentation and succession plans."
    ]
   ],
   [
    "The vendor life cycle",
    [
     "1. Define requirements and the business case.\n2. Select through a **request for proposal (RFP)** and evaluation against criteria.\n3. **Due diligence**: security, financial stability, compliance, references, the vendor's own suppliers.\n4. **Contract**: services and **SLAs**, security and confidentiality, data ownership and location, **right to audit** or access to independent assurance reports, subcontracting approval, incident notification, business continuity, liability, termination and **exit** (return or deletion of data, transition help).\n5. **Monitor**: SLA reports, independently verified where possible; regular reviews; risk reassessment.\n6. Renew or exit."
    ]
   ],
   [
    "Accountability and assurance",
    [
     "Outsourcing moves the work, never the **accountability**. The customer must still get assurance, through right to audit, independent assurance reports (such as SOC reports), and its own monitoring. **Fourth parties** (the vendor's subcontractors) can create hidden risk, which is why subcontracting clauses matter."
    ]
   ]
  ],
  "terms": [
   [
    "Portfolio management",
    "Managing IT investments as a set, prioritised by business value and risk."
   ],
   [
    "Key-person dependency",
    "Risk that critical knowledge sits with one person."
   ],
   [
    "Request for proposal",
    "Formal invitation to vendors to propose solutions to requirements (RFP)."
   ],
   [
    "Due diligence",
    "Checks on a vendor's capability, security, finances and compliance before contracting."
   ],
   [
    "Service level agreement",
    "Measurable service targets agreed between provider and customer (SLA)."
   ],
   [
    "Right to audit clause",
    "Contract clause allowing the customer or its auditors to examine the vendor's controls."
   ],
   [
    "Fourth party",
    "A vendor's own subcontractor."
   ],
   [
    "Exit plan",
    "Arrangements to end a vendor relationship safely, including data return and transition."
   ]
  ],
  "tests": [
   "Check contracts for SLAs, security, right to audit, data handling, subcontracting and exit terms.",
   "Compare vendor SLA reports with internal incident and monitoring data.",
   "Check due diligence was done before signing and is refreshed for critical vendors."
  ],
  "traps": [
   "MOST important clause for audit purposes: right to audit or access to independent assurance.",
   "Vendor-produced SLA reports need independent verification.",
   "Accountability stays with the customer."
  ],
  "recap": [
   "Outsourcing moves::the work, never the accountability",
   "Key contract clauses::SLA, security, data ownership, right to audit, subcontracting, exit",
   "SLA reports::verify independently"
  ],
  "order": [
   [
    "Order the vendor management life cycle",
    [
     "Define requirements",
     "Issue RFP and evaluate vendors",
     "Perform due diligence",
     "Negotiate and sign the contract",
     "Monitor performance against the SLA",
     "Plan exit or renewal"
    ],
    "Know what you need, compare, check, contract, monitor, then manage the end."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "The company cannot verify controls or recover its data",
     "The company cannot influence price increases at renewal",
     "The company cannot claim compensation for poor service",
     "The company cannot choose the staff who provide the service"
    ],
    "a": 0,
    "x": [
     "Correct. It can't look inside, and it can't get out with its data.",
     "Annoying, but it can look for another firm. If only it had its data back.",
     "Some money back is nice. It does not make the salaries safe.",
     "That is normal when you give work to another firm."
    ],
    "e": 1,
    "n": 1,
    "s": "A payroll outsourcing contract defines the price and the availability of the service. It contains no right to audit, no terms for the return of data and no termination clause."
   },
   {
    "q": "Which of the following should the IS auditor do FIRST?",
    "o": [
     "Compare the reported figures with internal incident records",
     "Request an explanation of how the provider measures availability",
     "Recommend that service credits be claimed from the provider",
     "Conduct a survey on how satisfied employees are with the service"
    ],
    "a": 0,
    "x": [
     "Correct. Then he sees who is right, and does not depend on anybody's word.",
     "A good second step. First see whether the numbers really don't fit.",
     "Money back can be asked for only when the outages are proven.",
     "He knows already that they are unhappy. He needs facts, with date and time."
    ],
    "e": 1,
    "n": 1,
    "s": "A provider reports an availability of 99.9% every month. Employees complain about frequent outages."
   },
   {
    "q": "Which of the following is the MOST important step before a provider is selected?",
    "o": [
     "Due diligence on the security and stability of the providers",
     "Comparison of the total cost of the three offers over five years",
     "Agreement on a detailed schedule for the migration of data",
     "Negotiation of penalties for failures to meet service levels"
    ],
    "a": 0,
    "x": [
     "Correct. Look closely at how safe and how healthy the firms are. After the signature it is too late.",
     "The price matters. But a cheap provider who fails costs far more.",
     "You plan the move when you know where you are going.",
     "This is a part of the contract, after the choice."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank intends to move its core banking system to the cloud and has received three offers."
   },
   {
    "q": "Which of the following would BEST address this risk?",
    "o": [
     "Documenting the system and training other employees",
     "Offering the engineer a contract as an external adviser",
     "Replacing the system with a modern standard product",
     "Recruiting a successor before the engineer retires"
    ],
    "a": 0,
    "x": [
     "Correct. Then the knowledge stays when he goes.",
     "He may be ill or not want to. The bank still depends on one man.",
     "This takes years, and just for this the bank needs his knowledge.",
     "A good start. But without papers and training, the new one knows nothing."
    ],
    "e": 1,
    "n": 1,
    "s": "Only one engineer understands a bank's old loan system. There is no documentation, and he will retire next year."
   },
   {
    "q": "What is TRUE?",
    "o": [
     "The company still answers for this work",
     "The other firm now answers for this work",
     "Both answer for one half of this work each",
     "The one who signed the contract answers for it"
    ],
    "a": 0,
    "x": [
     "Correct. You can give away the work, but never the responsibility.",
     "It answers to the company. But to customers and authorities, the company still answers.",
     "Responsibility is not shared like a cake.",
     "A single person is not enough. It is the company as a whole."
    ],
    "n": 1,
    "s": "A company gives a part of its work to another firm."
   },
   {
    "q": "Which part of the contract helps MOST then?",
    "o": [
     "What happens to the data when the contract ends",
     "What the provider pays when the system stands still",
     "What the data costs per month and per customer",
     "What the provider must tell the company after an attack"
    ],
    "a": 0,
    "x": [
     "Correct. Who gives it back, in which form, until when, and who deletes the rest?",
     "This helps while the contract is running.",
     "Important for the budget, not for the way out.",
     "Important, but for another case."
    ],
    "n": 1,
    "s": "A company keeps its data at a cloud provider. One day it would like to change to another one."
   },
   {
    "q": "Which of the following is the PRIMARY reason for this?",
    "o": [
     "To focus monitoring on the most critical suppliers",
     "To reduce the number of suppliers under contract",
     "To negotiate better prices with the largest suppliers",
     "To assign each supplier to a responsible manager"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody can check 400 firms equally well.",
     "This may come out of it. But first the company wants to know where to look.",
     "The largest one is not always the most dangerous one.",
     "Every supplier needs one anyway, with or without groups."
    ],
    "e": 1,
    "n": 1,
    "s": "A company with 400 suppliers introduces a system that groups them by risk."
   },
   {
    "q": "Which risk should the auditor point out?",
    "o": [
     "If this one provider falls, nearly everything falls with him",
     "If this one provider raises his prices, the bank must pay more",
     "If this one provider knows the bank so well, it is hard to leave him",
     "If this one provider gets a new owner, he may change the way he works"
    ],
    "a": 0,
    "x": [
     "Correct. This is called concentration risk. Even the backups would be gone.",
     "True, and annoying. But a standstill would be much worse.",
     "True, and a danger too. But when he falls, everything stands still at once.",
     "Then the bank should look again. The standstill of everything would be worse."
    ],
    "n": 1,
    "s": "A bank has nearly everything at one single provider: the main system, the payments, the emails, and even the backups."
   },
   {
    "q": "What should happen FIRST?",
    "o": [
     "His rights are taken away without delay",
     "His knowledge is written down for the colleagues",
     "His last working day is agreed with him in writing",
     "His laptop and his keys are collected on the last day"
    ],
    "a": 0,
    "x": [
     "Correct. With such rights, one angry evening is enough for great damage.",
     "Very important too. But the open door comes first.",
     "This is the business of the HR department. It makes nothing safer.",
     "Right, but on the last day it could be too late for the rights."
    ],
    "n": 1,
    "s": "An administrator with very far-reaching rights hands in his notice."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Look closely at the supplier again",
     "Look for another supplier without delay",
     "Wait until the contract ends, and look then",
     "Rely on the old result, because the contract is the same"
    ],
    "a": 0,
    "x": [
     "Correct. A new owner can change everything: people, places, rules.",
     "Perhaps the new owner is even better. First look, then decide.",
     "Until then the company would not know whom it is dealing with.",
     "The paper is the same, but not the firm behind it."
    ],
    "n": 1,
    "s": "Five years ago a company looked closely at one of its suppliers. All was well. Last year the supplier was bought by another firm."
   },
   {
    "q": "What should the person responsible for this supplier do FIRST?",
    "o": [
     "Think about the new dangers, and see what the contract says",
     "End the contract today, before the competitor can see anything",
     "Talk to the competitor, and ask him to leave everything as it is",
     "Tell all customers that their data is now with a competitor"
    ],
    "a": 0,
    "x": [
     "Correct. Does the competitor now see our data? Can we get out? This must be clear first.",
     "Without another supplier, the bank would stand still.",
     "He can promise a lot. First the bank must know its own rights.",
     "This is not known yet. It would only make people afraid."
    ],
    "n": 1,
    "s": "An important supplier of the bank is bought. The new owner is another bank, a competitor."
   },
   {
    "q": "Which number says MOST to the employees?",
    "o": [
     "How many problems were solved in the promised time",
     "How many calls each person at the help desk takes a day",
     "How many people work at the help desk in the morning",
     "How many hours the computer of the help desk was running"
    ],
    "a": 0,
    "x": [
     "Correct. This is what they are waiting for.",
     "This interests the boss of the help desk.",
     "Many people don't mean that the problem gets solved.",
     "Technology for the technicians. The employees want their problem solved."
    ],
    "n": 1,
    "s": "A help desk solves computer problems for the employees. It is measured with numbers."
   },
   {
    "q": "What is this good for MAINLY?",
    "o": [
     "It sees whether it gets enough for its money, and can talk about it",
     "It sees whether the supplier keeps the data safe enough",
     "It can change to the cheapest supplier every year",
     "It can prove to the auditors that it has more than one supplier"
    ],
    "a": 0,
    "x": [
     "Correct. With numbers in the hand, you can bargain better.",
     "This needs other checks, for example a report by independent experts.",
     "Each change costs money and is dangerous. The comparison is for bargaining.",
     "A comparison is no second supplier."
    ],
    "n": 1,
    "s": "Once a year, a company compares the prices and the service of its supplier with those of other firms."
   },
   {
    "q": "Which of the following is the MOST significant governance weakness?",
    "o": [
     "IT spending is not linked to business value",
     "IT spending on new projects is too low",
     "IT spending exceeds that of similar companies",
     "IT spending is not separated by age of systems"
    ],
    "a": 0,
    "x": [
     "Correct. Then nobody can decide where the money would do more good.",
     "Perhaps. But without the link, nobody can say how much would be right.",
     "This is not known. And others may have other goals.",
     "A list by age does not tell you what the money is good for."
    ],
    "e": 1,
    "n": 1,
    "s": "An IT department spends 80% of its budget on the operation of old systems. Nobody tracks which business goal each expense supports."
   },
   {
    "q": "Which of the following is the BEST practice?",
    "o": [
     "KPIs are linked to business goals and lead to action",
     "KPIs are generated automatically and cannot be altered",
     "KPIs are taken from the industry for easy comparison",
     "KPIs are defined for every activity of each team"
    ],
    "a": 0,
    "x": [
     "Correct. A number is only useful if it leads to something.",
     "Safe numbers are good. But perhaps nobody needs just these numbers.",
     "Other companies have other goals.",
     "With so many numbers, nobody sees the important ones."
    ],
    "e": 1,
    "n": 1,
    "s": "Four IT departments describe how they use key performance indicators (KPIs)."
   },
   {
    "q": "Which sentence is MOST important to him?",
    "o": [
     "\"We may check how you work, or you show us the report of a neutral expert\"",
     "\"You pay us back a part of the price if the system stands still\"",
     "\"You tell us two months before you raise your prices\"",
     "\"You name a person who answers our questions within one day\""
    ],
    "a": 0,
    "x": [
     "Correct. Without this, the company must simply believe everything.",
     "Good for the wallet. But it does not show how safe the firm is.",
     "Useful for the budget. It has nothing to do with safety.",
     "Practical. But an answer is not yet a proof."
    ],
    "n": 1,
    "s": "A company gives a part of its IT to another firm. The auditor reads the contract."
   },
   {
    "q": "What is the MAIN risk?",
    "o": [
     "The supplier has hardly any reason to keep the promise",
     "The supplier doesn't know how quick he has to be",
     "The company has to measure the time itself",
     "The company has to pay more for quick answers"
    ],
    "a": 0,
    "x": [
     "Correct. A promise without a consequence is easy to forget.",
     "He does know: one hour. This is clear.",
     "It should do this in any case.",
     "The contract says nothing about this."
    ],
    "n": 1,
    "s": "The contract says: \"The supplier answers within one hour.\" It does not say what happens if he takes five hours."
   },
   {
    "q": "What is the GREATEST risk?",
    "o": [
     "With him, the knowledge about the program leaves too",
     "With a new contract, he will ask for much more money",
     "With so little time, he will no longer do careful work",
     "With his next job, he may help another company"
    ],
    "a": 0,
    "x": [
     "Correct. After that, nobody can repair it when it stands still.",
     "Quite possible. But without him it would be even more expensive.",
     "Possible. But the gap after his last day is greater.",
     "This is his right. The company must keep the knowledge in the house."
    ],
    "n": 1,
    "s": "An important program is looked after by one man from outside. Nothing is written down. His contract ends next month."
   },
   {
    "q": "What is an SLA?",
    "o": [
     "An agreement on how good and how quick a service has to be",
     "An agreement on how long the data of customers is kept",
     "An agreement that nobody talks about the secrets of the other",
     "An agreement on who gets the program if the maker closes down"
    ],
    "a": 0,
    "x": [
     "Correct. With numbers that can be measured.",
     "This is a retention rule.",
     "This is called a non-disclosure agreement (NDA).",
     "This is called escrow."
    ],
    "n": 1
   },
   {
    "q": "What is a KPI?",
    "o": [
     "A number that shows how well you are doing on the way to a goal",
     "A number that warns you early that a danger is growing",
     "A number that says how much one accident would cost",
     "A number that says how long a system may stand still"
    ],
    "a": 0,
    "x": [
     "Correct. For example: 95 of 100 parcels arrive on time.",
     "This is a KRI, with R for risk.",
     "This is the SLE.",
     "This is the RTO. You will meet it in a later part."
    ],
    "n": 1
   },
   {
    "q": "Who has to answer to the customers?",
    "o": [
     "The bank",
     "The provider",
     "The authority",
     "The insurance"
    ],
    "a": 0,
    "x": [
     "Correct. The customers gave their data to the bank. It must stand up for it.",
     "He must answer to the bank. The customers have no contract with him.",
     "It can punish the bank. But it is not responsible for the loss.",
     "Perhaps it pays a part. It does not take over the responsibility."
    ],
    "n": 1,
    "s": "A bank gives its computers to a provider. There, data of customers gets lost."
   },
   {
    "q": "Which of the following is the BEST alternative for the customer?",
    "o": [
     "An independent assurance report on the relevant controls",
     "A completed security questionnaire from the provider",
     "A contract clause that makes the provider liable for losses",
     "A set of references from customers in the same industry"
    ],
    "a": 0,
    "x": [
     "Correct. A neutral firm looks for all customers. This is what such reports are for.",
     "The provider describes himself. Nobody has checked it.",
     "It pays afterwards. It does not show whether the data is safe today.",
     "They are happy with the service. They have not looked at the checks either."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A cloud provider does not permit customers to audit its data centres."
   },
   {
    "q": "Which of the following should be of GREATEST concern?",
    "o": [
     "The contract does not cover the return of data at its end",
     "The contract provides for quarterly performance reports",
     "The contract allows the provider to replace assigned staff",
     "The contract links price increases to general inflation"
    ],
    "a": 0,
    "x": [
     "Correct. The company could one day stand there without its data.",
     "Every three months can be enough, if the company also looks itself.",
     "That is normal. People change their jobs.",
     "This is usual, and everybody can plan with it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor reviews the outsourcing contract for a critical system."
   },
   {
    "q": "Which of the following is the BEST way to verify this?",
    "o": [
     "Compare the report with the company's own monitoring data",
     "Obtain a certification of the report by the provider's management",
     "Compare the report with the reports of previous quarters",
     "Review the provider's method for calculating service levels"
    ],
    "a": 0,
    "x": [
     "Correct. These numbers don't depend on the provider.",
     "A signature is still the provider's own word.",
     "If all of them are wrong in the same way, you notice nothing.",
     "A good question. But it does not show whether the numbers are true."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A provider reports that all agreed service levels were met during the last quarter."
   },
   {
    "q": "Which of the following should the customer do FIRST?",
    "o": [
     "Assess the risk introduced by the subcontractor",
     "Request that the provider reverse the change",
     "Conclude a separate contract with the subcontractor",
     "Inform employees that their data has been shared"
    ],
    "a": 0,
    "x": [
     "Correct. Who is it, what does it see, how safe is it? This is called a fourth party.",
     "Perhaps later. First find out whether it is a problem at all.",
     "The contract is with the provider. He answers for his helpers.",
     "This may be needed. First find out what the subcontractor really sees."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A payroll provider informs its customer that part of the service is now performed by a subcontractor."
   },
   {
    "q": "From a control perspective, which of the following is the PRIMARY reason?",
    "o": [
     "Irregular activity may be discovered by the successor",
     "Several employees become able to perform the same role",
     "Employees remain motivated by new responsibilities",
     "Access rights are reviewed whenever a position changes"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever knows that somebody will come after him is less likely to cheat.",
     "A nice second effect. But here it is about checks.",
     "This is good for people. It is not a check.",
     "They should be. But this can also be done without moving people."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A bank requires employees in sensitive IT roles to change positions every three years."
   },
   {
    "q": "Which of the following should the customer do FIRST?",
    "o": [
     "Determine the effect of the exception on its own data",
     "Request a corrective action plan from the provider",
     "Terminate the contract on the grounds of a serious breach",
     "Review the exception again in next year's report"
    ],
    "a": 0,
    "x": [
     "Correct. Was his data in this part? Could somebody see it? This decides about everything else.",
     "Needed soon. But first he must know whether his own data is in danger.",
     "Far too quick. Perhaps his own data was never touched.",
     "A year is far too long if strangers can see the data today."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An independent report on a cloud provider discloses a serious exception: too many users had access to customer systems."
   }
  ],
  "deep": [
   [
    "Sourcing models and their risks",
    [
     "|Model|Example|Key risks\n|In-house|Own data centre and staff|Cost, skills, scale\n|Outsourcing|Service desk run by Oxbarrow|Loss of control, vendor dependence, hidden costs\n|Offshoring|Development team in another country|Legal, privacy transfer, time zones, culture\n|Cloud (IaaS/PaaS/SaaS)|SaaS HR system|Shared responsibility gaps, lock-in, data location\n|Co-sourcing|Audit team plus an external firm|Clarity of roles",
     "Before outsourcing, management considers which functions are core (often kept in-house), regulatory requirements (regulators may need notification or approval for material outsourcing), and exit options."
    ]
   ],
   [
    "The contract checklist",
    [
     "- Scope of services and **SLAs** with measurement method, reporting and service credits or penalties.\n- Security requirements and compliance with the customer's policies; incident notification within set times.\n- Confidentiality and **data protection**; data ownership, location and permitted processing.\n- **Right to audit** (customer, its auditors and regulators) or acceptable independent assurance reports.\n- **Subcontracting** only with approval; flow-down of obligations to fourth parties.\n- Business continuity and DR commitments, tested.\n- Change control, pricing and benchmarking.\n- Liability, insurance and indemnity.\n- Termination rights and **exit plan**: transition assistance, return and certified deletion of data, escrow where relevant.",
     "An auditor reviewing an outsourcing arrangement checks that the contract covers these, that the vendor was subject to due diligence, and that someone actively monitors performance and risk."
    ]
   ],
   [
    "Monitoring vendors over time",
    [
     "Vendor management is continuous: tier vendors by criticality and risk; review performance against SLAs monthly or quarterly; verify vendor-reported metrics; review assurance reports annually; reassess risk after incidents or changes; track issues to closure; and test exit readiness for critical vendors. Concentration risk (many services with one provider) is reported to management."
    ]
   ],
   [
    "People and financial resources",
    [
     "IT human resource management: hiring with background checks, clear job descriptions, training plans tied to skills needs, performance reviews, succession planning for key roles, and secure termination procedures (access removal, return of assets, knowledge transfer). IT financial management: budgeting aligned to the portfolio, cost tracking, chargeback or showback to business units, and benefits tracking."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Duskmere outsources its card processing to Tarnwick. The contract grants a right to audit. Tarnwick subcontracts its data centre operations to a third company without telling Duskmere.",
    "q": "What is the GREATEST concern?",
    "o": [
     "Tarnwick's prices may increase",
     "Tarnwick may need more staff",
     "The data centre may be far away",
     "Duskmere has no visibility or assurance over a fourth party handling its card data"
    ],
    "a": 3,
    "steps": [
     "Spot the risk: an unknown **fourth party** now holds or processes card data, without Duskmere's knowledge or approval.",
     "The right to audit covers Tarnwick, but may not extend to the subcontractor, and Duskmere never assessed it.",
     "A, C and B are secondary or irrelevant to the control gap.",
     "Recommend: enforce or add a subcontracting approval clause, require flow-down of obligations, obtain assurance over the subcontractor."
    ],
    "why": [
     "Commercial issue.",
     "Irrelevant.",
     "Distance alone is not the risk.",
     ""
    ],
    "rule": "Outsourcing risk extends to the vendor's subcontractors; control them through contract clauses and assurance."
   }
  ],
  "case": {
   "title": "Renewing the help desk contract",
   "text": [
    "Oxbarrow's help desk contract renews next month. Over the year, Oxbarrow reported meeting all SLAs. Internal surveys show low satisfaction and many reopened tickets. The contract has no penalties, no right to audit, and allows Oxbarrow to store ticket data in any country. Ana, the vendor manager, has never received an assurance report."
   ],
   "tasks": [
    "What should Ana and the auditor check before renewal?",
    "Which contract changes should be negotiated?"
   ],
   "answer": [
    "Check: verify SLA figures independently against Duskmere's ticket data and surveys; review incident and reopened-ticket trends; assess data location and privacy obligations; request assurance reports or perform due diligence; assess exit options and alternatives.",
    "Negotiate: measurable SLAs including quality measures (first-time fix, reopen rate), service credits; right to audit or annual assurance reports; data location restrictions and protection obligations; incident notification; subcontracting approval; and an exit plan with data return and deletion."
   ]
  }
 },
 {
  "id": "d2f",
  "d": "d2",
  "n": "2.6",
  "title": "Measuring IT, and making it better",
  "why": "Expect questions on KPIs, the balanced scorecard, maturity models and the difference between quality assurance and quality control.",
  "story": "Duskmere judges IT on cost alone. When the board asks why customers complain about the app, nobody has a measure. Daniel recommends a balanced scorecard.",
  "body": [
   [
    "Measuring IT performance",
    [
     "**Key performance indicators (KPIs)** measure how well processes meet targets (for example percentage of changes successful first time, mean time to restore service). Good KPIs are linked to business goals, measurable, reported regularly and acted upon. **Key goal indicators** show whether goals were achieved; KRIs (from 2.3) warn of rising risk.",
     "The **IT balanced scorecard** measures IT from four perspectives: **financial** (or business contribution), **customer** (user orientation), **internal process** (operational excellence) and **learning and growth** (future orientation). It stops IT being judged on cost alone."
    ]
   ],
   [
    "Maturity and capability",
    [
     "**Maturity** or **capability models** (such as CMMI, or COBIT's capability levels) rate processes from incomplete or initial (ad hoc, dependent on heroes) through managed, defined (standard across the organisation), quantitatively managed (measured) to optimising (continuous improvement). A **gap analysis** compares current with target level. The right target depends on business need and risk; level 5 is not always justified."
    ]
   ],
   [
    "Quality management",
    [
     "**Quality assurance (QA)** makes sure processes follow standards so defects are prevented; **quality control (QC)** inspects outputs to find defects. A **quality management system**, such as one based on **ISO 9001**, defines quality policy, processes, measurement and continual improvement. For IT services, ISO/IEC 20000 is the service management standard. QA staff should be independent of the people whose work they check."
    ]
   ]
  ],
  "terms": [
   [
    "Key performance indicator",
    "Measure of how well a process achieves its target (KPI)."
   ],
   [
    "Balanced scorecard",
    "Measurement across financial, customer, internal process, and learning and growth perspectives."
   ],
   [
    "Maturity model",
    "Scale rating process capability, from ad hoc to optimising."
   ],
   [
    "Gap analysis",
    "Comparison of current and target states to identify improvements."
   ],
   [
    "Quality assurance",
    "Activities ensuring processes follow standards, preventing defects (QA)."
   ],
   [
    "Quality control",
    "Inspection of outputs to detect defects (QC)."
   ],
   [
    "ISO 9001",
    "International standard for quality management systems."
   ]
  ],
  "tests": [
   "Check KPIs trace to business goals and that reports lead to actions.",
   "Check maturity targets were agreed by management based on business need.",
   "Check QA is independent from the teams reviewed."
  ],
  "traps": [
   "Best target maturity: the level that fits business need and risk, not automatically the highest.",
   "QA is about the process; QC is about the product."
  ],
  "recap": [
   "Scorecard perspectives::financial, customer, internal process, learning and growth",
   "QA vs QC::process to prevent defects vs output inspection to find them",
   "Target maturity::set by business need and risk"
  ],
  "order": [
   [
    "Order these maturity levels from lowest to highest",
    [
     "Initial: ad hoc",
     "Managed: planned and tracked",
     "Defined: standard organisation-wide process",
     "Quantitatively managed: measured",
     "Optimising: continuous improvement"
    ],
    "Each level builds on the one before: repeatable, then standard, then measured, then improving."
   ]
  ],
  "qs": [
   {
    "q": "What is the PRIMARY advantage of a balanced scorecard for IT?",
    "o": [
     "It looks at the work of IT from several sides, not only at costs",
     "It shows on one page how much each program and each computer costs a year",
     "It compares the work of IT with the IT of other companies",
     "It warns the managers when a danger in IT is getting larger"
    ],
    "a": 0,
    "x": [
     "Correct. Cheap IT can still make customers unhappy.",
     "This would only be the side of the money.",
     "This is called benchmarking.",
     "A KRI does this."
    ],
    "n": 1
   },
   {
    "q": "What is the auditor's GREATEST concern?",
    "o": [
     "The shop perhaps doesn't need a 5 at all",
     "The shop perhaps needs two years and not one",
     "The shop perhaps has too few people to give the marks",
     "The shop perhaps has better marks than it believes"
    ],
    "a": 0,
    "x": [
     "Correct. A 5 costs a lot. The goal should fit the need, and a 3 is often enough.",
     "Perhaps five. But first the question is: what for?",
     "Somebody from outside can help. The goal is the problem.",
     "Then it would even be closer. That is no concern."
    ],
    "n": 1,
    "s": "The work of IT gets marks from 1 (no order) to 5 (gets better all the time). A small shop wants a 5 for everything within a year. At the moment it mostly has a 1."
   },
   {
    "q": "Which of the following is the PRIMARY contribution of quality assurance?",
    "o": [
     "It verifies that processes are designed to prevent defects",
     "It verifies that finished programs are free of defects",
     "It verifies that customers are satisfied with the programs",
     "It verifies that defects are assigned to those who caused them"
    ],
    "a": 0,
    "x": [
     "Correct. It looks at the way people work. The testers look at the finished thing and find the mistakes.",
     "The testers do this already. It is called quality control.",
     "Good to know. But this is a survey, not quality assurance.",
     "It is about better work, not about blame."
    ],
    "e": 1,
    "n": 1,
    "s": "A software company has testers who examine each finished program. Management now plans to add a quality assurance (QA) function."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Fewer numbers that fit the goals, and for each one a person who acts",
     "The same numbers, but with pictures, so that they are easier to read",
     "The same numbers, but only every three months, so that there is less work",
     "More explanation for each number, so that the managers understand it"
    ],
    "a": 0,
    "x": [
     "Correct. A number is only useful if somebody does something with it.",
     "Beautiful pictures of unimportant numbers don't help.",
     "Less work, but still no use.",
     "Even if they understand all 85, most have nothing to do with the goals."
    ],
    "n": 1,
    "s": "Every month, IT writes a report with 85 numbers. Nobody knows what they are for. No manager has ever decided anything because of them."
   },
   {
    "q": "What should he find out before that?",
    "o": [
     "Whether the managers chose step 4 because the company needs it",
     "Whether other companies of this size have reached step 4 as well",
     "Whether the people in IT would like to work at step 4",
     "Whether step 4 can be reached within the next twelve months"
    ],
    "a": 0,
    "x": [
     "Correct. If the goal is too high, all the work would be for nothing.",
     "Interesting. But their need can be quite different.",
     "It helps if they want it. But the need of the company decides.",
     "First comes the question whether the goal is right."
    ],
    "n": 1,
    "s": "Changes in IT are done at step 2 today. The goal is step 4. The auditor would like to recommend how to get there."
   },
   {
    "q": "Which number looks ahead (lead indicator)?",
    "o": [
     "How many changes were tested before the start",
     "How many hours the system stood still in the last month",
     "How many customers complained in the last year",
     "How much money was left at the end of the project"
    ],
    "a": 0,
    "x": [
     "Correct. If few are tested today, there will be more trouble tomorrow.",
     "This has already happened (lag indicator).",
     "This too looks back.",
     "You only know this when all is over."
    ],
    "n": 1,
    "s": "Some numbers look back and show what has happened. Others look ahead and tell you early how it will turn out."
   },
   {
    "q": "Which step is this?",
    "o": [
     "Step 3: Defined",
     "Step 1: Initial",
     "Step 2: Managed",
     "Step 4: Quantitatively managed"
    ],
    "a": 0,
    "x": [
     "Correct. One way for all, and it is written down.",
     "There everybody does it differently each time.",
     "There each team has its own way.",
     "There the way is also measured with numbers."
    ],
    "n": 1,
    "s": "In a company, all teams bring in changes in the same way. This way is written down and counts for everybody. Nobody measures yet how well it works."
   },
   {
    "q": "What is ISO/IEC 20000-1 about?",
    "o": [
     "Good service by IT",
     "Security of information",
     "Good work in any kind of firm",
     "Dealing with dangers"
    ],
    "a": 0,
    "x": [
     "Correct. For example a help desk that works well and systems that run.",
     "This is ISO/IEC 27001.",
     "This is ISO 9001.",
     "This is ISO 31000."
    ],
    "n": 1
   },
   {
    "q": "What is the MAIN weakness?",
    "o": [
     "They easily overlook their own mistakes",
     "They lose time in which they could write new programs",
     "They don't know the program as well as others would",
     "They will find so many mistakes that they are never finished"
    ],
    "a": 0,
    "x": [
     "Correct. You read what you wanted to write, not what is really there.",
     "Checking takes time. This time is well spent.",
     "They know it best of all. This is exactly the problem.",
     "It is more likely that they find too few."
    ],
    "n": 1,
    "s": "Programmers write a program. Then the same programmers look whether it was written well."
   },
   {
    "q": "What is this circle good for?",
    "o": [
     "The work gets a little better each time",
     "The work is done in the same way each time",
     "The work is shared out fairly among all",
     "The work is finished on the planned day"
    ],
    "a": 0,
    "x": [
     "Correct. This is called continual improvement. The circle is called PDCA.",
     "This is what a standard is for.",
     "The circle says nothing about who does what.",
     "This is what a project plan is for."
    ],
    "n": 1,
    "s": "Plan it. Do it. Look whether it worked. Change what was not good. And then start again."
   },
   {
    "q": "What shows BEST that this really helps?",
    "o": [
     "The managers look at the numbers and do something about them",
     "The numbers have been green all the time for two years",
     "The numbers are ready on the first day of every month",
     "The numbers are worked out by a computer, without any mistakes"
    ],
    "a": 0,
    "x": [
     "Correct. Measuring alone changes nothing.",
     "Perhaps the goals are only too easy.",
     "Punctual is good. But does anybody use them?",
     "Right numbers are the base. The use comes from acting."
    ],
    "n": 1,
    "s": "A company measures the work of its IT with ten numbers."
   },
   {
    "q": "What helps MOST to get there?",
    "o": [
     "One way for all teams, written down and explained",
     "Exact numbers that show how often a change goes wrong",
     "A new idea every month for doing the work better",
     "A list in each team that shows who has done what"
    ],
    "a": 0,
    "x": [
     "Correct. This is the difference between step 2 and step 3.",
     "This belongs to step 4.",
     "This belongs to step 5.",
     "They already have this at step 2."
    ],
    "n": 1,
    "s": "In a company, each team has its own way of bringing in changes. This is step 2. The managers want step 3."
   },
   {
    "q": "What is this meeting for MAINLY?",
    "o": [
     "To decide what should get better, and who gets what for it",
     "To write the reports for the authority that gives the certificate",
     "To check each finished product of the year once more",
     "To agree on the dates for the audits in the next year"
    ],
    "a": 0,
    "x": [
     "Correct. This is called management review.",
     "The certificate is a result, not the reason.",
     "This is quality control, and not a job for top managers.",
     "This is a small part of the planning. The meeting is about more."
    ],
    "n": 1,
    "s": "A firm has rules for good work. Once a year, the top managers sit down and talk about how well these rules work."
   },
   {
    "q": "What should the auditor look at FIRST?",
    "o": [
     "Whether somebody has found out which laws now count, and who takes care",
     "Whether the data of the new customers is in a computer room in Europe",
     "Whether the new customers have been asked if they are satisfied",
     "Whether the texts for the customers are also written in their languages"
    ],
    "a": 0,
    "x": [
     "Correct. Without this, the company does not know what it has to do.",
     "Perhaps it doesn't have to be there. The law says this.",
     "Nice, but this has nothing to do with the new duties.",
     "This can be one of the duties. First you need the whole list."
    ],
    "n": 1,
    "s": "A company from India gets customers in Europe for the first time and stores their data."
   },
   {
    "q": "What is the MAIN weakness?",
    "o": [
     "There is no fixed way from a new law to the people who must act",
     "There are not enough lawyers who understand something about computers",
     "There is too little contact between IT and the authority",
     "There is no rule that makes IT read all the new laws itself"
    ],
    "a": 0,
    "x": [
     "Correct. The knowledge is there, but it stays in one room.",
     "They know the law. They only have to pass it on.",
     "The authority is not there to explain laws to IT.",
     "IT needs a clear message from the lawyers, not a second legal department."
    ],
    "n": 1,
    "s": "The lawyers of a company know every new law. But they don't tell IT. IT hears about a new rule only when an authority asks for proof."
   },
   {
    "q": "What should he do?",
    "o": [
     "Tell the right managers, as it is laid down for audit",
     "Decide himself whether it is against the law, and write it down",
     "Tell the authority at once, before anybody can hide it",
     "Leave it out, because the audit was about something else"
    ],
    "a": 0,
    "x": [
     "Correct. The audit charter says to whom he must go. They will ask the lawyers.",
     "He is no lawyer. He says what he has seen.",
     "Only if a law demands this from him. The way goes through the company first.",
     "Something so serious may never be left out."
    ],
    "n": 1,
    "s": "During an audit, the auditor sees something that is probably against the law."
   },
   {
    "q": "Which of the following is the PRIMARY benefit of such a maturity assessment?",
    "o": [
     "It shows where processes need to be improved",
     "It shows which employees perform best",
     "It shows that the processes meet legal requirements",
     "It shows customers that the services are certified"
    ],
    "a": 0,
    "x": [
     "Correct. The steps show the gap between today and the goal.",
     "It gives marks to the way of working, not to people.",
     "A high step does not prove that every law is kept.",
     "This is no certificate. It is a mirror for the company itself."
    ],
    "e": 1,
    "n": 1,
    "s": "A company asks for an assessment that rates its IT processes on a scale from 1 to 5."
   },
   {
    "q": "Which step (from 1 to 5) is right for a piece of work in IT?",
    "o": [
     "The one that the company needs to reach its goals",
     "The highest one, because more order is always better",
     "The third one, because it lies in the middle",
     "The one that most other companies have"
    ],
    "a": 0,
    "x": [
     "Correct. Payments perhaps need a 4. For the list of printers, a 2 is enough.",
     "Order costs time and money. Too much of it is waste.",
     "An average fits nobody really.",
     "They have other goals and other dangers."
    ],
    "n": 1
   },
   {
    "q": "What should the auditor recommend FIRST?",
    "o": [
     "Make a list, and give each law a person who takes care of it",
     "Buy a program that finds new laws on the internet by itself",
     "Check in all departments whether they break a law",
     "Pay lawyers from outside, and let them take over the responsibility"
    ],
    "a": 0,
    "x": [
     "Correct. Now you can see what is missing. Everything else builds on this.",
     "A program can help. But somebody must be responsible.",
     "Which law? For this you need the list first.",
     "They can help. But the responsibility stays with the bank."
    ],
    "n": 1,
    "s": "A bank has no list of the laws that count for its IT. Nobody is responsible for it."
   },
   {
    "q": "Which of the following is the BEST evidence?",
    "o": [
     "Records showing how recent changes were assessed",
     "A subscription to a legal news service",
     "A policy that requires changes to be monitored",
     "A statement by the head of the legal department"
    ],
    "a": 0,
    "x": [
     "Correct. You can see that the way from the law to the work is real.",
     "News can lie unread in the mailbox.",
     "It says what should be done, not that somebody does it.",
     "This is only a word. There is no proof behind it yet."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor wants to determine whether a company monitors changes in laws and regulations."
   },
   {
    "q": "Which of the following is the GREATEST compliance concern?",
    "o": [
     "Restrictions on the transfer of data to another country",
     "Differences in the quality standards of the two countries",
     "Differences in the languages used in contracts and reports",
     "Restrictions on the working hours of the provider's staff"
    ],
    "a": 0,
    "x": [
     "Correct. Many laws have special rules for this (cross-border transfer).",
     "This can make trouble with the work. It is not first of all a matter of law.",
     "This can be solved with a translation.",
     "The provider has to keep the labour laws of his own country."
    ],
    "e": 1,
    "n": 1,
    "s": "A company outsources the processing of customer data to a provider in another country."
   },
   {
    "q": "What is this called?",
    "o": [
     "Gap analysis",
     "Risk analysis",
     "Benchmarking",
     "Root cause analysis"
    ],
    "a": 0,
    "x": [
     "Correct. The gap shows what is still to be done.",
     "It asks what can go wrong and how bad it would be.",
     "There you compare yourself with others.",
     "There you look for the real reason for a mistake."
    ],
    "n": 1,
    "s": "You write down on which step (1 to 5) a piece of work stands today, and on which it should be. Then you compare the two."
   },
   {
    "q": "Who is responsible for making sure that a company keeps the law?",
    "o": [
     "The managers of the company",
     "The lawyers of the company",
     "The auditors of the company",
     "The authority that watches the company"
    ],
    "a": 0,
    "x": [
     "Correct. They run the company, so they must answer for this.",
     "They explain the law. They don't run the company.",
     "They check whether it is kept.",
     "It can punish. But the duty lies with the company."
    ],
    "n": 1
   },
   {
    "q": "Which step is this?",
    "o": [
     "Step 1: Initial",
     "Step 2: Managed",
     "Step 3: Defined",
     "Step 5: Optimising"
    ],
    "a": 0,
    "x": [
     "Correct. There is no fixed way. It all depends on single people.",
     "Then the team would at least have a plan and keep to it.",
     "Then there would be one written way for all.",
     "Then the backups would get better all the time."
    ],
    "n": 1,
    "s": "In a small firm, everybody makes backups as they like. If Ravi is on holiday, nobody makes any."
   },
   {
    "q": "Which of the following metrics would be MOST useful?",
    "o": [
     "Percentage of projects that achieved their planned benefits",
     "Percentage of projects that were completed on schedule",
     "Percentage of time in which critical systems were available",
     "Percentage of incidents resolved within the agreed time"
    ],
    "a": 0,
    "x": [
     "Correct. This connects IT with the goals of the company.",
     "A project can be on time and still be useless.",
     "Important for the daily work. It does not say what IT brings.",
     "It shows a quick help desk, not the way to the company's goals."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Senior management wants to know whether IT supports the objectives of the business."
   },
   {
    "q": "Which of the following does the IS auditor need MOST in order to give useful recommendations?",
    "o": [
     "The practices that are missing between the two levels",
     "The levels achieved by similar companies in the industry",
     "The incidents that occurred while the process was at level 2",
     "The cost of external consultants who support the change"
    ],
    "a": 0,
    "x": [
     "Correct. Then he can say: do this, this and this.",
     "Interesting. But it does not say what is missing here.",
     "They show pain, but not all the steps up to level 3.",
     "First you need to know what has to be done, then the price."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A process has been rated at maturity level 2. The approved target is level 3."
   },
   {
    "q": "Which of the following should the IS auditor do FIRST?",
    "o": [
     "Evaluate whether the KPIs and their targets are relevant",
     "Evaluate whether the KPI data has been manipulated",
     "Recommend additional KPIs on the satisfaction of users",
     "Recommend stricter targets for all of the existing KPIs"
    ],
    "a": 0,
    "x": [
     "Correct. If everything is green and nobody is happy, perhaps the wrong things are measured.",
     "Possible, but there is no sign of it. Begin with the simpler reason.",
     "Perhaps later. First understand why the 25 show nothing.",
     "Stricter goals don't help if the numbers measure the wrong thing."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "IT reports 25 KPIs each month. All of them have been green for a year, while users complain frequently."
   },
   {
    "q": "Which of the following is MOST important for the effectiveness of the reviews?",
    "o": [
     "The reviewers are independent of the team under review",
     "The reviewers have worked in the team for several years",
     "The reviewers are appointed by the manager of the project",
     "The reviewers have written the standards that are checked"
    ],
    "a": 0,
    "x": [
     "Correct. They see what the team no longer sees, and need not spare anybody.",
     "They know everything. But they also overlook what they are used to.",
     "Then he could pick friendly ones.",
     "They know the rules well. It is still more important that they are neutral."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company plans quality assurance reviews of the work of its project teams."
   },
   {
    "q": "Which of the following is the BEST argument against this proposal?",
    "o": [
     "Testing finds defects, but it does not prevent them",
     "Testing is performed by people and may be incomplete",
     "Testing is required by most international standards",
     "Testing takes more time than quality assurance"
    ],
    "a": 0,
    "x": [
     "Correct. Quality assurance looks at the way of working, so that fewer mistakes are made at all.",
     "True, but quality assurance is also done by people.",
     "Then the tests must stay. This says nothing for quality assurance.",
     "This differs from case to case. Time is not the point."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A manager proposes to discontinue quality assurance, because every product is already tested before delivery."
   },
   {
    "q": "Which of the following maturity levels BEST describes the process?",
    "o": [
     "Level 3: Defined",
     "Level 2: Managed",
     "Level 4: Quantitatively managed",
     "Level 5: Optimising"
    ],
    "a": 0,
    "x": [
     "Correct. There is one written way, and all teams follow it. This is the core of step 3.",
     "Here each team still has its own way.",
     "For this step the work must also be measured with numbers.",
     "For this step the work must get better all the time, by using the numbers."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor observes that all teams follow the same documented change process. The process is not yet measured with statistics."
   },
   {
    "q": "Which of the following does the certificate BEST demonstrate?",
    "o": [
     "The provider operates a managed quality system",
     "The provider delivers products without defects",
     "The provider protects the information of its customers",
     "The provider complies with the laws of its country"
    ],
    "a": 0,
    "x": [
     "Correct. It takes care of good work in an orderly way: it has rules, measures and gets better.",
     "Nobody can promise this. The certificate is about the way of working.",
     "For this there is another standard: ISO/IEC 27001.",
     "The certificate does not check all laws."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A provider presents an ISO 9001 certificate during the selection of suppliers."
   },
   {
    "q": "How does good quality become a part of daily work in IT?",
    "o": [
     "With clear rules, and somebody who regularly looks at the work",
     "With a large check at the end, before the work is handed over",
     "With a yearly certificate from an expert outside the company",
     "With a yearly training that shows everybody the rules for good work"
    ],
    "a": 0,
    "x": [
     "Correct. People know what is wanted, and mistakes are noticed early.",
     "Then the mistakes are already in it, and repairs are expensive.",
     "He comes once and looks at a small part. The daily work goes on without him.",
     "Good, but once a year is soon forgotten. Somebody must look at the daily work."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the MOST appropriate conclusion?",
    "o": [
     "The measures do not reflect the goals of the business",
     "The measures are reported too late to be useful",
     "The measures have been set at too low a level",
     "The measures show that the cause lies outside IT"
    ],
    "a": 0,
    "x": [
     "Correct. They should measure how long customers have to wait.",
     "Time is not the trouble. The numbers look at the wrong thing.",
     "A higher goal for the wrong number doesn't bring customers back.",
     "They don't show this. IT may well be a part of the slow delivery."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "All IT performance targets are met. At the same time, the company is losing customers because new products are delivered too slowly."
   }
  ],
  "deep": [
   [
    "Designing good IT measures",
    [
     "Good measures are specific, measurable, achievable, relevant and time-bound, linked to goals, with owners, targets and thresholds. Distinguish **lag** indicators (outcomes after the fact, such as availability achieved last month) from **lead** indicators (drivers that predict outcomes, such as percentage of changes tested). A healthy set mixes both.",
     "|Scorecard perspective|Question|Example measures\n|Financial / business contribution|Is IT delivering value for money?|IT cost per transaction, benefits realised\n|Customer / user|Are users and customers served well?|Satisfaction, SLA achievement\n|Internal process|Are IT processes efficient and controlled?|Change success rate, incident resolution time\n|Learning and growth|Is IT ready for the future?|Skills coverage, training hours, staff retention"
    ]
   ],
   [
    "Maturity models in detail",
    [
     "|Level (CMMI-style)|Description|Example for change management\n|1 Initial|Ad hoc, depends on individuals|Changes made when someone remembers\n|2 Managed|Planned and tracked per team|Each team follows its own change log\n|3 Defined|Standard process across the organisation|One change process, CAB, templates\n|4 Quantitatively managed|Measured with statistics|Change failure rate tracked and controlled\n|5 Optimising|Continuous improvement|Root causes of failed changes drive improvements",
     "COBIT 2019 uses **capability levels** 0 to 5 for processes. Assessments compare current with target level; the gap becomes an improvement roadmap. Targets depend on value and risk; a low-risk process may stay at level 2."
    ]
   ],
   [
    "Quality management systems for IT",
    [
     "A **quality management system** defines quality policy and objectives, documented processes, roles, measurement, internal audits, management review, corrective action and continual improvement (plan, do, check, act). **ISO 9001** is the general standard; **ISO/IEC 20000-1** applies it to IT service management. **Quality assurance** checks that processes and standards are followed, for example code review standards, testing standards and documentation standards, and should be independent of the developers it checks."
    ]
   ]
  ],
  "walk": [
   {
    "s": "The IT department reports '99.95% availability' every month as its only performance measure. Business units complain that the loan system is too slow to use at peak times.",
    "q": "What should the IS auditor recommend?",
    "o": [
     "Adopt a balanced set of measures including user-focused measures such as response time and satisfaction, linked to business goals",
     "Increase availability to 99.99%",
     "Stop reporting availability",
     "Ask business units to stop complaining"
    ],
    "a": 0,
    "steps": [
     "The problem: one technical measure looks good while the user experience is poor. The measure does not reflect business needs.",
     "B improves the same narrow measure. C removes useful information. D ignores the signal.",
     "A broadens measurement to what matters to the business: response time, satisfaction and goal-linked KPIs, as in a balanced scorecard."
    ],
    "why": [
     "",
     "Same narrow view.",
     "Availability is still useful.",
     "Not a control."
    ],
    "rule": "Measure what the business values, from several perspectives, not one technical number."
   }
  ],
  "case": {
   "title": "A maturity assessment",
   "text": [
    "Consultants assessed Duskmere's 12 IT processes. Most are at level 1 or 2. They recommend raising all to level 4 within 12 months at a cost of 3 million. Management has not set target levels. The incident management process is level 2, but incidents cause major customer impact."
   ],
   "tasks": [
    "What is wrong with the recommendation?",
    "How should targets and priorities be set?"
   ],
   "answer": [
    "Targets were set by consultants, not management based on business need; a uniform level 4 for all processes is unlikely to be justified; jumping two levels in a year is unrealistic.",
    "Management should set target levels per process based on risk and value (for example higher targets for incident and change management, lower for low-risk processes), prioritise by gap and business impact, and improve step by step with measurable milestones."
   ]
  }
 },
 {
  "id": "d2g",
  "d": "d2",
  "n": "2.7",
  "title": "Numbers that guide IT: risk, cost and improvement",
  "why": "Steering IT means choosing well with limited money. These tools turn opinions into numbers, and you should know what each one is for.",
  "story": "Duskmere wants a 90,000 firewall. The CIO says it is 'essential'. Adam asks, 'What would we lose in a year without it?' The room goes quiet, then someone opens a spreadsheet.",
  "body": [
   [
    "Putting a price on risk",
    [
     "**Quantitative** analysis uses money.\n- **Single loss expectancy (SLE)** = asset value x the share lost in one event.\n- **Annual loss expectancy (ALE)** = SLE x how many times a year it happens.\nExample: a flood would destroy 40% of a 500,000 server room, so SLE is 200,000. It happens once in 10 years, so ALE is 20,000. Spending 50,000 a year to stop it makes no sense.\n**Qualitative** analysis uses words such as high and low. **Semi-quantitative** gives those words scores, such as 1 to 5."
    ]
   ],
   [
    "Three kinds of indicator",
    [
     "- **KPI**: are we reaching our goals?\n- **KRI**: is risk rising? It is an early warning.\n- **Key control indicator (KCI)**: is this control working?\nA **critical success factor** is something that must go right for a goal to be reached."
    ]
   ],
   [
    "Making processes better",
    [
     "- **Six Sigma** cuts defects using data. **Lean** removes waste. Together they are Lean Six Sigma.\n- **Benchmarking** compares you with others.\n- **Business process reengineering (BPR)** redesigns a process from the ground up. The danger: useful controls get removed along with the old steps, so auditors check that key controls survive.\n- **Root cause analysis** asks why until you reach the real cause."
    ]
   ],
   [
    "Paying for IT",
    [
     "**Chargeback** bills departments for the IT they use, so they think before asking for more. **Life cycle cost** counts everything from purchase to disposal.\n**Capitalisation** means spreading software development cost over several years instead of showing it all now. Auditors check that the accounting rules are followed, because it changes reported profit."
    ]
   ]
  ],
  "terms": [
   [
    "Single loss expectancy",
    "The money lost if a risk event happens once."
   ],
   [
    "Annual loss expectancy",
    "The money you expect to lose to a risk in an average year."
   ],
   [
    "Semi-quantitative analysis",
    "Rating risk with number scores that stand for words such as low and high."
   ],
   [
    "Key control indicator",
    "A measure that shows whether a control is working."
   ],
   [
    "Critical success factor",
    "Something that must go right for a goal to be met."
   ],
   [
    "Six Sigma",
    "A data-based method for reducing defects in a process."
   ],
   [
    "Business process reengineering",
    "Redesigning a process from the ground up to improve it (BPR)."
   ],
   [
    "Chargeback",
    "Billing departments for the IT services that they use."
   ],
   [
    "Benchmarking",
    "Comparing your performance with that of others."
   ]
  ],
  "tests": [
   "Recalculate one annual loss figure from its source data.",
   "After a redesign, list the old key controls and find each one in the new process."
  ],
  "traps": [
   "After BPR, the auditor's first worry is whether key controls were removed.",
   "A control that costs more than the yearly loss it prevents is usually not justified."
  ],
  "recap": [
   "ALE::single loss x times per year",
   "Is the control working?::key control indicator",
   "Is risk rising?::key risk indicator"
  ],
  "order": [
   [
    "Order a quantitative risk analysis",
    [
     "Value the asset",
     "Estimate the loss from one event",
     "Estimate how often it happens in a year",
     "Calculate the yearly loss",
     "Compare it with the cost of the control"
    ],
    "The last step is what the numbers are for: deciding whether the control is worth it."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the BEST estimate of the annual loss expectancy (ALE)?",
    "o": [
     "100,000",
     "50,000",
     "25,000",
     "400,000"
    ],
    "a": 0,
    "x": [
     "Correct. One incident costs 50,000. Two of them make 100,000 a year.",
     "This is the damage of one single incident (SLE). But it happens twice.",
     "Here somebody divided by two. Twice a year means: times two.",
     "Here somebody forgot that only a quarter of the value is lost each time."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An asset is worth 200,000. One incident would destroy 25% of its value. Such incidents are expected twice a year."
   },
   {
    "q": "Which of the following should concern the IS auditor MOST?",
    "o": [
     "Key controls may have been removed with the old steps",
     "Employees may need additional training in the new process",
     "The expected time savings may not have been achieved",
     "The documentation may not yet describe the new process"
    ],
    "a": 0,
    "x": [
     "Correct. \"We don't need this step any more.\" But perhaps it was the one that stopped the thieves.",
     "This is normal after each change, and it passes.",
     "A pity for the managers. But missing checks can cost much more.",
     "This can be written later. A missing check hurts from the first day."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has completely redesigned its purchasing process in order to make it faster."
   },
   {
    "q": "Which of the following is the BEST key control indicator (KCI)?",
    "o": [
     "Percentage of changes released without approval",
     "Number of changes released during the month",
     "Percentage of changes that caused an incident",
     "Average time between request and release"
    ],
    "a": 0,
    "x": [
     "Correct. The check is the approval. This number shows how often it was missing.",
     "It shows how much work there is, not whether the check works.",
     "A useful number. But an approved change can also go wrong.",
     "It shows how quick the team is, not whether somebody said yes."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company wants to monitor whether the approval of changes works as intended."
   },
   {
    "q": "Which of the following is the PRIMARY benefit of this change?",
    "o": [
     "Departments request IT services more responsibly",
     "The IT department generates a profit for the company",
     "The IT department no longer needs an annual budget",
     "Departments receive IT services of a higher quality"
    ],
    "a": 0,
    "x": [
     "Correct. What costs money is not ordered without a thought.",
     "The money only moves from one pocket to the other.",
     "It still has to plan what it will spend.",
     "A bill does not make the service better by itself."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Until now, IT services were free for all departments. From next year, each department will be charged for the services it uses."
   },
   {
    "q": "Which of the following approaches is MOST appropriate?",
    "o": [
     "Qualitative risk analysis",
     "Quantitative risk analysis",
     "Annual loss expectancy calculation",
     "Postponement until loss data is available"
    ],
    "a": 0,
    "x": [
     "Correct. It uses words such as \"low, medium, high\". Experts can say this even without numbers.",
     "It needs good numbers, and just these are missing.",
     "It is a sum with money and numbers per year. Without data it is only a guess.",
     "Then the company knows nothing about its dangers for years."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company wants to analyse its IT risks. Reliable data on past losses is not available."
   },
   {
    "q": "Which of the following is the BEST conclusion?",
    "o": [
     "On cost alone, the control is not justified",
     "On cost alone, the control saves 20,000 a year",
     "The control should be implemented, as it reduces the risk",
     "The risk should be avoided by ending the activity"
    ],
    "a": 0,
    "x": [
     "Correct. It saves 40,000 and costs 80,000. There can still be other reasons for it, such as a law.",
     "Here somebody compared 100,000 with 80,000. But 60,000 of damage still remain.",
     "It does. But it costs twice as much as it saves.",
     "This is a far larger step, and there is no reason for it here."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The annual loss expectancy (ALE) of a risk is 100,000. A control that costs 80,000 a year would reduce it to 60,000."
   },
   {
    "q": "Which of the following is the BEST estimate of the annual loss expectancy (ALE)?",
    "o": [
     "2,500",
     "10,000",
     "50,000",
     "1,000,000"
    ],
    "a": 0,
    "x": [
     "Correct. One fire costs 50,000. Divided by 20 years, this is 2,500 a year.",
     "This is the whole value divided by 20 years. But a fire destroys only a quarter.",
     "This is the damage of one fire (SLE), not of one year.",
     "Here somebody multiplied by 20. But it is one fire in 20 years, not 20 fires in a year."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A server is worth 200,000. A fire would destroy 25% of its value. A fire is expected once in 20 years."
   },
   {
    "q": "Which of the following is the BEST example of a key risk indicator (KRI)?",
    "o": [
     "Number of critical patches that are past their due date",
     "Number of help desk calls that are closed within a day",
     "Percentage of projects that are delivered on budget",
     "Percentage of employees who are satisfied with IT"
    ],
    "a": 0,
    "x": [
     "Correct. Each late repair is an open hole for attackers. So a danger is growing.",
     "It shows how good the work is. This is a performance indicator (KPI).",
     "This is about good work with money, so a KPI too.",
     "It shows how people like the service. It does not warn of a danger."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company reports four figures on its IT department every month."
   },
   {
    "q": "Which of the following is the PRIMARY reason to do so?",
    "o": [
     "To link the performance of IT with the business strategy",
     "To compare the performance of IT with other companies",
     "To reduce the performance of IT to one overall figure",
     "To evaluate the performance of individual IT employees"
    ],
    "a": 0,
    "x": [
     "Correct. It has four sides, but all of them look at the same goals.",
     "This is called benchmarking.",
     "The other way round: it looks from four sides, so that nothing is hidden.",
     "It is about IT as a whole, not about single people."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The head of IT proposes to introduce a balanced scorecard."
   },
   {
    "q": "Which of the following activities is MOST appropriate in this phase?",
    "o": [
     "Collecting data on the current performance of the process",
     "Identifying the root causes of the errors in the process",
     "Testing possible solutions on a small part of the process",
     "Monitoring the process to ensure that the gains are kept"
    ],
    "a": 0,
    "x": [
     "Correct. Without this number, nobody can say later whether it got better.",
     "This comes right after it, in the \"analyse\" phase.",
     "This belongs to the \"improve\" phase.",
     "This is the last phase, \"control\"."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A team uses Six Sigma to reduce errors. It has defined the problem and is now in the \"measure\" phase."
   },
   {
    "q": "Which of the following techniques is MOST appropriate?",
    "o": [
     "Benchmarking",
     "Gap analysis",
     "Root cause analysis",
     "Balanced scorecard"
    ],
    "a": 0,
    "x": [
     "Correct. You take the best as your measure.",
     "It compares today with your own goal, not with others.",
     "It looks for the reason behind a problem.",
     "It shows your own work from four sides."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company contains an attack within five hours on average. Management wants to know how this compares with the best companies in the industry."
   },
   {
    "q": "Which of the following is MOST suitable?",
    "o": [
     "Percentage of employees who report test phishing emails",
     "Number of accounts compromised by phishing last year",
     "Average cost of a phishing incident in the last three years",
     "Average time needed to restore a compromised account"
    ],
    "a": 0,
    "x": [
     "Correct. If many of them notice a test, a real one will be noticed too.",
     "This looks back. The damage has been done.",
     "It tells you how much it hurt, not how well you are protected tomorrow.",
     "It shows how quickly you repair, after it has happened."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company wants a lead indicator that shows in advance how well it is protected against phishing."
   },
   {
    "q": "Which of the following would BEST control the demand?",
    "o": [
     "Charging each department for the storage it uses",
     "Charging each department an equal share of the costs",
     "Requiring a written justification for each request",
     "Purchasing storage from a less expensive provider"
    ],
    "a": 0,
    "x": [
     "Correct. Then somebody first looks whether old files can go.",
     "Then nobody gains anything by saving space.",
     "People write a sentence and still get the space for free.",
     "Then it costs less, but the wishes go on growing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Departments request more storage every month. All costs are paid by the IT department."
   },
   {
    "q": "Which of the following BEST describes this method?",
    "o": [
     "Semi-quantitative analysis",
     "Quantitative analysis",
     "Qualitative analysis",
     "Cost-benefit analysis"
    ],
    "a": 0,
    "x": [
     "Correct. Half words, half numbers. The points are not money.",
     "It would use real amounts of money.",
     "It would use only the words, without points.",
     "It compares what something costs with what it brings."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A risk team assigns 1 point to \"low\", 2 to \"medium\" and 3 to \"high\", and ranks the risks by their total points."
   },
   {
    "q": "What helps BEST to make it stay like this?",
    "o": [
     "Somebody keeps counting, and acts as soon as it gets worse",
     "Somebody trains the team once more, and starts on the next problem",
     "Somebody writes a report about how it was done",
     "Somebody sets a new goal of zero mistakes from tomorrow on"
    ],
    "a": 0,
    "x": [
     "Correct. Good things fade if nobody looks any more.",
     "Training helps for a while. If nobody counts, nobody sees the old habits come back.",
     "A good help for others. It does not keep the number down.",
     "Beautiful, but hardly possible. First keep what you have reached."
    ],
    "n": 1,
    "s": "A company has improved its work: only 2 of 100 parcels go to the wrong address now, and no longer 10."
   }
  ],
  "deep": [
   [
    "Which tool for which question?",
    [
     "|Question|Tool\n|How do we compare with others?|Benchmarking\n|Why do defects happen?|Six Sigma, root cause analysis\n|Where do we waste effort?|Lean\n|Should we start the process again from zero?|Business process reengineering\n|Do we improve every day?|Continuous improvement (plan, do, check, act)\n|Is IT helping strategy?|IT balanced scorecard"
    ]
   ],
   [
    "Six Sigma steps",
    [
     "**Define** the problem, **measure** it, **analyse** causes, **improve** the process, **control** it so it stays better. For a new process, the last two become **design** and **verify**."
    ]
   ],
   [
    "Good measures",
    [
     "A good measure is linked to a goal, easy to understand, hard to fake, has a target and an owner. Measure in this order: decide what matters, choose measures, set targets, collect, report, act. A **lead** measure warns before the event. A **lag** measure tells you after."
    ]
   ],
   [
    "Paying for IT",
    [
     "|Method|How it works|Effect\n|Central cost|IT pays for everything|Users ask for too much\n|Shared equally|Everyone pays the same|Unfair to small users\n|Chargeback|Pay for what you use|Careful use, more administration"
    ]
   ]
  ],
  "case": {
   "title": "Faster and blind",
   "text": [
    "A bank cuts loan approval from 5 days to 1 hour by removing four steps. Six months later, bad loans have doubled."
   ],
   "tasks": [
    "What should have been checked during the redesign?",
    "What do you recommend now?"
   ],
   "answer": [
    "Whether each removed step held a key control, such as checking income or second approval.",
    "Compare old and new controls, add automated checks at entry, set limits for automatic approval, and watch a risk indicator for bad loans."
   ]
  }
 },
 {
  "id": "d2h",
  "d": "d2",
  "n": "2.8",
  "title": "People controls and privacy rights",
  "why": "Many security failures start with people, and many fines start with personal data. This floor covers the fine print that is easy to skip.",
  "story": "A Duskmere engineer resigns on Friday. On Monday he still has the building badge, a laptop and admin access. 'Three controls failed over one weekend,' says Daniel. 'Find out which ones.'",
  "body": [
   [
    "Hiring",
    [
     "- Background checks before the person starts, in proportion to the role.\n- **Confidentiality agreement**: keeps company information private, during and after the job.\n- **Non-compete agreement**: limits working for a rival for a time. How far it can be enforced depends on local law.\n- **Bonding**: insurance that covers losses from employee dishonesty.\n- **Conflict of interest** statement: the person declares outside interests."
    ]
   ],
   [
    "During the job",
    [
     "Training, clear goals and fair reviews reduce mistakes. **Required holidays** and **job rotation** can reveal hidden fraud, because someone else does the work. **Cross-training** protects you when a key person is away, but it also gives one person knowledge of several steps, so check what they could do with it."
    ]
   ],
   [
    "Leaving",
    [
     "When someone is dismissed, remove access at once, ideally while they are being told. Collect badges, keys and devices, notify other staff and pay final dues. For a friendly resignation, access can end on the last day, unless the role is sensitive."
    ]
   ],
   [
    "Who is who in privacy",
    [
     "- **Data subject**: the person the data is about.\n- **Data controller**: decides why and how data is used, and carries the main responsibility.\n- **Data processor**: handles data on the controller's instructions, such as a payroll provider."
    ]
   ],
   [
    "When may you use personal data?",
    [
     "You need a lawful reason. Common ones are **consent** (freely given, clear and easy to withdraw), a contract, a legal duty and **legitimate interest** (a real business need, balanced against the person's rights).\nPeople can usually ask to see, correct and delete their data. **Transborder data flow** means personal data crossing a border, which may need extra safeguards. **Records retention** rules say how long to keep data. Keeping it longer 'just in case' is itself a breach."
    ]
   ]
  ],
  "terms": [
   [
    "Bonding",
    "Insurance against loss caused by dishonest employees."
   ],
   [
    "Non-compete agreement",
    "A promise not to work for a rival for a set time."
   ],
   [
    "Cross-training",
    "Teaching people each other's work so nobody is irreplaceable."
   ],
   [
    "Data subject",
    "The person that personal data is about."
   ],
   [
    "Data controller",
    "The party that decides why and how personal data is used."
   ],
   [
    "Data processor",
    "A party that handles personal data on a controller's instructions."
   ],
   [
    "Consent",
    "Freely given and clear agreement that can be withdrawn."
   ],
   [
    "Legitimate interest",
    "A real business need, balanced against a person's rights."
   ],
   [
    "Transborder data flow",
    "Personal data moving from one country to another."
   ]
  ],
  "tests": [
   "Compare HR's list of leavers with active accounts, badges and devices.",
   "Follow one request for deletion through all systems and backups."
  ],
  "traps": [
   "Outsourcing processing does not move responsibility. The controller stays accountable.",
   "For a dismissal, removing access comes first. The exit interview can wait."
  ],
  "recap": [
   "Decides why data is used::data controller",
   "Acts on instructions::data processor",
   "First action in a dismissal::remove access"
  ],
  "order": [
   [
    "Order a dismissal",
    [
     "Decide with HR and legal",
     "Prepare to remove access",
     "Tell the person while access is removed",
     "Collect badge and devices",
     "Inform the staff who need to know"
    ],
    "Access must not outlive the conversation."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the MOST important action?",
    "o": [
     "Revoking his access at the time he is notified",
     "Transferring his duties to a colleague before he leaves",
     "Conducting an exit interview on his last working day",
     "Reviewing his activity logs of the previous months"
    ],
    "a": 0,
    "x": [
     "Correct. Angry people with far-reaching rights can destroy a lot in five minutes.",
     "Useful. But while he explains his work, he could still do damage.",
     "A good habit. It does not protect the systems.",
     "This shows what he has done before. It does not stop what he could do today."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A system administrator with extensive rights is to be dismissed for misconduct."
   },
   {
    "q": "Which of the following BEST describes the role of the retailer under privacy law?",
    "o": [
     "Data controller",
     "Data processor",
     "Data subject",
     "Data custodian"
    ],
    "a": 0,
    "x": [
     "Correct. It decides why and how the data is used. So it carries the main responsibility.",
     "This is the firm that sends the emails. It does what it is told.",
     "These are the customers. The data is about them.",
     "This is a role inside a company: whoever looks after the data technically."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A retailer hires a service provider to send marketing emails to its customers, following the retailer's instructions."
   },
   {
    "q": "Which of the following practices should concern the auditor MOST?",
    "o": [
     "Consent to advertising is a condition for delivery of an order",
     "Consent is obtained by means of an online form",
     "Consent is requested separately for each purpose",
     "Consent can be withdrawn by the customer at any time"
    ],
    "a": 0,
    "x": [
     "Correct. This is no free choice. The parcel has nothing to do with advertising.",
     "This is fine, as long as the customer sets the tick himself.",
     "This is just how it should be. The customer can say yes to one thing and no to another.",
     "This is a right of the customer, and no weakness."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews how a company obtains consent for the use of personal data."
   },
   {
    "q": "From a control perspective, which of the following is the PRIMARY benefit?",
    "o": [
     "Irregularities concealed by an employee may be discovered",
     "Errors caused by fatigue are less likely to occur",
     "Duties can be performed by more than one employee",
     "Unused leave does not accumulate at the end of the year"
    ],
    "a": 0,
    "x": [
     "Correct. If the other person suddenly sees a strange letter, the secret is out.",
     "Rested people work better. But this is not why the bank does it.",
     "A good second effect. The main point is that somebody else looks.",
     "That is about bookkeeping, not about checks."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A bank requires all employees to take two consecutive weeks of leave each year. Their duties are performed by a colleague during this time."
   },
   {
    "q": "Which of the following should the IS auditor verify FIRST?",
    "o": [
     "The transfer is permitted under the applicable law",
     "The data is encrypted during the transfer",
     "The processor has a current security certificate",
     "The contract defines service levels for the processor"
    ],
    "a": 0,
    "x": [
     "Correct. If not, everything else is unimportant.",
     "Needed, but only if the data may go there at all.",
     "A good sign. It does not make a forbidden transfer allowed.",
     "This makes the work better. First comes the law."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company intends to transfer personal data of its customers to a processor in another country."
   },
   {
    "q": "Which of the following privacy principles is MOST likely violated?",
    "o": [
     "Storage limitation",
     "Purpose limitation",
     "Data minimisation",
     "Transparency"
    ],
    "a": 0,
    "x": [
     "Correct. Data must go when it is no longer needed.",
     "This would be broken if the data were used for something new.",
     "This is about collecting too much, not about keeping it too long.",
     "This is about telling people openly what you do with their data."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company retains the records of all former customers indefinitely, in case they return."
   },
   {
    "q": "Which of the following is the BEST way to handle her system access?",
    "o": [
     "Remove the existing rights and grant the rights for the new role",
     "Retain the existing rights and add the rights for the new role",
     "Retain the existing rights until the next annual access review",
     "Remove the existing rights at the request of the new manager"
    ],
    "a": 0,
    "x": [
     "Correct. She should only be able to do what she needs for her new job.",
     "So people collect more and more rights over the years.",
     "Until then she could order goods and sell them too.",
     "He doesn't know what she could do before. It must happen by itself."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An employee is transferred from the purchasing department to the sales department."
   },
   {
    "q": "Which of the following risks is BEST reduced by this practice?",
    "o": [
     "Employing a person who is not trustworthy",
     "Employing a person who leaves after a short time",
     "Employing a person who lacks security awareness",
     "Employing a person whose duties conflict with others"
    ],
    "a": 0,
    "x": [
     "Correct. Forged papers and old frauds come to light here.",
     "Perhaps you can guess it from the papers. But this is not the point.",
     "Everybody can learn this after the start.",
     "This is a question of how the work is shared out."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company verifies references, qualifications and previous employment before it hires staff."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "One person then knows all the steps, and could cheat",
     "One person then has to do the work of all the others",
     "One person then sees data that he doesn't need for his own job",
     "One person then makes more mistakes in a job that he seldom does"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever knows the whole way also knows where nobody is looking.",
     "Only when somebody is ill. This is what it was planned for.",
     "True as well, but looking alone moves no money.",
     "Possible. But mistakes are found more easily than tricks."
    ],
    "n": 1,
    "s": "In a payment department, everybody learns every job, so that nobody is missing when someone is ill."
   },
   {
    "q": "Which of the following privacy principles is MOST at risk?",
    "o": [
     "Purpose limitation",
     "Storage limitation",
     "Data minimisation",
     "Accuracy"
    ],
    "a": 0,
    "x": [
     "Correct. The address was for the parcel, not for somebody else's advertising.",
     "This is about how long data is kept.",
     "The shop collects nothing new. It uses the old data for something else.",
     "The addresses are right. The new use is the trouble."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A shop collected customer addresses for deliveries. It now wants to use them for advertising by a partner company."
   },
   {
    "q": "Which of the following is the BEST response by the company?",
    "o": [
     "Retain the invoices and delete all data that is not required",
     "Delete all data, because the request of the customer prevails",
     "Retain all data until the seven years have passed",
     "Refuse the request, because the data is part of a contract"
    ],
    "a": 0,
    "x": [
     "Correct. So it keeps the law and respects the customer.",
     "Then the company would break the law about invoices.",
     "The law speaks only about the invoices, not about the rest.",
     "She has a right to this for everything that is not needed any more."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A customer requests the deletion of all her data. The law requires invoices to be retained for seven years."
   },
   {
    "q": "Who has PRIMARY responsibility for determining the purpose of the processing?",
    "o": [
     "The company, as the data controller",
     "The cloud provider, as the data processor",
     "The data protection officer, as an adviser",
     "The customers, as the data subjects"
    ],
    "a": 0,
    "x": [
     "Correct. It decides why and how. For this it is also responsible.",
     "He only does what the company asks him to do.",
     "He gives advice and watches. He does not decide.",
     "The data is about them, and they have rights. But the company sets the purpose."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company, its cloud provider and its data protection officer discuss a new use of customer data."
   },
   {
    "q": "What should be done FIRST?",
    "o": [
     "Think about what this could mean for the customers (PIA)",
     "Test with a few calls how well the computer hears anger",
     "Tell the employees on the phone how they should deal with it",
     "Buy enough space, because recordings are very large"
    ],
    "a": 0,
    "x": [
     "Correct. Before something so sensitive starts, the dangers must be on the table.",
     "Even these few calls belong to real people.",
     "This comes when it is clear whether it will be done at all.",
     "A technical question for later."
    ],
    "n": 1,
    "s": "A company wants to record phone calls. A computer should then hear whether the customer is angry."
   },
   {
    "q": "Which of the following is the BEST sequence of events?",
    "o": [
     "Revoke access, then inform the administrator immediately",
     "Inform the administrator, then revoke access the same evening",
     "Inform the administrator, then supervise the handover for a week",
     "Inform the team, then the administrator, then revoke access"
    ],
    "a": 0,
    "x": [
     "Correct. So he has no time to break something.",
     "A few hours are enough to delete a database.",
     "A whole week with full rights and anger. Too dangerous.",
     "He would hear it from a colleague and could act before anybody stops him."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management has decided to dismiss a database administrator for misconduct."
   },
   {
    "q": "Which of the following control types BEST describes this agreement?",
    "o": [
     "Deterrent",
     "Preventive",
     "Detective",
     "Corrective"
    ],
    "a": 0,
    "x": [
     "Correct. It frightens people off. It does not really stop anybody.",
     "A locked door prevents. A signature can't hold anybody back.",
     "It does not notice when somebody gives a secret away.",
     "It repairs nothing. A secret that is out stays out."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "New employees sign a confidentiality agreement that provides for legal action in case of a breach."
   },
   {
    "q": "When is it MOST appropriate to revoke her right to release payments?",
    "o": [
     "As soon as the resignation is known",
     "On the last day of the notice period",
     "When a successor has been trained",
     "When the final salary has been paid"
    ],
    "a": 0,
    "x": [
     "Correct. She may still do other work until the end. But not with money.",
     "Until then she could still send money away.",
     "This can take months. A colleague can release the payments until then.",
     "This may be weeks after she has left."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A finance employee who can release payments has resigned and will join a competitor."
   }
  ],
  "deep": [
   [
    "Controls through the employee's life",
    [
     "|Stage|Control|Risk it reduces\n|Before|Checks, confidentiality agreement|Wrong person, leaks\n|Start|Handbook, training, access by role|Mistakes, too much access\n|During|Reviews, rotation, required leave|Fraud, key person risk\n|Change|Remove old access, add new|Access creep\n|End|Access removed, items returned, final talk|Revenge, data theft"
    ]
   ],
   [
    "Privacy principles, in plain words",
    [
     "Tell people what you do. Have a lawful reason. Collect only what you need. Use it only for that. Keep it correct. Keep it only as long as needed. Protect it. Let people see and correct it. Prove that you do all this."
    ]
   ],
   [
    "Documents an auditor asks for",
    [
     "Privacy notice, consent records, record of processing (what data, why, where, how long), impact assessments, contracts with processors, breach log and requests from individuals. If there is no **data inventory**, start there: nobody can protect data they do not know about."
    ]
   ],
   [
    "When a breach happens",
    [
     "Contain, assess who is affected, decide whether the law requires notice, tell the authority and people in time, and learn. Many laws give very short deadlines, so the steps must be ready beforehand."
    ]
   ]
  ],
  "case": {
   "title": "The helpful colleague",
   "text": [
    "A manager moves to sales but keeps her HR access 'to help during the handover'. A year later, she looks up a rival's salary."
   ],
   "tasks": [
    "Which controls failed?",
    "What do you recommend?"
   ],
   "answer": [
    "Removal of old access at transfer, a time limit on the exception, and the regular access review.",
    "Remove the access, check what else was viewed, link transfers to access changes, put end dates on exceptions, and have data owners review access."
   ]
  }
 },
 {
  "id": "d2i",
  "d": "d2",
  "n": "2.9",
  "title": "Who does what in IT, and who must not do both",
  "why": "Exam questions name a job and ask what is wrong. If you know each role's normal duties, the odd one out is easy to see.",
  "story": "In the branch office, Omar runs the network, writes the scripts and also handles security. 'Very efficient,' says his manager. 'Very risky,' writes Adam.",
  "body": [
   [
    "The people who steer",
    [
     "- **Board of directors**: accountable for governance. Sets direction and risk appetite.\n- **IT strategy committee**: board members and experts who advise on where IT should go.\n- **IT steering committee**: senior business and IT managers who choose projects and watch progress.\n**EGIT**, enterprise governance of information and technology, joins these together: evaluate the options, direct the work, monitor the results. **GRC** means running governance, risk and compliance as one connected effort."
    ]
   ],
   [
    "The people who run systems",
    [
     "- **Systems administrator**: servers and user accounts.\n- **Network administrator**: lines, switches and routers.\n- **Database administrator**: database structure, speed and recovery.\n- **Operator**: runs jobs and loads media.\n- **Librarian**: controls stored media and program versions.\n- **Data entry staff**: type in data, and must not approve it."
    ]
   ],
   [
    "The people who build and check",
    [
     "- **Systems analyst**: turns needs into a design.\n- **Developer**: writes the code.\n- **Tester or quality assurance**: checks it independently.\n- **Security administrator**: carries out access rules that the business has approved.\n- **Security architect**: designs the protection."
    ]
   ],
   [
    "Pairs that must not mix",
    [
     "- Developer and operator, or developer and librarian: unapproved code could go live.\n- Security administrator and operator or developer: people could give themselves access.\n- Data entry and approval: errors and fraud pass unseen.\n- DBA and security administrator: the same person could change data and hide it.\nWhen a team is too small, use **audit trails**, **reconciliation**, **exception reports**, **transaction logs** and **supervisor reviews**."
    ]
   ],
   [
    "What an auditor reads first",
    [
     "Strategy and budget, organisation charts, job descriptions, policies, steering committee minutes, change procedures and earlier audit reports. Warning signs: high staff turnover, many late projects, slow systems, unhappy users, and one person who holds everything together."
    ]
   ]
  ],
  "terms": [
   [
    "EGIT",
    "Enterprise governance of information and technology: directing IT so it gives value and controls risk."
   ],
   [
    "GRC",
    "Running governance, risk management and compliance as one connected effort."
   ],
   [
    "IT steering committee",
    "Senior managers who choose IT projects and watch their progress."
   ],
   [
    "Systems analyst",
    "A person who turns business needs into a system design."
   ],
   [
    "Security administrator",
    "A person who carries out approved access rules."
   ],
   [
    "Librarian",
    "A person who controls stored media and program versions."
   ],
   [
    "Exception report",
    "A list of items that broke a rule and need a person to look."
   ],
   [
    "Audit trail",
    "A record that lets you follow an item from start to finish."
   ]
  ],
  "tests": [
   "Match job descriptions with real system rights.",
   "Read minutes and check that decisions were followed up."
  ],
  "traps": [
   "Strategy committee advises the board. Steering committee manages projects. The exam swaps them often.",
   "A security administrator carries out access rules. The data owner decides them."
  ],
  "recap": [
   "Advises the board on IT direction::IT strategy committee",
   "Picks and follows projects::IT steering committee",
   "Moves code between libraries::librarian, not the developer"
  ],
  "order": [
   [
    "Order IT direction from top to bottom",
    [
     "Board sets direction and risk appetite",
     "Strategy committee advises on IT direction",
     "Steering committee chooses projects",
     "IT managers deliver them",
     "Staff follow procedures"
    ],
    "Direction flows down, and reports flow back up."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following combinations should be of GREATEST concern?",
    "o": [
     "Security administration and application programming",
     "Systems analysis and user training",
     "Network administration and capacity planning",
     "Help desk support and hardware maintenance"
    ],
    "a": 0,
    "x": [
     "Correct. He could give himself every right and use his own program to hide it.",
     "Both are about talking with users. No danger here.",
     "Both belong to the same work.",
     "He helps and repairs. He can't change any figures."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "During a review of an IT department, an IS auditor finds employees who each perform two functions."
   },
   {
    "q": "Which of the following is the BEST compensating control?",
    "o": [
     "An independent review of access and activity logs",
     "An annual declaration of compliance by the employee",
     "A detailed job description for both functions",
     "A stronger authentication method for the employee"
    ],
    "a": 0,
    "x": [
     "Correct. If you can't split the work, somebody else must at least look.",
     "He would sign it even if he had cheated.",
     "It says what he should do, not what he does.",
     "It keeps strangers out. The danger here is the person who is allowed in."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Because of its size, a company cannot separate computer operations from security administration."
   },
   {
    "q": "Which of the following is MOST appropriate to decide the priority?",
    "o": [
     "The IT steering committee",
     "The IT strategy committee",
     "The project management office",
     "The chief information officer"
    ],
    "a": 0,
    "x": [
     "Correct. There, the heads of the departments and of IT sit together and choose for the whole company.",
     "It advises the board about the long way, not about single projects.",
     "It helps projects to run in an orderly way. It does not choose them.",
     "He is one voice. The business must have a say too."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The sales and warehouse departments have each requested an IT project. The budget is sufficient for only one."
   },
   {
    "q": "Which of the following documents would be MOST useful?",
    "o": [
     "Minutes of the IT steering committee",
     "The organisation chart of the company",
     "The IT strategy for the next five years",
     "The policy on the approval of projects"
    ],
    "a": 0,
    "x": [
     "Correct. There you can read who said what, and what was decided in the end.",
     "It shows who should decide, not who really does.",
     "It shows the result, not how people came to it.",
     "It says how it should be. Real life may look different."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor begins a review of IT governance and wants to understand how decisions about IT are made in practice."
   },
   {
    "q": "Who is MOST appropriate to determine the clerk's access rights?",
    "o": [
     "The owner of the accounting data",
     "The security administrator",
     "The developer of the accounting system",
     "The human resources department"
    ],
    "a": 0,
    "x": [
     "Correct. He knows what is needed and what is dangerous.",
     "He sets up the rights when somebody else has decided.",
     "He knows the program, but not what this clerk should do.",
     "It says that the clerk has started. It does not know the data."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A new accounting clerk needs access to the accounting system."
   },
   {
    "q": "Which of the following is of GREATEST concern?",
    "o": [
     "Only one employee understands the billing application",
     "One of eight projects was completed after its due date",
     "Half of the employees have joined within the last five years",
     "Purchases above a certain amount need the approval of the CIO"
    ],
    "a": 0,
    "x": [
     "Correct. If he is ill or leaves, no bill goes out. This is called key-person dependency.",
     "This happens in every company.",
     "New people are normal. The knowledge must only be shared.",
     "This is a check, and a good one."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor makes several observations in an IT department."
   },
   {
    "q": "Which of the following has the GREATEST accountability?",
    "o": [
     "The board of directors",
     "The chief information officer",
     "The IT steering committee",
     "The internal audit function"
    ],
    "a": 0,
    "x": [
     "Correct. The board can give away work, but not this responsibility.",
     "He leads the work and reports to the board.",
     "It chooses projects. The board stands above it.",
     "It looks from outside whether the steering is good."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "After a failed IT investment, shareholders ask who is responsible for the governance of IT."
   },
   {
    "q": "Which of the following is the BEST combination from a control perspective?",
    "o": [
     "Help desk and network monitoring",
     "Application programming and computer operations",
     "Security administration and review of security logs",
     "Database administration and data entry"
    ],
    "a": 0,
    "x": [
     "Correct. In both he only looks and helps. He can't change any numbers.",
     "He could bring in his own program unseen.",
     "He would check himself.",
     "He could change figures and hide it in the database."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A small company wants to assign two IT functions to one employee."
   },
   {
    "q": "Which of the following is the BEST compensating control?",
    "o": [
     "The owner reviews each payment against the bank statement",
     "The employee documents the reason for each payment",
     "The employee confirms compliance with the policy every month",
     "The owner sets an upper limit for the total payments per month"
    ],
    "a": 0,
    "x": [
     "Correct. Somebody else sees what has really left the account.",
     "She writes it herself. A false reason is written quickly.",
     "A signature stops nobody and shows nothing.",
     "Below this limit, she could still cheat without anybody noticing."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "In a company with 12 employees, one person both requests and executes payments."
   },
   {
    "q": "Which of the following should be its PRIMARY task?",
    "o": [
     "Advising the board on the direction of IT",
     "Assigning resources to approved projects",
     "Supervising the daily work of the IT staff",
     "Testing whether projects follow the standards"
    ],
    "a": 0,
    "x": [
     "Correct. It sits high up and looks far ahead.",
     "This is done by the steering committee.",
     "This is the job of the head of IT.",
     "This is quality assurance or audit."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor reviews the tasks of a newly formed IT strategy committee."
   },
   {
    "q": "Which of the following rights should concern the auditor MOST?",
    "o": [
     "The right to delete the logs of his own activity",
     "The right to restore the database from a backup",
     "The right to tune the database for better speed",
     "The right to create tables after an approval"
    ],
    "a": 0,
    "x": [
     "Correct. Then he could change something, and nobody would ever know.",
     "He needs this after a breakdown.",
     "This is his daily work.",
     "Somebody has said yes. This is fine."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews the rights of a database administrator."
   },
   {
    "q": "Which of the following is the BEST evidence to support this statement?",
    "o": [
     "A comparison of actual access rights with job functions",
     "An organisation chart with a separate box for each function",
     "A policy that lists all conflicting duties",
     "A written confirmation from each department head"
    ],
    "a": 0,
    "x": [
     "Correct. Only the system shows what is really possible.",
     "Boxes on paper don't stop anybody.",
     "It says what must be separate, not that it is.",
     "They may not know what rights their people really have."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management states that conflicting duties are fully segregated."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "Security problems may be suppressed or given low priority",
     "Security problems may be corrected by untrained staff",
     "Security problems may be reported to too many managers",
     "Security problems may be measured in different ways"
    ],
    "a": 0,
    "x": [
     "Correct. The boss is measured by whether everything runs. A warning is a nuisance for him.",
     "Who repairs it has nothing to do with who is the boss.",
     "The other way round: too few of them hear about it.",
     "How you measure does not depend on the boss."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "The information security manager reports to the head of IT operations."
   },
   {
    "q": "What should worry the auditor MOST?",
    "o": [
     "Whether the testers can say freely what is wrong",
     "Whether the testers write down everything that they've tested",
     "Whether the testers know enough about programming",
     "Whether three testers are enough for the whole team"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever checks should not depend on the one he checks. This is called independence.",
     "This is useful for later. But first they must dare to write what is wrong.",
     "It helps them. But it's no use if they are not allowed to speak.",
     "This could be a question too, but a smaller one."
    ],
    "n": 1,
    "s": "Three testers check the programs of a team. They belong to this team. Their boss is the leader of the team, and he wants to be finished quickly."
   },
   {
    "q": "What is the MAIN problem?",
    "o": [
     "When they don't agree, nobody has the last word",
     "When both are on holiday, nobody does the work",
     "When both have to be asked, it takes a little longer",
     "When both get the same information, one of them is not needed"
    ],
    "a": 0,
    "x": [
     "Correct. For each task there may be only one who has to answer for it.",
     "\"Accountable\" does not mean doing the work. Others do that.",
     "True, but this is only the smaller problem.",
     "Many people may be informed. That is the letter I."
    ],
    "n": 1,
    "s": "A table shows who does what for each task (RACI). For the task \"allow changes\" there are two people under \"accountable\", which means: he has the last word."
   }
  ],
  "deep": [
   [
    "Duties that clash",
    [
     "|Role|Should not also|Why\n|Developer|Move code to production, operate systems|Unapproved code goes live\n|Security administrator|Develop, operate|Could give access and use it\n|DBA|Approve changes, review own logs|Could change data and hide it\n|Data entry|Approve or reconcile|Errors and fraud pass\n|Librarian|Develop|Could change the only trusted copy\n|Help desk|Change production data|No independent check"
    ]
   ],
   [
    "Committees side by side",
    [
     "|Question|Strategy committee|Steering committee\n|Level|Board|Management\n|Focus|Direction and value|Projects and delivery\n|Power|Advises|Decides on priorities\n|Members|Board members, experts|Business and IT leaders"
    ]
   ],
   [
    "Outcomes of good security governance",
    [
     "Alignment with the business, managed risk, value for money, good use of resources, measured performance and assurance that works together. If a question asks for the goal of security governance, look for **business objectives**."
    ]
   ],
   [
    "Signs of trouble in IT",
    [
     "High turnover, many errors, frequent overtime, big backlogs, late projects, no succession plan, unsupported purchases, long exception lists and no training. One sign is a question. Several together are a finding."
    ]
   ]
  ],
  "case": {
   "title": "The two hats",
   "text": [
    "In a team of three, Lina develops software and is also the backup operator at weekends."
   ],
   "tasks": [
    "What is the risk?",
    "What can a small team do?"
   ],
   "answer": [
    "At weekends she can put her own code into production and hide it.",
    "Give operator rights only when needed, for a limited time, log everything, have the manager review the log on Monday, and compare production code with the approved version."
   ]
  }
 },
 {
  "id": "d2j",
  "d": "d2",
  "n": "2.10",
  "title": "Buying services from around the world",
  "why": "Questions about outsourcing nearly always come down to the control you keep, not the work you give away.",
  "story": "Duskmere moves its night support to another country. On the first public holiday there, nobody answers. 'Who read the calendar?' asks Sarah.",
  "body": [
   [
    "Ways to source",
    [
     "- **Insourced**: your own staff.\n- **Outsourced**: a supplier does it.\n- **Hybrid**: a mix.\n- **On site**, **offsite** in the same region, or **offshore** in another country.\nKeep core skills in house. If you outsource what makes you special, you may not get it back."
    ]
   ],
   [
    "Why, and why not",
    [
     "Reasons: skills, speed, cost and focus. Dangers: hidden costs, loss of knowledge, weak control, supplier failure and being locked in.\nReduce them with clear, measurable goals, shared benefits, more than one supplier, short contracts and a joint team that manages the relationship."
    ]
   ],
   [
    "Going global",
    [
     "Check legal and tax rules, time zones, public holidays, language, culture, privacy law across borders, and a plan if the country becomes unreachable."
    ]
   ],
   [
    "A contract that protects you",
    [
     "- service levels you can measure\n- right to audit, or independent reports\n- security and confidentiality, also for subcontractors\n- who owns the data and the software\n- how incidents are reported, and how fast\n- continuity and recovery\n- how changes are priced\n- how the contract ends, with data returned and deleted"
    ]
   ],
   [
    "After signing",
    [
     "Review reports, test some of the numbers, hold meetings, follow up problems and check again when the supplier changes something: new site, new subcontractor, new owner. Watch **capacity** too, because your growth must fit their limits.\nAsk users as well. A supplier can meet every target and still give a poor service."
    ]
   ]
  ],
  "terms": [
   [
    "Insourcing",
    "Having your own staff do the work."
   ],
   [
    "Offshoring",
    "Having work done in another country."
   ],
   [
    "Core competency",
    "What an organisation does best and should keep."
   ],
   [
    "Vendor lock-in",
    "Being unable to leave a supplier without high cost."
   ],
   [
    "Gain sharing",
    "A contract where both sides benefit from savings or better results."
   ],
   [
    "Subcontractor",
    "A company hired by your supplier to do part of the work."
   ],
   [
    "Right to audit",
    "A contract term that lets you check the supplier's controls."
   ],
   [
    "Exit clause",
    "Contract terms for ending the service and getting your data back."
   ]
  ],
  "tests": [
   "Trace one month of service credits: were they claimed?",
   "Read the latest independent report and list its exceptions."
  ],
  "traps": [
   "Outsourcing moves the work, never the accountability.",
   "A missing right to audit is serious only if there is no other independent assurance."
  ],
  "recap": [
   "Keep in house::core skills",
   "Supplier uses another supplier::same security terms must apply",
   "Supplier changes owner::reassess the risk"
  ],
  "order": [
   [
    "Order the outsourcing life cycle",
    [
     "Decide what may be outsourced",
     "Define needs and service levels",
     "Check and choose the supplier",
     "Sign a contract with exit terms",
     "Monitor and review",
     "Renew, change or leave"
    ],
    "The exit is planned before the start."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following should management determine FIRST?",
    "o": [
     "Whether the function is a core competency of the company",
     "Whether the function can be provided at a lower cost elsewhere",
     "Whether competitors have outsourced the same function",
     "Whether the employees of the function can be reassigned"
    ],
    "a": 0,
    "x": [
     "Correct. You should keep what makes you special.",
     "The price comes later. First ask whether you may give it away at all.",
     "They have other strengths and other goals.",
     "Important for the people. But first the decision itself has to be made."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management is considering outsourcing an IT function."
   },
   {
    "q": "Which of the following should the bank do FIRST?",
    "o": [
     "Assess the legal, security and continuity implications",
     "Negotiate a price reduction because of lower costs",
     "Object to the move on the basis of the contract",
     "Begin the selection of a provider in its own country"
    ],
    "a": 0,
    "x": [
     "Correct. First understand, then decide. This is a new risk assessment.",
     "A cheaper service that breaks the law is no bargain.",
     "Perhaps later. First find out whether the move is a problem.",
     "A large step. Perhaps it is not needed at all."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A provider informs a bank that the service will be moved to a location in another country in three months."
   },
   {
    "q": "Which of the following provides the BEST protection against vendor lock-in?",
    "o": [
     "Exit terms that ensure the return of data in a standard format",
     "A right to audit the provider's operations at any time",
     "Penalties for the provider's failure to meet service levels",
     "A long contract period with a fixed price for the service"
    ],
    "a": 0,
    "x": [
     "Correct. Then the company can take its data and go.",
     "It shows how he works. It does not help you to leave.",
     "They pay for a bad day. They don't open the door.",
     "This ties the company to the provider even more."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company is concerned that it may become unable to leave its cloud provider."
   },
   {
    "q": "Which of the following is the MOST important contract requirement?",
    "o": [
     "The subcontractor must meet the same security requirements",
     "The subcontractor must be located in the same country",
     "The subcontractor must provide monthly performance reports",
     "The subcontractor must have worked for the provider before"
    ],
    "a": 0,
    "x": [
     "Correct. A chain is only as strong as its weakest link.",
     "This can matter for the law. But a bad firm next door is no better.",
     "The provider answers for the work. He can collect the reports himself.",
     "An old friendship does not protect any data."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A provider plans to use a subcontractor that will process personal data of the customer."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "Poor service or weak controls may remain undetected",
     "Prices may no longer reflect current market conditions",
     "The contract may expire without a timely renewal",
     "The provider may have changed its contact persons"
    ],
    "a": 0,
    "x": [
     "Correct. A contract doesn't watch itself. Somebody must look regularly.",
     "Then the company pays too much. Unsafe data would be worse.",
     "Somebody would notice at the latest when the service stops. It is easier to repair.",
     "A phone call is enough to find out."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor finds that an outsourced service has not been reviewed since the contract was signed two years ago."
   },
   {
    "q": "Which of the following contract terms would be MOST effective?",
    "o": [
     "A gain-sharing clause",
     "A penalty clause",
     "A fixed-price clause",
     "A right-to-audit clause"
    ],
    "a": 0,
    "x": [
     "Correct. Both sides have a part of what is saved. Then the provider wants it too.",
     "It punishes bad work. It gives no reason to become better than agreed.",
     "Then the provider keeps all that he saves, and tells nobody.",
     "It lets you look. It does not make anybody want to improve."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company wants to motivate its provider to improve the service and reduce costs continuously."
   },
   {
    "q": "Who has PRIMARY accountability for the protection of the data?",
    "o": [
     "The company that outsourced the service",
     "The provider that processed the data",
     "The auditor who issued the provider's report",
     "The insurer that covers the provider's losses"
    ],
    "a": 0,
    "x": [
     "Correct. You can give away the work, but never the responsibility.",
     "He has to answer to the company. The company has to answer to its people.",
     "He has said what he saw. He does not look after the data.",
     "It pays money. It does not take over any duty."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has outsourced its payroll. Personal data of its employees is lost at the provider."
   },
   {
    "q": "Which of the following contract terms serves this purpose BEST?",
    "o": [
     "Right-to-audit clause",
     "Service level agreement",
     "Confidentiality clause",
     "Limitation of liability"
    ],
    "a": 0,
    "x": [
     "Correct. The customer may come and look, or send somebody.",
     "It says how good and how quick the service must be.",
     "It says that the provider must not tell any secrets.",
     "It says how much the provider pays at most."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A customer wants to be able to verify the controls of its provider."
   },
   {
    "q": "Which of the following is the BEST alternative?",
    "o": [
     "An independent report on the controls of the service in use",
     "An ISO certificate for another service of the provider",
     "A detailed questionnaire completed by the provider",
     "A reference from a customer in the same industry"
    ],
    "a": 0,
    "x": [
     "Correct. One expert looks for all 4,000. But check that it is about just your service.",
     "It says nothing about the service that you use.",
     "He describes himself. Nobody has checked it.",
     "A friendly word is no proof."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A provider with 4,000 customers does not allow individual audits."
   },
   {
    "q": "Which of the following questions is MOST important to answer before the decision?",
    "o": [
     "Do the laws of both countries permit the processing?",
     "Do the expected savings justify the cost of the transfer?",
     "Does the provider have enough qualified employees?",
     "Does the time difference allow for effective cooperation?"
    ],
    "a": 0,
    "x": [
     "Correct. If the answer is no, all other questions are unnecessary.",
     "This counts only if it is allowed.",
     "Important too. But it comes after the law.",
     "You can live with this. With a broken law you can't."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company considers having its customer data processed in another country."
   },
   {
    "q": "What is the MAIN problem?",
    "o": [
     "Nobody can say when this promise is broken",
     "Nobody can promise that a system is always available",
     "Nobody has written down what the system costs",
     "Nobody has asked the users how long they need the system"
    ],
    "a": 0,
    "x": [
     "Correct. \"Most of the time\" could be 51 percent or 99. A promise must have a number.",
     "He doesn't promise that. The problem is that he promises nothing clear.",
     "This is in another place in the contract.",
     "A good question before you write the number. But here there is no number at all."
    ],
    "n": 1,
    "s": "In a contract it says: \"The system will be available most of the time.\""
   },
   {
    "q": "Which of the following should the customer do FIRST?",
    "o": [
     "Review its own exit and continuity plans",
     "Terminate the contract without further notice",
     "Offer early payment to support the provider",
     "Request a statement from the provider's management"
    ],
    "a": 0,
    "x": [
     "Correct. It must know how to get its data out and who can take over.",
     "Then the service stops today, and nobody is ready.",
     "If the provider closes down, this money is gone as well.",
     "He will hardly say how bad it is. You can still ask after you have looked at your plans."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A key provider shows signs of serious financial difficulties."
   },
   {
    "q": "Which of the following is it MOST important to retain within the company?",
    "o": [
     "Decisions on the acceptance of risk",
     "Monitoring of the network outside business hours",
     "Tests that search for technical vulnerabilities",
     "Awareness training for new employees"
    ],
    "a": 0,
    "x": [
     "Correct. Only the company itself can say what it can bear.",
     "Many companies give this away, and it works well.",
     "Experts from outside are often better at this.",
     "A good trainer can come from anywhere."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The board discusses which activities could be transferred to an external provider."
   },
   {
    "q": "Which of the following should be reviewed FIRST?",
    "o": [
     "Whether the service levels reflect the needs of the business",
     "Whether the provider reports the service levels accurately",
     "Whether the users have been trained sufficiently",
     "Whether the penalties for poor service are high enough"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps the system runs all day, but each click takes a minute.",
     "Possible. But first look at whether they measure the right thing.",
     "Perhaps. But when many people complain, look at the service first.",
     "The provider has kept all promises. There is nothing to punish."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A provider meets all agreed service levels. Nevertheless, users are dissatisfied with the service."
   },
   {
    "q": "Which of the following is the MOST important additional requirement of the customer?",
    "o": [
     "Evidence that all copies held by the provider were destroyed",
     "Evidence that all service levels were met until the end",
     "A list of the provider's employees who had access to the data",
     "A commitment by the provider not to work for competitors"
    ],
    "a": 0,
    "x": [
     "Correct. Data can be in two places at once. Also in the backups.",
     "This is about the past. It does not protect the data.",
     "Interesting, but the copies would still be there.",
     "You can hardly ask for this. And it does not protect the data."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "At the end of a contract, a provider returns all customer data."
   },
   {
    "q": "Which of the following should the company do FIRST?",
    "o": [
     "Determine the legal and contractual consequences",
     "Demand the immediate return of the data to the former location",
     "Inform all customers that their data has been transferred",
     "Suspend the service until the provider explains the move"
    ],
    "a": 0,
    "x": [
     "Correct. First understand how bad it is, and which rights you have.",
     "Perhaps needed. But a move in a hurry can also do damage.",
     "This may be a duty. The law tells you, so look there first.",
     "Then the company's own work stands still, and nothing is won."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company discovers by chance that its provider has moved its data to a data centre in another country."
   }
  ],
  "deep": [
   [
    "Contract terms and what they protect",
    [
     "|Term|Protects you from\n|Service levels and credits|Poor service\n|Right to audit|Hidden weaknesses\n|Data ownership|Losing your data\n|Confidentiality|Leaks\n|Incident notice|Learning too late\n|Continuity|Long outages\n|Subcontractor rules|Weak links\n|Exit terms|Lock-in"
    ]
   ],
   [
    "Independent reports: which one?",
    [
     "|Report|About|Who reads it\n|SOC 1|Controls that affect financial reporting|Customers and their auditors\n|SOC 2|Security, availability, integrity, confidentiality, privacy|Customers, under agreement\n|SOC 3|Short summary of SOC 2|Anyone",
     "Type 1 looks at one date: is the design right? Type 2 covers a period: did it work? Always check scope, period, exceptions and what **you** must do yourself."
    ]
   ],
   [
    "Watching the supplier",
    [
     "Compare its reports with your own records. Review incidents and changes. Meet regularly and write down actions. Reassess when service, place, owner or risk changes. Keep enough skill in house to understand what you buy."
    ]
   ]
  ],
  "case": {
   "title": "The green report",
   "text": [
    "A supplier reports 99.9% every month. Your help desk logged 14 outages. The supplier counts only outages longer than 30 minutes."
   ],
   "tasks": [
    "What is the real problem?",
    "What do you recommend?"
   ],
   "answer": [
    "The definition in the contract hides failures that hurt users.",
    "Agree on what counts as an outage, measure from the user's side, compare both records each month, and change the terms at the next renewal."
   ]
  }
 },
 {
  "id": "d2k",
  "d": "d2",
  "n": "2.11",
  "title": "Strategy tools, quality ideas and who owns ideas",
  "why": "You should recognise the tools managers use to plan, the thinking behind quality, and how ideas and data at scale are governed.",
  "story": "At a strategy day, Adam hears 'SWOT', 'Kaizen', 'technical debt' and 'data lake' in one hour. He writes them down. That evening he finds that each one is a simple idea with a grand name.",
  "body": [
   [
    "Governing IT from the top",
    [
     "**ISO/IEC 38500** is guidance for boards on governing IT. It asks directors to do three things: **evaluate** current and future use of IT, **direct** plans and policies, and **monitor** whether they are followed. Management then does the work. Remember: governance sets direction, management carries it out."
    ]
   ],
   [
    "Looking outside and inside",
    [
     "- **SWOT**: strengths and weaknesses (inside), opportunities and threats (outside).\n- **PESTLE**: political, economic, social, technological, legal and environmental forces around you.\n- **Porter's five forces**: how strong are rivals, new entrants, substitutes, buyers and suppliers?\n**Digital transformation** changes how a business works by using technology. It fails most often because of people and process, not because of the technology."
    ]
   ],
   [
    "Thinking about quality",
    [
     "- **Total quality management (TQM)**: everyone owns quality, every day, with the customer in mind.\n- **Kaizen**: small improvements, all the time.\n- **Cost of quality**: money spent to prevent defects, to check for them, and to repair them. Fixing a fault after customers see it costs the most, so prevention pays."
    ]
   ],
   [
    "Technical debt",
    [
     "**Technical debt** is the future work you create when you take a shortcut now: old versions, rushed code, no documents. Like money debt, it grows. Auditors ask whether it is listed, owned and paid down."
    ]
   ],
   [
    "Who owns an idea?",
    [
     "- **Copyright** protects the expression: code, text, pictures. It starts when the work is created.\n- **Patent** protects an invention for a limited time, in return for making it public.\n- **Trademark** protects a name or logo.\n- **Trade secret** protects valuable information as long as it stays secret, such as a recipe or a formula. If you do not protect it, you lose it."
    ]
   ],
   [
    "Data at scale",
    [
     "**Big data** means data with great volume, velocity and variety. A **data lake** stores raw data of all kinds, to be shaped later. A data warehouse stores cleaned, organised data. **OLAP** lets people slice totals by time, place or product. A lake with no owner, no catalogue and no rules becomes a 'data swamp'."
    ]
   ],
   [
    "Beyond profit",
    [
     "**ESG** stands for environmental, social and governance. Organisations report on it, so the numbers need controls and evidence like any other figures. For IT this includes energy use and safe disposal of equipment."
    ]
   ]
  ],
  "terms": [
   [
    "ISO/IEC 38500",
    "International guidance for boards on governing IT: evaluate, direct and monitor."
   ],
   [
    "SWOT analysis",
    "A look at strengths, weaknesses, opportunities and threats."
   ],
   [
    "PESTLE analysis",
    "A look at political, economic, social, technological, legal and environmental forces."
   ],
   [
    "Total quality management",
    "An approach where everyone in the organisation owns quality."
   ],
   [
    "Kaizen",
    "Continuous improvement in small steps."
   ],
   [
    "Cost of quality",
    "The total cost of preventing, finding and repairing defects."
   ],
   [
    "Technical debt",
    "Future work and risk created by taking shortcuts in technology now."
   ],
   [
    "Trade secret",
    "Valuable information that is protected only as long as it is kept secret."
   ],
   [
    "Patent",
    "A right to an invention for a limited time, in return for making it public."
   ],
   [
    "Data lake",
    "A large store of raw data in its original form."
   ],
   [
    "OLAP",
    "Tools that let users view summarised data from many angles, such as time and place."
   ],
   [
    "ESG",
    "Environmental, social and governance matters that an organisation reports on."
   ]
  ],
  "tests": [
   "Ask for the list of technical debt with owners and dates.",
   "Pick three files in the data lake and ask who owns them and whether they hold personal data.",
   "Trace one published ESG number back to its source."
  ],
  "traps": [
   "A patent makes the idea public. A trade secret does the opposite. You cannot have both for the same thing.",
   "The board evaluates, directs and monitors. If an answer has the board running daily IT work, it is wrong."
  ],
  "recap": [
   "Governance verbs::evaluate, direct, monitor",
   "Raw data store::data lake",
   "Clean, organised data store::data warehouse",
   "Cheapest place to stop a defect::prevention, before it happens"
  ],
  "order": [
   [
    "Put data in order, from raw to a board decision",
    [
     "Collect raw data from source systems",
     "Check and clean the data",
     "Load it into the data warehouse",
     "Analyse it from several angles",
     "Present the result to decision makers"
    ],
    "Bad data is cheapest to fix before it is loaded."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following activities BEST fits the role of the board?",
    "o": [
     "Monitoring whether IT follows the agreed direction",
     "Approving changes to systems in production",
     "Selecting the supplier for each application",
     "Assigning employees to individual projects"
    ],
    "a": 0,
    "x": [
     "Correct. Evaluate, direct, monitor: these three are the board's part.",
     "This is daily work, far below the board.",
     "The managers and the buyers do this.",
     "This is the job of the project leaders and the head of IT."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A board adopts ISO/IEC 38500, the standard for the governance of IT."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Record them, rank them by risk and plan their replacement",
     "Replace all of them within the current financial year",
     "Accept the risk as long as the applications operate reliably",
     "Move all of them to the infrastructure of a cloud provider"
    ],
    "a": 0,
    "x": [
     "Correct. You can't pay all debts in one day. But you must know them. This is called technical debt.",
     "Hardly possible, and very dangerous for the daily work.",
     "They run today. But nobody repairs their holes any more.",
     "The old programs move with all their holes."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor finds hundreds of applications that are no longer supported by their suppliers. There is no inventory and no plan."
   },
   {
    "q": "Which of the following forms of protection is MOST suitable?",
    "o": [
     "Trade secret",
     "Patent",
     "Copyright",
     "Trademark"
    ],
    "a": 0,
    "x": [
     "Correct. It lasts as long as nobody finds out. There is no end date.",
     "It ends after about 20 years, and everybody can read the recipe in it.",
     "It protects the text on the paper, not the idea of the drink.",
     "It protects the name and the logo."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A beverage company wants to protect a recipe for as long as possible. Anyone who sees it could copy it."
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Assign data owners and create a data catalogue",
     "Encrypt all files with a strong algorithm",
     "Delete all files not opened for more than a year",
     "Introduce a faster search tool for all users"
    ],
    "a": 0,
    "x": [
     "Correct. Without an owner and a list, the lake becomes a swamp.",
     "Then it is a locked swamp. Still nobody knows what is in it.",
     "Perhaps the law says that some of them must be kept.",
     "It finds words. It does not tell who is responsible for a file."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "For two years, all departments have stored files in a common data lake. Nobody knows what the files contain."
   },
   {
    "q": "At which of the following points is the cost usually GREATEST?",
    "o": [
     "After the product has been delivered to customers",
     "During the final inspection before delivery",
     "During the test of the first sample",
     "During the design of the product"
    ],
    "a": 0,
    "x": [
     "Correct. Money back, angry people, a damaged name. This is called external failure.",
     "This costs something too, but no customer has seen it.",
     "Here you change one piece only.",
     "Here an eraser is enough."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A serious defect is found in a product. Management compares the cost of correcting it at different points in time."
   },
   {
    "q": "Which of the following categories is MOST appropriate for this entry?",
    "o": [
     "Threat",
     "Weakness",
     "Opportunity",
     "Strength"
    ],
    "a": 0,
    "x": [
     "Correct. It comes from outside and can do harm.",
     "This would be something bad inside the company.",
     "This comes from outside too, but it would be something good.",
     "This would be something good inside the company."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "During a SWOT analysis, a team notes that a new law could prohibit the company's best-selling product."
   },
   {
    "q": "Which of the following findings is of GREATEST concern?",
    "o": [
     "No business owner is responsible for the expected benefits",
     "No final decision has been made on the technology",
     "Some employees would prefer to keep the current processes",
     "Some projects will be completed later than others"
    ],
    "a": 0,
    "x": [
     "Correct. Such plans fail because of people, not because of machines. Somebody must want the result.",
     "This can wait. First you must know what you want to reach.",
     "This is normal. Good leaders take them along.",
     "A large program always runs in steps."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews the plan for a company-wide digital transformation program."
   },
   {
    "q": "Which of the following is the MOST significant difference between the two?",
    "o": [
     "A data lake stores data in its original form",
     "A data lake stores data of one department only",
     "A data lake stores data that needs no protection",
     "A data lake stores data for a limited time"
    ],
    "a": 0,
    "x": [
     "Correct. It is put in order only when somebody uses it. In the warehouse this is done before.",
     "It is the other way round: it can hold data from everywhere.",
     "Everything in there needs an owner and rules, just as in the warehouse.",
     "How long something is kept depends on the rules, not on the lake."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company operates a data warehouse and now plans to add a data lake."
   },
   {
    "q": "What should he look at FIRST?",
    "o": [
     "How the company gets its numbers, and who checks them",
     "How the numbers compare with those of other companies",
     "How the company wants to reach its goals for the next year",
     "How the report explains the numbers to its readers"
    ],
    "a": 0,
    "x": [
     "Correct. If the way is bad, no number can be trusted.",
     "Interesting for readers. It doesn't show whether the numbers are right.",
     "This is a plan. He should confirm what has been.",
     "This comes at the end. First the numbers must be right."
    ],
    "n": 1,
    "s": "A company writes in a report how much electricity it has used this year. An auditor is asked to confirm the report."
   },
   {
    "q": "Which of the following BEST describes this approach?",
    "o": [
     "Kaizen",
     "Business process reengineering",
     "Benchmarking",
     "Six Sigma"
    ],
    "a": 0,
    "x": [
     "Correct. Many small steps, made by those who do the work themselves.",
     "This throws the old way away and starts from zero.",
     "This compares you with the best in your field.",
     "This works with exact numbers and five fixed steps."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "In a factory, every employee may stop the machine when a problem appears. The team then agrees on a small improvement."
   }
  ],
  "deep": [
   [
    "Strategy tools in one view",
    [
     "|Tool|Looks at|Answers\n|SWOT|Inside and outside|Where do we stand?\n|PESTLE|Outside world|What is changing around us?\n|Five forces|Industry|How hard is the competition?\n|Balanced scorecard|Four views of performance|Are we reaching our goals?\n|Benchmarking|Others|Are we better or worse?\n|Gap analysis|Now and wanted|What must change?"
    ]
   ],
   [
    "Protecting ideas",
    [
     "|Right|Protects|Lasts|Must it be secret?\n|Copyright|Code, text, pictures|Many years|No\n|Patent|Invention|Limited years|No, it is published\n|Trademark|Name, logo|As long as it is used and renewed|No\n|Trade secret|Valuable know-how|As long as it stays secret|Yes",
     "Audit view: is software licensed? Do contracts say who owns code written by suppliers and staff? Are secrets marked, limited and covered by confidentiality agreements?"
    ]
   ],
   [
    "Cost of quality",
    [
     "|Type|Examples|Trend you want\n|Prevention|Training, standards, good design|Spend more here\n|Checking|Reviews, tests, inspections|Enough\n|Internal failure|Rework before release|Less\n|External failure|Outages, claims, lost customers|Close to zero",
     "Money moved from the bottom of this table to the top usually comes back several times."
    ]
   ],
   [
    "Warehouse, mart, lake",
    [
     "|Store|Data|Users|Main risk\n|Warehouse|Clean, whole organisation|Analysts, managers|Bad data loaded from sources\n|Data mart|Clean, one department|One team|Different numbers in each mart\n|Data lake|Raw, all kinds|Data scientists|No owner, no catalogue, hidden personal data"
    ]
   ]
  ],
  "case": {
   "title": "The helpful contractor",
   "text": [
    "A contractor wrote Duskmere's pricing program. He now sells a similar program to a competitor. The contract does not mention ownership of the code."
   ],
   "tasks": [
    "What went wrong?",
    "What should the auditor recommend?"
   ],
   "answer": [
    "Ownership of the code and confidentiality were not agreed in writing, so the law may give the contractor rights the company expected to have.",
    "Get legal advice on this case. For the future, use standard terms on ownership and confidentiality in every contract, have legal review them before work begins, and list the systems written by outsiders under old contracts."
   ]
  }
 }
]);
