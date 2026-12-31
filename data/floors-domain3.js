DATA("floors-domain3", [
 {
  "id": "d3a",
  "d": "d3",
  "n": "3.1",
  "title": "Keeping a project under control",
  "why": "Most IT failures are projects that drifted. Questions test who is accountable, how scope is controlled and what the auditor's role is.",
  "story": "Duskmere is replacing Loanfern. Lucas Moreau, Head of Credit Operations, is the sponsor. Six months in, the project is 40% over budget, and the status report still says 'green'.",
  "body": [
   [
    "Who does what",
    [
     "- **Project sponsor**: a senior business person who owns the business case and is accountable for the benefits.\n- **Steering committee**: senior stakeholders who give direction, approve major changes and decide whether to continue.\n- **Project manager**: plans and runs the work day to day.\n- **Project management office (PMO)**: sets common methods and reporting.\n- **Users and business owners**: define requirements and accept the result."
    ]
   ],
   [
    "The triple constraint and scope",
    [
     "Every project balances **scope, time and cost** (with quality in the middle). Uncontrolled growth in requirements is **scope creep**. Every change should go through a formal **change request**, assessed for impact on time, cost and risk, and approved by the sponsor or steering committee."
    ]
   ],
   [
    "Planning and tracking tools",
    [
     "- **Work breakdown structure (WBS)**: splits the scope into deliverables and tasks.\n- **Gantt chart**: tasks on a timeline.\n- **Critical path method (CPM)**: finds the longest chain of dependent tasks; any delay on it delays the project. Tasks off the path have **slack** (float).\n- **PERT**: estimates durations from optimistic, most likely and pessimistic estimates.\n- **Earned value analysis**: compares planned value, earned value (work actually done) and actual cost to show schedule and cost variance early.\n- **Function point analysis**: estimates software size from the functions delivered to users."
    ]
   ],
   [
    "Project risk and the auditor",
    [
     "Projects keep a risk and issue log and report honestly against the baseline. The IS auditor may review projects at key stages (business case, design, testing, go-live, post-implementation) and advise on controls early, when they are cheapest to add, but must not make project decisions or own deliverables."
    ]
   ]
  ],
  "terms": [
   [
    "Project sponsor",
    "Senior business person accountable for the business case and benefits."
   ],
   [
    "Project steering committee",
    "Senior stakeholders who direct the project and approve major changes."
   ],
   [
    "Scope creep",
    "Uncontrolled growth in project requirements without approval."
   ],
   [
    "Work breakdown structure",
    "Breakdown of project scope into deliverables and tasks (WBS)."
   ],
   [
    "Critical path",
    "Longest chain of dependent tasks; it sets the earliest finish date."
   ],
   [
    "Slack",
    "How long a task can slip without delaying the project (float)."
   ],
   [
    "Earned value analysis",
    "Comparison of planned value, earned value and actual cost to measure variance."
   ],
   [
    "Function point analysis",
    "Estimating software size from the functions delivered."
   ]
  ],
  "tests": [
   "Check the business case is approved and the sponsor is active.",
   "Sample scope changes for formal approval and impact assessment.",
   "Compare reported status with earned value and actual cost."
  ],
  "traps": [
   "Accountable for benefits: the sponsor, not the project manager or IT.",
   "Auditor involvement in projects is advisory; independence must be kept."
  ],
  "recap": [
   "Benefits owner::the project sponsor",
   "Critical path::any delay on it delays the whole project",
   "Scope changes::formal change requests approved by sponsor or steering committee"
  ],
  "order": [
   [
    "Put the project life cycle phases in order",
    [
     "Initiate",
     "Plan",
     "Execute",
     "Monitor and control",
     "Close"
    ],
    "Monitor and control runs alongside execution, but it follows planning and comes before formal closure."
   ]
  ],
  "qs": [
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "The report hides that the money will not be enough",
     "The report gives one mark for everything instead of one for each part",
     "The report shows that the team works more slowly than others",
     "The report comes from the project manager and not from the sponsor"
    ],
    "a": 0,
    "x": [
     "Correct. If it goes on like this, the project will cost twice as much. And nobody knows.",
     "More marks would be better. But the real mistake is that \"green\" is not true.",
     "You don't know how quick others are. This is about money and about the truth.",
     "This is normal. The project manager is the one who reports."
    ],
    "n": 1,
    "s": "A project has used 40 percent of its money. Only 20 percent of the work is done. The project manager reports: \"Everything is green.\""
   },
   {
    "q": "Who has PRIMARY accountability for the realisation of the benefits?",
    "o": [
     "The project sponsor",
     "The project manager",
     "The project management office",
     "The users of the system"
    ],
    "a": 0,
    "x": [
     "Correct. He wanted the project, and it's for his part of the business.",
     "He answers for time, money and the finished system, not for later sales.",
     "It helps with rules and forms. It owns no benefit.",
     "They work with it. But they did not promise the result."
    ],
    "e": 1,
    "n": 1,
    "s": "A project delivered a new sales system on time. One year later, the expected increase in sales has not been achieved."
   },
   {
    "q": "What happens to the day on which the project will be finished?",
    "o": [
     "It stays the same",
     "It moves by three days",
     "It moves by two days",
     "It moves by five days"
    ],
    "a": 0,
    "x": [
     "Correct. Three days fit into five. Two days are still left.",
     "This would be if the task had no slack at all.",
     "Two days is what is left over. They are not lost.",
     "The five days are the reserve. They are not added."
    ],
    "n": 1,
    "s": "A task in a project has five days of slack. Now it takes three days longer than planned."
   },
   {
    "q": "Which of the following controls is MOST needed?",
    "o": [
     "A formal process for the approval of changes",
     "A larger contingency reserve in the budget",
     "A more detailed schedule for the developers",
     "A complete ban on changes until go-live"
    ],
    "a": 0,
    "x": [
     "Correct. A wish may come. But somebody must look at what it costs and say yes or no.",
     "Then there is more money for wishes that nobody has looked at.",
     "It would be wrong again after the next email.",
     "Too strict. Some wishes are really important."
    ],
    "e": 1,
    "n": 1,
    "s": "Business users send requests for additional features directly to the developers. The project budget has grown by 30% without formal approval."
   },
   {
    "q": "Which of the following is the MOST appropriate role for the IS auditor?",
    "o": [
     "Advising on controls without making decisions",
     "Approving the controls before they are built",
     "Leading the user acceptance test",
     "Reviewing the system only after go-live"
    ],
    "a": 0,
    "x": [
     "Correct. This way he can help early and still judge freely later.",
     "Then he would later have to judge his own decision.",
     "This is the work of the project and the users. He would lose his neutral view.",
     "Then changes are expensive. And the committee wants him there from the start."
    ],
    "e": 1,
    "n": 1,
    "s": "The audit committee asks internal audit to take part in the replacement of a core banking system from the beginning."
   },
   {
    "q": "What does this mean?",
    "o": [
     "For each rupee spent, it gets work worth only 0.80",
     "For each rupee planned, it has spent only 0.80 so far",
     "It has done 80 percent of all the work of the project",
     "It will be finished in 80 percent of the planned time"
    ],
    "a": 0,
    "x": [
     "Correct. Below 1 means that the project is too expensive.",
     "This would be good news. But CPI looks at the work, too.",
     "This would be how far it is, not how it deals with money.",
     "Time has a number of its own: SPI."
    ],
    "n": 1,
    "s": "A number shows how well a project deals with its money. It is called CPI. 1 means: exactly as planned. This project has a CPI of 0.8."
   },
   {
    "q": "What is this called?",
    "o": [
     "Fast tracking",
     "Crashing",
     "Timeboxing",
     "Scope creep"
    ],
    "a": 0,
    "x": [
     "Correct. You save time. But if the first task goes wrong, the second one was for nothing.",
     "Here you put in more people or money.",
     "Here the time is fixed, and you leave something out.",
     "Here the project grows without anybody agreeing to it."
    ],
    "n": 1,
    "s": "A project is late. Two tasks were planned one after the other. Now they are to be done at the same time."
   },
   {
    "q": "How many days is this?",
    "o": [
     "7 days",
     "8 days",
     "6 days",
     "9 days"
    ],
    "a": 0,
    "x": [
     "Correct. 4 + 24 + 14 = 42. And 42 divided by 6 is 7.",
     "This is the simple average of 4, 6 and 14. PERT gives the normal case more weight.",
     "This is only the normal case. PERT also counts the good and the bad one.",
     "This is the middle between 4 and 14. The normal case is missing."
    ],
    "n": 1,
    "s": "How long will a task take? If all goes well, 4 days. Normally 6. If all goes badly, 14. PERT says: good + 4 times normal + bad, and then divide by 6."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "The old ones have to teach the new ones, and it takes even longer",
     "The new ones cost so much money that nothing is left for the tests",
     "The new ones work so quickly that nobody can check their programs any more",
     "The new ones know other ways of working and would like to change the plan"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever explains can't write programs in that time.",
     "This may be a problem too. But the first thing you notice is that you lose time.",
     "In the first month it's rather the other way round.",
     "This can happen. But first of all, somebody has to show them everything."
    ],
    "n": 1,
    "s": "A project for a new program is late. One month before the end, the project manager wants to double the team."
   },
   {
    "q": "What does portfolio management do?",
    "o": [
     "It chooses among all projects those that bring the company most",
     "It leads several projects that belong together to one goal",
     "It leads one project so that it is finished in time",
     "It gives all projects the same forms and the same rules"
    ],
    "a": 0,
    "x": [
     "Correct. It looks at everything together: what do we start, what do we stop?",
     "This is program management.",
     "This is project management.",
     "This is done by the project management office."
    ],
    "n": 1
   },
   {
    "q": "What is the GREATEST danger?",
    "o": [
     "Nobody from the business answers for the project",
     "Nobody writes the reports for the management any more",
     "Nobody helps the team with difficult technical questions",
     "Nobody looks whether the team keeps to the time plan"
    ],
    "a": 0,
    "x": [
     "Correct. The project goes on, but nobody says any more what it's for.",
     "The project manager does this. He is still there.",
     "This was never the sponsor's job.",
     "This is also the project manager's job."
    ],
    "n": 1,
    "s": "In the middle of a project, the sponsor leaves the company. For three months, nobody takes his place."
   },
   {
    "q": "Which sign shows scope creep MOST clearly?",
    "o": [
     "New parts keep being added, and nobody has approved them",
     "New parts are added after the sponsor has looked at the costs",
     "Single tasks take longer than it was planned",
     "Single people leave the team and are replaced"
    ],
    "a": 0,
    "x": [
     "Correct. The project grows in secret, a little each week.",
     "This is a proper change. It is allowed.",
     "Then the project is late, but not larger.",
     "This is a problem with people, not with the size."
    ],
    "n": 1
   },
   {
    "q": "Which question is MOST important?",
    "o": [
     "\"Is it still worth it?\"",
     "\"Are we still on time?\"",
     "\"Have we spent less than planned?\"",
     "\"Has the team done good work?\""
    ],
    "a": 0,
    "x": [
     "Correct. If the reason is gone, even a well-run project should stop.",
     "Important. But being on time doesn't help if nobody needs the result.",
     "Good to know. It doesn't say whether the rest is worth it.",
     "Perhaps. But thanks for the past is no reason to go on."
    ],
    "n": 1,
    "s": "A project has reached the end of a stage. The bosses sit together and decide whether it should go on."
   },
   {
    "q": "What shows BEST that a project is well led?",
    "o": [
     "The sponsor takes part, and every change goes a fixed way",
     "The project manager has a lot of experience and works hard",
     "The reports have been green from the first day until now",
     "The team is so good that it needs no meetings with the bosses"
    ],
    "a": 0,
    "x": [
     "Correct. Somebody answers for it, and nothing gets in secretly.",
     "This helps. But one good person doesn't replace good rules.",
     "This can also mean that nobody dares to say the truth.",
     "Then the bosses learn too late when something goes wrong."
    ],
    "n": 1
   },
   {
    "q": "Which of the following should the project steering committee do FIRST?",
    "o": [
     "Reassess whether the business case is still valid",
     "Approve additional funds to protect the investment made so far",
     "Terminate the project to avoid further losses",
     "Replace the project manager with a more experienced one"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps yes, perhaps no. Only then do you decide about more money or a stop.",
     "The money that is gone does not come back. Ask whether the rest is worth it.",
     "Perhaps it is nearly finished and still brings a lot.",
     "Perhaps he is not the reason at all."
    ],
    "e": 1,
    "n": 1,
    "s": "A project is significantly late and over budget."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Nobody who is neutral looks at what he does",
     "Nobody can do the work of three people in one day",
     "Nobody takes his place when he is on holiday",
     "Nobody knows in which of his three jobs he is speaking"
    ],
    "a": 0,
    "x": [
     "Correct. He gives himself the job, does it, and praises himself for it.",
     "Perhaps he manages it. The problem would still be there.",
     "A problem too, but a smaller one.",
     "This is confusing. What is worse is that no one checks him."
    ],
    "n": 1,
    "s": "One man leads a project. He is also the sponsor. And at the end he signs that the users are happy with the result."
   },
   {
    "q": "What should worry him MOST?",
    "o": [
     "New wishes are built in, and nobody has to say yes to them",
     "New wishes are collected, and decided on only once a month",
     "New wishes come mostly from one single department",
     "New wishes are refused more often than they are accepted"
    ],
    "a": 0,
    "x": [
     "Correct. This way time and money run out of control. This is called scope creep.",
     "A bit slow, but orderly.",
     "Perhaps it is the one that needs the system most.",
     "Somebody is watching the costs. This is rather a good sign."
    ],
    "n": 1,
    "s": "An auditor looks at a project that is still running."
   },
   {
    "q": "What is this good for MOST of all?",
    "o": [
     "You see early whether time or money is running away",
     "You see at the end how good the project manager was",
     "You see at the start how long the project will take",
     "You see at any time which mistakes are in the program"
    ],
    "a": 0,
    "x": [
     "Correct. While you can still do something about it.",
     "It's not a school report. It should help on the way.",
     "For this there are other tools, for example PERT.",
     "For this you need tests."
    ],
    "n": 1,
    "s": "Earned value analysis compares three things: what was planned, what is done, and what it has cost."
   },
   {
    "q": "What is a work breakdown structure (WBS) good for?",
    "o": [
     "It cuts a large project into small, clear pieces",
     "It shows on a line with dates when each piece is done",
     "It shows which pieces must not be late at all",
     "It shows what each piece could bring the company"
    ],
    "a": 0,
    "x": [
     "Correct. Only then can you say who does what and how long it takes.",
     "This is a Gantt chart.",
     "This is the critical path.",
     "This stands in the business case."
    ],
    "n": 1
   },
   {
    "q": "What is this called?",
    "o": [
     "Function point analysis",
     "Earned value analysis",
     "Critical path method",
     "Work breakdown structure"
    ],
    "a": 0,
    "x": [
     "Correct. Size by what it does, not by how many lines it has.",
     "It shows whether a running project is on time and in budget.",
     "It shows which tasks must not be late.",
     "It cuts the work into pieces. It doesn't count what the program can do."
    ],
    "n": 1,
    "s": "You want to know how large a program will be before anybody has written it. You count what it will be able to do for its users."
   },
   {
    "q": "What does \"scope creep\" mean?",
    "o": [
     "A project grows bit by bit without anybody approving it",
     "A project gets slower bit by bit because tasks take longer",
     "A project is made smaller so that it is ready in time",
     "A project is started before all its goals are clear"
    ],
    "a": 0,
    "x": [
     "Correct. Each wish is small. All together they are a new project.",
     "This is about time. \"Scope\" is about what belongs to the project.",
     "This is done openly and on purpose. It can be a good solution.",
     "A bad start. But \"creep\" means that it grows secretly later."
    ],
    "n": 1
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Measure progress by completed and accepted deliverables",
     "Measure progress by the number of hours worked by the team",
     "Increase the budget to cover the expected shortfall",
     "Reduce the scope so that the budget is sufficient"
    ],
    "a": 0,
    "x": [
     "Correct. \"About half\" is a feeling. An accepted part is a fact.",
     "Many hours can also be spent on something that does not work.",
     "First you need to know how far the project really is.",
     "A step for later, when the real numbers are known."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A project has used 60% of its budget. The team reports that it is \"about half done\", but no deliverable has been formally accepted."
   },
   {
    "q": "Which of the following is the MOST important reason for this?",
    "o": [
     "They can judge whether the project still meets business needs",
     "They can release employees for the testing of the system",
     "They can explain the new system to their departments",
     "They can verify the technical quality of the design"
    ],
    "a": 0,
    "x": [
     "Correct. IT sees whether it runs. They see whether it helps.",
     "Useful, but for this a phone call would be enough.",
     "A good second effect. It is not why they sit there.",
     "This is the job of the experts in IT."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "The steering committee of an IT project includes managers from the sales and warehouse departments."
   },
   {
    "q": "Which of the following requests from the team should concern the auditor MOST?",
    "o": [
     "To decide which controls will be built into the application",
     "To comment on the risks identified in the project plan",
     "To review the test plan and point out what is missing",
     "To attend the weekly meetings of the project team"
    ],
    "a": 0,
    "x": [
     "Correct. Then he would later have to judge his own decision.",
     "This is advice, and it is allowed.",
     "This is just what he is there for.",
     "Listening is no problem."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor has been assigned to a development project as an independent reviewer."
   },
   {
    "q": "Which of the following is the MOST likely effect?",
    "o": [
     "The project is delayed even further",
     "The project is completed on the original date",
     "The project is completed late, but at a lower cost",
     "The project is completed late, but with fewer defects"
    ],
    "a": 0,
    "x": [
     "Correct. The new ones have to learn first, and the old ones have to teach them.",
     "More hands would help with simple work. Here everybody has to understand the program first.",
     "Six more people cost more, not less.",
     "People who are new and in a hurry make more mistakes."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A project is behind schedule. The project manager adds six new developers in the final month."
   },
   {
    "q": "Which of the following is the MOST likely completion date of the project?",
    "o": [
     "30 June",
     "2 July",
     "3 July",
     "5 July"
    ],
    "a": 0,
    "x": [
     "Correct. The delay is smaller than the slack.",
     "Slack minus delay makes two days. But these two are still left over, they are not added.",
     "This would be right if the task had no slack.",
     "Slack is free time. It is not added to the end."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A project is planned to end on 30 June. A task with five days of slack is delayed by three days."
   }
  ],
  "deep": [
   [
    "Earned value analysis with numbers",
    [
     "Three figures drive earned value: **planned value (PV)**, the budgeted cost of work scheduled to date; **earned value (EV)**, the budgeted cost of work actually completed; and **actual cost (AC)**, what was really spent.",
     "|Measure|Formula|Meaning\n|Schedule variance|SV = EV − PV|Negative means behind schedule\n|Cost variance|CV = EV − AC|Negative means over budget\n|Schedule performance index|SPI = EV / PV|Below 1 means behind schedule\n|Cost performance index|CPI = EV / AC|Below 1 means over budget",
     "Example: a project with a total budget of 1,000,000 planned to finish 50% by now (PV 500,000). Work done is 40% (EV 400,000) and actual spend is 600,000. SV = −100,000 (behind), CV = −200,000 (over budget), CPI = 0.67: every 1 spent earns 0.67 of value. A status of 'green' would be misleading."
    ]
   ],
   [
    "Critical path in practice",
    [
     "Build a network of tasks with durations and dependencies. The **critical path** is the longest path through the network; its tasks have zero slack. Shortening the project means shortening critical tasks, by **crashing** (adding resources, at extra cost) or **fast tracking** (overlapping tasks, adding risk). Adding people to a late software project can make it later, because of ramp-up and communication overhead. **PERT** estimates each task as (optimistic + 4 × most likely + pessimistic) / 6. **Timebox management** fixes the time and adjusts scope, as in agile sprints."
    ]
   ],
   [
    "Project governance controls the auditor checks",
    [
     "- An approved **project charter** naming sponsor, objectives, scope, budget and authority.\n- Stage gates with go or no-go decisions based on the business case.\n- A steering committee that meets, decides and records decisions.\n- Formal change control for scope, schedule and budget.\n- Risk and issue logs with owners and actions.\n- Honest status reporting, ideally with earned value or other objective measures.\n- Quality assurance over deliverables (requirements, designs, test results).\n- Benefits tracking plans.",
     "The auditor's involvement can be at stage gates, through continuous project assurance, or as a post-implementation review. Early involvement is cheapest but must stay advisory."
    ]
   ],
   [
    "Program and portfolio management",
    [
     "A **program** groups related projects to deliver a shared outcome (for example a digital lending program with app, credit scoring and core banking changes). A **portfolio** is all of the organisation's projects and programs, managed to maximise value within resources and risk appetite. Portfolio management prioritises, starts, pauses and stops initiatives based on strategic value, risk and capacity, usually through the steering committee."
    ]
   ]
  ],
  "walk": [
   {
    "s": "A project's planned value to date is 800,000. Earned value is 600,000 and actual cost is 900,000.",
    "q": "What does this indicate?",
    "o": [
     "Ahead of schedule and under budget",
     "Behind schedule and under budget",
     "Behind schedule and over budget",
     "Ahead of schedule and over budget"
    ],
    "a": 2,
    "steps": [
     "Schedule variance: EV − PV = 600,000 − 800,000 = −200,000, so the project is behind schedule.",
     "Cost variance: EV − AC = 600,000 − 900,000 = −300,000, so it is over budget.",
     "Both negative: behind schedule and over budget, option C.",
     "An auditor would ask whether the business case is still valid and whether the steering committee knows."
    ],
    "why": [
     "Both variances are negative.",
     "Cost variance is negative, so it is over budget.",
     "",
     "Schedule variance is negative, so it is behind."
    ],
    "rule": "SV = EV − PV and CV = EV − AC; negative is bad for both."
   }
  ],
  "case": {
   "title": "The loan system replacement",
   "text": [
    "Duskmere's 18-month Loanfern replacement is in month 10. Status reports are green. The auditor finds: no earned value tracking; 47 scope changes approved by the project manager by email; the steering committee has not met for four months; the sponsor (Lucas) has delegated all decisions to IT; user acceptance testing has been shortened from 8 weeks to 2 to hold the go-live date; the risk log was last updated in month 3."
   ],
   "tasks": [
    "List the governance weaknesses.",
    "What should the auditor report, and to whom?"
   ],
   "answer": [
    "Weaknesses: no objective progress measurement; scope changes approved by the wrong person without impact assessment; inactive steering committee; absent sponsor; compressed testing increases go-live risk; stale risk log; status reporting likely misleading.",
    "Report promptly to the sponsor, the steering committee and, given the significance, the audit committee: the project's true status is unknown and go-live risk is high. Recommend re-baselining with earned value, restoring steering committee decisions on scope, re-validating the business case, and restoring adequate UAT or formally accepting the risk at the right level."
   ]
  }
 },
 {
  "id": "d3b",
  "d": "d3",
  "n": "3.2",
  "title": "Is this project worth it?",
  "why": "The business case is the yardstick for every later decision. Questions ask what to review first and when to stop a project.",
  "story": "Duskmere approved a new loan system based on one number: the licence price. Adam asks where implementation, training, support and upgrade costs went. Nobody had added them.",
  "body": [
   [
    "The business case",
    [
     "A **business case** explains why an investment is worth making: the problem or opportunity, options considered (including doing nothing), costs, benefits, risks and how success will be measured. The sponsor or governance body approves it. It is reviewed at each major milestone; if it is no longer valid, the project should be changed or stopped."
    ]
   ],
   [
    "Feasibility",
    [
     "A **feasibility study** checks whether a solution can work: **technical** (can our technology do it?), **economic** (do benefits outweigh costs?), **operational** (will people and processes use it?), **legal** (laws and contracts), and **schedule** (can it be done in time?)."
    ]
   ],
   [
    "Money measures",
    [
     "- **Total cost of ownership (TCO)**: all costs over the system's life, not just the price tag.\n- **Return on investment (ROI)**: benefit compared with cost.\n- **Net present value (NPV)**: future cash flows discounted to today's money, minus the investment; positive is good.\n- **Payback period**: how long until benefits repay the cost.",
     "Non-financial benefits (compliance, customer satisfaction) count, but should be made measurable with a baseline and target."
    ]
   ],
   [
    "Build or buy, and requirements",
    [
     "The **build vs buy** decision compares custom development with packaged or cloud software. Buying a package and then customising most of it can combine the disadvantages of both. **Requirements** must be clear, testable and approved by the business before design. **Benefits realisation** tracks after go-live whether promised benefits arrived."
    ]
   ]
  ],
  "terms": [
   [
    "Business case",
    "Justification of an investment through options, costs, benefits and risks."
   ],
   [
    "Feasibility study",
    "Analysis of technical, economic, operational, legal and schedule practicality."
   ],
   [
    "Total cost of ownership",
    "All costs of a system over its life (TCO)."
   ],
   [
    "Net present value",
    "Future cash flows in today's money minus the investment (NPV)."
   ],
   [
    "Payback period",
    "Time taken for benefits to repay the investment."
   ],
   [
    "Build vs buy",
    "Choosing between custom development and acquiring a package or cloud service."
   ],
   [
    "Benefits realisation",
    "Tracking whether promised benefits are actually achieved."
   ]
  ],
  "tests": [
   "Check the business case is approved and includes full life-cycle costs.",
   "Check it is revisited at milestones and after significant changes.",
   "After go-live, check benefits are measured against the baseline."
  ],
  "traps": [
   "When reviewing a proposed project, check FIRST that an approved business case shows it supports business objectives.",
   "A project continues only while its business case remains valid."
  ],
  "recap": [
   "TCO::all life costs, not just purchase price",
   "Feasibility dimensions::technical, economic, operational, legal, schedule",
   "Business case invalid::change or stop the project"
  ],
  "order": [
   [
    "Order these early project steps",
    [
     "Identify the business need",
     "Prepare the business case and feasibility study",
     "Get approval from the sponsor or governance body",
     "Define detailed requirements"
    ],
    "Need, then justification, then approval, then detail. Spending on detailed requirements before approval wastes effort."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The total cost of ownership has not been considered",
     "The offers of other suppliers have not been compared",
     "The licence cost may increase after the first year",
     "The payment dates have not been agreed with the supplier"
    ],
    "a": 0,
    "x": [
     "Correct. Training, repairs, new versions, people: often this is much more than the price.",
     "This may cost some money. But even the best offer is only a part of all the costs.",
     "This is only one of many later costs that are missing here.",
     "This can still be settled in the contract."
    ],
    "e": 1,
    "n": 1,
    "s": "The business case for a new loan system has been approved. It lists only the licence cost of the supplier."
   },
   {
    "q": "What should he look for FIRST?",
    "o": [
     "A paper that says why it is worth the money",
     "A plan that says on which day each task will be finished, and by whom",
     "A list of all the dangers that could stop the project",
     "A contract with the firm that will write the new program"
    ],
    "a": 0,
    "x": [
     "Correct. Without a good reason, everything else is unimportant. This is the business case.",
     "This comes when it's clear that the project makes sense.",
     "A good project has one. But first comes the question: why at all?",
     "You sign this only when the project has been approved."
    ],
    "n": 1,
    "s": "A company would like to start a new IT project. An auditor looks at it."
   },
   {
    "q": "What is the BEST thing to do?",
    "o": [
     "Work it out again, and let the sponsor decide with the new numbers",
     "Go on as planned, because half of the money has been spent already",
     "Stop the project, because it no longer brings what was promised",
     "Look for new advantages, so that the old numbers are right again"
    ],
    "a": 0,
    "x": [
     "Correct. The old yes was given for other numbers.",
     "Spent money is gone. Only what is still to come counts.",
     "Perhaps half is still enough. First do the sums.",
     "This would be making it look nicer than it is."
    ],
    "n": 1,
    "s": "A project is half finished. Now there is a new law, and the project will bring only half of what was promised."
   },
   {
    "q": "Which of the following should the IS auditor point out as the GREATEST concern?",
    "o": [
     "The benefits of buying a standard package are lost",
     "The supplier's staff may not know the bank's processes",
     "The HR department has not documented the old processes",
     "The bank may need more licences than it has planned"
    ],
    "a": 0,
    "x": [
     "Correct. You pay twice, and every new version means trouble again.",
     "They can learn them. The many changes stay a burden for years.",
     "This should be done. But it is not the main trouble with 70% of changes.",
     "This costs a little more. The changes cost far more."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank buys a standard software package for its HR department. It plans to customise about 70% of the functions."
   },
   {
    "q": "Which of the following is the BEST way to verify this benefit later?",
    "o": [
     "Define a baseline and a measurable target",
     "Describe the expected improvement in more detail",
     "Ask the project manager for a final assessment",
     "Collect complaints from customers after go-live"
    ],
    "a": 0,
    "x": [
     "Correct. For example: \"Today people wait 8 minutes. The goal is 3.\"",
     "More words are still words. You can't measure them.",
     "He will hardly say that his own project was a failure.",
     "Without a number from before, you don't know whether there are fewer now."
    ],
    "e": 1,
    "n": 1,
    "s": "The business case of a project promises \"better customer service\"."
   },
   {
    "q": "100 rupees today are worth more than 100 rupees in five years. Which way of calculating takes this into account?",
    "o": [
     "Net present value (NPV)",
     "Payback period",
     "Simple return on investment (ROI)",
     "Total cost of ownership (TCO)"
    ],
    "a": 0,
    "x": [
     "Correct. It works out what later money is worth today.",
     "It only counts the years until the money is back.",
     "It compares what comes in with what goes out, no matter when.",
     "It adds up all the costs. It says nothing about what the money brings."
    ],
    "n": 1
   },
   {
    "q": "What is this table good for?",
    "o": [
     "No wish gets lost on the way to the last test",
     "No wish costs more than what was agreed at the beginning",
     "No wish is added after the plan has been signed",
     "No wish of one user is against the wish of another"
    ],
    "a": 0,
    "x": [
     "Correct. This is called a requirements traceability matrix.",
     "This table doesn't show any prices.",
     "For this you need a fixed way for changes.",
     "You find this out when you talk to them, not in this table."
    ],
    "n": 1,
    "s": "A large table shows for each wish of the users: where it is in the plan, where in the program, and which test belongs to it."
   },
   {
    "q": "What kind of requirement is this?",
    "o": [
     "A non-functional one: HOW WELL it does it",
     "A functional one: WHAT it does",
     "A legal one: what a LAW demands",
     "A control one: what must be CHECKED by somebody"
    ],
    "a": 0,
    "x": [
     "Correct. Speed, safety, how long it runs: all this belongs here.",
     "This would be: \"It works out the interest.\"",
     "There is no law about these two seconds.",
     "This would be: \"A second person must say yes.\""
    ],
    "n": 1,
    "s": "Somebody writes down what a new system should be like: \"The answer must be there within two seconds.\""
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "The points can be set so that a certain firm wins the contest",
     "The points can't be added up, because the offers are too different",
     "The firms would have sent lower prices if they had known the points",
     "The buyers have more work, because they have to read everything twice"
    ],
    "a": 0,
    "x": [
     "Correct. If the rules are made afterwards, the winner can be chosen beforehand.",
     "You can always compare them. The question is: is it fair?",
     "Perhaps. But the unfair choice weighs more.",
     "Work is not the danger here."
    ],
    "n": 1,
    "s": "Four firms want to sell a system to a company. Only when their offers are on the table do the buyers write down what they will give points for."
   },
   {
    "q": "When is it MOST appropriate to review the business case again?",
    "o": [
     "At key milestones and after significant changes",
     "At the end, when all costs and benefits are known",
     "Every month, together with the project status report",
     "Whenever the project exceeds its approved budget"
    ],
    "a": 0,
    "x": [
     "Correct. A good reason from January can be gone in June.",
     "Then you can only be glad or sad about it. You can't steer any more.",
     "Too often. In a month, the reasons hardly change.",
     "Money is only one reason. The benefit can disappear too."
    ],
    "e": 1,
    "n": 1,
    "s": "A large IT project will run for two years. Its business case was approved at the start."
   },
   {
    "q": "What should the buyers think about MOST?",
    "o": [
     "What happens to the program if the firm closes down",
     "What the program can do better than the second-best one",
     "What discount they can get now, because the firm needs the money",
     "What other customers say about how quickly the firm answers"
    ],
    "a": 0,
    "x": [
     "Correct. The best program is no use if nobody looks after it in a year.",
     "They know this already. It is why it is in first place.",
     "Then the firm would be even closer to the end.",
     "Good to know. But a firm that has closed down doesn't answer at all."
    ],
    "n": 1,
    "s": "The best program comes from a small firm that hardly has any money left."
   },
   {
    "q": "What is this called?",
    "o": [
     "Sensitivity analysis",
     "Gap analysis",
     "Feasibility study",
     "Benchmarking"
    ],
    "a": 0,
    "x": [
     "Correct. You turn one number and look how the result changes.",
     "You compare today with the goal.",
     "You look whether it can work at all.",
     "You compare yourself with others."
    ],
    "n": 1,
    "s": "A business case says: \"We will win 1,000 new customers.\" Somebody works out what happens if only 700 come."
   },
   {
    "q": "What is this good for?",
    "o": [
     "You see whether it works before you buy all of it",
     "You see how much money it will cost over all the years",
     "You see whether the firm that makes it is healthy",
     "You can use it at once, and save yourself the tests"
    ],
    "a": 0,
    "x": [
     "Correct. Better to find out with a small part than with the whole.",
     "For this you have to calculate. A trial doesn't show it.",
     "For this you look at the firm's numbers.",
     "A trial is only a trial. The real tests come later."
    ],
    "n": 1,
    "s": "Before a company buys an expensive system, it tries it out on a small scale. This is called a proof of concept."
   },
   {
    "q": "What does this mean for the company?",
    "o": [
     "It costs more, and buying hardly has an advantage any more",
     "It costs more, but it is safer, because the program fits better",
     "It costs the same, because the changes are part of the price",
     "It costs less than building, because the basis is there already"
    ],
    "a": 0,
    "x": [
     "Correct. With each new version, all the changes must be made again.",
     "The more is changed, the more new mistakes can get in.",
     "Changes are nearly always paid for extra.",
     "With so many changes this is often no longer true."
    ],
    "n": 1,
    "s": "A company has chosen a ready-made program. Now the wishes for changes come, and in the end it would be a quite different program."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "The new system does not do what the people there need",
     "The new system looks so different that the people have to learn it",
     "The new system is ready later, because the old one was so large",
     "The new system costs more, because the old one must run longer"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps they have been annoyed about the old one for years.",
     "They have to learn every new system.",
     "How large the old one was doesn't decide this.",
     "This can happen. But a system that doesn't help is worse."
    ],
    "n": 1,
    "s": "IT has written down what the new system for the warehouse should do. To do this, it looked at the old system. It didn't ask the people in the warehouse."
   },
   {
    "q": "What is a feasibility study MAINLY good for?",
    "o": [
     "To decide whether it is worth going on with an idea",
     "To decide which people will work on the project",
     "To describe exactly what each screen will look like",
     "To prove at the end that the project was a success"
    ],
    "a": 0,
    "x": [
     "Correct. Can it work, may we do it, can we pay for it?",
     "This comes when it's clear that there will be a project.",
     "This is done in the design.",
     "This is a look back. The feasibility study looks ahead."
    ],
    "n": 1
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Nobody knows whether the money was well spent",
     "Nobody knows whether the shop is still running safely",
     "Nobody has compared the shop with the shops of others",
     "Nobody has planned a newer shop for the coming year"
    ],
    "a": 0,
    "x": [
     "Correct. And the next project will be promised in just the same way.",
     "This is important, but another question. Here it's about the promise.",
     "This would be benchmarking. The first question is whether the own promise was kept.",
     "Before that, one should know what this one has brought."
    ],
    "n": 1,
    "s": "\"With the new web shop we will sell 30 percent more.\" It was built. A year has gone by. Nobody has looked at the numbers."
   },
   {
    "q": "Which of the following is the MOST important factor in this decision?",
    "o": [
     "How well each option meets the business requirements",
     "How much each option costs in the first year",
     "How quickly each option can be put into operation",
     "How familiar the IT staff are with each option"
    ],
    "a": 0,
    "x": [
     "Correct. First the need, then money, time and all the rest.",
     "A cheap program that does not help is money thrown away.",
     "Quickly finished, but the wrong thing: that helps nobody.",
     "People can learn. The program has to fit the business."
    ],
    "e": 1,
    "n": 1,
    "s": "A company has to decide whether to build or buy an application."
   },
   {
    "q": "Which of the following is the BEST advice from the IS auditor?",
    "o": [
     "Prepare a written business case before the project starts",
     "Obtain the CEO's approval in writing before the start",
     "Start the project and prepare the business case in parallel",
     "Submit the project to the board for a second approval"
    ],
    "a": 0,
    "x": [
     "Correct. In a year nobody remembers what was promised. Then you need something to compare with.",
     "Then you have a yes on paper. But you still don't know what the project should bring.",
     "Then the money is already flowing before anybody has done the sums.",
     "The board would ask the same question: what does it cost, and what does it bring?"
    ],
    "e": 1,
    "n": 1,
    "s": "A project sponsor wants to start without a business case, because the CEO has already agreed to the project."
   },
   {
    "q": "What does the net present value (NPV) tell you?",
    "o": [
     "Whether the later money is worth more than the cost today",
     "Whether the later money will come in earlier than it was planned",
     "After how many years the 500,000 will be back",
     "How much the system will cost over all the years"
    ],
    "a": 0,
    "x": [
     "Correct. Above zero means: it's worth it.",
     "NPV works with the plan. It doesn't check it.",
     "This is the payback period.",
     "This is the total cost of ownership."
    ],
    "n": 1,
    "s": "A project costs 500,000 today. Over the next years it will bring in money."
   },
   {
    "q": "What does the payback period tell you?",
    "o": [
     "After 3 years you have your money back",
     "After 3 years the machine must be replaced",
     "In 3 years you will have won 60,000",
     "Each year you win 3 percent"
    ],
    "a": 0,
    "x": [
     "Correct. 60,000 divided by 20,000.",
     "How long it lasts is another question.",
     "After 3 years you are just at zero. Only then do you win.",
     "This number doesn't come from this calculation."
    ],
    "n": 1,
    "s": "A machine costs 60,000. It saves 20,000 a year."
   },
   {
    "q": "Who should say: \"Yes, that's just what we need\"?",
    "o": [
     "The people from the bookkeeping who will work with it",
     "The programmers who will write it",
     "The auditors, because they know the rules best",
     "The sponsor's assistant, because he has written it all down"
    ],
    "a": 0,
    "x": [
     "Correct. Only they know whether something is missing.",
     "They can say whether it can be built. Not whether it is needed.",
     "They can point out missing checks. The need is not theirs.",
     "Whoever writes it down doesn't have to know whether it's right."
    ],
    "n": 1,
    "s": "It has been written down what a new system for the bookkeeping should do."
   },
   {
    "q": "What does a company compare in a \"build vs buy\" decision?",
    "o": [
     "A program made just for it and a ready-made one",
     "A program that it buys and one that it rents by the month",
     "A new program and the old one that it already has",
     "A program from a large firm and one from a small one"
    ],
    "a": 0,
    "x": [
     "Correct. One fits like a made-to-measure suit, the other is there tomorrow.",
     "These are both ways of getting something ready-made.",
     "This is the question whether a change is needed at all.",
     "Then \"buy\" has already been decided."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the MOST likely effect?",
    "o": [
     "The payback period will be longer than stated",
     "The payback period will be shorter than stated",
     "The payback period will not change, as staff are paid anyway",
     "The project will turn out not to be technically feasible"
    ],
    "a": 0,
    "x": [
     "Correct. Work of your own people costs money too, even if no bill comes.",
     "Costs were forgotten. So it takes longer, not less.",
     "During these weeks they can't do their other work. This is a cost.",
     "The forgotten cost is about money, not about technology."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A business case shows a payback period of two years. It does not include the time that employees need to clean up the old data."
   },
   {
    "q": "Which of the following should be the PRIMARY basis for the selection?",
    "o": [
     "Fit with the documented business requirements",
     "Total cost of ownership over five years",
     "Number of functions offered by the package",
     "Market position of the supplier"
    ],
    "a": 0,
    "x": [
     "Correct. That's why the needs are written down before you look at the programs.",
     "Very important, but only among those programs that fit.",
     "Many functions that nobody needs only make it difficult.",
     "A big name is no proof that the program fits."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Three software packages have been shortlisted."
   },
   {
    "q": "Which of the following is the BEST action for the project sponsor?",
    "o": [
     "Re-evaluate the business case before continuing",
     "Complete the project before the regulation takes effect",
     "Reduce the scope of testing in order to lower the costs",
     "Continue as planned, since half of the budget is spent"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps change it, perhaps stop it. But with open eyes.",
     "Quickly finished, but the benefit is still gone.",
     "This saves a little and brings new dangers.",
     "That money is gone either way. Only the rest counts."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Halfway through a project, a new regulation removes most of the expected benefits."
   },
   {
    "q": "Which of the following measures is BEST for comparing them?",
    "o": [
     "Net present value",
     "Payback period",
     "Total cost of ownership",
     "Simple return on investment"
    ],
    "a": 0,
    "x": [
     "Correct. It turns both into today's money. Then you can compare them.",
     "It shows when the money is back. It does not see what comes after that.",
     "It counts only costs, not what comes in.",
     "It does not care whether the money comes in one year or in ten."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Two projects require the same investment. Project A returns more in total, but later. Project B returns less, but sooner."
   }
  ],
  "deep": [
   [
    "Financial evaluation worked through",
    [
     "Suppose a system costs 500,000 up front and saves 200,000 a year for 4 years.",
     "- **Payback period**: 500,000 / 200,000 = 2.5 years.\n- **Simple ROI** over 4 years: (800,000 − 500,000) / 500,000 = 60%.\n- **NPV** at a 10% discount rate: 200,000 × (0.909 + 0.826 + 0.751 + 0.683) − 500,000 = 200,000 × 3.169 − 500,000 = about 133,800. Positive, so the project adds value at that rate.\n- **Internal rate of return (IRR)**: the discount rate at which NPV equals zero; compare it with the organisation's required rate.",
     "Payback ignores the time value of money and benefits after payback; NPV accounts for both. Business cases should also include risks, sensitivity (what if benefits are 30% lower?) and non-financial benefits."
    ]
   ],
   [
    "Requirements done well",
    [
     "Requirements types: **functional** (what the system does: calculate interest), **non-functional** (how well: response time, availability, security, scalability), **regulatory** and **control requirements** (audit trails, segregation, validation). Good requirements are clear, complete, consistent, testable, traceable and approved by the business owner. A **requirements traceability matrix** links each requirement to design, build and test cases, so nothing is lost and every test has a purpose.",
     "Requirements are gathered through interviews, workshops, observation, prototypes and document review. Late changes are controlled through change management."
    ]
   ],
   [
    "Acquiring software: the selection process",
    [
     "1. Define requirements and evaluation criteria with weights.\n2. Issue a **request for information (RFI)** to scan the market, then a **request for proposal (RFP)** to shortlisted vendors.\n3. Evaluate proposals against criteria: functional fit, security and controls, vendor viability, support, total cost of ownership, references, contract terms.\n4. Demonstrations, proof of concept or pilots.\n5. Due diligence on the chosen vendor.\n6. Contract with service levels, escrow if needed, acceptance criteria, licence terms and exit.",
     "The auditor checks that the process was objective (criteria set before proposals were opened, scoring documented, conflicts declared) and that control and security requirements were included."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Two options for a new payment system: Option X costs 400,000 and saves 150,000 a year for 3 years. Option Y costs 600,000 and saves 250,000 a year for 3 years. Management's only criterion so far is 'fastest payback'.",
    "q": "What is the BEST advice from the IS auditor?",
    "o": [
     "Choose X because its payback is faster",
     "Choose Y because its savings are larger",
     "Compare the options using NPV and qualitative factors such as fit and risk, not payback alone",
     "Postpone the decision until both are cheaper"
    ],
    "a": 2,
    "steps": [
     "Payback: X = 400 / 150 = 2.67 years; Y = 600 / 250 = 2.4 years. Y actually pays back faster, so A is wrong even on its own terms.",
     "Larger savings (B) alone ignore cost and timing.",
     "Payback ignores the time value of money and benefits after payback. NPV, risk and requirements fit give a fuller picture.",
     "C is the sound decision method; D avoids the decision."
    ],
    "why": [
     "Y pays back faster (2.4 vs 2.67 years), and payback alone is incomplete.",
     "Savings without cost and timing is incomplete.",
     "",
     "Delay without reason is not analysis."
    ],
    "rule": "Judge investments on NPV and fit, risk and requirements, not one simple measure."
   }
  ],
  "case": {
   "title": "Choosing a core banking vendor",
   "text": [
    "Duskmere's selection team opened vendor proposals and then wrote the scoring criteria. The winning vendor's regional manager is the brother-in-law of the IT director, who sat on the panel and did not declare it. Security and audit trail requirements were not in the RFP. The contract has no escrow and no acceptance criteria."
   ],
   "tasks": [
    "What is wrong with this selection?",
    "What should the auditor recommend?"
   ],
   "answer": [
    "Criteria set after seeing proposals (bias risk); undeclared conflict of interest; missing security and control requirements; contract lacks escrow and acceptance criteria.",
    "Report the conflict to senior management and the audit committee; consider re-running evaluation with criteria fixed in advance and the conflicted member removed; add security and audit requirements; negotiate acceptance criteria and escrow (or confirm vendor viability); improve the procurement policy to require declarations and pre-set criteria."
   ]
  }
 },
 {
  "id": "d3c",
  "d": "d3",
  "n": "3.3",
  "title": "Ways to build a system",
  "why": "You must know when waterfall, agile, prototyping and DevOps fit, and that controls apply in every method.",
  "story": "Duskmere's mobile team works in two-week sprints. They tell Adam they need no documentation or code review because 'working software is what matters'. Adam disagrees, politely.",
  "body": [
   [
    "The SDLC",
    [
     "The **system development life cycle (SDLC)** typically runs: feasibility, requirements, design, development, testing, implementation and post-implementation review. Each phase produces approved outputs (a phase gate). Defects found early are far cheaper to fix than defects found in production."
    ]
   ],
   [
    "Waterfall and its relatives",
    [
     "**Waterfall** completes each phase before the next. It suits stable, well-understood requirements and heavily regulated systems, but changes late are costly. The **V-model** links each development phase to a matching test phase. The **spiral model** repeats cycles with a strong focus on risk analysis."
    ]
   ],
   [
    "Agile and iterative methods",
    [
     "**Agile** methods such as **Scrum** deliver working software in short **sprints**. The **product owner** (a business person) prioritises the **product backlog** and accepts completed work; the team meets daily. Agile suits changing requirements. Documentation is lighter, not absent, and controls such as code review, testing and approval are built into each sprint.",
     "**Prototyping** builds an early model so users can clarify needs; the risk is that a prototype goes into production without proper controls. **Rapid application development (RAD)** combines prototypes, tools and user involvement for speed."
    ]
   ],
   [
    "DevOps",
    [
     "**DevOps** joins development and operations with automation: **continuous integration** (code merged and tested automatically) and **continuous delivery or deployment**. Segregation of duties is then enforced by pipeline controls: peer review, automated tests, required approvals and full logging, so no one can push unreviewed code to production."
    ]
   ],
   [
    "Other considerations",
    [
     "**Reverse engineering** (analysing a product to learn how it works) can breach licence terms. **Object-oriented** and **component-based** development reuse code. **Software escrow** protects a buyer if a vendor fails, by holding the source code with a third party."
    ]
   ]
  ],
  "terms": [
   [
    "SDLC",
    "System development life cycle: feasibility through post-implementation review."
   ],
   [
    "Waterfall",
    "Sequential development where each phase is completed and approved before the next."
   ],
   [
    "Agile",
    "Iterative development delivering working software in short cycles."
   ],
   [
    "Sprint",
    "A short fixed time box in which an agile team delivers working increments."
   ],
   [
    "Product owner",
    "Business representative who prioritises the backlog and accepts work."
   ],
   [
    "Prototyping",
    "Building an early model so users can clarify requirements."
   ],
   [
    "DevOps",
    "Combining development and operations with automation for continuous delivery."
   ],
   [
    "Continuous integration",
    "Automatically merging and testing code changes frequently."
   ],
   [
    "Software escrow",
    "Source code held by a third party, released to the buyer if the vendor fails."
   ]
  ],
  "tests": [
   "In agile teams, check a product owner accepts work and that review and testing happen every sprint.",
   "In DevOps, review pipeline controls: who can approve, bypass or change the pipeline itself.",
   "Check prototypes go through normal controls before production."
  ],
  "traps": [
   "Agile never means no controls or no documentation.",
   "The earlier a defect is found, the cheaper it is to fix.",
   "Escrow protects against vendor failure, not against bugs."
  ],
  "recap": [
   "Waterfall fits::stable, well-understood requirements",
   "Agile controls::built into each sprint, with business acceptance by the product owner",
   "DevOps SoD::enforced by pipeline approvals, reviews and logs"
  ],
  "order": [
   [
    "Put the classic SDLC phases in order",
    [
     "Feasibility",
     "Requirements",
     "Design",
     "Development",
     "Testing",
     "Implementation"
    ],
    "Each phase builds on the approved output of the one before."
   ]
  ],
  "qs": [
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Mistakes stay in, and later nobody knows how it works",
     "Mistakes are found, but nobody knows who has made them",
     "The team needs more time than a team that works in the old way",
     "The team decides by itself what is built first"
    ],
    "a": 0,
    "x": [
     "Correct. Agile means writing down less. It doesn't mean writing down nothing.",
     "It isn't important who made a mistake. It's important that it is found.",
     "It will probably be even quicker at first. The bill comes later.",
     "This would be a question for the product owner. Here it's about checks."
    ],
    "n": 1,
    "s": "A team works in an agile way. It says: \"We don't need to look over each other's work, and we don't write anything down. What counts is that it runs.\""
   },
   {
    "q": "Which way of building fits BEST?",
    "o": [
     "Waterfall",
     "Agile",
     "Prototyping",
     "Spiral"
    ],
    "a": 0,
    "x": [
     "Correct. If you know from the beginning what is needed, you can go one step after the other.",
     "This is good when the wishes change all the time.",
     "This is good when people don't know yet what they want.",
     "This is good for something very large and new, with many dangers."
    ],
    "n": 1,
    "s": "A law says exactly what a system must do. Nothing will change about this."
   },
   {
    "q": "Which of the following is the BEST control to recommend?",
    "o": [
     "Mandatory peer review and approval, enforced by the pipeline",
     "A log of all deployments that is reviewed once a year",
     "A return to one planned release each month",
     "A written commitment by developers to test their changes"
    ],
    "a": 0,
    "x": [
     "Correct. This way it stays quick, and still four eyes have looked at it.",
     "A bad change could work there for months before anybody looks.",
     "Fewer releases, but still nobody looks at what is in them.",
     "A promise. The machine still lets everything through."
    ],
    "e": 1,
    "n": 1,
    "s": "In a DevOps pipeline, every developer can deploy changes directly to production without a review."
   },
   {
    "q": "Which of the following provides the BEST protection?",
    "o": [
     "A software escrow agreement",
     "A maintenance contract for ten years",
     "A penalty clause for service interruptions",
     "A daily backup of the installed software"
    ],
    "a": 0,
    "x": [
     "Correct. A neutral person keeps the source code and hands it to the bank in such a case.",
     "A firm that no longer exists keeps no contract.",
     "A firm that has no money can't pay a penalty.",
     "The program runs on. But without the source code, nobody can repair it."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank uses critical lending software from a small supplier. It is concerned that the supplier may go out of business."
   },
   {
    "q": "Who says what comes first?",
    "o": [
     "The product owner",
     "The scrum master",
     "The programmers",
     "The tester"
    ],
    "a": 0,
    "x": [
     "Correct. He comes from the business and knows what is needed most.",
     "He helps the team and clears away what is in its way.",
     "They say how much they can do. Not what is most important.",
     "He says whether something works."
    ],
    "n": 1,
    "s": "In an agile team, there is a long list of what is still to be built."
   },
   {
    "q": "What does this agreement give the auditor?",
    "o": [
     "He knows what each part must fulfil, and can check it",
     "He knows when the whole program will be ready",
     "He knows that there are no more mistakes in the program",
     "He knows who in the team has built which part"
    ],
    "a": 0,
    "x": [
     "Correct. This is called the \"definition of done\".",
     "This depends on how many parts are still missing.",
     "No list can promise this.",
     "This is in other records."
    ],
    "n": 1,
    "s": "An agile team has agreed: \"A part is done only when somebody has looked at it, all tests have gone well and safety has been checked.\""
   },
   {
    "q": "What is this called?",
    "o": [
     "SAST (static test)",
     "DAST (dynamic test)",
     "Penetration test",
     "User acceptance test"
    ],
    "a": 0,
    "x": [
     "Correct. Static means: standing still. The tool only reads.",
     "Here the program is running, and the tool attacks it from outside.",
     "Here people try to break in, like real attackers.",
     "Here the users look whether the program does what they need."
    ],
    "n": 1,
    "s": "A tool reads the text of a program and looks for weak points. The program is not started for this."
   },
   {
    "q": "What is this danger called?",
    "o": [
     "Model drift",
     "Bias in the data",
     "Scope creep",
     "Technical debt"
    ],
    "a": 0,
    "x": [
     "Correct. The model stays, the world moves on. So it gets worse and worse without anybody noticing.",
     "This is there from the beginning: the data it learned from was one-sided.",
     "Here a project grows without anybody approving it.",
     "These are short cuts that you have to pay for later."
    ],
    "n": 1,
    "s": "A computer has learned from old data who pays back a loan. The world changes, but the computer still judges as it did three years ago."
   },
   {
    "q": "What is the MAIN danger in the long run?",
    "o": [
     "Later nobody can repair or change it safely",
     "Later nobody can say how much it has cost",
     "Later the users don't know what it is good for",
     "Later the team works more slowly in all its projects"
    ],
    "a": 0,
    "x": [
     "Correct. The people who built it leave, and their knowledge goes with them.",
     "This is in the books, not in the description of the program.",
     "They see that every day.",
     "It's rather the other way round: it gets used to the short cut."
    ],
    "n": 1,
    "s": "A program had to be ready quickly. So the team wrote nothing down about how it is built."
   },
   {
    "q": "Whose job is it to clear this out of the way?",
    "o": [
     "The scrum master's",
     "The product owner's",
     "The sponsor's",
     "The tester's"
    ],
    "a": 0,
    "x": [
     "Correct. He takes care that the team can work. He is a helper, not a boss.",
     "He decides what is built, and in which order.",
     "He gets involved only when something large goes wrong.",
     "He looks for mistakes in the program."
    ],
    "n": 1,
    "s": "An agile team is stuck because another department doesn't send the data."
   },
   {
    "q": "What is the MAIN concern?",
    "o": [
     "A hole can be open for months before anybody finds it",
     "A firm from outside doesn't know the program well enough",
     "A check once a year costs more than many small ones",
     "A new version every two weeks is too much for the users"
    ],
    "a": 0,
    "x": [
     "Correct. 25 times something new, and only one look. The check must keep pace.",
     "It often sees more just because of that.",
     "This doesn't have to be true. The danger is the long time in between.",
     "With small changes it is often even easier for them."
    ],
    "n": 1,
    "s": "A team brings out something new every two weeks. Once a year, a firm from outside looks whether everything is safe."
   },
   {
    "q": "What protects BEST against this?",
    "o": [
     "A tool that knows all the parts and reports their holes",
     "A rule that the company uses only parts that cost money",
     "A strong firewall in front of the computer with the program",
     "A test of all parts on the day when the program starts"
    ],
    "a": 0,
    "x": [
     "Correct. You must first know what is in there. Then you must act quickly.",
     "Expensive parts have holes too.",
     "It helps a little. But the hole is still there.",
     "Good, but new holes are found every week."
    ],
    "n": 1,
    "s": "Nearly every program uses finished parts that strangers have written. Sometimes such a part has a hole."
   },
   {
    "q": "What must be finished and signed before that?",
    "o": [
     "The list of what the system must be able to do",
     "The plan for how the system will be tested",
     "The book that explains the system to the users",
     "The contract with the firm that will keep it running"
    ],
    "a": 0,
    "x": [
     "Correct. If you don't know what is needed, you can't draw it.",
     "It's good to think of it early. But without the wishes there's nothing to test.",
     "This comes near the end.",
     "This is needed later."
    ],
    "n": 1,
    "s": "A project works by the waterfall model. Tomorrow the team wants to begin drawing the system."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "First test it, and make it safe, like every other program",
     "Use it at once, because the users already like it",
     "Throw it away, because a model may never become a real program",
     "Use it for a year, and then look whether there were problems"
    ],
    "a": 0,
    "x": [
     "Correct. A model shows how something could look. It has no locks and no safety net.",
     "They like how it looks. Nobody has looked at what is under it.",
     "It may. But then it has to go the normal way.",
     "This is a test with real data and real damage."
    ],
    "n": 1,
    "s": "An employee has quickly put together a small model of a program. Everybody likes it. \"Let's use it from tomorrow on!\" say the bosses."
   },
   {
    "q": "Which of the following is the BEST way to maintain segregation of duties?",
    "o": [
     "An approval by a second person, enforced by the pipeline",
     "An agreement within the team to review each other's work",
     "An automatic email to all team members after each deployment",
     "An additional manager who supervises the team"
    ],
    "a": 0,
    "x": [
     "Correct. The rule is built in, and nobody can forget it.",
     "On a busy day, such an agreement is quickly forgotten.",
     "Then the change is already running, and nobody reads the hundredth email.",
     "One more boss does not stop a single change."
    ],
    "e": 1,
    "n": 1,
    "s": "A DevOps team both develops an application and deploys it to production."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "Much will have to be done again, because it doesn't fit the wishes",
     "Much will be finished so early that nobody is there to test it",
     "Much will be drawn so exactly that the programmers have no freedom",
     "Much will be forgotten, because the team doesn't write it down"
    ],
    "a": 0,
    "x": [
     "Correct. Saved one week, lost two months.",
     "It's rather too late than too early.",
     "This is not a question of the order.",
     "It does write it down. But perhaps the wrong things."
    ],
    "n": 1,
    "s": "The users have not yet said yes to the list of their wishes. To save time, the team begins to draw the system."
   },
   {
    "q": "Which of the following should concern the auditor MOST?",
    "o": [
     "No one from the business accepts the completed work",
     "No detailed plan exists for the entire next year",
     "No detailed status reports are written for management",
     "No final description of the product exists at this stage"
    ],
    "a": 0,
    "x": [
     "Correct. Then the team builds quickly, but perhaps the wrong thing. The product owner is missing.",
     "This is normal. Agile teams plan in small steps.",
     "The team shows finished parts instead of papers.",
     "In an agile project, the picture grows on the way."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor reviews a project that follows an agile approach."
   },
   {
    "q": "What is the PRIMARY advantage of having a fixed way for building programs (SDLC)?",
    "o": [
     "You get what was needed, and you notice early what goes wrong",
     "You get the program more quickly than without such a way",
     "You get a program that has no more mistakes in it",
     "You get by without testing, because each step has been signed"
    ],
    "a": 0,
    "x": [
     "Correct. Each step has a check at the end.",
     "Not always. Checks take time.",
     "Nobody can promise this. There are fewer.",
     "A signature doesn't replace a test."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The company may violate the terms of the licence",
     "The company may copy functions that are already outdated",
     "The company may introduce errors into its own software",
     "The company may spend more time than on its own development"
    ],
    "a": 0,
    "x": [
     "Correct. Nearly every maker forbids this in the contract. It can end in court.",
     "A pity about the work, but nobody goes to court for this.",
     "Tests can find them.",
     "This costs money. A lost case in court costs much more."
    ],
    "e": 1,
    "n": 1,
    "s": "A company disassembles a competitor's licensed software in order to copy its functions."
   },
   {
    "q": "When should an auditor come in?",
    "o": [
     "At the beginning, to give advice on the checks",
     "At the end, when the system can be looked at as a whole",
     "In the middle, when the first parts are ready",
     "One year after the start, when there is some experience"
    ],
    "a": 0,
    "x": [
     "Correct. A check that is planned in costs little. Adding one later costs a lot.",
     "Then every hole that he finds is expensive.",
     "By then the most important things have been decided.",
     "This is good as well, but as a second visit, not as the first."
    ],
    "n": 1,
    "s": "A company is having a new system built."
   },
   {
    "q": "What should the auditor look at FIRST?",
    "o": [
     "Whether the important checks are still there in the new way",
     "Whether the team has already become quicker than before",
     "Whether all team members have a certificate for agile work",
     "Whether the old papers are still being filled in as they used to be"
    ],
    "a": 0,
    "x": [
     "Correct. They may look different. But they must not disappear.",
     "This interests the bosses. For the auditor, safety comes first.",
     "Knowledge helps. But a paper is no check.",
     "New way, new papers. What matters is what they are good for."
    ],
    "n": 1,
    "s": "A team has always worked by the waterfall model. From now on it wants to be agile."
   },
   {
    "q": "In which of the following situations is the waterfall model MOST appropriate?",
    "o": [
     "The requirements are clear and unlikely to change",
     "The requirements will be refined with the users in short cycles",
     "The requirements are unclear and must be explored with a model",
     "The requirements involve high risks that must be reassessed often"
    ],
    "a": 0,
    "x": [
     "Correct. Then one step after the other is a calm and safe way.",
     "This is the agile way.",
     "Here you would build a quick model first (prototyping).",
     "For this there is the spiral model, going round and round."
    ],
    "e": 1,
    "n": 1,
    "s": "A project manager has to choose a development method for a new project."
   },
   {
    "q": "What is this good for MAINLY?",
    "o": [
     "The users see something, and can say what they really need",
     "The users can already begin their real work with it",
     "The team can save itself the tests later",
     "The team can show the bosses how quick it is"
    ],
    "a": 0,
    "x": [
     "Correct. Many people only know what they want when they see what they don't want.",
     "This is just the mistake that is often made.",
     "A model doesn't replace a test.",
     "This is not what it is for."
    ],
    "n": 1,
    "s": "Before the real program is built, the team shows the users a simple model of it."
   },
   {
    "q": "What does DevOps want to do about it?",
    "o": [
     "Both work as one team, and machines take over a lot of the work",
     "Both work apart, and a third team passes things on between them",
     "The team that builds is closed, and all programs are bought",
     "The team that builds decides alone, so that there are no quarrels"
    ],
    "a": 0,
    "x": [
     "Correct. This way something new comes out sooner and with fewer mistakes.",
     "Then there would be even more walls.",
     "This has nothing to do with DevOps.",
     "Then nobody would think of how it will run."
    ],
    "n": 1,
    "s": "In many companies there used to be two teams: one built programs, and the other one kept them running. They often had quarrels."
   },
   {
    "q": "What is typical of the spiral model?",
    "o": [
     "You go round and round, and look at the dangers each time",
     "You go one step after the other, and never go back",
     "You go through each step together with a test that fits it",
     "You go forward in pieces of two weeks, with a meeting each day"
    ],
    "a": 0,
    "x": [
     "Correct. With each round you know more. Good for large, new projects.",
     "This is the waterfall.",
     "This is the V-model.",
     "This is agile work (Scrum)."
    ],
    "n": 1
   },
   {
    "q": "Which of the following provides the BEST assurance?",
    "o": [
     "Security tests are part of the definition of done",
     "Security tests are planned shortly before the final release",
     "Security training was attended by all developers last year",
     "Security is named as a goal in the project plan"
    ],
    "a": 0,
    "x": [
     "Correct. Then no part is finished without them. Safety is built into every single step.",
     "Then it is late, and repairs are expensive.",
     "They know more now. It does not show what they do in this project.",
     "A nice sentence. Nobody has to do anything because of it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An agile team develops a payment system. An IS auditor wants to determine whether security is addressed throughout the project."
   },
   {
    "q": "Which of the following is the MOST important control?",
    "o": [
     "Reviewing and testing the generated code like any other code",
     "Marking the generated code so that its origin can be traced",
     "Limiting the use of the assistant to experienced developers",
     "Asking the assistant to check its own code for weaknesses"
    ],
    "a": 0,
    "x": [
     "Correct. It doesn't matter who wrote it. A mistake is a mistake.",
     "Useful later. It does not find any mistake.",
     "They notice more. But their work must be tested too.",
     "It may overlook the same thing twice."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Developers use an AI assistant to write parts of a payment application."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "Necessary controls may be missing in the final system",
     "Users may request further changes to the screens",
     "The developers may need additional tools and licences",
     "The project may be completed later than planned"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody thinks of them, because it already looks finished.",
     "This is what a prototype is there for.",
     "This costs a little money. It is no danger for the data.",
     "Annoying. A system without checks is worse."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Users like a prototype so much that management wants to turn it into the final system."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Include security tests in the definition of done",
     "Return to the waterfall model for the rest of the project",
     "Prepare one comprehensive security report at the end",
     "Assign the security tests to the internal audit team"
    ],
    "a": 0,
    "x": [
     "Correct. This way it can't be forgotten, and the proof comes by itself.",
     "The way of working is not the problem. Only one step is missing.",
     "Then all holes are found at once, and far too late.",
     "Then the auditors would later have to judge their own work."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An agile team develops a payment system. The IS auditor finds no evidence that security has been tested."
   }
  ],
  "deep": [
   [
    "Methodologies compared",
    [
     "|Method|Best when|Main control risk|Audit focus\n|Waterfall|Stable requirements, regulated systems|Late discovery of problems|Phase gate sign-offs, traceability\n|V-model|Strong verification needs|Same as waterfall|Each build phase matched to a test level\n|Spiral|Large, high-risk, novel systems|Complexity, cost|Risk analysis at each loop\n|Prototyping|Unclear user needs|Prototype pushed to production|Controls before production use\n|RAD|Speed, user involvement|Skipped documentation and controls|Minimum control set enforced\n|Agile (Scrum, Kanban)|Changing requirements|Controls dropped for speed|Definition of done, product owner acceptance, testing per sprint\n|DevOps, CI/CD|Frequent releases|Unauthorised deployments, pipeline tampering|Pipeline gates, segregation, logs, protected pipeline configuration"
    ]
   ],
   [
    "Agile roles and artefacts in detail",
    [
     "Scrum roles: **product owner** (business value and backlog priority), **scrum master** (removes obstacles, coaches the process), and the **development team**. Events: sprint planning, daily stand-up, sprint review (demonstrate to stakeholders) and sprint retrospective (improve the process). Artefacts: product backlog, sprint backlog, increment. A **definition of done** sets the quality bar each item must meet, for example code reviewed, tests passed, security checks passed, documentation updated. Including control and security criteria in the definition of done is how agile teams build in controls.",
     "**Kanban** visualises work on a board and limits work in progress rather than using fixed sprints. **Scaled** frameworks coordinate many agile teams."
    ]
   ],
   [
    "Secure development and DevSecOps",
    [
     "Security belongs in every phase: security requirements and threat modelling in design, secure coding standards, peer code review, **static application security testing (SAST)** on code, **dynamic testing (DAST)** on running applications, dependency (software composition) scanning for vulnerable libraries, secrets management (no passwords in code), and security sign-off criteria. In DevSecOps these checks are automated in the pipeline, and pipeline configuration itself is protected, version-controlled and changes to it are approved."
    ]
   ],
   [
    "Emerging topics: AI systems and low-code",
    [
     "Systems that use machine learning add new risks: biased or poor-quality training data, unexplainable decisions, model drift over time, and misuse. Controls include data governance for training data, model validation and approval, monitoring of model performance, human oversight for important decisions, and documentation. **Low-code and no-code** platforms let business users build applications quickly; they need governance similar to end-user computing: inventory, access control, testing and change control for anything critical."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Duskmere's agile teams deploy to production several times a week through an automated pipeline. Any developer can edit the pipeline configuration, including removing the automated test and approval steps, without review.",
    "q": "What is the GREATEST concern for the IS auditor?",
    "o": [
     "Releases are too frequent",
     "Pipeline controls can be bypassed by changing the pipeline itself, so deployment controls cannot be relied on",
     "Developers use automation",
     "Sprints are two weeks long"
    ],
    "a": 1,
    "steps": [
     "In DevOps, segregation of duties and approvals are enforced **by the pipeline**.",
     "If anyone can edit the pipeline to remove tests and approvals, the controls exist only until someone decides to remove them, and nothing records or prevents that.",
     "Frequency (A) and automation (C) are not weaknesses by themselves. Sprint length (D) is irrelevant.",
     "Recommend: protect pipeline configuration with access control, version control and approval for changes, and monitor for changes."
    ],
    "why": [
     "Frequent releases are normal with strong controls.",
     "",
     "Automation is a strength when protected.",
     "Irrelevant."
    ],
    "rule": "In DevOps, protect the pipeline: it is the control."
   }
  ],
  "case": {
   "title": "A prototype becomes a product",
   "text": [
    "Duskmere's credit team built a loan pricing tool on a low-code platform as a prototype. It was so useful that it now prices all new loans. It has no documented requirements, was never formally tested, any credit analyst can change its formulas, and it is not backed up. The original developer has moved to another bank."
   ],
   "tasks": [
    "What risks does this create?",
    "What should be done?"
   ],
   "answer": [
    "Risks: pricing errors with financial and regulatory impact; unauthorised or accidental formula changes; no recovery if lost; key-person loss; no audit trail.",
    "Treat it as a production system: inventory it as critical; document requirements and logic; test and validate formulas independently; restrict change rights and apply change control with logging; back it up; assign an owner; plan a properly governed rebuild if needed."
   ]
  }
 },
 {
  "id": "d3d",
  "d": "d3",
  "n": "3.4",
  "title": "Controls inside a program",
  "why": "Questions ask you to match a risk to the right input, processing or output control, and to design controls early.",
  "story": "A clerk keyed 300 hours of overtime for one week, and the payroll system paid it. Adam's recommendation fits on one line: a limit check on hours at the point of entry.",
  "body": [
   [
    "Design controls in, early",
    [
     "Controls should be identified during requirements and design, based on risks to the data's completeness, accuracy, validity and authorisation. Adding them after go-live costs more and works less well. The auditor can advise on control design at this stage."
    ]
   ],
   [
    "Input controls",
    [
     "Validate at the point of entry with **edit checks**:",
     "- **Range check**: value between limits (age 18 to 100).\n- **Limit check**: value not above a ceiling (overtime at most 40 hours).\n- **Validity check**: value exists in an allowed list (department code in the master table).\n- **Reasonableness check**: value sensible in context.\n- **Completeness check**: required fields filled.\n- **Check digit**: a calculated digit that catches typing and transposition errors in codes.\n- **Sequence check**: numbers follow in order without gaps or duplicates.\n- **Duplicate check**: the same transaction is not entered twice.",
     "**Batch controls** use record counts, financial totals and **hash totals** (a sum of a non-financial field such as account numbers) to detect lost or changed records."
    ]
   ],
   [
    "Processing and output controls",
    [
     "**Processing controls**: run-to-run totals between steps, recalculation, reconciliation, exception reports, and controls on file and table updates. **Output controls**: reports balanced to input totals, distributed only to authorised people, and confidential output securely stored and destroyed."
    ]
   ],
   [
    "The audit trail",
    [
     "An **audit trail** lets each transaction be traced from source to output and back, showing who did what and when. Overrides of edit checks should be authorised and logged; otherwise the control can be bypassed invisibly."
    ]
   ]
  ],
  "terms": [
   [
    "Edit check",
    "Automated test of data at entry, such as a range or validity check."
   ],
   [
    "Limit check",
    "Confirms a value does not exceed a set limit."
   ],
   [
    "Validity check",
    "Confirms a value exists in an allowed list or master table."
   ],
   [
    "Check digit",
    "Calculated digit added to a code to catch typing and transposition errors."
   ],
   [
    "Sequence check",
    "Confirms numbered items follow in order without gaps or duplicates."
   ],
   [
    "Hash total",
    "Sum of a non-financial field used to detect lost or altered records."
   ],
   [
    "Run-to-run totals",
    "Control totals compared between processing steps."
   ],
   [
    "Audit trail",
    "Record allowing a transaction to be traced from source to output and back."
   ]
  ],
  "tests": [
   "Reperform edit checks with test data in a test environment.",
   "Reconcile input totals with output totals.",
   "Review override logs for authorisation."
  ],
  "traps": [
   "Know checks by example: 'code must exist in the table' is validity; 'no gaps in numbers' is sequence.",
   "Most effective place to validate: at the point of entry."
  ],
  "recap": [
   "Check digit catches::typing and transposition errors in codes",
   "Hash total::a meaningless sum used to detect changes",
   "Validate where::at the point of entry"
  ],
  "order": [
   [
    "Order the path of a transaction through application controls",
    [
     "Source document authorised",
     "Input validated at entry",
     "Processing checked with run-to-run totals",
     "Output reconciled and distributed"
    ],
    "Controls follow the transaction: authorise, validate, process, then check and deliver output."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following controls would BEST have prevented this?",
    "o": [
     "A limit check on the hours at data entry",
     "A check digit on the employee number",
     "A completeness check on all input fields",
     "A monthly comparison of salaries with the budget"
    ],
    "a": 0,
    "x": [
     "Correct. \"More than 40 hours of overtime? No.\" It stops at the moment of typing.",
     "It was the right employee. Only the hours were wrong.",
     "All fields were filled in, just with a crazy number.",
     "It would show up there. But then the money is already gone."
    ],
    "e": 1,
    "n": 1,
    "s": "A payroll system accepted 300 hours of overtime for one employee in a single week. This caused a large overpayment."
   },
   {
    "q": "Which check notices this BEST?",
    "o": [
     "A check digit",
     "A range check",
     "A sequence check",
     "A limit check"
    ],
    "a": 0,
    "x": [
     "Correct. It is worked out from the other digits. If two are swapped, it no longer fits.",
     "Both numbers may lie in the allowed range.",
     "It looks at whole numbers in a row, not at the digits inside one number.",
     "It only notices numbers that are too high."
    ],
    "n": 1,
    "s": "Somebody types in the account number 4512. It should have been 4521."
   },
   {
    "q": "Which check shows this?",
    "o": [
     "You count before and afterwards, and compare",
     "The computer looks at each bill to see whether it is complete",
     "The computer looks whether a bill was typed in twice",
     "Somebody looks whether each amount can be right"
    ],
    "a": 0,
    "x": [
     "Correct. This is called a record count. Two are missing.",
     "The 118 are all complete. The two missing ones it can't see.",
     "Then there would be too many, not too few.",
     "All 118 may be right. Two are still missing."
    ],
    "n": 1,
    "s": "120 bills lie on the table. Somebody types them all in. The computer has only 118."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Everybody can get round the check, and it leaves no trace",
     "Everybody sees so many warnings that nobody reads them any more",
     "Everybody needs more time, because the window has to be closed",
     "Everybody can see how high a discount may be"
    ],
    "a": 0,
    "x": [
     "Correct. A lock that anybody can push open is not a lock.",
     "This happens. But even if people read them, nothing would stop them.",
     "A few seconds. This is not the danger.",
     "They may know this. They only shouldn't go over it without asking."
    ],
    "n": 1,
    "s": "The program warns: \"This discount is too high.\" But everybody can press \"Go on\", and nobody notices."
   },
   {
    "q": "How do you prove BEST that all of them were worked on?",
    "o": [
     "You compare how many went in with how many came out, and the sums",
     "You look at the records to see whether the program ran without a mistake",
     "You ask the operator whether anything unusual happened",
     "You take 25 payments and look whether they are right"
    ],
    "a": 0,
    "x": [
     "Correct. If both fit, nothing has got lost. This is called reconciliation.",
     "It can run without a mistake and still leave something out.",
     "He only knows what he has noticed.",
     "This shows whether these 25 are right. Not whether any are missing."
    ],
    "n": 1,
    "s": "In the morning, 5,000 payments went into the system."
   },
   {
    "q": "What is MOST important about this list?",
    "o": [
     "Somebody looks at it regularly, and puts the mistakes right",
     "Somebody deletes the old payments regularly, so that it stays short",
     "Somebody writes a report each month about how long the list is",
     "Somebody makes the check less strict, so that fewer payments land there"
    ],
    "a": 0,
    "x": [
     "Correct. Otherwise the money lies there for ever, and nobody misses it.",
     "Then the payments would be gone completely.",
     "The report alone doesn't move a single payment.",
     "Then wrong payments get through."
    ],
    "n": 1,
    "s": "If something is wrong with a payment, the system puts it on a waiting list."
   },
   {
    "q": "Which of the following is the BEST control to ensure this?",
    "o": [
     "A limit check on the calculated result",
     "A limit check on the data entered by the customer",
     "A check digit on the loan number",
     "A monthly review of a sample of the loans"
    ],
    "a": 0,
    "x": [
     "Correct. The computer also has to look at what it has worked out itself.",
     "The input can be fine, and the sum still goes wrong.",
     "It makes sure that it is the right loan. It does not look at the interest.",
     "By then, some customers have had the wrong interest for weeks."
    ],
    "e": 1,
    "n": 1,
    "s": "An application calculates the interest rate for each loan. A negative rate is not permitted."
   },
   {
    "q": "What is the GREATEST danger?",
    "o": [
     "One wrong number makes thousands of loans wrong, and nobody notices",
     "One email may get lost, and the change is made too late",
     "One person in IT has to do this work all alone",
     "One customer may find out how high the interest of another one is"
    ],
    "a": 0,
    "x": [
     "Correct. Such tables are called master data. One mistake there goes everywhere.",
     "Annoying. But the wrong number is worse than the late one.",
     "He can do it. What is missing is a second look.",
     "This table holds no customers' names."
    ],
    "n": 1,
    "s": "In one table there is the interest for all the loans of a bank. Whoever wants to change it writes an email to IT. Nobody looks at it again."
   },
   {
    "q": "What should the RECEIVING system do?",
    "o": [
     "Check what comes in, and compare the number with the sender",
     "Take over everything as it is, because the shop has checked it",
     "Send everything back once more, so that the shop can check it",
     "Wait until the warehouse people notice that something is missing"
    ],
    "a": 0,
    "x": [
     "Correct. Don't trust what comes through the door. Not even from your neighbour.",
     "Something can get lost or changed on the way.",
     "This would double the work and still be no check of its own.",
     "Then the customer has been waiting for his parcel for days."
    ],
    "n": 1,
    "s": "Each night, the shop's system sends all the orders to the warehouse's system."
   },
   {
    "q": "Which check stops it from being paid twice?",
    "o": [
     "The computer looks whether this bill number has come before",
     "The computer looks whether the amount is higher than allowed",
     "The computer looks whether this supplier is on the list",
     "The computer looks whether all the fields have been filled in"
    ],
    "a": 0,
    "x": [
     "Correct. This is called a duplicate check.",
     "The amount is quite normal, both times.",
     "He is, both times.",
     "They have, both times."
    ],
    "n": 1,
    "s": "The same bill comes twice, once by email and once by post."
   },
   {
    "q": "What does this MOST likely mean?",
    "o": [
     "He stays just below the limit on purpose, so that nobody looks",
     "He happens to have many customers with a product that costs 499",
     "He doesn't know that he may pay back more than 500 with a second yes",
     "He works more quickly than the others, so he has more cases"
    ],
    "a": 0,
    "x": [
     "Correct. A typical sign of cheating. Now one must look more closely.",
     "Possible. But one should check this before believing it.",
     "He knows the limit very well. He never goes over it.",
     "This would explain many cases. It doesn't explain always the same sum."
    ],
    "n": 1,
    "s": "Money back below 500 is paid by the system without asking. The auditor sees: the same employee has paid back 499 again and again."
   },
   {
    "q": "How do you make sure BEST that none gets lost on the way?",
    "o": [
     "Count after each program, and compare with the one before",
     "Count at the beginning, and trust the programs after that",
     "Check every payment exactly before it goes into the first program",
     "Print all payments after the last program"
    ],
    "a": 0,
    "x": [
     "Correct. If one is missing, you know at once where. These are run-to-run totals.",
     "Then you don't notice when something gets lost.",
     "Good for right payments. It doesn't help on the way.",
     "You would have paper. But nothing to compare it with."
    ],
    "n": 1,
    "s": "Payments go through five programs, one after the other."
   },
   {
    "q": "When is the BEST time to think about the checks in it?",
    "o": [
     "When you write down what it should do and how it will look",
     "When the programmers have finished the most important parts",
     "When the users test it for the first time",
     "When it has been running for some months and you see the mistakes"
    ],
    "a": 0,
    "x": [
     "Correct. On paper, a check costs a sentence.",
     "Then you have to open up what is already finished.",
     "By now each check is an expensive change.",
     "By then the mistakes have already cost money."
    ],
    "n": 1,
    "s": "A company is building a new program."
   },
   {
    "q": "At which of the following points is it BEST to validate the order data?",
    "o": [
     "When the customer enters the data",
     "When the orders are processed at night",
     "When the goods are prepared for shipping",
     "When the monthly exception report is reviewed"
    ],
    "a": 0,
    "x": [
     "Correct. He is still sitting there and can put it right himself.",
     "The customer is asleep. Somebody has to write to him tomorrow.",
     "Then the wrong order has already gone through half of the company.",
     "By then, the parcel arrived at the wrong door long ago."
    ],
    "e": 1,
    "n": 1,
    "s": "A company receives orders through its website."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Write the checks into the plan now, before it is built",
     "Build it first, and add the checks after the first tests",
     "Leave the checks to the programmers, because they know the program",
     "Train the users so well that they make no mistakes"
    ],
    "a": 0,
    "x": [
     "Correct. Now it costs an afternoon. Later it costs weeks.",
     "This is the expensive order.",
     "They know how to build it. Which checks are needed is for the business to say.",
     "Everybody makes mistakes. The computer should help them."
    ],
    "n": 1,
    "s": "There is a plan for a new loan system. It shows every screen and every report. It doesn't say a word about checks."
   },
   {
    "q": "How do you notice this BEST?",
    "o": [
     "You add up the sums before and after, and compare them",
     "You look whether the file has the right name",
     "You look whether the file is still in the right place",
     "You look whether each amount lies in the allowed range"
    ],
    "a": 0,
    "x": [
     "Correct. If they are not the same, somebody has been at the file.",
     "The name stays the same, even if the amounts change.",
     "It is. But is the same thing still in it?",
     "A changed amount can lie in the allowed range too."
    ],
    "n": 1,
    "s": "One program writes a file with payments. An hour later, another program reads it. In this hour, somebody could change something."
   },
   {
    "q": "Which of the following controls would be MOST effective?",
    "o": [
     "Automated validation of each field at entry",
     "A daily review of a sample of entries by a supervisor",
     "Annual training for all data entry staff",
     "A signature of the clerk on each batch"
    ],
    "a": 0,
    "x": [
     "Correct. The computer never gets tired, and it says so while there's still time to change it.",
     "He finds some of the mistakes, and only after they have happened.",
     "It helps for a while. Tired people still make mistakes.",
     "It tells you whose mistake it was, not that there is one."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor reviews a department in which many errors occur during data entry."
   },
   {
    "q": "Which of the following controls is MOST appropriate?",
    "o": [
     "Validity check",
     "Range check",
     "Sequence check",
     "Completeness check"
    ],
    "a": 0,
    "x": [
     "Correct. The computer looks on the list to see whether this code is there.",
     "It looks whether a number lies between two limits.",
     "It looks whether numbers follow one after the other.",
     "It looks whether the field has been filled in at all."
    ],
    "e": 1,
    "n": 1,
    "s": "An order system must accept only product codes that actually exist, such as \"SH-42\"."
   },
   {
    "q": "What is a hash total?",
    "o": [
     "The sum of numbers that nobody would normally add up",
     "The sum of all the amounts of money in a pile of bills",
     "The number of all the bills in a pile",
     "The secret text that comes out when a password is scrambled"
    ],
    "a": 0,
    "x": [
     "Correct. For example all the customer numbers. The sum means nothing, but it shows whether something is missing.",
     "This is a financial total. It means something.",
     "This is a record count.",
     "This is also called a hash. But not a hash TOTAL."
    ],
    "n": 1
   },
   {
    "q": "Which one belongs to \"when it comes out\"?",
    "o": [
     "Only certain managers get the list with the salaries",
     "The computer refuses more than 40 hours of overtime",
     "The sums are compared after each step",
     "Only certain people may type in the hours"
    ],
    "a": 0,
    "x": [
     "Correct. This is called an output control: the right paper to the right person.",
     "This is a check when something goes in.",
     "This is a check while it is being worked on.",
     "This is also about going in."
    ],
    "n": 1,
    "s": "There are checks when something goes in, while it is being worked on, and when it comes out."
   },
   {
    "q": "What does an audit trail in a program let you do?",
    "o": [
     "Follow one payment from the first click to the end",
     "Stop a payment before it goes out",
     "Work out whether a payment was worth it",
     "Bring back a payment that was deleted by mistake"
    ],
    "a": 0,
    "x": [
     "Correct. Who did what, and when. And also back again.",
     "A trail only shows. It stops nothing.",
     "This is a matter for the business, not for the records.",
     "For this you need a backup."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the BEST control?",
    "o": [
     "Daily reconciliation of the order counts in both systems",
     "Validation of all order fields when the order is entered",
     "Encryption of the data during transfer between the systems",
     "Confirmation by email to the customer after each order"
    ],
    "a": 0,
    "x": [
     "Correct. 1,000 on the website, 998 in the warehouse: now you look for the two.",
     "Then the orders are right. One can still get lost on the way.",
     "Nobody can read it on the way. But it can still get lost.",
     "It says that the website has the order, not that the warehouse has it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Orders are entered on a website and transferred to the warehouse system. No order may be lost."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Supervisor approval of each override, with a log",
     "A more visible warning that explains the risk",
     "The complete removal of the override function",
     "A reminder to sales staff of the credit policy"
    ],
    "a": 0,
    "x": [
     "Correct. Exceptions are allowed. But not alone, and not in secret.",
     "People get used to it in a week and click it away.",
     "Too strict. A good customer may sometimes need an exception.",
     "They know the rule already. Nobody notices when they break it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Sales staff can override the warning \"credit limit exceeded\" by pressing a key. The overrides are not recorded."
   },
   {
    "q": "Which of the following controls is BEST suited to detect this error?",
    "o": [
     "Check digit",
     "Hash total",
     "Limit check",
     "Record count"
    ],
    "a": 0,
    "x": [
     "Correct. The last digit is worked out from all the others. It gives away the mistake.",
     "It finds a wrong sum in a whole pile, not the mistake in a single number at entry.",
     "It looks whether a number is too large or too small.",
     "It counts how many there are. A wrong number still counts as one."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Clerks enter long account numbers. Sometimes two adjacent digits are swapped."
   },
   {
    "q": "Which of the following controls is MOST likely missing?",
    "o": [
     "A logical relationship check",
     "A validity check",
     "A completeness check",
     "A duplicate check"
    ],
    "a": 0,
    "x": [
     "Correct. Each date alone is all right. Only together they make no sense.",
     "It looks whether each date really exists. Both do.",
     "It looks whether both fields have been filled in. They have.",
     "It looks whether the same order has come twice."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An order system accepts a delivery date that is earlier than the order date."
   },
   {
    "q": "Which of the following is the BEST conclusion?",
    "o": [
     "A hash total does not detect every type of error",
     "A hash total is reliable only for small batches",
     "The hash total was calculated incorrectly",
     "The hash total proves that no data was changed"
    ],
    "a": 0,
    "x": [
     "Correct. If two things only change places, the sum stays the same.",
     "The size does not matter. Swapping is never seen.",
     "The sum is right. It just looks at something else.",
     "The amounts were swapped, so this can't be true."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "The hash total of the account numbers in a batch matches before and after processing. Nevertheless, the amounts of two customers were swapped."
   }
  ],
  "deep": [
   [
    "Control design by risk",
    [
     "|Risk|Preventive control|Detective control\n|Unauthorised transaction|Authorisation limits, role-based access, dual approval|Exception reports, review of overrides\n|Incomplete input|Completeness checks, batch totals, sequence checks|Reconciliation of counts and totals\n|Inaccurate input|Validity, range, check digits, drop-down lists|Edit reports, reasonableness reviews\n|Duplicate processing|Duplicate checks, unique transaction IDs|Duplicate analytics\n|Processing errors|Programmed calculations tested, run-to-run controls|Recalculation, reconciliations\n|Output to wrong person|Distribution controls, access to reports|Review of distribution logs\n|Lost audit trail|Logging by design|Log review, reconstruction tests"
    ]
   ],
   [
    "Input, processing and output in depth",
    [
     "**Input authorisation**: online access controls, approvals for sensitive data (bank account changes), supervisory review. **Data validation** at field, record and file level. **Error handling**: rejected items logged, corrected and resubmitted, with a suspense file monitored so errors are not lost.",
     "**Processing**: run-to-run totals, **limit and reasonableness checks** on calculated values (an interest rate cannot be negative), **file and table update controls** (master file changes logged and reviewed), and **automated reconciliation** between subsystems.",
     "**Output**: report balancing, distribution lists, logging of who received sensitive output, retention and secure destruction. For automated interfaces, the receiving system validates input from the sending system."
    ]
   ],
   [
    "Master data and standing data",
    [
     "Master data (customer accounts, vendor bank details, interest rate tables, user roles) affects many transactions, so changes to it are high risk. Controls: restricted access, approval of changes by someone other than the requester, logging, and periodic review of change reports, especially for vendor bank account changes, a favourite fraud target."
    ]
   ]
  ],
  "walk": [
   {
    "s": "A fraudster calls Duskmere's accounts payable team pretending to be a supplier and asks for the supplier's bank account to be changed. The clerk updates the vendor master file directly.",
    "q": "Which control would BEST prevent this?",
    "o": [
     "A monthly review of all payments",
     "Encrypting the vendor master file",
     "Independent verification of bank detail changes with the supplier using known contact details, and approval by someone other than the clerk",
     "Training clerks on Excel"
    ],
    "a": 2,
    "steps": [
     "The risk is an unauthorised change to master data that redirects payments.",
     "The best control works **before** payment: independent call-back verification using contact details already on file, plus a second person approving the change.",
     "A detects too late. B protects confidentiality but does not stop an authorised clerk making a bad change. D is unrelated.",
     "C combines verification and segregation, the standard control for bank detail changes."
    ],
    "why": [
     "Detective and too late.",
     "Does not stop an authorised but fraudulent change.",
     "",
     "Irrelevant."
    ],
    "rule": "Master data changes need independent verification and approval before they take effect."
   }
  ],
  "case": {
   "title": "Designing controls for a new mobile loan app",
   "text": [
    "Duskmere's new app lets customers apply for loans up to 50,000. Applications flow by API into Loanfern, which auto-approves loans under 10,000 using a credit score from the CreditScore Engine. Approved funds are paid into the customer's account."
   ],
   "tasks": [
    "List key input, processing and output controls you would expect.",
    "Which controls protect the interface between the app and Loanfern?"
   ],
   "answer": [
    "Input: identity verification, mandatory fields, range and validity checks (amount 1,000 to 50,000), duplicate application checks, consent capture. Processing: tested auto-approval rules with limits, logging of decisions, exception handling for failed scoring, approval workflow above 10,000, controls over changes to scoring rules. Output: payment only to verified accounts in the applicant's name, reconciliation of approved loans to payments, customer notification, audit trail.",
    "Interface: authenticated and encrypted API calls, message validation by Loanfern, unique IDs to prevent duplicates, counts and reconciliation between app submissions and Loanfern records, error queues monitored, and alerting on interface failure."
   ]
  }
 },
 {
  "id": "d3e",
  "d": "d3",
  "n": "3.5",
  "title": "Testing, versions and going live",
  "why": "Who tests what, who signs, which data may be used, and how a new version goes out: here a good project is saved or lost.",
  "story": "To save time, the test team copied the full production customer database, with names and ID numbers, into the test environment where 40 contractors have access. Adam's finding writes itself.",
  "body": [
   [
    "Levels of testing",
    [
     "- **Unit testing**: each component on its own.\n- **Integration testing**: components working together through their interfaces.\n- **System testing**: the whole system against specifications, including performance, **stress** (extreme load), security and recovery tests.\n- **User acceptance testing (UAT)**: users test against business requirements; the business owner signs off.",
     "Also: **regression testing** (re-running tests after a change to confirm nothing broke), **white box** (testing internal logic) and **black box** (testing inputs and outputs only), **pilot** (limited rollout) and **parallel** (old and new systems on the same data)."
    ]
   ],
   [
    "Readiness and test data",
    [
     "Before go-live, check **system readiness**: tests passed, open defects assessed, users trained, support ready, rollback plan in place, sign-offs obtained. Testing happens in a separate **test environment**. Production personal data should not be used for testing unless it is masked or anonymised and the use is approved; synthetic data is often better."
    ]
   ],
   [
    "Configuration management",
    [
     "**Configuration management** identifies and records **configuration items** (hardware, software, settings, documents), their versions and relationships in a **configuration management database (CMDB)**, and controls changes to approved **baselines**. You cannot control what you cannot identify."
    ]
   ],
   [
    "Release management",
    [
     "**Release management** plans, approves, builds, tests and deploys releases. Good practice: **version control** of code, a controlled library of approved builds, migration to production by someone other than the developer (or an automated pipeline with approval gates), deployment and **back-out (rollback) plans**, and post-release checks."
    ]
   ]
  ],
  "terms": [
   [
    "Unit testing",
    "Testing individual components on their own."
   ],
   [
    "Integration testing",
    "Testing that components work together through their interfaces."
   ],
   [
    "User acceptance testing",
    "Business testing against requirements, signed off by the business owner (UAT)."
   ],
   [
    "Regression testing",
    "Re-running tests after a change to confirm existing functions still work."
   ],
   [
    "Stress testing",
    "Testing behaviour under extreme load."
   ],
   [
    "Data masking",
    "Replacing real identifying values with realistic fake ones."
   ],
   [
    "Configuration item",
    "Any component under configuration control, such as software, hardware or settings."
   ],
   [
    "Release management",
    "Planning, approving, building, testing and deploying releases."
   ],
   [
    "Back-out plan",
    "Planned way to return to the previous version if a release fails."
   ]
  ],
  "tests": [
   "Check UAT evidence: test scripts, results and business sign-off.",
   "Check test data is masked or synthetic.",
   "Trace a production release back to approval, testing and the controlled library."
  ],
  "traps": [
   "UAT's PRIMARY purpose: confirm the system meets business requirements; the business signs off.",
   "Copying unmasked production data to test is a confidentiality risk."
  ],
  "recap": [
   "Order of testing::unit, integration, system, user acceptance",
   "After any change::regression testing",
   "Production release::approved, tested, versioned build with a back-out plan, moved by someone other than the developer"
  ],
  "order": [
   [
    "Order the test levels from smallest to largest",
    [
     "Unit testing",
     "Integration testing",
     "System testing",
     "User acceptance testing"
    ],
    "Testing grows from single components to the whole system, ending with business acceptance."
   ]
  ],
  "qs": [
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Real customers can be seen in a badly protected place",
     "Real customers bring so much data that the tests become slow",
     "Real customers may get emails from the test by mistake",
     "Real customers may no longer have the addresses that were copied"
    ],
    "a": 0,
    "x": [
     "Correct. A test system often has fewer locks. For the data, this makes no difference: it is still real.",
     "You could take fewer. But the danger for the people is worse.",
     "This has really happened, and it's embarrassing. That 40 strangers can read all the data is worse.",
     "The data is a little old. This doesn't matter for a test."
    ],
    "n": 1,
    "s": "To test a new program, a bank has copied the data of all its customers, with their real names. 40 people from outside are working in this test system."
   },
   {
    "q": "Who should sign at the end that it is good?",
    "o": [
     "The department that will work with it",
     "The programmers who have written it",
     "The project manager who wants to be finished",
     "The auditor who went along with the project"
    ],
    "a": 0,
    "x": [
     "Correct. Only it knows whether this is what it needs.",
     "They would be giving themselves a mark.",
     "He is in a hurry. This makes him a bad judge.",
     "He would no longer be neutral."
    ],
    "n": 1,
    "s": "The users have tested a new program."
   },
   {
    "q": "Which test is MOST important before the new version comes out?",
    "o": [
     "Regression test: does everything around it still work?",
     "Stress test: does it still run with a million customers?",
     "Beta test: do some real customers like it?",
     "Usability test: do people find their way around?"
    ],
    "a": 0,
    "x": [
     "Correct. Small changes like to break something that nobody was thinking of.",
     "Important for a new system. This change has nothing to do with it.",
     "There is nothing here to like. It has to be right.",
     "The screens have stayed the same."
    ],
    "n": 1,
    "s": "Somebody has changed a tiny thing in the part that works out the interest."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "Something gets into the real system that nobody has tested or approved",
     "Something is copied twice, because two people do it at once",
     "Something is missing in the test system that is already in the real one",
     "Something takes longer, because the programmers do work that isn't theirs"
    ],
    "a": 0,
    "x": [
     "Correct. One wrong file, and thousands of customers notice it.",
     "Possible, but this would be the smaller damage.",
     "This happens too. But the first question is what it does in the real one.",
     "They do it because it is quicker. That's just the temptation."
    ],
    "n": 1,
    "s": "The programmers can get at the real system. Sometimes they copy a new file there directly."
   },
   {
    "q": "What is this good for above all?",
    "o": [
     "It knows what it has, and notices when something is changed",
     "It knows what everything has cost, and what it's still worth",
     "It knows which mistakes the users have reported this month",
     "It knows which program will be needed next year"
    ],
    "a": 0,
    "x": [
     "Correct. You can only look after what you know. This is called configuration management.",
     "For this there is a list in the bookkeeping.",
     "This is in the records of the help desk (incidents).",
     "This stands in the plan for IT."
    ],
    "n": 1,
    "s": "A company writes down exactly which program runs on which computer, in which version and with which settings."
   },
   {
    "q": "What is such a sentence called?",
    "o": [
     "Exit criteria",
     "Entry criteria",
     "Test data",
     "Test coverage"
    ],
    "a": 0,
    "x": [
     "Correct. It says when you may stop.",
     "They say when you may begin.",
     "This is what you test with.",
     "It says how much of the program has been tested."
    ],
    "n": 1,
    "s": "In a plan for testing it says: \"We are finished when no serious mistake is open any more, and 95 of 100 tests have gone well.\""
   },
   {
    "q": "What is this called?",
    "o": [
     "Beta test",
     "Alpha test",
     "Unit test",
     "Stress test"
    ],
    "a": 0,
    "x": [
     "Correct. Outside, with real people.",
     "This is done inside the firm, before anybody outside gets it.",
     "Here a programmer tests one small part.",
     "Here you load it until it breaks."
    ],
    "n": 1,
    "s": "Before a new app comes out for everybody, 200 real customers may already use it at home and say what they notice."
   },
   {
    "q": "What is the advantage of this?",
    "o": [
     "If something is wrong, only a few people notice it",
     "If something is wrong, these customers can repair it themselves",
     "If something is wrong, you can save yourself the test before it",
     "If something is wrong, the change needs no approval any more"
    ],
    "a": 0,
    "x": [
     "Correct. This is called a canary release. In the past, miners took a small bird down with them. It noticed bad air first.",
     "They can only say that something is wrong. The team has to repair it.",
     "You still have to test before. This is only one more net.",
     "Every change needs a yes, no matter how many people get it."
    ],
    "n": 1,
    "s": "A new version is first given to one out of a hundred customers. If everything goes well, the others get it too."
   },
   {
    "q": "Which of the following is the MOST appropriate recommendation?",
    "o": [
     "Have the business owner accept the risk or require correction",
     "Have the project manager document the reasons for each closure",
     "Have the developers confirm that each defect can be corrected later",
     "Have the internal auditor approve the go-live with these defects"
    ],
    "a": 0,
    "x": [
     "Correct. It will have to bear the damage. So it's for the department to decide, not for the project manager.",
     "Better reasons don't change who may decide.",
     "They know how, but not how much it would hurt the business.",
     "An auditor gives advice. He does not decide."
    ],
    "e": 1,
    "n": 1,
    "s": "Go-live is planned for tomorrow. The project manager has closed several serious defects with the note \"to be corrected later\"."
   },
   {
    "q": "What should he be able to find for it?",
    "o": [
     "The approved text of the program and the wish behind it",
     "The name of the programmer, and how long he has been in the company",
     "The price of the program, and the bill for it",
     "The name of the maker, and the date of his last visit"
    ],
    "a": 0,
    "x": [
     "Correct. From the wish to the finished program there must be a trace.",
     "The person is not so important. The way is.",
     "This is a matter for the bookkeeping.",
     "This tells you nothing about whether the change was allowed."
    ],
    "n": 1,
    "s": "An auditor sees a program that is running in the real system."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Change these too, and test whether you can still find a person",
     "Leave it like that, because without a name nobody knows who it is",
     "Replace the invented names with the real ones again, so that it fits",
     "Leave it like that, but delete the copy as soon as the tests are over"
    ],
    "a": 0,
    "x": [
     "Correct. With the number you find the person again in a minute.",
     "Whoever works in the bank only has to look up the number.",
     "Then everything would be even worse.",
     "Until then, somebody can still find the people by their numbers."
    ],
    "n": 1,
    "s": "For its tests, a bank has replaced all the names with invented ones. But the real account numbers are still there."
   },
   {
    "q": "Which way is right?",
    "o": [
     "Build it once, and pass on just this package from test to start",
     "Build it again before the start, so that it is quite fresh",
     "Build it twice, once for the test and once for the start",
     "Build it after the test, so that the mistakes that were found are out"
    ],
    "a": 0,
    "x": [
     "Correct. Then nothing can change on the way.",
     "Then it's no longer the one that was tested.",
     "Who guarantees that both are the same?",
     "Then the repaired version is a new one, and nobody has tested it."
    ],
    "n": 1,
    "s": "A program was tested. How do you make sure BEST that just this version gets into the real system?"
   },
   {
    "q": "What does the performance test look at?",
    "o": [
     "Whether it is quick enough on a normal day",
     "Whether it breaks when there is far too much",
     "Whether it is still right after a change",
     "Whether an attacker can get in"
    ],
    "a": 0,
    "x": [
     "Correct. \"1,000 customers at once, and each one gets an answer in two seconds.\"",
     "This is the stress test.",
     "This is the regression test.",
     "This is a security test."
    ],
    "n": 1,
    "s": "There are two tests that look alike. One is called performance test, the other one stress test."
   },
   {
    "q": "Which of the following is MOST important to confirm before the approval?",
    "o": [
     "Tests were successful and a back-out plan exists",
     "Users have been informed and trained in the new functions",
     "The release was completed on time and within budget",
     "The developers have experience with similar releases"
    ],
    "a": 0,
    "x": [
     "Correct. If something goes wrong, you must be able to turn back quickly.",
     "Good, but trained users don't help if the system breaks down.",
     "This says something about the project, not about the danger tonight.",
     "Experienced people make mistakes too. Tests show it."
    ],
    "e": 1,
    "n": 1,
    "s": "The change advisory board has to decide whether a release may be moved to production."
   },
   {
    "q": "What is the MAIN problem?",
    "o": [
     "Nobody can prove that the test was really done",
     "Nobody can say which of the users took part",
     "Nobody can do the next test, because the plan is missing",
     "Nobody can compare it with the next test"
    ],
    "a": 0,
    "x": [
     "Correct. For an auditor, what isn't written down hasn't happened.",
     "This is missing too. But the results themselves matter more.",
     "You can write a new plan.",
     "True, and a pity. But without any proof, the first test doesn't count at all."
    ],
    "n": 1,
    "s": "The users have tested the new system. Everybody says so. But nobody has kept the results."
   },
   {
    "q": "What is the PRIMARY purpose of the test by the users (UAT)?",
    "o": [
     "To see whether the system does what the business needs",
     "To see whether the system has any mistakes left in the program",
     "To see whether the system can stand up to an attacker",
     "To see whether the users know how to work with it"
    ],
    "a": 0,
    "x": [
     "Correct. A system can run without any mistakes and still be the wrong one.",
     "This is looked for before, by programmers and testers.",
     "Specialists do this.",
     "For this there is a training."
    ],
    "n": 1
   },
   {
    "q": "What makes sure of this BEST?",
    "o": [
     "Somebody other than the programmer brings it in, and only with an approval",
     "The programmer brings it in himself, but only in the evening when it's quiet",
     "The programmer brings it in himself, and writes an email about it afterwards",
     "The boss of the programmers brings it in when he has time"
    ],
    "a": 0,
    "x": [
     "Correct. Or a machine that lets nothing else through.",
     "The time of day doesn't replace a second pair of eyes.",
     "Then it has already happened.",
     "He often doesn't know whether it was tested. And he belongs to the same team."
    ],
    "n": 1,
    "s": "Only what has been tested and approved should get into the real system."
   },
   {
    "q": "What should the auditor do?",
    "o": [
     "Say clearly how large the danger is, and let them decide",
     "Forbid the start until all the mistakes have been repaired",
     "Wait until after the start, and then write down what went wrong",
     "Test the last parts himself at the weekend"
    ],
    "a": 0,
    "x": [
     "Correct. The decision is theirs. But they have to know what they are deciding.",
     "He isn't allowed to do this. He is an adviser, not the boss.",
     "Then the damage has been done.",
     "Then he would belong to the project."
    ],
    "n": 1,
    "s": "The sponsor wants to start on Monday, no matter what. The test was shortened, and some serious mistakes are still open."
   },
   {
    "q": "Which of the following is the BEST source of test data?",
    "o": [
     "Synthetic or masked data",
     "Data of former customers",
     "Data of the company's employees",
     "Production data that is deleted after the test"
    ],
    "a": 0,
    "x": [
     "Correct. Invented people, or real ones whom nobody can recognise any more. This is enough for a test.",
     "They are real people too. Their data needs the same protection.",
     "They have the same rights as any customer.",
     "Until then, all the testers can read it."
    ],
    "e": 1,
    "n": 1,
    "s": "An application that processes personal data has to be tested."
   },
   {
    "q": "Which question does it answer?",
    "o": [
     "\"If I switch off this server, what else will stop?\"",
     "\"How many people called the help desk yesterday?\"",
     "\"What did this server cost, and when is it paid off?\"",
     "\"Which mistake did the last test find?\""
    ],
    "a": 0,
    "x": [
     "Correct. That's just what it is for.",
     "This is in the records of the help desk.",
     "This is in the bookkeeping.",
     "This is in the list of mistakes from the test."
    ],
    "n": 1,
    "s": "There is a large book for all computers, programs and settings. It also says what depends on what. Its name is CMDB."
   },
   {
    "q": "What does the integration test look at?",
    "o": [
     "Whether they also work together",
     "Whether each one is still right when you look more closely",
     "Whether the users like them",
     "Whether they could be made one single part"
    ],
    "a": 0,
    "x": [
     "Correct. Often each part is right, but they speak different languages.",
     "This was the unit test.",
     "This is the test by the users (UAT).",
     "This is a question for the plan, not for a test."
    ],
    "n": 1,
    "s": "Two parts of a program work very well by themselves."
   },
   {
    "q": "What does it say?",
    "o": [
     "How to get back to the old version if it goes wrong",
     "How to stop the whole project if it gets too expensive",
     "How to put right the mistakes that were found in the test",
     "How to tell the customers that there is something new"
    ],
    "a": 0,
    "x": [
     "Correct. You need it exactly when nobody has time to think.",
     "This is decided by the steering committee.",
     "This is in the list of mistakes. The back-out plan is about going back.",
     "This belongs to the announcement."
    ],
    "n": 1,
    "s": "A new version is to start on Saturday night. There is a \"back-out plan\" for it."
   },
   {
    "q": "What is this good for MAINLY?",
    "o": [
     "You see who changed what, and you can go back",
     "You see which parts of the program have mistakes",
     "You need no more tests, because nothing can get lost",
     "You need no more backups, because everything is kept"
    ],
    "a": 0,
    "x": [
     "Correct. Like \"undo\", but for the whole team and for years.",
     "It keeps versions. Only testing finds mistakes.",
     "Nothing gets lost, not even the mistakes.",
     "The tool itself needs a backup too."
    ],
    "n": 1,
    "s": "The programmers use a tool that keeps every version of their work."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The system may not meet the needs of the business",
     "The system may contain programming errors",
     "The system may be difficult for users to operate",
     "The system may go live earlier than was planned"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody who really knows the work has looked at it.",
     "Other tests before this one look for them.",
     "Training can help here. A wrong system can't be trained away.",
     "This would not be bad, if only it were the right system."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Because the business users were too busy, the IT project manager signed off the user acceptance test."
   },
   {
    "q": "Which of the following is the BEST method?",
    "o": [
     "Comparing the hash values of both versions",
     "Comparing the version numbers of both programs",
     "Comparing the file size and date of both programs",
     "Interviewing the person who released the program"
    ],
    "a": 0,
    "x": [
     "Correct. The same fingerprint means: it is exactly the same program.",
     "Somebody can change the program and leave the number as it is.",
     "Two different programs can have the same size, and a date can be changed.",
     "His word is no proof."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor wants to verify that the program in production is identical to the version that was tested and approved."
   },
   {
    "q": "Which of the following is the MOST appropriate recommendation?",
    "o": [
     "Mask sensitive fields before the data is copied",
     "Mask sensitive fields after the data has been copied",
     "Encrypt the test database and its backups",
     "Require the developers to sign a confidentiality agreement"
    ],
    "a": 0,
    "x": [
     "Correct. Then nothing real ever gets into the test system.",
     "Then the real data was there, at least for some hours.",
     "The developers still see everything when they work with it.",
     "They promise to keep quiet. But they still see the data."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Developers test an application with a copy of the real data of all customers."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "The test results may not be valid for production",
     "The test results may not have been documented",
     "The test may have taken longer than was planned",
     "The test may have been performed by the wrong team"
    ],
    "a": 0,
    "x": [
     "Correct. It worked there, but perhaps it won't work here.",
     "This can be done later. It does not break any system.",
     "This costs an hour. A breakdown costs a day.",
     "Who tests matters less than where."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A critical patch was tested in an environment that is configured differently from production."
   },
   {
    "q": "Who is MOST appropriate to approve the results?",
    "o": [
     "The business owner of the system",
     "The leader of the test team",
     "The project manager",
     "The head of IT operations"
    ],
    "a": 0,
    "x": [
     "Correct. He will work with it, and he has to answer for it.",
     "He says what was tested. He does not say that it is good enough for the business.",
     "He wants to be finished. So he is not neutral.",
     "He will keep it running. He doesn't know what the sales staff need."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "The user acceptance test of a new sales system has been completed."
   }
  ],
  "deep": [
   [
    "Testing strategy and roles",
    [
     "A **test strategy** defines levels, environments, data, entry and exit criteria, defect management and sign-offs. **Entry criteria** state when a test phase can start (for example code complete, environment ready); **exit criteria** state when it is finished (for example all critical defects fixed, 95% of test cases passed).",
     "|Test|Who usually performs it|Purpose\n|Unit|Developers|Code works as designed\n|Integration|Developers or testers|Components and interfaces work together\n|System|Independent test team|Whole system meets specifications, including non-functional needs\n|UAT|Business users|Meets business requirements; sign-off by business owner\n|Regression|Testers, often automated|Changes did not break existing functions\n|Security testing|Specialists|Resists attack\n|Performance and stress|Specialists|Meets load and response targets\n|Recovery testing|Operations|System can be restored",
     "**Alpha testing** is done by internal users before release; **beta testing** by a limited group of real users."
    ]
   ],
   [
    "Defect management",
    [
     "Defects are logged with severity (impact) and priority (urgency to fix), assigned, fixed, retested and closed. Go-live decisions consider open defects: critical ones normally block go-live; others may be accepted by the business owner with workarounds and documented risk acceptance."
    ]
   ],
   [
    "Release and deployment in detail",
    [
     "Release types: **major** (significant new functions), **minor** (small enhancements), **emergency** (urgent fixes). Practices: release planning with the business, building from version-controlled source in a controlled build environment, packaging, approval by the change advisory board, deployment by operations or an automated pipeline with approval gates, verification after deployment, and a tested back-out plan. **Blue-green** or **canary** deployments reduce risk by switching traffic gradually. Production code should be traceable back to approved source and change tickets."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Go-live of the new loan system is tomorrow. UAT found 4 critical defects, 2 still open. The sponsor wants to go live because marketing has launched a campaign.",
    "q": "What should the IS auditor do?",
    "o": [
     "Approve the go-live because the campaign is live",
     "Recommend postponing until all defects of any severity are fixed",
     "Inform the sponsor and steering committee of the risk of the open critical defects so that the go-live decision, or formal risk acceptance, is made knowingly",
     "Fix the two defects with the developers"
    ],
    "a": 2,
    "steps": [
     "The auditor does not approve or stop go-lives; management decides.",
     "Open critical defects are a significant risk that must be visible to decision-makers. B overreaches (not all defects need fixing) and is still the auditor deciding.",
     "D breaks independence.",
     "C gives decision-makers the information to postpone or formally accept the risk with workarounds."
    ],
    "why": [
     "Approval is not the auditor's role.",
     "Overly rigid and still not the auditor's decision.",
     "",
     "Fixing defects impairs independence."
    ],
    "rule": "At go-live, the auditor informs; management decides with full knowledge of the risk."
   }
  ],
  "case": {
   "title": "Test evidence review",
   "text": [
    "For a payments upgrade, the auditor finds: UAT signed by the IT project manager; test cases written after testing; production data with customer names used in testing; 6 high-severity defects closed as 'will fix later' with no business approval; the release deployed by the lead developer from his laptop."
   ],
   "tasks": [
    "Identify each control failure.",
    "Recommend corrections."
   ],
   "answer": [
    "Failures: UAT signed by IT, not the business; test cases written after the fact, so testing evidence is unreliable; unmasked production data in test; high-severity defects deferred without business risk acceptance; deployment by a developer from an uncontrolled source.",
    "Corrections: business owner UAT sign-off against pre-written test cases; masked or synthetic test data; defect deferrals approved by the business owner with workarounds; builds from version control in a controlled pipeline, deployed by operations after CAB approval; consider retesting critical functions."
   ]
  }
 },
 {
  "id": "d3f",
  "d": "d3",
  "n": "3.6",
  "title": "Moving to the new system, and looking back",
  "why": "How do you prove that all data arrived? Which way of changing over fits? And what do you look at when the project is finished?",
  "story": "Duskmere migrated 2 million loan accounts to the new core system. IT says 'it went fine'. Adam asks for the record counts and balance totals from both systems. There are none.",
  "body": [
   [
    "Data conversion",
    [
     "**Data conversion** (migration) moves data from the old system to the new: map fields, **cleanse** bad data, run trial conversions, perform the final conversion, then **reconcile** record counts, control totals and samples between old and new. The **data owner** signs off that converted data is complete and accurate. Keep the old system and data available as a fallback until the new one is confirmed."
    ]
   ],
   [
    "Changeover methods",
    [
     "- **Direct cutover** (big bang): old off, new on at once. Cheapest, riskiest.\n- **Parallel**: both run together until the new one is proven. Safest, most costly.\n- **Phased**: modules or functions move one at a time.\n- **Pilot**: one site or group goes first.",
     "A **rollback plan** returns to the old system if go-live fails. Avoid peak business periods for risky cutovers."
    ]
   ],
   [
    "Infrastructure deployment",
    [
     "Servers, networks and cloud environments for a new system must be built to approved standards, **hardened** (default passwords changed, unneeded services removed), patched and security tested before go-live, and recorded in the CMDB."
    ]
   ],
   [
    "Post-implementation review (PIR)",
    [
     "A **PIR**, usually some months after go-live once the system is stable, checks whether objectives and benefits in the business case were achieved, whether controls work, and what lessons apply to future projects. It involves the business, the sponsor and IT, and starts from the original objectives. It is not about blame."
    ]
   ]
  ],
  "terms": [
   [
    "Data conversion",
    "Moving data from an old system to a new one with mapping, cleansing and reconciliation."
   ],
   [
    "Data cleansing",
    "Fixing or removing inaccurate, duplicate or outdated records before migration."
   ],
   [
    "Direct cutover",
    "Switching from old to new system all at once; highest risk."
   ],
   [
    "Parallel changeover",
    "Running old and new systems together until the new one is proven."
   ],
   [
    "Phased changeover",
    "Moving to a new system one part at a time."
   ],
   [
    "Pilot changeover",
    "Introducing a system at one site or group first."
   ],
   [
    "Hardening",
    "Securing a system by removing defaults and unneeded services and applying secure settings."
   ],
   [
    "Post-implementation review",
    "Review after go-live of objectives, benefits, controls and lessons (PIR)."
   ]
  ],
  "tests": [
   "Reconcile record counts and control totals between source and target; sample-check records.",
   "Check data owner sign-off and fallback arrangements.",
   "Review hardening and security tests of new infrastructure before go-live."
  ],
  "traps": [
   "BEST control for conversion completeness: reconciliation of counts and control totals.",
   "PIR starts from the original objectives and business case."
  ],
  "recap": [
   "Safest changeover::parallel; riskiest::direct cutover",
   "Conversion sign-off::by the business data owner",
   "PIR purpose::check objectives and benefits were met and learn lessons"
  ],
  "order": [
   [
    "Order the data conversion steps",
    [
     "Map old fields to new fields",
     "Cleanse the source data",
     "Run trial conversions and fix errors",
     "Perform final conversion",
     "Reconcile totals and get data owner sign-off"
    ],
    "Plan, clean, rehearse, convert, then prove it was complete and accurate."
   ]
  ],
  "qs": [
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Nobody can prove that everything has arrived",
     "Nobody has worked out how long the move took",
     "Nobody has told the customers about the new system",
     "Nobody has written down who took part in the move"
    ],
    "a": 0,
    "x": [
     "Correct. Count before, count after. Without this, \"all went well\" is only a feeling.",
     "Nice to know for the next time. It's not a danger for the accounts.",
     "It would be polite. But first of all their money has to be right.",
     "It should be in the papers. But the money in the accounts comes first."
    ],
    "n": 1,
    "s": "A bank has moved the data of 2 million accounts into a new system. IT says: \"All went well.\" Nobody has compared the numbers."
   },
   {
    "q": "Which of the following changeover methods is MOST appropriate?",
    "o": [
     "Parallel changeover",
     "Direct changeover during the night",
     "Phased changeover without a fallback",
     "Direct changeover after staff training"
    ],
    "a": 0,
    "x": [
     "Correct. If the new one fails, the old one is still there. Expensive, but here it's worth it.",
     "If the new one fails at midnight, there is nothing left.",
     "Each step can fail, and there is no way back.",
     "Well-trained people can't help if the system stands still."
    ],
    "e": 1,
    "n": 1,
    "s": "A hospital replaces its patient record system. The system must be available at all times."
   },
   {
    "q": "What was the MAIN mistake?",
    "o": [
     "The old system should have been kept for some time",
     "The mistakes should have been noticed on the first day",
     "The new system should have been started some weeks later",
     "The customers should have been asked to check their amounts"
    ],
    "a": 0,
    "x": [
     "Correct. Now you can't look up any more what was right. It was the net.",
     "This would be nice. But mistakes often show only after days.",
     "Then the same thing would have happened some weeks later.",
     "This isn't their job. And without the old data they can't be proved right."
    ],
    "n": 1,
    "s": "One day after the start of the new system, the old one was deleted. A week later one saw: some of the amounts are wrong."
   },
   {
    "q": "Which of the following should the auditor review FIRST?",
    "o": [
     "The approved business case",
     "The list of open defects",
     "The user documentation",
     "The final project invoice"
    ],
    "a": 0,
    "x": [
     "Correct. There you see what was promised. This is what you compare with.",
     "It shows what is still wrong, not whether the project was worth it.",
     "It explains how the system works, not what it should bring.",
     "It shows only one half: the cost."
    ],
    "e": 1,
    "n": 1,
    "s": "Six months after go-live, an IS auditor performs a post-implementation review."
   },
   {
    "q": "What was forgotten?",
    "o": [
     "To look at the safety of the server before the start",
     "To write the server down on the list of all the machines",
     "To make a copy of the data before the start",
     "To tell the users what the new password is"
    ],
    "a": 0,
    "x": [
     "Correct. New machines have to be made safe first. This is called hardening.",
     "This has to be done too. But it doesn't change the password.",
     "Good against loss, not against strangers.",
     "They don't need this password at all."
    ],
    "n": 1,
    "s": "A new server started yesterday. Its password is still \"admin\", as it came from the factory."
   },
   {
    "q": "How do you find out whether what is written about them is RIGHT as well?",
    "o": [
     "You take some customers and compare old and new, field by field",
     "You count again, but this time by town and not altogether",
     "You look whether the program for the move reported a mistake",
     "You ask the team that did the move whether it was careful"
    ],
    "a": 0,
    "x": [
     "Correct. The number may fit, and the names may still be mixed up.",
     "This is more exact counting. But it still doesn't look inside.",
     "It reports only what it notices.",
     "Certainly it was. This proves nothing."
    ],
    "n": 1,
    "s": "After a move of data, the numbers fit: 50,000 customers before, 50,000 after."
   },
   {
    "q": "When do you nearly always have to change over in one go (direct cutover)?",
    "o": [
     "When the old and the new system can't run at the same time",
     "When the system is so important that nothing may go wrong",
     "When the company has many branches in different towns",
     "When the system has many parts that can work alone"
    ],
    "a": 0,
    "x": [
     "Correct. For example because there is only one machine for both.",
     "Then you should choose a safer way.",
     "Then you can begin with one (pilot).",
     "Then you can change over one after the other (phased)."
    ],
    "n": 1
   },
   {
    "q": "With which of the following should the results be compared FIRST?",
    "o": [
     "The benefits stated in the original business case",
     "The results of similar projects in other companies",
     "The current expectations of the users",
     "The final report of the project team"
    ],
    "a": 0,
    "x": [
     "Correct. Without this, everybody can say that it was a success.",
     "They had other goals.",
     "Wishes grow with time. This would be unfair to the project.",
     "The team writes about its own work. It is not neutral."
    ],
    "e": 1,
    "n": 1,
    "s": "A project was completed half a year ago. Management asks whether it was a success."
   },
   {
    "q": "What should be thought about before this?",
    "o": [
     "Whether they can still judge it fairly, because it's their own work",
     "Whether they still remember well enough what they did then",
     "Whether they have enough time for it besides their other work",
     "Whether they know the system well enough to judge it"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody likes to find mistakes in his own work. This is about independence.",
     "You can read this up.",
     "This can be planned.",
     "They know it even too well. That's just the problem."
    ],
    "n": 1,
    "s": "During a project, the auditors thought up the checks for the new system themselves. Now they are asked to look back at the project."
   },
   {
    "q": "What is this called?",
    "o": [
     "Hypercare",
     "Hardening",
     "Rollback",
     "Parallel run"
    ],
    "a": 0,
    "x": [
     "Correct. Like in a hospital after an operation: at first somebody looks in very often.",
     "Here you make a computer safe.",
     "Here you go back to the old system.",
     "Here old and new run side by side."
    ],
    "n": 1,
    "s": "For the first four weeks after the start, a special team is there day and night to help."
   },
   {
    "q": "What must happen BEFORE the start?",
    "o": [
     "The owner of the data looks at how bad it is, and decides",
     "The team repairs all of them, no matter how long it takes",
     "The team deletes them, so that the new system starts clean",
     "The project manager signs that he takes the risk"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps they are old and unimportant. Perhaps they are the largest customers.",
     "Perhaps this isn't needed at all. First somebody must look.",
     "Behind each record there may be a real customer.",
     "It's not his data. The damage would hit the business."
    ],
    "n": 1,
    "s": "Data is being moved. 2 of every 100 records don't get through the check and land in a list of mistakes. The project team says: \"We'll start and repair them later.\""
   },
   {
    "q": "Which of the following is the MOST important characteristic of the plan?",
    "o": [
     "Its steps have been tested",
     "Its steps have been approved by the board",
     "Its steps are known to all users",
     "Its steps can be completed within one hour"
    ],
    "a": 0,
    "x": [
     "Correct. In an emergency nobody has time to find out whether they work.",
     "A signature does not make a wrong step right.",
     "The users don't carry them out. The IT team does.",
     "Quick is good. But first of all they must work."
    ],
    "e": 1,
    "n": 1,
    "s": "A company prepares a rollback plan for the go-live of a new system."
   },
   {
    "q": "What is the BEST thing to do with this knowledge?",
    "o": [
     "Look for the reason, improve it, and do better next time",
     "Change the old promise to 60,000, so that both fit again",
     "Close the project, because the promise can't be reached any more",
     "Tell the project manager to pay for the difference"
    ],
    "a": 0,
    "x": [
     "Correct. That's what looking back is for.",
     "This would be cheating with the numbers.",
     "60,000 is still something. Perhaps it can become more.",
     "It's not about blame. It's about learning."
    ],
    "n": 1,
    "s": "A project was meant to save 100,000 a year. Looking back, one sees: it saves only 60,000."
   },
   {
    "q": "Who should sit at the table when a finished project is looked at?",
    "o": [
     "Users, the sponsor and IT",
     "Only IT, because it has built the system",
     "Only the sponsor, because he has paid for it",
     "Only people from outside, so that nobody takes sides"
    ],
    "a": 0,
    "x": [
     "Correct. One knows how it is to work with it, one what was promised, one how it was built.",
     "It can't say whether it helps in daily work.",
     "He sees the money, but not the daily annoyances.",
     "They can help. But they can't know how it was meant."
    ],
    "n": 1
   },
   {
    "q": "What must happen before the start?",
    "o": [
     "Make them safe first, and then test whether they can be broken into",
     "Start, and change the passwords in the first quiet week",
     "Start, and put a firewall in front of the computers for now",
     "Buy other computers that come without a password from the factory"
    ],
    "a": 0,
    "x": [
     "Correct. The factory passwords of all machines are on the internet.",
     "Until then the door is open for everybody.",
     "This makes an attack harder. But whoever gets past it already knows the passwords.",
     "These have to be made safe as well."
    ],
    "n": 1,
    "s": "For a new system, the computers were set up in a hurry. The passwords from the factory are still on them."
   },
   {
    "q": "Which of the following is the BEST control to ensure that the conversion is complete?",
    "o": [
     "Reconciliation of record counts and control totals",
     "Performance of the conversion outside business hours",
     "Use of a conversion tool from a well-known supplier",
     "Confirmation by the users after the first week"
    ],
    "a": 0,
    "x": [
     "Correct. 10,000 customers and 5 million in both: it all fits.",
     "Then nobody disturbs it. But records can still get lost.",
     "Good tools can lose something too. Only comparing shows it.",
     "They notice only what they happen to look at."
    ],
    "e": 1,
    "n": 1,
    "s": "Customer data is converted from an old to a new system."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "If it goes wrong, no shop can sell anything any more",
     "If the staff have practised too little, the queues get longer",
     "If the new cash desks cost more than planned, there is less profit",
     "If one shop has a problem, the others can't help it so quickly"
    ],
    "a": 0,
    "x": [
     "Correct. All at once, on the busiest day, and without a net.",
     "This is a danger too. But you can still sell.",
     "This is a question for the budget, not the greatest danger on this day.",
     "One shop would be bad luck. Here all 300 can stand still at once."
    ],
    "n": 1,
    "s": "On the first day of the great summer sale, a shop chain wants to change all 300 shops to new cash desks. There is no way back."
   },
   {
    "q": "What does she say with her signature?",
    "o": [
     "\"This is our data, and it is right and complete\"",
     "\"This is a good program, and we have enough licences\"",
     "\"This is finished, and IT is no longer responsible\"",
     "\"This is safe, and nobody can break in\""
    ],
    "a": 0,
    "x": [
     "Correct. Only the business can say this. IT can't know it.",
     "This is not what it's about.",
     "IT still has to keep the system running.",
     "A specialist for safety has to look at this."
    ],
    "n": 1,
    "s": "After the move of the data, the head of accounting signs a paper."
   },
   {
    "q": "Why don't you look back at a project on the day after the start?",
    "o": [
     "You can't see yet whether it brings what was promised",
     "You have to wait until all the bills of the project have arrived",
     "You have to wait until the project team has time for it again",
     "You would find many small mistakes that disappear by themselves"
    ],
    "a": 0,
    "x": [
     "Correct. It takes some months. On the first day everything is still new.",
     "The bills show the cost. You also want to see what it brings.",
     "The team is busy, that is true. But this is not the real reason.",
     "Some of them do. But the review looks at what the project brings."
    ],
    "n": 1
   },
   {
    "q": "Who does this?",
    "o": [
     "The person in the business who owns the data",
     "The person in IT who has moved the data",
     "The person who has led the project",
     "The person who has sold the new system"
    ],
    "a": 0,
    "x": [
     "Correct. This is the data owner. He notices when something is odd.",
     "He can show the numbers. But he can't sign for himself.",
     "He wants to be finished. This makes him a bad judge.",
     "He sells programs. He doesn't know your data."
    ],
    "n": 1,
    "s": "The data has been moved. Now somebody has to confirm that it is complete and right."
   },
   {
    "q": "What is it needed for?",
    "o": [
     "To go back to the old system if the new one doesn't run",
     "To move the data from the old system to the new one",
     "To take back the money if the maker hasn't kept his promises",
     "To show the users step by step how the new system works"
    ],
    "a": 0,
    "x": [
     "Correct. It is decided beforehand: \"If it doesn't run by Sunday at 4 pm, we go back.\"",
     "This is the plan for the move of the data.",
     "This stands in the contract.",
     "This is the training."
    ],
    "n": 1,
    "s": "A new system starts at the weekend. On the table lies a \"rollback plan\"."
   },
   {
    "q": "What is the goal?",
    "o": [
     "To take no wrong or double data into the new system",
     "To take as little data as possible, so that it is quicker",
     "To hide the names, so that nobody can recognise the customers",
     "To find out which employee has typed in the most mistakes"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever moves rubbish has rubbish in the new house as well.",
     "A nice extra. But the point is that it is right.",
     "This is masking, for tests.",
     "This is not what it's for."
    ],
    "n": 1,
    "s": "Before the move, the old data is cleaned."
   },
   {
    "q": "Which of the following changeover methods is MOST appropriate?",
    "o": [
     "Parallel",
     "Direct",
     "Phased",
     "Pilot"
    ],
    "a": 0,
    "x": [
     "Correct. Both calculate, and each day you see whether the same comes out.",
     "The old one goes off, the new one goes on. There is nothing to compare.",
     "One part after the other. For each part, the old one is already gone.",
     "One branch goes first. The others can't compare anything yet."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A system must operate without interruption. The results of the old and the new system can be compared."
   },
   {
    "q": "Which of the following additional evidence is MOST important for the IS auditor?",
    "o": [
     "Evidence that the contents were converted correctly",
     "Evidence that the old system was taken out of service",
     "Evidence that the conversion was completed on schedule",
     "Evidence that the conversion was approved by management"
    ],
    "a": 0,
    "x": [
     "Correct. All the boxes are there. But is what's written on them still in them?",
     "This should even wait until everything has been checked.",
     "Nice for the project. It says nothing about the data.",
     "A yes from above does not make wrong data right."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "After a data conversion, the number of records in the old and new systems matches."
   },
   {
    "q": "Which of the following is the PRIMARY objective of this review?",
    "o": [
     "To determine whether the expected benefits are achieved",
     "To determine whether the project team followed its methodology",
     "To determine whether the final cost was within budget",
     "To determine whether the system contains further errors"
    ],
    "a": 0,
    "x": [
     "Correct. That's why the money was spent.",
     "Interesting for the next project. But first: was it worth it?",
     "This is one half. The other half is what it brings.",
     "Tests do this, not the look back."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management asks for a post-implementation review of a completed project."
   },
   {
    "q": "When is the BEST time to perform it?",
    "o": [
     "After the users have worked with the system for some months",
     "Directly after go-live, while the project team is available",
     "Shortly before the next major release of the system",
     "As soon as the last invoice of the project has been paid"
    ],
    "a": 0,
    "x": [
     "Correct. Then you see how it is in everyday life.",
     "Everybody is still there. But nobody can see yet what it brings.",
     "This can take years. By then nobody remembers.",
     "Then you know the cost. You don't know yet what it brings."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A new system has gone live. Management plans a post-implementation review."
   },
   {
    "q": "Which of the following should concern the auditor MOST?",
    "o": [
     "The review is led by the same project's manager",
     "The review is led by the manager of another project",
     "The review is led by an internal auditor",
     "The review is led by the head of the project office"
    ],
    "a": 0,
    "x": [
     "Correct. He would be giving himself a mark.",
     "He knows such work and took no part in this one. That is fine.",
     "This is allowed, as long as he took no part in the project.",
     "He looks at many projects and did not lead this one."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor reviews who has been assigned to lead a post-implementation review."
   },
   {
    "q": "Which of the following is the BEST next step?",
    "o": [
     "Determine the cause and agree on corrective action",
     "Repeat the review after another year of operation",
     "Adjust the business case to the savings achieved",
     "Replace the system with a more suitable product"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps the people are still working the old way.",
     "A year is lost, and nothing gets better by itself.",
     "Then the numbers fit, but only on paper.",
     "Perhaps the system is good, and only the use of it is wrong."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A post-implementation review shows that the promised savings have not been achieved."
   },
   {
    "q": "Which of the following is the BEST approach?",
    "o": [
     "Operate the old and new systems side by side",
     "Replace the old system completely on one day",
     "Replace the system one function after another",
     "Replace the system in one branch before the others"
    ],
    "a": 0,
    "x": [
     "Correct. It costs double. But you always have one that runs.",
     "Cheap and quick. But if it fails, nothing runs.",
     "Each function has its own dangerous day without a way back.",
     "In this branch, everything stops if it fails."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company must replace a system that may never stop. Safety is more important than cost."
   },
   {
    "q": "Which of the following controls was MOST likely missing?",
    "o": [
     "A comparison of field contents with the old system",
     "A comparison of record counts with the old system",
     "A backup of the old system before the conversion",
     "A test of the new system with many users at once"
    ],
    "a": 0,
    "x": [
     "Correct. Counting shows whether everything is there. Not whether it's right.",
     "The counts were compared, and they match.",
     "You need it for the way back. It does not find wrong names.",
     "This shows whether it is quick enough, not whether the names are right."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "After a data conversion, all control totals match. However, customers report that their names are incorrect."
   }
  ],
  "deep": [
   [
    "Data conversion controls in detail",
    [
     "|Stage|Control\n|Planning|Conversion plan, data mapping approved by data owners, cut-off rules\n|Cleansing|Profiling to find duplicates, missing fields, invalid values; owners approve corrections\n|Trial runs|Multiple rehearsals with full volumes; timing measured\n|Final conversion|Change freeze on old system; documented runbook\n|Reconciliation|Record counts, control totals (balances, number of accounts), hash totals, sample checks of field values, exception reports\n|Sign-off|Data owner accepts completeness and accuracy\n|Retention|Old data archived and accessible for a defined period",
     "The auditor may run independent analytics comparing old and new datasets."
    ]
   ],
   [
    "Choosing a changeover method",
    [
     "|Method|Risk|Cost|Fit\n|Direct cutover|Highest|Lowest|Simple systems, or when parallel running is impossible\n|Parallel|Lowest|Highest|Critical systems where errors are unacceptable\n|Phased|Medium|Medium|Modular systems\n|Pilot|Medium|Medium|Multi-site organisations",
     "Whatever the method: a go or no-go checklist, a tested rollback plan with decision points, communication to users and customers, hypercare support after go-live, and avoidance of peak periods."
    ]
   ],
   [
    "Post-implementation review in depth",
    [
     "Timing: usually 3 to 6 months after go-live. Scope: achievement of objectives and benefits against the business case; whether requirements were met; user satisfaction; performance; whether controls work as designed; adequacy of project management (budget, schedule, quality); and lessons learned. Inputs: the business case, requirements, project reports, incident data and user feedback. Output: a report to the sponsor and steering committee with actions. The auditor may perform or review the PIR; if audit was heavily involved in the project, independence must be considered."
    ]
   ]
  ],
  "walk": [
   {
    "s": "After migrating to a new loan system, the record counts match exactly (412,000 accounts in both systems), but total outstanding balances differ by 1.2 million.",
    "q": "What should the IS auditor conclude and recommend?",
    "o": [
     "Conversion is complete because record counts match",
     "Rerun the whole conversion immediately without analysis",
     "Accept the difference as immaterial",
     "Accuracy is not confirmed; investigate the balance difference before data owner sign-off"
    ],
    "a": 3,
    "steps": [
     "Matching counts show **completeness** of records, not **accuracy** of values.",
     "A balance difference means some values changed or were mapped wrongly: an accuracy problem.",
     "A confuses completeness with accuracy. C judges materiality without analysis; 1.2 million in customer balances is significant. B wastes time without finding the cause.",
     "D: investigate (field-level comparison, exception reports), fix the cause, then reconcile again before sign-off."
    ],
    "why": [
     "Counts prove completeness only.",
     "Rerunning without the cause may repeat the error.",
     "Not immaterial without analysis, and customer balances matter.",
     ""
    ],
    "rule": "Counts prove completeness; totals and field checks prove accuracy."
   }
  ],
  "case": {
   "title": "Planning the core banking cutover",
   "text": [
    "Duskmere plans to switch core banking from the old system to the new one over a long weekend. Parallel running is not possible because the two systems cannot share the payment network. There is a rollback plan but it has never been rehearsed. The weekend chosen is just before month-end salary payments."
   ],
   "tasks": [
    "What risks do you see?",
    "What should the auditor recommend?"
   ],
   "answer": [
    "Direct cutover by necessity (highest risk); untested rollback; timing near a peak period (salaries) magnifies impact; possible incomplete reconciliation in a short window.",
    "Rehearse the full cutover and rollback with production volumes; define go or no-go decision points and criteria; plan reconciliation of counts and balances before reopening; schedule away from salary peaks; arrange hypercare support and customer communication; get formal sign-off on the residual risk."
   ]
  }
 },
 {
  "id": "d3g",
  "d": "d3",
  "n": "3.7",
  "title": "How software is sized, built and rebuilt",
  "why": "You will not write code in the exam. You will be asked which method, estimate or contract protects the organisation.",
  "story": "Three suppliers quote for one system: 4 months, 9 months and 'it depends'. Adam asks each one how they measured the size. Only one has an answer.",
  "body": [
   [
    "How big is it?",
    [
     "- **Source lines of code** counts code. Simple, but it depends on the language and is known only late.\n- **Function point analysis** counts what users can see and do. It works early and does not depend on the language.\n- **COCOMO** is a model that turns size into effort and cost.\n**Timeboxing** fixes the deadline and adjusts the scope to fit."
    ]
   ],
   [
    "More ways to build",
    [
     "- **V-model**: each design stage is paired with a test stage, so testing is planned from the start.\n- **Object-oriented development**: builds from reusable 'objects' that hold data and actions together.\n- **Component-based development**: puts together ready-made parts. Faster, but you depend on the quality of each part.\n- **CASE tools** and **fourth-generation languages** speed up design and coding. The risk is that easy tools skip proper controls."
    ]
   ],
   [
    "Pieces that talk to each other",
    [
     "An **API** lets one program ask another for something. **Web services** do this over the web. **Microservices** split an application into small independent services. Each connection is a new door, so check authentication, input validation and logging on every one."
    ]
   ],
   [
    "Old systems, new life",
    [
     "**Reengineering** updates an existing system by reusing its design. **Reverse engineering** works back from a finished program to learn how it works. A licence may forbid it."
    ]
   ],
   [
    "Security from the first day",
    [
     "**DevSecOps** builds security checks into the automated pipeline, so weak code is stopped before release. **Open source** parts need an inventory, licence checks and patching."
    ]
   ],
   [
    "If the supplier disappears",
    [
     "**Source code escrow** places the code with a neutral third party. You receive it if the supplier fails. Check that the deposit is updated with each release and that it can really be built."
    ]
   ]
  ],
  "terms": [
   [
    "Function point analysis",
    "Estimating software size from the functions users see."
   ],
   [
    "COCOMO",
    "A model that estimates effort and cost from software size."
   ],
   [
    "Timeboxing",
    "Fixing the deadline and adjusting the scope to fit."
   ],
   [
    "V-model",
    "A method that pairs each design stage with a matching test stage."
   ],
   [
    "Component-based development",
    "Building software from ready-made, reusable parts."
   ],
   [
    "API",
    "A defined way for one program to ask another for data or actions."
   ],
   [
    "Microservices",
    "An application split into small independent services."
   ],
   [
    "Reverse engineering",
    "Studying a finished program to learn how it works."
   ],
   [
    "DevSecOps",
    "Building security checks into the automated release pipeline."
   ],
   [
    "Source code escrow",
    "Code held by a third party and released if the supplier fails."
   ]
  ],
  "tests": [
   "Compare the escrow deposit's version with the version in use.",
   "Get the list of open source parts and check it against known weaknesses."
  ],
  "traps": [
   "Function points measure what the user gets, not how much code is written.",
   "An escrow deposit that is never updated is almost worthless."
  ],
  "recap": [
   "Estimate early, any language::function points",
   "Supplier may go bankrupt::source code escrow",
   "Fixed deadline, flexible scope::timeboxing"
  ],
  "order": [
   [
    "Match the V-model, from smallest test to largest",
    [
     "Unit test checks the detailed design",
     "Integration test checks how parts connect",
     "System test checks the full specification",
     "Acceptance test checks the business requirements"
    ],
    "Each test proves the design stage opposite it on the V."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following techniques is MOST appropriate?",
    "o": [
     "Function point analysis",
     "Source lines of code",
     "Critical path method",
     "Earned value analysis"
    ],
    "a": 0,
    "x": [
     "Correct. You count what the program will do for its users. You need no line of code for it.",
     "The number of lines depends on the language, and nobody knows it yet.",
     "It shows which tasks must not be late, not how large the program is.",
     "It compares plan and work done. No work has been done yet."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A project is in its earliest phase. The programming language has not been chosen, but management needs an estimate of the size."
   },
   {
    "q": "Which of the following provides the BEST protection for the company?",
    "o": [
     "An escrow agreement with regular deposits of the source code",
     "A long maintenance contract with a penalty for early termination",
     "A daily backup of the installed programs and their data",
     "A right to audit the supplier's finances and development"
    ],
    "a": 0,
    "x": [
     "Correct. If the firm closes down, somebody else can go on with the newest version.",
     "A firm without money pays no penalty.",
     "The program runs on, but nobody can repair it without the source code.",
     "You would see the trouble come. But you would still have no source code."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company's core billing software is maintained by a small supplier that appears to have financial difficulties."
   },
   {
    "q": "Which of the following is the GREATEST security concern?",
    "o": [
     "The number of interfaces to be protected increases",
     "The number of teams to be coordinated increases",
     "The number of releases to be planned increases",
     "The number of documents to be maintained increases"
    ],
    "a": 0,
    "x": [
     "Correct. Each small program can be spoken to. So each one needs a lock.",
     "This makes work for the bosses. It opens no door to attackers.",
     "Many small versions are normal here. A machine helps with them.",
     "A lot of paper, but no open door."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A large application is split into 60 microservices that communicate with each other constantly."
   },
   {
    "q": "Which of the following controls would BEST prevent the release of vulnerable code?",
    "o": [
     "The build stops when a security check fails",
     "A security report is sent to the developers each week",
     "All developers attend training in secure coding",
     "A penetration test is performed after major releases"
    ],
    "a": 0,
    "x": [
     "Correct. It doesn't discuss, and it isn't in a hurry.",
     "By then, the code with the hole has been running for days.",
     "They make fewer mistakes, but not none.",
     "This finds the hole when it is already outside."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A DevSecOps pipeline builds and releases software automatically."
   },
   {
    "q": "What is the PRIMARY danger?",
    "o": [
     "A hole in one part is a hole in the whole program",
     "A part is written in another language than the rest",
     "A part can do more than you need",
     "A part gets new versions more often than you would like"
    ],
    "a": 0,
    "x": [
     "Correct. If the tyre is bad, the car is bad.",
     "This makes it harder to look after. A hole is worse.",
     "This costs a little space. Hardly more.",
     "New versions are work, but they also close holes."
    ],
    "n": 1,
    "s": "A program is put together from many finished parts that strangers have written."
   },
   {
    "q": "Which of the following should be verified FIRST?",
    "o": [
     "Whether the licence agreement permits it",
     "Whether the necessary tools are available",
     "Whether the employees have the required skills",
     "Whether the supplier still supports the program"
    ],
    "a": 0,
    "x": [
     "Correct. Most makers forbid it. Then it could end up in court.",
     "You can buy tools. But not permission after you have done it.",
     "This counts only if it is allowed.",
     "If he does, you can ask him. But first look into the contract."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company plans to reverse engineer a purchased program in order to understand how it works."
   },
   {
    "q": "Which of the following BEST describes this approach?",
    "o": [
     "Timeboxing",
     "Scope creep",
     "Crashing",
     "Prototyping"
    ],
    "a": 0,
    "x": [
     "Correct. The time is fixed, the size gives way.",
     "This is the opposite: the size grows without anybody agreeing.",
     "Here you pay for more people, so that the same work is done sooner.",
     "Here you build a quick model to show it to the users."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A release date is fixed. If time becomes short, the team drops the features with the lowest priority."
   },
   {
    "q": "Which of the following tests BEST corresponds to the definition of requirements?",
    "o": [
     "User acceptance testing",
     "Unit testing",
     "Integration testing",
     "Regression testing"
    ],
    "a": 0,
    "x": [
     "Correct. The users have said what they want. They also look whether they've got it.",
     "It belongs to the very bottom: to the single parts that were programmed.",
     "It belongs to the plan of how the parts fit together.",
     "It comes after every change and has no fixed place in the V."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A project follows the V-model. Each development stage on the left has a corresponding test on the right."
   },
   {
    "q": "Which of the following is the BEST indicator of a good design?",
    "o": [
     "High cohesion and low coupling",
     "High cohesion and high coupling",
     "Low cohesion and low coupling",
     "Low cohesion and high coupling"
    ],
    "a": 0,
    "x": [
     "Correct. Each part does ONE thing and needs the others as little as possible. If one breaks, the others go on.",
     "Each part does one thing, but it hangs on all the others.",
     "The parts are independent, but each one is a mix of everything.",
     "The worst of all: a mix of everything, and all parts hang together."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews the design of a large application that consists of many modules."
   },
   {
    "q": "What should have been looked at before this?",
    "o": [
     "Whether it has known holes, and what its licence allows",
     "Whether it was written by a well-known company",
     "Whether it is quicker than a part that he writes himself",
     "Whether many other programmers in the world are using it"
    ],
    "a": 0,
    "x": [
     "Correct. Free doesn't mean safe, and not always \"for everything\".",
     "Even well-known companies make mistakes.",
     "Good, but not the first question with payments.",
     "Many users are a good sign. But they all have the same hole."
    ],
    "n": 1,
    "s": "A programmer builds a free part from the internet into a program for payments."
   },
   {
    "q": "Which of the following controls is MOST important?",
    "o": [
     "Authentication and authorisation of every call",
     "Limitation of the number of calls per minute",
     "Encryption of the data in the database",
     "Signed confidentiality agreements with all partners"
    ],
    "a": 0,
    "x": [
     "Correct. Who are you, and may you see this? Every time, not only the first time.",
     "It keeps the system from drowning. It does not look at who is asking.",
     "It protects against stolen disks. The API still gives out the data.",
     "A promise on paper. It stops no stranger at the counter."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company provides customer data to its partners through an application programming interface (API)."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "The deposited code may not support the version in use",
     "The escrow agent may release the code to a third party",
     "The supplier may demand payment for the missing versions",
     "The company's developers may not know the language used"
    ],
    "a": 0,
    "x": [
     "Correct. It's like a key for the old lock.",
     "His contract forbids this. And here the trouble is another one: the code is old.",
     "This is about money. In an emergency you need the right code.",
     "They can learn it or find somebody. The wrong code helps nobody."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The source code of a critical application is held in escrow. The last deposit was made four versions ago."
   },
   {
    "q": "Which of the following is the BEST estimate according to PERT?",
    "o": [
     "6 days",
     "5 days",
     "7 days",
     "8 days"
    ],
    "a": 0,
    "x": [
     "Correct. 2 + 4 times 5 + 14 = 36. And 36 divided by 6 is 6.",
     "This is only the most likely number. PERT also looks at good and bad luck.",
     "This comes out if you add the three and divide by 3. But PERT counts the middle one four times.",
     "This is the middle between 2 and 14. It leaves out the most likely number."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "For one task, the best case is 2 days, the most likely case is 5 days and the worst case is 14 days."
   },
   {
    "q": "Who is MOST appropriate to override the failed check?",
    "o": [
     "An authorised person who records the reason",
     "The developer who understands the code best",
     "The product owner who needs the release",
     "The operator who monitors the pipeline"
    ],
    "a": 0,
    "x": [
     "Correct. An exception is allowed. But not in secret, and not by just anybody.",
     "He is in a hurry and would judge his own work.",
     "He sees the use, but not the danger. And he has no such right by himself.",
     "He looks whether it runs. Nobody has given him the right to decide this."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A security check in a DevSecOps pipeline has failed. The release is urgently needed."
   },
   {
    "q": "Which of the following should concern the IS auditor MOST?",
    "o": [
     "Testing and change control are often missing",
     "Development often takes longer than in IT",
     "The applications often look different from each other",
     "The licences of the tools often increase in price"
    ],
    "a": 0,
    "x": [
     "Correct. One day, the whole month's accounts hang on such a program.",
     "Mostly it is quicker. That is why people like it so much.",
     "This is not pretty, but it does no harm.",
     "This costs money. Wrong figures in the accounts cost more."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Employees in business departments develop their own applications with simple low-code tools."
   }
  ],
  "deep": [
   [
    "Estimating: strengths and limits",
    [
     "|Method|Good|Limit\n|Lines of code|Simple|Depends on the language, known late\n|Function points|Early, independent of language|Needs trained people\n|COCOMO|Turns size into effort|Only as good as the size estimate\n|Expert opinion|Fast|Depends on the expert\n|PERT|Handles uncertainty|Needs three honest estimates",
     "PERT example: best 4, likely 7, worst 16 days. (4 + 4 x 7 + 16) / 6 = 8 days."
    ]
   ],
   [
    "Building styles and their audit questions",
    [
     "|Style|Ask\n|Agile|Where is the evidence for each control?\n|Prototype|Were controls added before go-live?\n|Rapid development|Was quality given up for speed?\n|Object-oriented|Are shared objects tested and protected?\n|Components|Do we know every part and its weaknesses?\n|Web services|Is every call authenticated and logged?"
    ]
   ],
   [
    "Cohesion and coupling",
    [
     "Good modules have **high cohesion**: each does one job. They have **low coupling**: they depend little on each other. Then a change in one does not break the rest."
    ]
   ],
   [
    "Escrow in practice",
    [
     "A deposit must hold source code, build instructions, documents and keys to tools. Ask for a **verification test**: can a third party really build the software from it?"
    ]
   ]
  ],
  "case": {
   "title": "The locked box",
   "text": [
    "A supplier closes. The escrow agent releases the code. It is four years old and has no build instructions."
   ],
   "tasks": [
    "What went wrong?",
    "How is it prevented?"
   ],
   "answer": [
    "Deposits were not updated or tested, and nobody checked.",
    "Require a deposit with each release, include instructions and tools, test the build once a year, and have someone own the agreement."
   ]
  }
 },
 {
  "id": "d3h",
  "d": "d3",
  "n": "3.8",
  "title": "Data integrity and the tests you may forget",
  "why": "Small differences matter here: parity or checksum, alpha or beta, volume or stress. This floor sorts them out.",
  "story": "A payment file arrives with one digit changed. Nobody touched it. 'Lines drop bits,' says the network engineer. 'Then how did we catch it?' asks Adam.",
  "body": [
   [
    "Did the data arrive as it was sent?",
    [
     "- **Parity check**: adds one extra bit to each character. It catches a single wrong bit but can miss two.\n- **Checksum**: adds up a block of data. Stronger than parity.\n- **Cyclic redundancy check (CRC)**: a stronger calculation that also catches bursts of errors.\n- **Forward error correction**: sends enough extra data for the receiver to repair errors without asking again.\nNone of these stops a deliberate attacker, who can recalculate the value. For that you need a keyed hash or a digital signature."
    ]
   ],
   [
    "Database transactions you can trust: ACID",
    [
     "- **Atomicity**: all of it happens, or none of it.\n- **Consistency**: the rules of the database hold before and after.\n- **Isolation**: transactions do not disturb each other.\n- **Durability**: once saved, it stays saved, even after a crash."
    ]
   ],
   [
    "Two kinds of integrity in a database",
    [
     "**Relational integrity** checks values inside a table, such as a valid date. **Referential integrity** checks links between tables, so there is no order without a customer."
    ]
   ],
   [
    "Tests by who does them",
    [
     "**Alpha testing** is done by internal users. **Beta testing** is done by real outside users before full release."
    ]
   ],
   [
    "Tests by what they push",
    [
     "- **Volume test**: a large amount of data.\n- **Stress test**: a very heavy load, such as many users at once.\n- **Recovery test**: does it come back after a crash?\n- **Sociability test**: does it live peacefully with the other systems on the same platform?"
    ]
   ],
   [
    "The official go-ahead",
    [
     "**Certification** is the technical check that controls meet requirements. **Accreditation** is management's formal decision to accept the remaining risk and let the system run."
    ]
   ]
  ],
  "terms": [
   [
    "Parity check",
    "One extra bit per character that reveals a single-bit error."
   ],
   [
    "Checksum",
    "A calculated total that reveals changes in a block of data."
   ],
   [
    "Cyclic redundancy check",
    "A strong calculation that detects transmission errors, including bursts (CRC)."
   ],
   [
    "Forward error correction",
    "Extra data that lets the receiver repair errors by itself."
   ],
   [
    "Atomicity",
    "All of a transaction happens, or none of it."
   ],
   [
    "Isolation",
    "Transactions running together do not disturb each other."
   ],
   [
    "Alpha testing",
    "Early testing by internal users."
   ],
   [
    "Beta testing",
    "Testing by real outside users before full release."
   ],
   [
    "Sociability testing",
    "Checking that a new system works alongside existing ones."
   ],
   [
    "Accreditation",
    "Management's formal decision to let a system operate."
   ]
  ],
  "tests": [
   "Ask for signed test results and match them to requirements.",
   "Check that defects accepted at go-live have an owner and a date."
  ],
  "traps": [
   "A checksum catches accidents, not attackers. An attacker can change the data and the checksum.",
   "Certification is a technical evaluation. Accreditation is a management decision."
  ],
  "recap": [
   "Transfer debited but not credited::atomicity failed",
   "New system slows down others on the server::sociability test missed",
   "Management accepts the risk of operating::accreditation"
  ],
  "order": [
   [
    "Order a system's official approval",
    [
     "Define the security requirements",
     "Test the controls against them",
     "Report the remaining risk",
     "Management accepts the risk",
     "The system goes live"
    ],
    "Testing is certification. Accepting the risk is accreditation."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following database properties was MOST clearly violated?",
    "o": [
     "Atomicity",
     "Isolation",
     "Durability",
     "Availability"
    ],
    "a": 0,
    "x": [
     "Correct. A transfer has two halves. Either both happen, or neither.",
     "This is about two people who work at the same time.",
     "This is about things that were saved and then disappear.",
     "It means that the system can be reached. It is no promise of a transaction."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A power failure occurs during a transfer between two bank accounts. One account has been debited, but the other has not been credited."
   },
   {
    "q": "Which of the following controls would BEST detect such a change?",
    "o": [
     "Digital signature",
     "Parity check",
     "Checksum",
     "Cyclic redundancy check"
    ],
    "a": 0,
    "x": [
     "Correct. Only the sender can make it. If a word is changed, it no longer fits.",
     "It finds a single wrong bit. An attacker easily gets round it.",
     "The attacker changes the message and works out the sum again.",
     "It is good against noise on the line, not against a clever person."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company is concerned that messages could be altered deliberately during transmission."
   },
   {
    "q": "Which of the following tests was MOST likely omitted?",
    "o": [
     "Sociability testing",
     "User acceptance testing",
     "Volume testing",
     "Recovery testing"
    ],
    "a": 0,
    "x": [
     "Correct. It looks whether the new one gets along with the old ones.",
     "It looks whether the new one does what the users want.",
     "It looks whether the new one can deal with a lot of data.",
     "It looks whether the new one comes back after a crash."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A new application was installed on a server. Since then, two existing applications on the same server have been unstable."
   },
   {
    "q": "Who is MOST appropriate to do this?",
    "o": [
     "A senior manager with responsibility for the risk",
     "The security specialist who has tested the controls",
     "The IS auditor who has reviewed the project",
     "The project manager who has led the development"
    ],
    "a": 0,
    "x": [
     "Correct. This is called accreditation. It's a decision, not a test.",
     "He says how good the locks are. He does not decide whether to open the shop.",
     "He gives an opinion. If he decided, he could no longer check it freely.",
     "He wants to be finished. The danger stays with the business."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Before go-live, someone must formally accept the remaining risk of a system."
   },
   {
    "q": "Which of the following BEST describes this type of testing?",
    "o": [
     "Beta testing",
     "Alpha testing",
     "Regression testing",
     "System testing"
    ],
    "a": 0,
    "x": [
     "Correct. Real people, outside the house.",
     "This comes before it, inside the company.",
     "This looks whether old things still work after a change.",
     "This is done by the company's own testers with the whole system."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A software company asks 200 customers to use a nearly finished product at home and to report any problems."
   },
   {
    "q": "Which of the following techniques is MOST appropriate?",
    "o": [
     "Forward error correction",
     "Cyclic redundancy check",
     "Parity checking",
     "Data encryption"
    ],
    "a": 0,
    "x": [
     "Correct. So much extra is sent that the receiver can repair the mistake himself.",
     "The receiver notices the mistake, but has to ask for the data again.",
     "It notices some mistakes and can't repair any.",
     "It hides the data from others. It repairs nothing."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Data is sent to a satellite with a long transmission delay. Repeated transmission of damaged data is very costly."
   },
   {
    "q": "Which of the following mechanisms should concern the auditor MOST if it is the only protection?",
    "o": [
     "Cyclic redundancy check",
     "Digital signature",
     "Hash value calculated with a secret key (HMAC)",
     "Hash value signed by the sender"
    ],
    "a": 0,
    "x": [
     "Correct. The attacker changes the message and simply works out the CRC again.",
     "Only the sender can make it. This is good protection.",
     "Without the key, the attacker can't make a new one that fits.",
     "If the message is changed, the signed hash no longer fits."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor evaluates how a company protects messages against deliberate changes by an attacker."
   },
   {
    "q": "Which of the following database properties was MOST clearly violated?",
    "o": [
     "Isolation",
     "Atomicity",
     "Durability",
     "Referential integrity"
    ],
    "a": 0,
    "x": [
     "Correct. Each should be able to work as if he were alone.",
     "This is about one transfer that is only half done.",
     "This is about saved data that must not disappear.",
     "This is about links between tables, such as order and customer."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Two users change the same record at the same time. Each of them sees incomplete changes made by the other."
   },
   {
    "q": "Which of the following database properties was MOST clearly violated?",
    "o": [
     "Durability",
     "Atomicity",
     "Isolation",
     "Consistency"
    ],
    "a": 0,
    "x": [
     "Correct. What was saved must still be there after a crash.",
     "Here nothing was half done. The order was complete, and then it was gone.",
     "No second person was involved.",
     "No rule about the content was broken. The order disappeared."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A web shop confirms that an order has been saved. After a power failure, the order no longer exists."
   },
   {
    "q": "Which of the following tests is MOST appropriate?",
    "o": [
     "Stress test",
     "Performance test",
     "Volume test",
     "Recovery test"
    ],
    "a": 0,
    "x": [
     "Correct. It goes past the limit and shows where and how it breaks.",
     "It looks whether it is quick enough on a normal day.",
     "It looks whether it can deal with very much data.",
     "It looks whether it comes back after a crash."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company wants to know how its website behaves when the load goes far beyond the expected maximum."
   },
   {
    "q": "Which of the following tests would MOST likely have revealed this problem before the release?",
    "o": [
     "Regression testing",
     "Unit testing of the tax module",
     "Stress testing of the application",
     "Alpha testing of a new version"
    ],
    "a": 0,
    "x": [
     "Correct. You test the old parts again, even those that nobody has touched.",
     "The tax part is fine. The trouble is next door.",
     "It has nothing to do with too many users.",
     "This is a first try with people from the company. It does not go through all the old parts."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A small defect in the tax module was corrected. After the release, the invoice module no longer works."
   },
   {
    "q": "Which of the following is the BEST solution?",
    "o": [
     "Production data in which names and numbers are masked",
     "Production data that is older than five years",
     "Production data that is stored in encrypted form",
     "Production data that only senior testers may use"
    ],
    "a": 0,
    "x": [
     "Correct. It looks real, but it isn't about anybody.",
     "The people in it still exist and can be found.",
     "When the testers open it, they see everything.",
     "Fewer people see it, but they still see real customers."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Testers need realistic data. However, no customer may be identifiable."
   },
   {
    "q": "Which of the following BEST describes certification?",
    "o": [
     "A technical evaluation of the system's security controls",
     "A management decision to accept the remaining risk",
     "A confirmation by users that the system meets their needs",
     "A periodic review of the system by an external auditor"
    ],
    "a": 0,
    "x": [
     "Correct. A specialist checks whether the locks are good. After that, a boss decides.",
     "This is the second step: the accreditation.",
     "This is the acceptance test by the users.",
     "This may come later. It is no step before the start."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A system must be certified and accredited before it may be put into operation."
   },
   {
    "q": "Which of the following controls BEST enforces this rule?",
    "o": [
     "Foreign key constraint",
     "Mandatory input field",
     "Limit check on the order amount",
     "Unique order number"
    ],
    "a": 0,
    "x": [
     "Correct. The order must point to a real customer. If not, the database itself refuses it.",
     "Something must be written there. It could be a customer who doesn't exist.",
     "It looks at the money, not at the customer.",
     "It makes sure that no order is there twice."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "In an order database, every order must belong to an existing customer."
   },
   {
    "q": "Which of the following is the PRIMARY advantage of this approach?",
    "o": [
     "It verifies the logic paths within the program",
     "It verifies that the program meets user expectations",
     "It verifies that the program is easy to operate",
     "It verifies that the program can support many users"
    ],
    "a": 0,
    "x": [
     "Correct. You see paths that hardly anybody ever takes, and try them out too.",
     "For this you don't need the code. The users look at the result.",
     "You see this on the screen, not in the code.",
     "For this there is the load test."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A test team has access to the source code of an application and plans white box tests."
   },
   {
    "q": "Which of the following questions should the IS auditor ask FIRST?",
    "o": [
     "Do the test cases cover all requirements?",
     "Were the test cases executed on schedule?",
     "Were the test cases created with a modern tool?",
     "Were the test cases approved by the project manager?"
    ],
    "a": 0,
    "x": [
     "Correct. 200 good tests of the same thing prove little.",
     "Quick or slow: this says nothing about the program.",
     "A good tool can also test the wrong thing.",
     "His signature does not show whether something is missing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A test team reports that all 200 test cases were passed."
   }
  ],
  "deep": [
   [
    "Error checks compared",
    [
     "|Check|Finds|Misses\n|Parity|One wrong bit|Two wrong bits\n|Checksum|Most changes in a block|Changes that cancel out\n|CRC|Nearly all accidental errors|Deliberate change with a new CRC\n|Hash|Any change, if the hash itself is safe|Change if the attacker replaces both\n|Keyed hash (HMAC)|Change and false sender|Cannot prove which of two key holders sent it\n|Digital signature|Change and false sender, with proof|Needs a trusted certificate"
    ]
   ],
   [
    "Testing approaches",
    [
     "**Bottom-up**: test small units first. Errors in key modules are found early. **Top-down**: test main functions first. Errors in the interface are found early, and users see progress sooner.\n**White box** looks inside the code. **Black box** looks only at input and output. **Regression** uses the same data as before, so results can be compared."
    ]
   ],
   [
    "Test data methods",
    [
     "|Method|How\n|Test deck|Prepared entries through the real program\n|Base case|A full set of agreed cases, run again after changes\n|Parallel simulation|Real data through the auditor's own program\n|Parallel operation|Old and new system on the same data\n|Tracing and tagging|Marked transactions followed through"
    ]
   ]
  ],
  "case": {
   "title": "The busy till",
   "text": [
    "A new stock system passes every test. On Saturday it stops: 4,000 users, not 400."
   ],
   "tasks": [
    "Which test was missing?",
    "Who should have asked?"
   ],
   "answer": [
    "Stress and performance testing at realistic peak load.",
    "The business should state the expected peak in the requirements, testers should prove it, and the auditor should check that this evidence exists before go-live."
   ]
  }
 },
 {
  "id": "d3i",
  "d": "d3",
  "n": "3.9",
  "title": "Starting, buying and closing the right way",
  "why": "Projects fail at the edges: a vague start, a rushed purchase, a silent ending. This floor looks at all three.",
  "story": "The new servers arrive. They are fast, new and do not fit the racks. 'Who wrote the requirements?' asks Adam. 'We copied the brochure,' says the buyer.",
  "body": [
   [
    "Starting well",
    [
     "A project begins with a charter or terms of reference: goals, scope, sponsor, limits. Goals should be **SMART**: specific, measurable, attainable, realistic and time-bound.\nAn **object breakdown structure (OBS)** shows the parts of the finished product. The **work breakdown structure (WBS)** shows the tasks needed to make them.\nKnow the difference: a **portfolio** is all your projects, a **program** is a group of related projects, and a **project** has one goal and an end."
    ]
   ],
   [
    "The three levers",
    [
     "Time, cost and scope (or quality) pull on each other. Change one and another moves. Honest projects say so openly."
    ]
   ],
   [
    "Buying hardware",
    [
     "Write what you need, not a brand: workload, growth, security, support and how it fits with what you have. Then send an **invitation to tender** or **request for proposal**. Compare with fixed criteria:\n- **Turnaround time**: from asking to getting the result.\n- **Response time**: how fast it answers.\n- **Throughput**: how much work it does in a period.\n- **Workload** and **capacity**: how much it can handle.\nTest with a **benchmark** that looks like your real work, and call other customers."
    ]
   ],
   [
    "Buying software",
    [
     "Check requirements, vendor stability, support, licence terms, access to source code, security updates, customisation and delivery dates. Agree on **acceptance testing before the final payment**."
    ]
   ],
   [
    "Building the technology underneath",
    [
     "Review what exists, analyse needs, design, get a proof of concept, buy, install, test and hand over. The auditor asks early: were security, capacity and recovery part of the design?"
    ]
   ],
   [
    "Closing well",
    [
     "Close with sponsor sign-off, handed-over documents, open issues given to named owners, a finished contract and lessons learned. A **post-project review** looks at how the project ran. The **post-implementation review** comes later and looks at the benefits."
    ]
   ]
  ],
  "terms": [
   [
    "Object breakdown structure",
    "A picture of the parts that make up the finished product (OBS)."
   ],
   [
    "SMART goals",
    "Goals that are specific, measurable, attainable, realistic and time-bound."
   ],
   [
    "Program",
    "A group of related projects managed together."
   ],
   [
    "Invitation to tender",
    "A formal request for suppliers to offer against stated needs."
   ],
   [
    "Turnaround time",
    "Time from submitting a job to getting the result."
   ],
   [
    "Throughput",
    "The amount of work done in a set period."
   ],
   [
    "Proof of concept",
    "A small trial that shows an idea works."
   ],
   [
    "Post-project review",
    "A look back at how the project was run."
   ]
  ],
  "tests": [
   "Compare the winning offer with the published criteria.",
   "Check that final payment came after signed acceptance."
  ],
  "traps": [
   "OBS shows the product. WBS shows the work.",
   "Pay the last part only after acceptance tests have passed."
  ],
  "recap": [
   "Parts of the product::OBS",
   "Tasks to be done::WBS",
   "Work completed per hour::throughput"
  ],
  "order": [
   [
    "Order a hardware purchase",
    [
     "Define needs and growth",
     "Send the request to suppliers",
     "Compare with fixed criteria",
     "Test with a realistic benchmark",
     "Sign the contract",
     "Accept after testing"
    ],
    "Criteria set before the offers arrive keep the choice fair."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following should be the IS auditor's GREATEST concern?",
    "o": [
     "Competition is restricted without a justified reason",
     "Delivery may be delayed due to high demand for the model",
     "The model may be discontinued by the manufacturer",
     "The warranty period of the model may be too short"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps there is something better or cheaper. Write down what you need, not what it's called.",
     "This can happen with any model. You can agree on a date.",
     "Every model ends one day. This is no reason to shut others out.",
     "This can be settled in the contract."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An invitation to tender for servers specifies a single brand and model as the only acceptable choice."
   },
   {
    "q": "Which of the following measures is MOST appropriate?",
    "o": [
     "Throughput",
     "Response time",
     "Turnaround time",
     "Availability"
    ],
    "a": 0,
    "x": [
     "Correct. How much gets done in a certain time.",
     "How long you wait for an answer after a click.",
     "How long it takes from handing in a job until you get it back.",
     "For what part of the time the system can be used."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management wants to know how many orders a system can process within one hour."
   },
   {
    "q": "When is it MOST appropriate to define the evaluation criteria?",
    "o": [
     "Before the proposals are received",
     "After all proposals have been received",
     "When the proposals have been reduced to two",
     "During the negotiation with the preferred supplier"
    ],
    "a": 0,
    "x": [
     "Correct. Afterwards you could choose the points so that your favourite wins.",
     "Then somebody already knows who is strong in what.",
     "Then the most important choice has already been made without any rules.",
     "There is nothing left to compare then."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has invited several suppliers to submit proposals for new software."
   },
   {
    "q": "Which of the following is the BEST recommendation by the IS auditor?",
    "o": [
     "Assign each defect to a responsible person with a due date",
     "Record each defect in the final project report",
     "Reopen the project until all defects are corrected",
     "Monitor whether users report the defects again"
    ],
    "a": 0,
    "x": [
     "Correct. Otherwise it stays open for ever.",
     "Then it stands on paper. Nobody repairs it.",
     "Far too large a step for three mistakes.",
     "They are known. Waiting for complaints helps nobody."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A project was closed last week. Three known defects have no owner."
   },
   {
    "q": "Which of the following is the MOST likely consequence?",
    "o": [
     "The scope or the quality will be reduced",
     "The cost will decrease because of the shorter duration",
     "The benefits will increase because of the earlier start",
     "The risks will decrease because of the shorter duration"
    ],
    "a": 0,
    "x": [
     "Correct. Time, money and size hang together. If you pull at one, another gives way.",
     "In a hurry, things mostly get dearer, not cheaper.",
     "Perhaps they come earlier. But first the team has to manage it.",
     "A hurry brings more dangers, not fewer."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The deadline of a project is moved forward by one month. The budget remains unchanged."
   },
   {
    "q": "Which of the following provides the BEST evidence?",
    "o": [
     "A benchmark test with data similar to the company's own",
     "A reference from a customer with 500 orders a day",
     "Performance figures measured by the manufacturer",
     "A contractual guarantee of sufficient performance"
    ],
    "a": 0,
    "x": [
     "Correct. Seeing it is better than hearing it.",
     "This customer has far fewer orders. It says little about you.",
     "He has measured under the best conditions.",
     "You may get money if it fails. But you don't know whether it will."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A supplier claims that its system can process the 10,000 orders a day that a company expects."
   },
   {
    "q": "Which of the following documents should be prepared FIRST?",
    "o": [
     "The project charter, with goals and authority",
     "The project schedule, with tasks and dates",
     "The test plan, with methods and criteria",
     "The contract with the firm that will carry out the work"
    ],
    "a": 0,
    "x": [
     "Correct. Without it, the project manager has no rights at all.",
     "You can plan the days only when you know the goal.",
     "It comes when it is clear what will be built.",
     "You sign it when you know what you want."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management has decided to start a new project."
   },
   {
    "q": "What should the buyers do FIRST?",
    "o": [
     "Look whether everything that is needed is in this offer",
     "Take it quickly, before the firm notices its mistake",
     "Leave it out, because the price is so far from the others",
     "Ask the other three to go down to 60,000 as well"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps something is missing that you have to pay for later.",
     "Then you may get just what you have paid for.",
     "Perhaps the firm is simply clever. First look, then judge.",
     "First you have to know whether the 60,000 are for the same thing."
    ],
    "n": 1,
    "s": "Three firms ask for about 100,000. A fourth one asks for only 60,000."
   },
   {
    "q": "Which of the following BEST meets the SMART criteria?",
    "o": [
     "From 30 June, refunds are paid within three days",
     "In future, refunds are paid considerably faster",
     "From tomorrow, every customer is fully satisfied",
     "By 30 June, refunds are among the best in the industry"
    ],
    "a": 0,
    "x": [
     "Correct. Exact, countable, and with a date.",
     "How much faster, and from when? Nobody can check it.",
     "It has a date, but nobody can reach it.",
     "It has a date. But what is \"among the best\", and who counts it?"
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A project team proposes several goals for the refund process."
   },
   {
    "q": "Which of the following terms BEST describes this period of two hours?",
    "o": [
     "Turnaround time",
     "Response time",
     "Throughput",
     "Downtime"
    ],
    "a": 0,
    "x": [
     "Correct. From handing in to getting back.",
     "From a click to the answer on the screen. Mostly only seconds.",
     "How many jobs are done in an hour.",
     "The time in which the system does not work at all."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A department submits a job to the computer centre at 9 a.m. The results are delivered at 11 a.m."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Try it out with data from your own daily work",
     "Ask the seller to show the program again, with all its functions",
     "Ask the seller for a list of all his customers",
     "Buy it, because it ran without a mistake"
    ],
    "a": 0,
    "x": [
     "Correct. With his own data every seller looks good.",
     "You see more of it. But it's still his data, and there it always runs well.",
     "Good as a second step. But their work is different from yours.",
     "He has prepared just this."
    ],
    "n": 1,
    "s": "A seller shows his program. He has brought his own data, and everything runs perfectly."
   },
   {
    "q": "Who is MOST appropriate to accept the system formally?",
    "o": [
     "The business owner",
     "The project manager",
     "The head of IT operations",
     "The IS auditor"
    ],
    "a": 0,
    "x": [
     "Correct. He will use it and answer for it. He knows whether it's what he needs.",
     "He has delivered it. He can't accept his own work.",
     "He will run it. He doesn't know whether it fits the warehouse.",
     "He gives an opinion about the checks. He does not take over the system."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A new warehouse system has been completed and tested."
   },
   {
    "q": "Which of the following BEST describes a program?",
    "o": [
     "A group of related projects that serve a common goal",
     "A project with a duration of more than one year",
     "A project in which application software is developed",
     "The totality of all projects carried out by a company"
    ],
    "a": 0,
    "x": [
     "Correct. Each project does its part. Together they reach something larger.",
     "A long project is still one project.",
     "The same word, but here it doesn't mean software.",
     "This is called the portfolio."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management discusses whether several related initiatives should be managed as a program instead of separate projects."
   },
   {
    "q": "Which of the following is the PRIMARY reason for this meeting?",
    "o": [
     "To improve the management of future projects",
     "To obtain formal acceptance of the deliverables",
     "To evaluate the performance of each team member",
     "To assign the remaining defects to responsible persons"
    ],
    "a": 0,
    "x": [
     "Correct. These are lessons learned. They must be written down, or they're gone.",
     "This is done by the business owner, with a signature.",
     "People would no longer speak openly then.",
     "This must be done too, but it's not why they talk about good and bad."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "At the end of a project, the team discusses what went well and what did not."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "Known problems remain unresolved",
     "Lessons learned are not documented",
     "Project costs are reported too low",
     "The project team is released too late"
    ],
    "a": 0,
    "x": [
     "Correct. The team is gone, and everybody thinks that somebody else will do it.",
     "A pity for the next project. The open tasks hurt today.",
     "Eleven small tasks hardly change the sum.",
     "The other way round: it is gone, and nobody is left for the tasks."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A project is being closed. Eleven remaining tasks have not been assigned to anyone."
   }
  ],
  "deep": [
   [
    "Three words, three sizes",
    [
     "|Level|Question|Ends?\n|Portfolio|Are these the right investments?|No\n|Program|Do these projects work together?|Yes, when benefits arrive\n|Project|Did we deliver this?|Yes"
    ]
   ],
   [
    "Roles in a project",
    [
     "|Role|Does\n|Senior management|Commits and supports\n|Sponsor|Owns the business case, provides money\n|Steering committee|Directs, decides on big changes\n|Project manager|Runs the work each day\n|Users|State needs, test, accept\n|Quality assurance|Checks results against standards\n|Security officer|Makes sure protection is built in"
    ]
   ],
   [
    "Choosing hardware: what to compare",
    [
     "Turnaround time, response time, throughput, workload, compatibility, capacity, utilisation, support, security, cost over life. Weight each one **before** offers arrive."
    ]
   ],
   [
    "Changes and trouble on the way",
    [
     "Every change request: what, why, cost, time, risk, decision. Keep a risk list with owners. Watch the **critical path**: a delay there delays everything. Shortening it by adding people is called **crashing**. Doing tasks at the same time is **fast tracking**. Both add risk."
    ]
   ]
  ],
  "case": {
   "title": "The perfect demo",
   "text": [
    "A supplier's demo is excellent. The contract is signed the same week. In use, the system needs 40 seconds per customer."
   ],
   "tasks": [
    "What was missed?",
    "What should the process be?"
   ],
   "answer": [
    "Performance needs were not written down or tested, and the decision came too fast.",
    "Define response time, test with real volumes, call existing customers, put the measure in the contract, and pay the last part after acceptance."
   ]
  }
 },
 {
  "id": "d3j",
  "d": "d3",
  "n": "3.10",
  "title": "Pictures of a system, and project methods by name",
  "why": "Before anything is built, people draw it. You won't have to draw, but you should know what each picture shows, and which project method uses which idea.",
  "story": "The analyst puts four diagrams on the wall. Adam feels lost. 'Ask one question of each,' says Daniel. 'What does this show me: data moving, data stored, a user's goal or a rule?'",
  "body": [
   [
    "Four pictures worth knowing",
    [
     "- **Data flow diagram**: how data moves between people, processes and stores. Auditors use it to find where controls should be.\n- **Entity relationship diagram (ERD)**: the things you keep data about, and how they are linked. One customer has many orders.\n- **Use case**: what a user wants to do with the system, step by step. **UML** is the standard set of symbols for such pictures.\n- **State diagram**: the stages an item passes through, such as draft, approved and paid."
    ]
   ],
   [
    "Rules that are hard to say in words",
    [
     "A **decision table** lists every mix of conditions and what to do in each. A **decision tree** shows the same as branches. Both help testers, because every row or branch becomes a test case."
    ]
   ],
   [
    "Project methods by name",
    [
     "- **PMBOK**: the Project Management Institute's guide to good project practice. It is a body of knowledge, not a step-by-step method.\n- **PRINCE2**: a method that splits a project into controlled stages. At the end of each, the board decides whether the business case still holds.\n- **Scrum**: short sprints, a product owner who sets priorities, a Scrum master who removes obstacles."
    ]
   ],
   [
    "Keeping programs safe between people",
    [
     "**Program library control software** keeps test and production copies apart. Developers take a copy out of production, change it in the test library, and someone else moves it back after approval. The **source and executable** must match: the code you review must be the code that runs."
    ]
   ],
   [
    "Checks that belong in the design",
    [
     "Ask early: who may enter data, who approves, what is recorded, and what happens when it fails? A control added on paper costs an hour. The same control added after go-live may cost a month."
    ]
   ],
   [
    "Making technology fit the need",
    [
     "**Requirements traceability** links each need to its design, its test and its result. If a need has no test, nobody has proved it works. If a feature has no need, ask why it was built."
    ]
   ]
  ],
  "terms": [
   [
    "Data flow diagram",
    "A picture of how data moves between people, processes and stores."
   ],
   [
    "Entity relationship diagram",
    "A picture of the things data is kept about and how they are linked."
   ],
   [
    "Use case",
    "A description of how a user reaches a goal with a system."
   ],
   [
    "UML",
    "A standard set of symbols for drawing software designs."
   ],
   [
    "Decision table",
    "A table that lists every mix of conditions and the action for each."
   ],
   [
    "PMBOK",
    "A guide to good project management practice from the Project Management Institute."
   ],
   [
    "PRINCE2",
    "A project method with controlled stages and a check of the business case at each one."
   ],
   [
    "Product owner",
    "The person in Scrum who decides what is most valuable to build next."
   ],
   [
    "Library control software",
    "Software that separates test and production programs and records changes."
   ],
   [
    "Requirements traceability",
    "Links from each need to its design, test and result."
   ]
  ],
  "tests": [
   "Take five needs from the requirements list and follow each to its test and result.",
   "Compare the date and size of source and executable for critical programs.",
   "Check who can write to the production library, and compare the list with job roles."
  ],
  "traps": [
   "A data flow diagram shows movement. An entity relationship diagram shows structure. The exam swaps them.",
   "The Scrum master does not set priorities. The product owner does."
  ],
  "recap": [
   "Data moving::data flow diagram",
   "Data linked::entity relationship diagram",
   "Every mix of conditions::decision table",
   "Need to test to result::traceability"
  ],
  "order": [
   [
    "Put a program change in the right order",
    [
     "The change is requested and approved",
     "A copy moves from production to the test library",
     "The developer makes the change",
     "Users and testers accept the result",
     "Someone else moves it to production"
    ],
    "The developer never moves their own change to production."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following documents would be MOST helpful?",
    "o": [
     "Data flow diagram",
     "Entity relationship diagram",
     "Organisation chart",
     "State transition diagram"
    ],
    "a": 0,
    "x": [
     "Correct. It shows the way of the data, with arrows.",
     "It shows which things are stored and belong together, not how they move.",
     "It shows departments and bosses.",
     "It shows which stages one thing goes through, such as \"ordered, paid, sent\"."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor wants to understand where personal data enters a system, how it is processed and where it leaves the system."
   },
   {
    "q": "Which of the following tools would be MOST helpful?",
    "o": [
     "Decision table",
     "Data flow diagram",
     "Work breakdown structure",
     "Defect list"
    ],
    "a": 0,
    "x": [
     "Correct. Each case has its own column. If a column has no tick, a test is missing.",
     "It shows the way of the data, not the rules.",
     "It cuts the work into small pieces. The cases are not in it.",
     "It shows what was found, not what was forgotten."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A loan system has to handle 14 combinations of income, age and credit history. Testers repeatedly overlook some of them."
   },
   {
    "q": "Who is MOST appropriate to decide on this request?",
    "o": [
     "The product owner",
     "The Scrum master",
     "The development team",
     "The department head"
    ],
    "a": 0,
    "x": [
     "Correct. He keeps the list and says what comes first.",
     "He helps the team to work well. He does not choose what is built.",
     "It says how much work it is, not what is most useful.",
     "He sees only his own department."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "In a Scrum project, a department head asks for a new feature to be developed before all others."
   },
   {
    "q": "Which of the following is the BEST method?",
    "o": [
     "Recompile the source code and compare the result",
     "Compare the version numbers of code and program",
     "Compare the dates of code and program",
     "Obtain a written confirmation from the developer"
    ],
    "a": 0,
    "x": [
     "Correct. If both are the same, the text is the right one.",
     "A number can be typed in by anybody.",
     "The date can fit, and still something was changed.",
     "This is his word, no proof."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor has reviewed the source code of an application. She now wants to confirm that the program in production was created from this code."
   },
   {
    "q": "Which of the following should the project board do FIRST?",
    "o": [
     "Decide whether the project is still justified",
     "Approve the budget for the next stage",
     "Request a more detailed plan for the next stage",
     "Replace the project manager before the next stage"
    ],
    "a": 0,
    "x": [
     "Correct. That's what the end of a stage is for.",
     "First ask whether there should be a next stage at all.",
     "A better plan does not bring back the lost benefit.",
     "Perhaps he isn't the reason. And the question would stay the same."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "At the end of a PRINCE2 stage, the project cost has doubled and the expected benefit has halved."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The rule may not work, and this may remain unnoticed",
     "The rule may slow down the processing of payments",
     "The rule may have been added after the test was planned",
     "The rule may be unknown to some of the users"
    ],
    "a": 0,
    "x": [
     "Correct. What nobody has tested, nobody knows.",
     "This was known when the rule was made.",
     "This could be the reason. The danger is that nobody knows whether it works.",
     "The system should stop them, even if they don't know it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The requirements state that payments above 100,000 need two approvals. An IS auditor finds no test case for this rule."
   },
   {
    "q": "When is this advice MOST effective?",
    "o": [
     "During the definition of requirements and design",
     "During the user acceptance test",
     "During the final review before go-live",
     "During the first months of operation"
    ],
    "a": 0,
    "x": [
     "Correct. A line on paper costs an hour.",
     "Then the system is finished, and changes are expensive.",
     "Then hardly anything can be changed without moving the date.",
     "By then the damage may have happened."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company plans to develop a new system and wants advice from internal audit on the necessary controls."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "Unauthorised code may be placed in production",
     "Tested code may be placed in production too late",
     "Production may contain code without documentation",
     "Production may contain several versions of one program"
    ],
    "a": 0,
    "x": [
     "Correct. By mistake, or on purpose. Nobody would notice.",
     "He can do it himself, so it is quick. Too quick.",
     "This makes later work harder. Secret code is worse.",
     "This makes a mess, but somebody would notice it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A developer can transfer programs to the production library without the involvement of another person."
   },
   {
    "q": "Which of the following BEST describes PMBOK?",
    "o": [
     "A guide to good practice that is adapted to each project",
     "A method with fixed stages and a decision after each one",
     "A framework with short cycles of two to four weeks",
     "A standard that rates the maturity of project processes"
    ],
    "a": 0,
    "x": [
     "Correct. It tells you what has proved good. You take what fits.",
     "This describes PRINCE2.",
     "This describes Scrum.",
     "Such ratings exist too, for example with CMMI. PMBOK gives no marks."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company considers PMBOK as a basis for managing its projects."
   },
   {
    "q": "Which of the following can the auditor BEST determine from it?",
    "o": [
     "How the stored data items are related to each other",
     "How the data moves from one process to the next",
     "How the users move from one screen to the next",
     "How the servers are connected to each other"
    ],
    "a": 0,
    "x": [
     "Correct. \"One customer has many orders.\"",
     "This is shown by the data flow diagram.",
     "This is a drawing of the screens.",
     "This is the network diagram."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor receives the entity relationship diagram of an application."
   }
  ],
  "deep": [
   [
    "Which picture answers which question?",
    [
     "|Picture|Shows|Auditor uses it to\n|Data flow diagram|Data moving|Find control points and exits\n|Entity relationship diagram|Data linked|Check keys and integrity rules\n|Use case|A user's goal|Check who may do what\n|State diagram|Stages of an item|Find steps that can be skipped\n|Decision table|Rules|Check that every case is tested\n|Flowchart|Steps in a process|Understand and walk through it"
    ]
   ],
   [
    "Decision table example",
    [
     "|Condition|Case 1|Case 2|Case 3|Case 4\n|Amount above limit?|No|No|Yes|Yes\n|New supplier?|No|Yes|No|Yes\n|Action|Pay|Verify, then pay|Second approval|Verify and second approval",
     "Two yes or no conditions give four cases. Three give eight. If the test file has only six, two are missing."
    ]
   ],
   [
    "Methods compared",
    [
     "|Method|Idea|Watch out for\n|PMBOK|Good practice by area|Using all of it on a small project\n|PRINCE2|Stages and business case|Paperwork without decisions\n|Scrum|Short sprints, ranked work|Missing evidence of controls\n|Waterfall|One stage after another|Late discovery of mistakes"
    ]
   ],
   [
    "Program libraries",
    [
     "|Library|Who may write to it\n|Development|Developers\n|Test or quality|Testers, after hand-over\n|Production source|Only the release role\n|Production executable|Only the release role",
     "**Check-out** stops two people from changing the same program at once. **Audit trail** shows who changed what and when. An **emergency** change uses the same record, only faster, with approval after the event."
    ]
   ]
  ],
  "case": {
   "title": "The missing row",
   "text": [
    "Refunds above 1,000 need approval. In March, 14 refunds of exactly 1,000.00 were paid to one customer without approval. The program worked as designed."
   ],
   "tasks": [
    "What is the weakness?",
    "How would a decision table have helped?"
   ],
   "answer": [
    "The rule says 'above 1,000', so exactly 1,000 passes. The design left a gap at the border, and nobody looked at many refunds to one customer.",
    "It forces the team to write down every case, including 'equal to the limit' and 'several refunds to the same person'. Each row then gets a test. The auditor also checks the 14 refunds for fraud."
   ]
  }
 }
]);
