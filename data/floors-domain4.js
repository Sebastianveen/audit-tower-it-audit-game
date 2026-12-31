DATA("floors-domain4", [
 {
  "id": "d4a",
  "d": "d4",
  "n": "4.1",
  "title": "What IT is made of, and who owns it",
  "why": "You cannot protect or audit what you do not know you have. Questions test inventories, end-of-life risk, licensing and disposal.",
  "story": "Adam asks for a list of Duskmere's servers. IT sends three spreadsheets that disagree. One lists a server that was scrapped two years ago; none lists the twelve laptops a branch bought on its own.",
  "body": [
   [
    "The parts of IT",
    [
     "**Hardware**: servers, storage (disk arrays, SAN, NAS), end-user devices, network equipment (routers, switches, firewalls, wireless access points). **Software**: operating systems, middleware, databases, applications, utilities. **Facilities**: data centre power, cooling and fire protection. **Services**: cloud and outsourced services. Each part has risks: failure, misconfiguration, vulnerabilities, loss and end of support.",
     "Mainframes still run many banks' core systems; they are highly reliable but need specialist skills and careful access control, especially over powerful system utilities that can bypass normal controls."
    ]
   ],
   [
    "IT asset management",
    [
     "**IT asset management (ITAM)** tracks every hardware, software and cloud asset through its life cycle: request, approval, purchase, receipt, deployment, maintenance, retirement and disposal. A complete, accurate **asset inventory** with an **owner** for each asset is the foundation for security, patching, licensing, risk assessment and continuity planning. Automated discovery tools help keep it current."
    ]
   ],
   [
    "Software licensing",
    [
     "Using more copies or users than licensed breaches contracts and can bring large penalties after a vendor audit. Controls: a software inventory, licence records, restricting who can install software, and regular reconciliation of installations against entitlements, including cloud subscriptions."
    ]
   ],
   [
    "End of life and disposal",
    [
     "Hardware and software reach **end of support**: no more security patches. Running them is a growing risk; plan replacement, or isolate and add compensating controls if replacement is not yet possible. At disposal, data must be removed by approved **media sanitisation** (overwriting, degaussing or physical destruction) with records, including for leased equipment returned to the lessor."
    ]
   ]
  ],
  "terms": [
   [
    "IT asset management",
    "Tracking IT assets through their life cycle from purchase to disposal (ITAM)."
   ],
   [
    "Asset inventory",
    "Complete, accurate list of assets with owners and key attributes."
   ],
   [
    "End of support",
    "When a vendor stops providing fixes and security patches for a product."
   ],
   [
    "Media sanitisation",
    "Removing data from storage so it cannot be recovered."
   ],
   [
    "Degaussing",
    "Erasing magnetic media with a strong magnetic field."
   ],
   [
    "System utilities",
    "Powerful programs that can bypass normal application controls; access must be restricted."
   ],
   [
    "Software licence compliance",
    "Using software only within the terms and quantities purchased."
   ]
  ],
  "tests": [
   "Reconcile the inventory with discovery scans and a physical sample.",
   "Compare installed software with licence entitlements.",
   "Check disposal records and sanitisation certificates for a sample of retired devices."
  ],
  "traps": [
   "Asset inventory is the FIRST step for many security and continuity activities.",
   "Deleting files or formatting a disk is not sanitisation."
  ],
  "recap": [
   "Foundation of IT control::a complete asset inventory with owners",
   "End-of-support systems::replace, or isolate and compensate",
   "Disposal::approved sanitisation with evidence"
  ],
  "order": [
   [
    "Order the life of an IT asset",
    [
     "Request and approve",
     "Buy it",
     "Record it in the inventory with an owner",
     "Maintain and patch it",
     "Wipe and dispose of it"
    ],
    "If it is not in the inventory, nobody patches it and nobody wipes it."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Create one accurate inventory with an owner for each server",
     "Purchase a tool that distributes the patches automatically",
     "Patch the servers that are contained in all three lists",
     "Assign one person to each of the three spreadsheets"
    ],
    "a": 0,
    "x": [
     "Correct. You can't repair what you don't know about.",
     "The tool also needs to know which servers there are.",
     "This is quick. But the forgotten ones stay open, and they are the dangerous ones.",
     "Then you have three wrong lists that are well looked after."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank plans to close security holes on all servers. The server inventory is kept in three spreadsheets that contradict each other."
   },
   {
    "q": "Which of the following is the BEST interim measure?",
    "o": [
     "Isolate the system from the network and monitor it closely",
     "Obtain management's written acceptance of the risk",
     "Increase the frequency of backups for the system",
     "Perform a vulnerability scan of the system each month"
    ],
    "a": 0,
    "x": [
     "Correct. A hole that nobody can reach does less damage. This is called a compensating control.",
     "Now the boss knows about it. The hole is as open as before.",
     "This helps after an attack. It keeps nobody out.",
     "You find new holes every month, and nobody can close them."
    ],
    "e": 1,
    "n": 1,
    "s": "A critical application runs on an operating system that is no longer supported by the manufacturer. A replacement will take 18 months."
   },
   {
    "q": "Which of the following is the MOST effective way to ensure that the data cannot be recovered?",
    "o": [
     "Certified wiping of each disk, with a record",
     "Deletion of all files and removal of the partitions",
     "Formatting of each disk with a new file system",
     "A contract that forbids the buyer to read the data"
    ],
    "a": 0,
    "x": [
     "Correct. Everything is written over. And with the paper you can prove it later.",
     "Only the table of contents is gone. A simple tool brings the files back.",
     "This looks empty, but most of the data is still there.",
     "This is a promise. The data is still there."
    ],
    "e": 1,
    "n": 1,
    "s": "A company plans to sell hard disks that used to contain customer data."
   },
   {
    "q": "What was MOST likely the reason?",
    "o": [
     "Everybody could install programs himself",
     "Everybody had two computers, one at work and one at home",
     "The maker had changed his prices in the meantime",
     "The company had taken on 150 new people"
    ],
    "a": 0,
    "x": [
     "Correct. And nobody counted. That's how 250 become 400 without anybody wanting it.",
     "Possible for a few. But somebody should have noticed.",
     "This changes the price, not the number.",
     "Then somebody should have bought 150 more. There was nobody who looked."
    ],
    "n": 1,
    "s": "A company has paid for 250 people who may use a program. The maker comes to check and finds it on 400 computers."
   },
   {
    "q": "Why may only very few people have them?",
    "o": [
     "With them you can get past all the normal checks",
     "With them a wrong click can stop the whole computer",
     "With them you need a special training that costs a lot",
     "With them come licences that you have to pay for each person"
    ],
    "a": 0,
    "x": [
     "Correct. You change data directly, and the program doesn't notice.",
     "This is a real danger too. But the main thing is that nobody notices what was done with them.",
     "This is true. But the danger is a different one.",
     "This is a question of money, not of safety."
    ],
    "n": 1,
    "s": "On large computers there are special tools (utilities) for emergencies."
   },
   {
    "q": "On which of these does wiping with a strong magnet (degaussing) NOT work?",
    "o": [
     "On modern disks (SSD)",
     "On old hard disks with a turning plate",
     "On long tapes for backups",
     "On old floppy disks"
    ],
    "a": 0,
    "x": [
     "Correct. They store nothing with magnets. Here you have to shred them or use the maker's way of wiping.",
     "It works well here. They store with magnets.",
     "It works well here too.",
     "These also store with magnets."
    ],
    "n": 1
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "Nobody looks after them, so their holes stay open",
     "Nobody has written off their price in the bookkeeping",
     "Nobody knows any more who once ordered them",
     "Nobody knows whether they are still under guarantee"
    ],
    "a": 0,
    "x": [
     "Correct. One of them is enough for a thief.",
     "This has to be put right. But it lets nobody in.",
     "You can find this out. In the meantime they are open.",
     "Useful if one breaks. An open hole is more urgent."
    ],
    "n": 1,
    "s": "A search in the network finds 20 devices that aren't on any list."
   },
   {
    "q": "What prevents this BEST?",
    "o": [
     "They no longer have the right to install anything",
     "They get an email each month that reminds them of the rule",
     "They have to sign the rule once a year",
     "They get a visit from IT, who looks at the laptops"
    ],
    "a": 0,
    "x": [
     "Correct. Without this right the laptop simply says no. This is called removing admin rights.",
     "Whoever wants to do it does it all the same.",
     "A signature stops nobody.",
     "Good for finding. But then it has already happened."
    ],
    "n": 1,
    "s": "Employees often install programs on their laptops that nobody has allowed."
   },
   {
    "q": "What helps MOST until then?",
    "o": [
     "Let only few people get to it, and watch it closely",
     "Make a backup every day instead of every week",
     "Write in the list of dangers that it is old and will soon be replaced",
     "Change the password of the server each month"
    ],
    "a": 0,
    "x": [
     "Correct. Fewer ways to it, fewer thieves.",
     "Good after an attack. But it doesn't keep anybody out.",
     "This is right too. But it protects nothing.",
     "A hole in the system needs no password."
    ],
    "n": 1,
    "s": "An old server gets no more repairs from its maker. It can't be replaced for twelve months."
   },
   {
    "q": "What does the CMDB tell you MAINLY?",
    "o": [
     "Which parts there are, and how they hang together",
     "Which devices are paid for, and which are leased",
     "Which employee has broken which device",
     "Which devices the company wants to buy next year"
    ],
    "a": 0,
    "x": [
     "Correct. \"If this server fails, the web shop stops as well.\"",
     "This stands in the other list.",
     "This is in the records of the help desk.",
     "This is in the plan."
    ],
    "n": 1,
    "s": "There are two lists. One says what a device cost and when it was bought. The other one is called CMDB."
   },
   {
    "q": "What gives you the BEST list?",
    "o": [
     "A tool searches the network, and you compare with the list",
     "Each department writes down once a year which devices it still has",
     "The bookkeeping looks through all the bills",
     "The head of IT writes down what he can remember"
    ],
    "a": 0,
    "x": [
     "Correct. Two sources. What is missing in one is found in the other.",
     "People forget things, and a year is long.",
     "Then you know what was bought. Not what is still there.",
     "He doesn't know about the forgotten ones either."
    ],
    "n": 1,
    "s": "You want to know which devices there really are in a company."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "Somebody may read the data that is still on them",
     "Somebody may earn money with the metal in them",
     "Somebody may send a bill although the job isn't finished",
     "Somebody may harm nature if he throws them away"
    ],
    "a": 0,
    "x": [
     "Correct. Such disks turn up again on the flea market.",
     "This is just what recycling is.",
     "Annoying. But the data is worse.",
     "This is important too. But the first thing is the customers' data."
    ],
    "n": 1,
    "s": "A firm fetches old hard disks for recycling. Nobody gets a paper that says they were destroyed."
   },
   {
    "q": "Which of the following controls is MOST effective?",
    "o": [
     "Regular comparison of installed and purchased licences",
     "Regular confirmation by employees of the software they use",
     "Central storage of all licence contracts in one department",
     "An annual audit of the licences by the manufacturer"
    ],
    "a": 0,
    "x": [
     "Correct. If the numbers don't fit, you notice it before the maker does.",
     "Many don't know what is installed on their computer.",
     "This is useful. But it doesn't show what is installed.",
     "Then he notices it first, and it gets expensive."
    ],
    "e": 1,
    "n": 1,
    "s": "A company wants to ensure that it does not use more software than it has paid for."
   },
   {
    "q": "Which of the following is the BEST evidence that the IS auditor should request?",
    "o": [
     "A certificate that lists the serial number of each device",
     "A written confirmation signed by the owner of the company",
     "A copy of the contract with the disposal company",
     "A description of the method used to destroy the devices"
    ],
    "a": 0,
    "x": [
     "Correct. Every laptop has its own number. \"All\" proves nothing.",
     "This is the same sentence once more, with a signature.",
     "It shows what was promised, not what was done.",
     "Good to know. But it doesn't show that all 60 were there."
    ],
    "e": 1,
    "n": 1,
    "s": "A disposal company has collected 60 old laptops. It confirms the work in one line: \"All devices destroyed.\""
   },
   {
    "q": "Which of the following findings should concern the auditor MOST?",
    "o": [
     "Critical servers are no longer supported by the manufacturer",
     "Scheduled maintenance was performed two weeks late",
     "Maintenance records are kept on paper and not in a system",
     "Maintenance costs were 10% higher than budgeted"
    ],
    "a": 0,
    "x": [
     "Correct. If one breaks, nobody has the spare part. And new holes stay open.",
     "Not nice, but it was done.",
     "Paper is old-fashioned, but the facts are there.",
     "This is about money, not about whether the machines run."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor reviews the hardware maintenance of a company."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "The maker can demand a lot of money, and go to court",
     "The program will suddenly stop working on all the computers",
     "The help desk has more people to help than it had planned",
     "The employees use different versions of it"
    ],
    "a": 0,
    "x": [
     "Correct. 140 times without a ticket.",
     "This happens rarely. The bill usually comes.",
     "This costs a little time. The 140 missing licences can cost a lot of money.",
     "This makes work for the help desk. It isn't the main danger."
    ],
    "n": 1,
    "s": "A company has paid for a program on 500 computers. It is found on 640."
   },
   {
    "q": "Which of the following should the IS auditor determine FIRST?",
    "o": [
     "Whether sensitive data was stored on the tablets",
     "Whether the tablets were covered by insurance",
     "Whether the inventory is updated after each change",
     "Whether replacement tablets have been ordered"
    ],
    "a": 0,
    "x": [
     "Correct. This decides how bad it is, and who has to be told.",
     "This is only about the price of the machines.",
     "This is the next question: how could it happen?",
     "Then people can work again. The old ones are still missing."
    ],
    "e": 1,
    "n": 1,
    "s": "A physical count shows that 30 tablets listed in the asset inventory are missing."
   },
   {
    "q": "Which of the following controls BEST ensures that every new device is recorded?",
    "o": [
     "The approved purchase order creates the entry automatically",
     "Each employee reports a new device by email to IT",
     "A physical count of all devices is performed once a year",
     "A network scan is compared with the inventory every quarter"
    ],
    "a": 0,
    "x": [
     "Correct. If the order makes the entry, nobody can forget it.",
     "In a busy week, people forget this.",
     "Then a new device can be missing for up to a year.",
     "This is a good second look. But it finds the gap only later."
    ],
    "e": 1,
    "n": 1,
    "s": "New devices are often missing from the asset inventory."
   },
   {
    "q": "Who should stand there for the program of the sales department?",
    "o": [
     "The manager in sales who needs it for his work",
     "The engineer who keeps the server running",
     "The firm that sold the program",
     "The head of IT, because all programs run with him"
    ],
    "a": 0,
    "x": [
     "Correct. He knows what it's worth, and who may use it.",
     "He looks after it. But it doesn't belong to him.",
     "It has the money. It has no duty towards your data.",
     "Then he would be responsible for everything, also for what he can't judge."
    ],
    "n": 1,
    "s": "On the list of all programs there is a column \"responsible\"."
   },
   {
    "q": "Which of the following processes MOST likely failed?",
    "o": [
     "Asset life cycle management",
     "Capacity management",
     "Backup management",
     "Software licence management"
    ],
    "a": 0,
    "x": [
     "Correct. Somebody must follow a device from the order to its end. Here nobody did.",
     "It asks whether there is enough room and speed.",
     "It makes copies of the data. It doesn't switch off old servers.",
     "It asks whether everything has been paid for."
    ],
    "e": 1,
    "n": 1,
    "s": "A virtual server was created for a two-week test. A year later it is still in operation, and its security holes have not been closed."
   },
   {
    "q": "Which of the following should be the auditor's GREATEST concern?",
    "o": [
     "Its security holes may not be closed",
     "Its purchase may not have been approved",
     "Its value may be missing in the accounts",
     "Its warranty may have expired unnoticed"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever isn't on the list gets no repairs.",
     "This is over. An open hole is a danger today.",
     "This is one server. The amount is small.",
     "Then a repair costs money. A break-in costs more."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A server is in daily use but does not appear in the asset inventory."
   },
   {
    "q": "Which of the following is the BEST compensating control in the meantime?",
    "o": [
     "Restricting and monitoring network access to the system",
     "Reporting the risk to the board of directors every quarter",
     "Training the users in the secure use of the system",
     "Documenting the system's known holes in the risk register"
    ],
    "a": 0,
    "x": [
     "Correct. This makes the hole small, and you see it if somebody tries.",
     "The bosses know about it. The hole stays open.",
     "An attacker doesn't need the users. He comes through the hole.",
     "Writing it down is right. But it protects nothing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A critical system can no longer be patched. Its replacement will be available in one year."
   },
   {
    "q": "Which of the following provides the GREATEST assurance that the data cannot be recovered?",
    "o": [
     "Shredding, with a certificate for each serial number",
     "Degaussing, performed by a specialised company",
     "Overwriting the drives once with zeros",
     "Storing the drives in a locked safe for ten years"
    ],
    "a": 0,
    "x": [
     "Correct. What is in pieces can't be read. And the paper proves it.",
     "An SSD does not store with magnetism. The magnet does nothing.",
     "An SSD puts some data aside. The zeros don't reach it.",
     "The data is still there. One day somebody opens the safe."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Solid-state drives (SSDs) with confidential data are no longer needed."
   },
   {
    "q": "Which of the following should the auditor do FIRST?",
    "o": [
     "Compare the installed software with the licences purchased",
     "Calculate the possible penalties under the contracts",
     "Interview the managers about the software they need",
     "Review the policy on the purchase of new software"
    ],
    "a": 0,
    "x": [
     "Correct. First see whether the numbers fit. Then you know where to look.",
     "You can work this out when you know how much is missing.",
     "This says what they want, not what is installed.",
     "A rule shows what should be, not what is."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor reviews whether a company complies with its software licences."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Perhaps 60 laptops are not protected",
     "Perhaps 60 laptops were bought too dearly",
     "Perhaps the search has counted 60 laptops twice",
     "Perhaps 60 laptops belong to visitors who are only there today"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody closes their holes, nobody knows who has them.",
     "This is a question for the buyers.",
     "You have to look at this. But first think of the worse case.",
     "Then they shouldn't be in the inner network at all. This too has to be cleared up."
    ],
    "n": 1,
    "s": "On the list there are 400 laptops. The search in the network finds 460."
   }
  ],
  "deep": [
   [
    "Infrastructure components and their risks",
    [
     "|Component|What it does|Key risks|Typical controls\n|Servers and OS|Run applications|Misconfiguration, unpatched vulnerabilities, excessive admin rights|Hardening baselines, patching, privileged access control\n|Storage (SAN, NAS, cloud storage)|Holds data|Data loss, exposure, capacity|RAID, backups, access controls, encryption, capacity monitoring\n|Network devices|Route and filter traffic|Misconfiguration, outages|Change control, configuration backups, redundancy\n|End-user devices|Staff work|Loss, theft, malware|Encryption, MDM, EDR, asset tracking\n|Mainframe|High-volume processing|Specialist skills, powerful utilities|Restricted utilities, security software, logging\n|Middleware and APIs|Connect systems|Data loss in transit, security gaps|Monitoring, authentication, reconciliation",
     "**Hardware maintenance** follows a schedule with preventive maintenance and vendor support contracts; maintenance logs and spare parts reduce downtime. **Hardware reliability** is monitored through error logs and failure rates."
    ]
   ],
   [
    "The asset life cycle and the CMDB",
    [
     "ITAM tracks financial and contractual facts (purchase, cost, warranty, lease, licence) while the **configuration management database (CMDB)** tracks technical facts (configuration items, versions, relationships). Together they answer: what do we have, who owns it, where is it, what does it depend on, is it supported, is it licensed? Discovery tools scan networks to find assets; regular reconciliation between discovery, CMDB and procurement records finds gaps such as unknown devices or ghost assets that no longer exist."
    ]
   ],
   [
    "Software asset management",
    [
     "Licence models: per user, per device, per core or processor, concurrent users, subscription (cloud). Risks: under-licensing (legal and financial exposure in vendor audits), over-licensing (waste), unapproved software (security and legal risk). Controls: approved software catalogue, restricted installation rights, licence entitlement records, periodic reconciliation, and management of cloud subscriptions to remove unused seats."
    ]
   ],
   [
    "Disposal done properly",
    [
     "Steps: identify the asset, remove it from service and the CMDB, sanitise or destroy media by an approved method matched to data sensitivity, obtain certificates from disposal vendors, update records, and handle leased equipment so data is removed before return. Methods: overwriting (multiple passes or cryptographic erase for encrypted drives), degaussing (magnetic media only; not effective on solid-state drives), and physical destruction (shredding, disintegration) for the most sensitive media."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Duskmere is returning 300 leased laptops to the leasing company. IT plans to reinstall the operating system on each before return.",
    "q": "What is the GREATEST concern?",
    "o": [
     "Reinstallation takes too long",
     "Reinstalling the OS may leave recoverable customer data on the drives",
     "The leasing company may charge for scratches",
     "Laptops may be out of warranty"
    ],
    "a": 1,
    "steps": [
     "The risk with returned devices is **data remanence**: data that remains recoverable.",
     "Reinstalling or formatting does not reliably remove data; approved sanitisation (cryptographic erase for encrypted drives, certified overwriting) with evidence is needed.",
     "A, C and D are operational or commercial, not the key control risk.",
     "Recommend approved sanitisation with certificates and records per device before return."
    ],
    "why": [
     "A scheduling issue, not the key risk.",
     "",
     "Commercial issue.",
     "Not the risk described."
    ],
    "rule": "Before media leave your control, sanitise with an approved method and keep evidence."
   }
  ],
  "case": {
   "title": "The ghost assets",
   "text": [
    "A reconciliation shows: 140 devices found by network discovery are not in the CMDB; 60 CMDB entries cannot be found on the network; 25 servers run an operating system out of vendor support; and the software inventory lists 1,900 installations of a design tool licensed for 1,200 users."
   ],
   "tasks": [
    "What does each finding mean for risk?",
    "What should the auditor recommend?"
   ],
   "answer": [
    "Unknown devices may be unmanaged, unpatched or rogue; missing CMDB entries may be retired without records or lost or stolen; unsupported servers carry growing unpatched vulnerabilities; over-installation creates licence liability and suggests weak installation control.",
    "Investigate and reconcile unknown and missing assets; establish ownership and update the CMDB; plan replacement or isolate unsupported servers with compensating controls; remove unauthorised installations or buy licences; restrict installation rights; schedule regular reconciliations."
   ]
  }
 },
 {
  "id": "d4b",
  "d": "d4",
  "n": "4.2",
  "title": "Night jobs, links, private tools and databases",
  "why": "Failed night jobs, broken links between systems, spreadsheets that nobody checks: small daily things that can do great damage.",
  "story": "Emily in finance calculates loan-loss provisions in a 40-tab spreadsheet only she understands. It feeds the bank's financial statements. Nobody else checks the formulas.",
  "body": [
   [
    "Job scheduling and automation",
    [
     "Batch jobs (end-of-day interest, statement runs, data transfers) run in a defined order through **job scheduling** software. Controls: only authorised changes to schedules, defined dependencies, monitoring and alerts for failed or late jobs, documented restart and recovery procedures, and logs reviewed. **Production process automation**, including scripts and robotic process automation (RPA) bots, needs the same change control, access control and monitoring as any program, with clear ownership."
    ]
   ],
   [
    "System interfaces",
    [
     "Interfaces move data between systems, in batch files or real time through APIs. Risks: data lost, duplicated, altered or delayed in transit, and exposure of sensitive data. Controls: record counts and control totals reconciled at both ends, error and exception handling with follow-up, encryption and authentication of transfers, and monitoring of interface failures. Each interface should have an owner."
    ]
   ],
   [
    "Shadow IT and end-user computing",
    [
     "**Shadow IT** is technology used without IT's knowledge or approval, such as unapproved cloud apps. **End-user computing (EUC)** means applications built by business users, such as spreadsheets, macros and small databases. They are useful but often lack change control, testing, access control, backup and documentation. Controls: an inventory of critical EUCs, risk ranking, version and access control, independent review of logic, and backup. Ban-everything approaches usually push shadow IT further underground; governance works better."
    ]
   ],
   [
    "Database management",
    [
     "The **database management system (DBMS)** controls how data is stored and accessed. Key controls: restricting and logging **DBA** and direct database access, with independent review; separating duties so DBAs do not approve their own changes; **referential integrity** and validation rules; backups using **transaction logs** for point-in-time recovery; performance and capacity monitoring; and protection of sensitive fields. Normalisation reduces redundancy; denormalisation may be used for performance with care."
    ]
   ]
  ],
  "terms": [
   [
    "Job scheduling",
    "Automated control of when and in what order batch jobs run."
   ],
   [
    "Robotic process automation",
    "Software bots that mimic user actions to automate tasks (RPA)."
   ],
   [
    "API",
    "Application programming interface: a defined way for systems to exchange data."
   ],
   [
    "Shadow IT",
    "Technology used without IT's knowledge or approval."
   ],
   [
    "End-user computing",
    "Applications built and run by business users, such as spreadsheets (EUC)."
   ],
   [
    "Transaction log",
    "Database record of changes used for recovery to a point in time."
   ],
   [
    "Normalisation",
    "Organising database tables to reduce redundancy and anomalies."
   ]
  ],
  "tests": [
   "Review job failure logs and check each failure was investigated and resolved.",
   "Reconcile interface counts and totals between sending and receiving systems.",
   "Obtain the EUC inventory and review controls over the most critical spreadsheets.",
   "Review who has DBA and direct database access, and whether their activity is logged and reviewed."
  ],
  "traps": [
   "A critical spreadsheet feeding financial reports is a high risk even though it is 'just Excel'.",
   "The DBA's own activity needs independent review; the DBA reviewing their own logs is not a control."
  ],
  "recap": [
   "Interfaces::reconcile counts and totals at both ends",
   "Critical EUC controls::inventory, access and version control, independent review, backup",
   "DBA risk::powerful access; restrict, log and review independently"
  ],
  "order": [
   [
    "A nightly job fails. Order the response",
    [
     "The monitoring tool raises an alert",
     "The operator logs the failure",
     "The cause is investigated",
     "The job is fixed and rerun",
     "The output is checked and reconciled"
    ],
    "Rerunning without finding the cause means it will fail again."
   ]
  ],
  "qs": [
   {
    "q": "What is the GREATEST danger?",
    "o": [
     "A wrong formula makes the accounts wrong, unnoticed",
     "A colleague may delete the table by mistake on a busy day",
     "A table is slower than a real program with so many numbers",
     "A second person has to learn it when he goes on holiday"
    ],
    "a": 0,
    "x": [
     "Correct. One mistake in one cell, and millions are wrong.",
     "Bad, but you would notice this at once.",
     "It may take a minute longer. The result matters more.",
     "This is a good question too. But the wrong accounts are worse."
    ],
    "n": 1,
    "s": "One man in accounting has built a large table. It works out how much money the bank will lose on bad loans. The result goes straight into the yearly accounts. Nobody checks it."
   },
   {
    "q": "What would have shown it on the next morning?",
    "o": [
     "Compare the number and the sum on both sides",
     "Send the list twice, so that nothing can get lost",
     "Look through the list once a month very carefully",
     "Ask the people who work with the other system"
    ],
    "a": 0,
    "x": [
     "Correct. 500 sent, 486 arrived. You see it at once.",
     "Then some payments may be there twice.",
     "A month is even longer than a week.",
     "They notice only what they happen to look for."
    ],
    "n": 1,
    "s": "Every night a list of payments goes from one system to another. Last month 14 payments were missing. It took a week until somebody noticed."
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Identify the applications and assess their risks",
     "Block access to the applications immediately",
     "Issue a policy that prohibits such applications",
     "Purchase one approved application to replace them"
    ],
    "a": 0,
    "x": [
     "Correct. First know, then decide. Some may be all right.",
     "Then work stops, and people look for the next way round.",
     "The customer data is already out there. A rule doesn't bring it back.",
     "Perhaps later. First you must know what they are used for."
    ],
    "e": 1,
    "n": 1,
    "s": "Business units use a dozen cloud applications that are unknown to IT. Some of them contain customer data."
   },
   {
    "q": "Which of the following controls would BEST detect unauthorised changes by the administrator?",
    "o": [
     "Independent review of the logs of the administrator's activity",
     "Daily documentation of all changes by the administrator himself",
     "A strict password policy for the administrator's account",
     "Encryption of the database with a strong algorithm"
    ],
    "a": 0,
    "x": [
     "Correct. He has to be able to do a lot. So somebody else must be able to see it.",
     "He would hardly write down what he wants to hide.",
     "This keeps others out. But here it's about the man himself.",
     "He has the key, because he needs it for his work."
    ],
    "e": 1,
    "n": 1,
    "s": "A database administrator (DBA) can change all data in a critical database."
   },
   {
    "q": "What is missing MOST here?",
    "o": [
     "Somebody who looks for the reason",
     "Somebody who starts it again at once, still in the same night",
     "Somebody who tells the customers about it",
     "Somebody who buys a quicker computer"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps something was left out or worked out twice. It will happen again.",
     "Then it would be finished earlier. But nobody would know the reason either.",
     "Only if they were harmed by it. For this you must first know what happened.",
     "Was it too slow at all? Nobody knows."
    ],
    "n": 1,
    "s": "At night, a program works out the interest. Twice it broke off. In the morning somebody just started it again. Nobody wrote down why it happened."
   },
   {
    "q": "What prevents this BEST?",
    "o": [
     "The database locks the record while one is working on it",
     "The database makes a copy of everything each night",
     "The database checks whether all the fields have been filled in",
     "The database shows each employee only his own customers"
    ],
    "a": 0,
    "x": [
     "Correct. This is called concurrency control.",
     "You can bring something back with it. It doesn't prevent anything.",
     "They have, with both of them.",
     "Here they both look after the same one."
    ],
    "n": 1,
    "s": "Two employees open the same customer at the same time. Both change something. The one who saves last wipes out the other's work."
   },
   {
    "q": "What helps you to notice this BEST?",
    "o": [
     "An alarm at 10:15 if it isn't there yet",
     "An alarm if something is wrong in the file",
     "A sum at the end of the file",
     "A person who looks into the folder every Monday"
    ],
    "a": 0,
    "x": [
     "Correct. The system knows when it should come, so it can notice that it's missing.",
     "If no file comes, nothing can be wrong in it either.",
     "It shows whether the file is complete. But there's no file.",
     "It could be missing for six days by then."
    ],
    "n": 1,
    "s": "Each evening at 10 o'clock, a file should arrive from a partner. Today it doesn't come."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "It may do far too much, and nobody can see who it was",
     "It needs somebody who checks the payments once a month",
     "It stops working when the program gets new screens or fields",
     "It pays only in the night, so the customers wait until morning"
    ],
    "a": 0,
    "x": [
     "Correct. A robot needs its own account that can do only this one thing.",
     "A good idea, whoever makes the payments. It doesn't solve the trouble with the account.",
     "This happens with every robot. Somebody has to look after it.",
     "A few hours. This harms nobody."
    ],
    "n": 1,
    "s": "A software robot pays money back to customers. It uses an account that can do everything, and that the IT people use as well."
   },
   {
    "q": "How should a company deal with this?",
    "o": [
     "Make a list, and look after the important ones most",
     "Forbid them all, because nobody has tested them",
     "Let people do as they like, because they know their work",
     "Have all of them built again as real programs by IT"
    ],
    "a": 0,
    "x": [
     "Correct. The table for the cake list needs no lock. The one for the wages does.",
     "Then they are built in secret.",
     "It goes well until the first large mistake.",
     "This would take years, and for most of them it isn't worth it."
    ],
    "n": 1,
    "s": "In many departments, people have built their own tables with formulas."
   },
   {
    "q": "What do you need for this?",
    "o": [
     "The last backup and the diary of all changes",
     "The last backup, and all people type in the rest again",
     "The last backup only, if it was made last night",
     "The diary of all changes only, without a backup"
    ],
    "a": 0,
    "x": [
     "Correct. First the copy from last night, then each change again. This is what the transaction log is for.",
     "This takes days, and who still remembers everything?",
     "Then everything from this morning is missing.",
     "To what should you add the changes?"
    ],
    "n": 1,
    "s": "At 2:37 in the afternoon, a database breaks. You want to have it back just as it was at 2:36."
   },
   {
    "q": "What was MOST likely missing?",
    "o": [
     "Changes to the clock need a yes and a test",
     "Changes to the report need a permission and a test",
     "Somebody should look at the report before it is sent",
     "Somebody should repair the computer that makes the report"
    ],
    "a": 0,
    "x": [
     "Correct. Just like with any program.",
     "The report is all right. It just came too early.",
     "He would notice it. But better if it doesn't happen at all.",
     "It does just what it was told to do."
    ],
    "n": 1,
    "s": "At night, first the data has to come in, then the report is made. Somebody has changed the clock. Now the report is made first, and half of it is missing."
   },
   {
    "q": "What would have prevented this BEST?",
    "o": [
     "The database keeps a customer as long as he has orders",
     "The database asks \"Are you sure?\" before it deletes",
     "The database writes down who has deleted the customer",
     "The database makes a backup before something is deleted"
    ],
    "a": 0,
    "x": [
     "Correct. This rule is called referential integrity.",
     "Most people click \"yes\" without reading.",
     "Then you know who it was. The orders are still alone.",
     "With this you can repair it, not prevent it."
    ],
    "n": 1,
    "s": "In the database there are orders without a customer. The customer was deleted, the orders stayed."
   },
   {
    "q": "What should the auditor recommend FIRST?",
    "o": [
     "Look at the danger, and offer a safe way that is just as easy",
     "Write to all employees that such apps are forbidden",
     "Block the app, and leave the rest to the departments",
     "Let them go on, but only with small files"
    ],
    "a": 0,
    "x": [
     "Correct. If there's a good way, nobody needs the bad one.",
     "They only wanted to do their work. Without a better way they'll go on, but in secret.",
     "Tomorrow they'll take another one.",
     "The size isn't the danger. The customers' data is."
    ],
    "n": 1,
    "s": "Employees send bills to customers through a free app from the internet, because the files are too large for the emails."
   },
   {
    "q": "Which of the following is the BEST improvement?",
    "o": [
     "An automated interface with reconciliation of totals",
     "A second person who checks every order after entry",
     "A weekly comparison of the orders in both systems",
     "Additional training in data entry for warehouse staff"
    ],
    "a": 0,
    "x": [
     "Correct. The system passes them on, and both sums are compared. No more typing mistakes.",
     "This costs a lot of time, and tired eyes miss things.",
     "It finds the mistakes when the wrong goods have already left.",
     "They make fewer mistakes, but still do the work twice."
    ],
    "e": 1,
    "n": 1,
    "s": "Sales staff enter orders into one system. Warehouse staff then enter the same orders into a second system."
   },
   {
    "q": "Which of the following audit tests provides the BEST evidence that this is the case?",
    "o": [
     "Comparison of the access rights in the system with the policy",
     "Interviews with the three employees about their duties",
     "Review of the job descriptions of the operations staff",
     "Observation of the operations staff during one night"
    ],
    "a": 0,
    "x": [
     "Correct. The system shows who CAN do it.",
     "They may not know that others have the right too.",
     "These say who should do it, not who can.",
     "You see one night. In the other nights somebody else could do it."
    ],
    "e": 1,
    "n": 1,
    "s": "According to policy, only three employees may change the schedule of the nightly batch jobs."
   },
   {
    "q": "Which check is MOST important?",
    "o": [
     "The formulas are locked, and changes are looked at",
     "The table is saved every evening with the date in the name",
     "The table may only be opened by people from accounting",
     "The table gets a sheet that explains how it works"
    ],
    "a": 0,
    "x": [
     "Correct. One click on the wrong cell, and 2,000 people get wrong money.",
     "Then you have a wrong table with a date.",
     "This is so already. Just these people can change everything.",
     "Useful. But it doesn't prevent a wrong formula."
    ],
    "n": 1,
    "s": "A table works out the bonus for 2,000 people. Everybody in accounting can change the formulas in it."
   },
   {
    "q": "What does this bring MAINLY?",
    "o": [
     "Each thing is stored in only one place",
     "Each thing is stored in secret writing",
     "Each question gets a quicker answer",
     "Each user sees only what he needs"
    ],
    "a": 0,
    "x": [
     "Correct. If a customer moves, you change his address once, not in seven places.",
     "This is encryption.",
     "Sometimes it even gets a little slower, because things have to be put together.",
     "You do this with views and rights."
    ],
    "n": 1,
    "s": "Somebody tidies up a database. He uses a method called normalisation."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Transfer the log immediately to a system he cannot access",
     "Extend the retention period of the log to ten years",
     "Require him to confirm the accuracy of the log each month",
     "Encrypt the log with a key held by the administrator"
    ],
    "a": 0,
    "x": [
     "Correct. What lies somewhere else, he can't rub out.",
     "He can still change it for ten years.",
     "You are asking the very person you want to check.",
     "Then he is the only one who can read AND change it."
    ],
    "e": 1,
    "n": 1,
    "s": "A database administrator can change the log that records his own activities."
   },
   {
    "q": "What should happen FIRST?",
    "o": [
     "Look how safe it is, and what it does with the addresses",
     "Look how many questions you can ask with it for the money each month",
     "Try it out with a small group of real customers",
     "Write to the customers that they will get some questions"
    ],
    "a": 0,
    "x": [
     "Correct. Before the first address is in it, not afterwards.",
     "This is a matter for marketing.",
     "Then their addresses are already out of the house.",
     "This comes when it's clear that it may be done."
    ],
    "n": 1,
    "s": "The people in marketing want to use a new tool on the internet to ask customers questions. The email addresses of the customers will lie there."
   },
   {
    "q": "Which of the following controls was MOST likely missing?",
    "o": [
     "Rejection of a file number that was already processed",
     "Verification of the control totals of each file",
     "Authentication of the sender of each file",
     "Encryption of each file during transmission"
    ],
    "a": 0,
    "x": [
     "Correct. Each file has a number. A number that is known is refused.",
     "The second file is complete and right too. Only it's one too many.",
     "Both files come from the right sender.",
     "Nobody has read it. It simply came twice."
    ],
    "e": 1,
    "n": 1,
    "s": "A system sends a payment file to the bank. After a network failure the file is sent again, and all payments are executed twice."
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Independent validation of the formulas in the spreadsheet",
     "Replacement of the spreadsheet by an application from IT",
     "Documentation of the spreadsheet by the accountant",
     "Storage of the spreadsheet on a protected network drive"
    ],
    "a": 0,
    "x": [
     "Correct. As long as nobody knows whether they are right, all that follows stands on sand.",
     "This takes months. The accounts are needed now.",
     "He describes what he has built. A mistake is then well described.",
     "It is safe there. But safe is not the same as right."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A spreadsheet built by an accountant calculates figures for the annual financial statements."
   },
   {
    "q": "Which of the following controls would BEST detect this?",
    "o": [
     "Control totals that are compared by the receiving system",
     "Validation of each transaction by the receiving system",
     "A message to the operator that the transfer has ended",
     "A backup copy of the file in the sending system"
    ],
    "a": 0,
    "x": [
     "Correct. The receiver counts and adds up. If something is missing, the sums don't fit.",
     "This looks at what has arrived. It doesn't see what is missing.",
     "\"Ended\" can also mean \"broken off\".",
     "This helps to send it again. But first you have to notice it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Transactions are transferred from one system to another. Occasionally the transfer is incomplete."
   },
   {
    "q": "Which of the following is the MOST significant risk?",
    "o": [
     "Transactions may have been processed twice",
     "Subsequent jobs may have been delayed",
     "The operator may have exceeded his authority",
     "The cause of the failure may remain unknown"
    ],
    "a": 0,
    "x": [
     "Correct. The first half was already done. Then everything came again from the beginning.",
     "The reports come later. Nobody loses money.",
     "You have to look at this too. The money comes first.",
     "It could happen again. Paying twice has perhaps already happened."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A batch job for payments stopped during the night. The operator restarted it without recording the event."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Provide approved alternatives that meet their needs",
     "Repeat the policy in a letter to all departments",
     "Introduce penalties for violations of the policy",
     "Accept the applications, since the policy has no effect"
    ],
    "a": 0,
    "x": [
     "Correct. People go round a wall if there's no door in it.",
     "They know the rule. They still need a tool for their work.",
     "Then they do it in secret, and you know even less.",
     "Then nobody protects the data in them."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Departments continue to use unapproved cloud applications although a new policy prohibits this."
   },
   {
    "q": "Which of the following is the MOST effective control?",
    "o": [
     "An immediate alert to an independent reviewer for each change",
     "A record of each change kept by the administrators",
     "An annual confirmation of their access rights by management",
     "A signed agreement that data will not be changed"
    ],
    "a": 0,
    "x": [
     "Correct. He looks while it's still fresh. And they know that he looks.",
     "They write down what they like.",
     "It says that they may do it. It doesn't show what they do.",
     "This is a promise. Nobody checks it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Database administrators are able to change production data directly."
   },
   {
    "q": "What would have helped MOST?",
    "o": [
     "An alarm that rings at once on the phone of the person on duty",
     "A list in which each night's work is written down",
     "A second computer that does the same work",
     "A colleague who comes an hour earlier than the others"
    ],
    "a": 0,
    "x": [
     "Correct. A machine doesn't sleep. It can ring at one minute past one.",
     "It would have said so. But who reads it at one at night?",
     "If the program has a mistake, it breaks off there too.",
     "Then it would be 8 o'clock. Seven hours are still lost."
    ],
    "n": 1,
    "s": "At 1 o'clock at night, a program broke off. It was noticed at 9 in the morning."
   },
   {
    "q": "Which of the following is the MOST appropriate rule?",
    "o": [
     "Authorised staff may change it after documented approval",
     "Operators may change it whenever they consider it necessary",
     "Developers may change it because they know the programs",
     "Department heads may change it for the jobs they need"
    ],
    "a": 0,
    "x": [
     "Correct. Not everybody, and not just like that.",
     "At night there is nobody who would ask them why.",
     "They should not be able to change anything in the real system.",
     "They see their own job, but not what depends on it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company defines who may change the production job schedule."
   },
   {
    "q": "Which of the following is MOST important for the IS auditor to verify?",
    "o": [
     "Overrides are logged and reviewed",
     "Overrides are limited to one per month",
     "Overrides are tested in advance",
     "Overrides are reserved for senior operators"
    ],
    "a": 0,
    "x": [
     "Correct. An emergency exit is all right. But one should see who has used it.",
     "An emergency doesn't look at the calendar.",
     "Then it's no emergency any more.",
     "This helps a little. But they too must be looked at."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "In an emergency, an operator may override the order of the batch jobs."
   },
   {
    "q": "Which of the following should concern the IS auditor MOST?",
    "o": [
     "It uses the personal account of an administrator",
     "It stops when the layout of a screen is changed",
     "It was developed by a department and not by IT",
     "It runs at a time when no employee is present"
    ],
    "a": 0,
    "x": [
     "Correct. It can do everything, and it all looks as if the person had done it.",
     "This is annoying. But you notice it, and nothing gets stolen.",
     "This is allowed, if there are rules for it.",
     "This is what robots are for. An alarm is enough."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A software robot (RPA) copies data between two systems every night."
   },
   {
    "q": "Which of the following is the MOST appropriate way to continue?",
    "o": [
     "Restart from the last checkpoint, at payment 401",
     "Restart from the beginning, at payment 1",
     "Process all 1,000 payments in the next night",
     "Enter the remaining 600 payments manually"
    ],
    "a": 0,
    "x": [
     "Correct. From a safe point, without paying anything twice.",
     "Then 400 people get their money twice.",
     "Here too, 400 are paid twice, and the rest too late.",
     "Many typing mistakes and a lot of work."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A batch job stops after it has processed 400 of 1,000 payments."
   },
   {
    "q": "Which of the following controls BEST ensures that the file is complete?",
    "o": [
     "Comparison of record counts and totals in both systems",
     "Comparison of the file name and date in both systems",
     "Encryption of the file before it is transferred",
     "Transfer of the file at a fixed time each day"
    ],
    "a": 0,
    "x": [
     "Correct. If both are the same, nothing is missing.",
     "The name can be right, although half of it is missing.",
     "Nobody can read it. But something can still be missing.",
     "You notice when it doesn't come at all, but not when a part is missing."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A file with 5,000 records is transferred from one system to another."
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Encrypt the transmission",
     "Add control totals to the transmission",
     "Restrict the transmission to night hours",
     "Log every transmission in both systems"
    ],
    "a": 0,
    "x": [
     "Correct. Then only the receiver can read it.",
     "You notice if something is missing. Strangers can still read it.",
     "Attackers don't sleep at night, their computers least of all.",
     "You know when it was sent, not who has read it on the way."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An interface transmits customer data over the internet in readable form."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "The two systems fit together less and less",
     "The two systems write down more and more errors",
     "The two systems have to be switched off at some time",
     "The two systems are looked after by different people"
    ],
    "a": 0,
    "x": [
     "Correct. 15 a night are 5,000 a year.",
     "This is only the sign of it. The danger is that the data is wrong.",
     "This isn't the consequence. They go on running, only wrongly.",
     "This is often so, and it's no danger by itself."
    ],
    "n": 1,
    "s": "Every night, a system refuses 15 records from another system. Nobody looks at them."
   },
   {
    "q": "Which of the following tests would MOST likely have revealed this before go-live?",
    "o": [
     "Interface test with both systems",
     "Unit test of the updated sending system",
     "Regression test of the receiving system",
     "Load test with a large number of transactions"
    ],
    "a": 0,
    "x": [
     "Correct. One sends cents, the other one reads rupees. You see this only together.",
     "By itself it works out everything correctly.",
     "Nothing was changed there. It works as always.",
     "This looks at the amount of data, not at what it means."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "After an update of the sending system, all amounts arrive in the receiving system 100 times too large."
   },
   {
    "q": "Which of the following would be MOST helpful at the start?",
    "o": [
     "An inventory with the data, direction and owner of each interface",
     "A list of the incidents in all systems during the last year",
     "A diagram of the network with all servers and cables",
     "A description of the controls in the most important system"
    ],
    "a": 0,
    "x": [
     "Correct. This is her map.",
     "This shows where it has hurt. But some interfaces fail quietly.",
     "It shows lines, but not which data goes from where to where.",
     "This is only one system. She wants to see what goes between them."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor begins a review of the interfaces between a company's systems."
   },
   {
    "q": "Which of the following is MOST often the root cause?",
    "o": [
     "IT does not meet the needs of users quickly enough",
     "Users are not aware of the approval procedure",
     "Management does not enforce the policy strictly enough",
     "Approved software is too expensive for the departments"
    ],
    "a": 0,
    "x": [
     "Correct. They need something now, so they help themselves.",
     "Some of them. But most know quite well that they should ask.",
     "This makes it easy. But why do they want it at all?",
     "This happens now and then. Waiting is the more usual reason."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Employees use software for their work that is unknown to IT (shadow IT)."
   },
   {
    "q": "What should the auditor recommend FIRST?",
    "o": [
     "Treat it like an important program: rights, changes and backup",
     "Treat it like all the other tables of this employee",
     "Forbid it from tomorrow on, and do the sums by hand",
     "Let the employee explain it to a second person"
    ],
    "a": 0,
    "x": [
     "Correct. What a bank depends on isn't a private table any more.",
     "It's worth far more than his holiday plan.",
     "By hand there are even more mistakes.",
     "A very good step. But rights and backups are still missing then."
    ],
    "n": 1,
    "s": "One employee has built a table. With it, a bank works out each day how much money it must keep in reserve."
   },
   {
    "q": "Which of the following methods is MOST effective?",
    "o": [
     "Analysis of network traffic and expense claims",
     "A survey of all heads of department",
     "A review of the list of approved software",
     "An analysis of the calls to the help desk"
    ],
    "a": 0,
    "x": [
     "Correct. Data and money leave a trace.",
     "They only tell you what they know and like to say.",
     "There you find just the ones that IT already knows.",
     "Whoever uses something in secret doesn't call IT about it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management wants to know which cloud services employees use without the knowledge of IT."
   },
   {
    "q": "Which of the following is the BEST approach?",
    "o": [
     "Permit it within rules for data, testing and ownership",
     "Permit it, provided that the department bears the cost",
     "Prohibit it, and have IT develop all applications",
     "Permit it, provided that the applications are not shared"
    ],
    "a": 0,
    "x": [
     "Correct. So people can help themselves, and nothing runs wild.",
     "Who pays is not the question. Who checks it?",
     "Then they wait, and in the end do it in secret.",
     "A small program for one person can also give wrong figures."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A department would like to develop small applications itself with a low-code tool."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "Incorrect results are used without being noticed",
     "The earlier version of the spreadsheet is lost",
     "The person who made the change cannot be identified",
     "The spreadsheet is unavailable until it is repaired"
    ],
    "a": 0,
    "x": [
     "Correct. A wrong formula looks just like a right one.",
     "You can take it out of the backup, if somebody notices.",
     "You want to know this later. The wrong numbers do the damage.",
     "Worse: it goes on running, and nobody repairs it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Ten employees use the same spreadsheet. One of them accidentally changes a formula."
   },
   {
    "q": "Which of the following controls would BEST detect such a change?",
    "o": [
     "A digital signature that is verified by the bank",
     "A control total of all payment amounts",
     "A record count at the beginning of the file",
     "A log entry in the sending system"
    ],
    "a": 0,
    "x": [
     "Correct. The bank works it out again. If one digit is different, it says no.",
     "The amounts stay the same. Only the account is another one.",
     "The number of payments stays the same too.",
     "It says that the file went out, not how it arrived."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An automatic job sends a payment file to the bank. An attacker could change an account number during transmission."
   }
  ],
  "deep": [
   [
    "Job scheduling controls in depth",
    [
     "|Area|Control\n|Schedule changes|Requested, approved and tested like program changes; only schedulers can edit\n|Dependencies|Jobs run only after predecessors complete successfully\n|Monitoring|Alerts on failure, late running or abnormal duration\n|Restart and recovery|Documented procedures; restart from checkpoints; verify completeness after rerun\n|Access|Operators cannot change programs; schedulers cannot change data\n|Logs|Job logs retained and reviewed; exceptions investigated",
     "**Production process automation** (scripts, RPA bots, workflows) must have an owner, run under dedicated service accounts with least privilege, be version controlled, change controlled, monitored for failure, and documented so others can support it."
    ]
   ],
   [
    "Interfaces and integration",
    [
     "Batch interfaces move files at set times; real-time interfaces use APIs or message queues. Controls: agreed interface specifications; authentication and encryption of transfers; validation by the receiving system; record counts, control totals and hash totals compared at both ends; error queues monitored and resolved; logging of each transfer; and alerting when expected files do not arrive. Each interface has a business and technical owner."
    ]
   ],
   [
    "End-user computing governance",
    [
     "A practical EUC framework: define what counts as an EUC; inventory them; **risk-rank** them by impact (feeds financial statements, regulatory reports, pricing, customer decisions) and complexity; apply controls proportional to risk. For high-risk EUCs: access restrictions, version control, change logs, input and output reconciliation, independent review of formulas and logic, documentation, backup, and periodic re-validation. Consider migrating the highest-risk EUCs into controlled systems."
    ]
   ],
   [
    "Database management in depth",
    [
     "Database controls: role-based access with least privilege; no shared DBA accounts; logging of privileged and schema changes, reviewed independently; separation of production and test databases; change control for schema changes; integrity constraints (primary and foreign keys, check constraints); backups with transaction logs for point-in-time recovery; encryption of sensitive data; performance and capacity monitoring; and archiving and purging according to retention rules.",
     "**Data dictionary** (metadata) describes data elements and their meaning; it supports consistency and should be access controlled. **Concurrency controls** (locking) stop two users updating the same record at once and corrupting it. **Database views** restrict which columns or rows a user sees."
    ]
   ]
  ],
  "walk": [
   {
    "s": "The nightly interest job failed at 2 a.m. The operator restarted it from the beginning at 7 a.m. without checking whether part of the first run had already posted interest.",
    "q": "What is the GREATEST risk?",
    "o": [
     "The job finished late",
     "The operator worked overtime",
     "Interest may have been posted twice for some accounts",
     "The schedule needs more jobs"
    ],
    "a": 2,
    "steps": [
     "Restarting a partially completed job from the beginning can process some records twice.",
     "Without checkpoint restart or verification, duplicate interest postings may result: an integrity error affecting customers and financial records.",
     "Lateness (A) is secondary. B and D are irrelevant.",
     "Recommend documented restart procedures (checkpoint restart), reconciliation after reruns, and investigation of failures."
    ],
    "why": [
     "Secondary to data integrity.",
     "Irrelevant.",
     "",
     "Irrelevant."
    ],
    "rule": "After job failures, verify completeness and avoid duplicate processing before rerunning."
   }
  ],
  "case": {
   "title": "The spreadsheet that runs the bank",
   "text": [
    "Finance maintains 300 spreadsheets. The loan-loss provision model (40 tabs, 2,000 formulas) feeds the financial statements. It sits on a shared drive editable by 30 people, has no version history, was last reviewed independently three years ago, and its author is leaving next month. A treasury macro moves daily cash positions into the payment system by copying cells."
   ],
   "tasks": [
    "Which EUCs are highest risk and why?",
    "What controls should be in place?"
   ],
   "answer": [
    "Highest risk: the loan-loss model (financial statement impact, complexity, broad edit access, no review, key-person loss) and the treasury macro (feeds payments, manual copying can cause errors).",
    "Inventory and risk-rank all 300; for high-risk ones: restrict edit access, version control and change logs, independent review of logic and formulas, input and output reconciliation, documentation and knowledge transfer before the author leaves, backup; for the macro, replace manual copying with a controlled interface or add reconciliation and dual review."
   ]
  }
 },
 {
  "id": "d4c",
  "d": "d4",
  "n": "4.3",
  "title": "Always on, big enough, as promised",
  "why": "Expect questions on SLAs and OLAs, measuring availability, and planning capacity before it runs out.",
  "story": "Duskmere's mobile app crashed on salary day when traffic tripled. Capacity reports had shown storage and processor use climbing for months, but nobody acted on the trend.",
  "body": [
   [
    "Availability",
    [
     "**Availability** is the percentage of agreed time a service is usable. 99.9% availability allows about 8.8 hours of downtime a year; 99.99% about 53 minutes. Availability depends on reliable components, redundancy, maintenance windows and fast recovery. Useful measures: **mean time between failures (MTBF)** and **mean time to repair or restore (MTTR)**."
    ]
   ],
   [
    "Capacity management",
    [
     "**Capacity management** makes sure IT resources (processing, memory, storage, network bandwidth, licences, people) meet current and future demand at acceptable cost. It uses monitoring, trend analysis and forecasting, especially before known peaks such as month-end or festival sales. In the cloud, auto-scaling helps but must be controlled for cost and limits."
    ]
   ],
   [
    "Service level management",
    [
     "A **service level agreement (SLA)** sets measurable targets between IT (or a provider) and the business: availability, response and resolution times, support hours. **Operational level agreements (OLAs)** are internal agreements between IT teams that support the SLA; **underpinning contracts** are with external suppliers. A **service catalogue** lists available services. Good SLAs are specific, measurable, monitored, reported and reviewed, with consequences for misses. Reports produced only by the provider should be verified."
    ]
   ]
  ],
  "terms": [
   [
    "Availability",
    "Percentage of agreed time a service is usable."
   ],
   [
    "MTBF",
    "Mean time between failures: average running time between breakdowns."
   ],
   [
    "MTTR",
    "Mean time to repair or restore service after a failure."
   ],
   [
    "Capacity management",
    "Ensuring IT resources meet current and future demand at acceptable cost."
   ],
   [
    "Service level agreement",
    "Measurable service targets agreed with the business or customer (SLA)."
   ],
   [
    "Operational level agreement",
    "Internal agreement between IT teams supporting an SLA (OLA)."
   ],
   [
    "Underpinning contract",
    "Contract with an external supplier supporting an SLA."
   ],
   [
    "Service catalogue",
    "List of IT services available to users, with key details."
   ]
  ],
  "tests": [
   "Compare SLA reports with independent monitoring and incident data.",
   "Check capacity trends are reviewed and acted upon before peaks.",
   "Check SLAs have measurable targets, owners and reporting."
  ],
  "traps": [
   "A vague SLA ('reasonable effort') cannot be measured or enforced.",
   "Capacity management is proactive; reacting after the crash is too late."
  ],
  "recap": [
   "SLA vs OLA::SLA with the business; OLA between internal IT teams",
   "Capacity::monitor trends and forecast before peaks",
   "Availability measures::MTBF up, MTTR down"
  ],
  "order": [
   [
    "Order the capacity management cycle",
    [
     "Monitor current usage",
     "Analyse the trend",
     "Forecast future demand",
     "Plan and add capacity"
    ],
    "Measure, understand, predict, then act before users feel it."
   ]
  ],
  "qs": [
   {
    "q": "What was the MAIN mistake?",
    "o": [
     "Everybody saw it coming, and nobody did anything",
     "Everybody was told too late that there would be a sale",
     "Nobody had measured how much the servers have to do",
     "Nobody had written down who has to repair the servers"
    ],
    "a": 0,
    "x": [
     "Correct. Measuring alone doesn't help. Somebody has to act on it.",
     "The sale comes every year. This was no surprise.",
     "Oh yes, it was in the report every month.",
     "This makes the breakdown longer. It doesn't cause it."
    ],
    "n": 1,
    "s": "For half a year, the report has shown: the servers have more to do every month. During the great sale they broke down."
   },
   {
    "q": "What is the promise between these two teams called?",
    "o": [
     "OLA",
     "SLA",
     "NDA",
     "UC"
    ],
    "a": 0,
    "x": [
     "Correct. Between teams in the same house (operational level agreement).",
     "This is the promise to the customer, here to the sales department.",
     "This is a promise to keep secrets.",
     "This is a contract with a firm from outside (underpinning contract)."
    ],
    "n": 1,
    "s": "The help desk promises the sales department: \"We answer within an hour.\" For this it needs help from the network team, in the same company."
   },
   {
    "q": "What is the MAIN weakness of this promise?",
    "o": [
     "You can't measure whether he keeps it",
     "You can't see from it what the repair will cost",
     "You can't make him work at night with it",
     "You can't pass it on to another supplier"
    ],
    "a": 0,
    "x": [
     "Correct. \"Within 4 hours\" can be measured. \"Quickly\" can't.",
     "This is a different point. It would be in the price list.",
     "Perhaps it isn't needed at all.",
     "You don't want to do this either."
    ],
    "n": 1,
    "s": "A supplier promises: \"We repair everything as quickly as we reasonably can.\""
   },
   {
    "q": "How long may it stand still in a year, roughly?",
    "o": [
     "9 hours",
     "53 minutes",
     "4 days",
     "1 hour"
    ],
    "a": 0,
    "x": [
     "Correct. A year has 8,760 hours. A thousandth of it is 8.8 hours.",
     "This would be 99.99%.",
     "This would be about 99%.",
     "This would be even better than 99.98%."
    ],
    "n": 1,
    "s": "A system should be available 99.9% of the time, all year round."
   },
   {
    "q": "What should the auditor do FIRST?",
    "o": [
     "Compare his numbers with the company's own",
     "End the contract, because the supplier isn't honest",
     "Trust the supplier, because he has the better tools",
     "Ask for money back for all the breakdowns"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps he measures something else. Perhaps he leaves something out.",
     "You don't know this yet. First look, then judge.",
     "He is also the one who gets the money.",
     "For this you must first be able to prove them."
    ],
    "n": 1,
    "s": "A supplier writes each month: \"All promises kept.\" But in the company's own records there are a lot of breakdowns."
   },
   {
    "q": "How much of the time does at least one of them run?",
    "o": [
     "99.99%",
     "98%",
     "99%",
     "100%"
    ],
    "a": 0,
    "x": [
     "Correct. Both must fail at once: 0.01 times 0.01 is 0.0001. This happens very rarely.",
     "This would be so if you needed BOTH.",
     "This is one alone. The second one makes it better.",
     "Nearly. But both can fail at the same time."
    ],
    "n": 1,
    "s": "Two servers do the same thing. Each of them runs 99% of the time. One of them is enough."
   },
   {
    "q": "Which level of planning is this?",
    "o": [
     "The business level",
     "The service level",
     "The component level",
     "The contract level"
    ],
    "a": 0,
    "x": [
     "Correct. It starts from the plans of the company.",
     "It asks: is this ONE service quick enough today?",
     "It asks: is this ONE disk full?",
     "There is no such level in capacity planning."
    ],
    "n": 1,
    "s": "Next year the company wants to open 50 new shops. Somebody works out how many more servers it will need for this."
   },
   {
    "q": "What is the MAIN weakness?",
    "o": [
     "The server can be on, and still nobody can work",
     "The supplier measures the time himself",
     "The contract doesn't say what the supplier pays if it's off",
     "The nights count too, although nobody is working then"
    ],
    "a": 0,
    "x": [
     "Correct. What counts is whether people can use it.",
     "This is a weakness too. But even an honest number would say nothing about the program here.",
     "This should be in it as well. But first the promise itself has to be right.",
     "This makes the number look a little better. The larger hole is that \"on\" doesn't mean \"it works\"."
    ],
    "n": 1,
    "s": "In a contract it says: \"The system is available as long as the server is switched on.\""
   },
   {
    "q": "What is it good for MAINLY?",
    "o": [
     "It hurts him a little, so he tries harder",
     "It pays him back for all that the breakdown has cost",
     "It ends the contract if he breaks his promise often",
     "It makes sure that there are no more breakdowns"
    ],
    "a": 0,
    "x": [
     "Correct. It hardly ever pays for the whole damage.",
     "A day without sales costs far more than these few percent.",
     "This stands in another part of the contract.",
     "Nothing can promise this."
    ],
    "n": 1,
    "s": "The supplier hasn't kept his promise. The customer pays a little less this month. This is called a service credit."
   },
   {
    "q": "When is the right time to buy more room for data?",
    "o": [
     "When the disk is 70% full and is filling up steadily",
     "When the disk is full and nobody can save anything more",
     "When the disk has been in use for three years",
     "When there is some money left at the end of the year"
    ],
    "a": 0,
    "x": [
     "Correct. There's still time to order. This is called a threshold.",
     "Then it's too late. The work is standing still.",
     "It may be half empty.",
     "The disk doesn't look at the calendar."
    ],
    "n": 1
   },
   {
    "q": "What helps MOST to make it quicker?",
    "o": [
     "Clear steps on paper, and spare parts at hand",
     "Better machines that don't break down as often",
     "More exact records of how long each breakdown lasted",
     "More people who watch the screens at night"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody has to look for anything. The MTTR gets shorter.",
     "This makes the time BETWEEN the breakdowns longer (MTBF).",
     "Good for learning. It repairs nothing.",
     "One is enough."
    ],
    "n": 1,
    "s": "When a system breaks down, it takes six hours on average until it's running again."
   },
   {
    "q": "What is the MAIN weakness?",
    "o": [
     "He can stop the system often, and call it \"planned\"",
     "He can only do planned work when nobody is using it",
     "He can never reach 99.9%, because planned work takes long",
     "He can do the work himself or let another firm do it"
    ],
    "a": 0,
    "x": [
     "Correct. There must be a limit: at most four hours a month, at night.",
     "This would even be good for the customer. But it isn't written there either.",
     "Oh yes. It doesn't count.",
     "This is about something else."
    ],
    "n": 1,
    "s": "In a contract it says: \"99.9% available. Planned work doesn't count.\" It doesn't say how much planned work there may be."
   },
   {
    "q": "What is this called?",
    "o": [
     "Demand forecasting",
     "Tuning",
     "Performance monitoring",
     "Load balancing"
    ],
    "a": 0,
    "x": [
     "Correct. You look into the future with the help of the plans.",
     "Here you set what you have so that it runs better.",
     "Here you watch how it is just now.",
     "Here you share out the work to several servers."
    ],
    "n": 1,
    "s": "Somebody asks sales: \"What are you planning for next year?\" From this he works out how many servers will be needed."
   },
   {
    "q": "How available was it?",
    "o": [
     "99%",
     "99.9%",
     "92.8%",
     "98%"
    ],
    "a": 0,
    "x": [
     "Correct. 7.2 of 720 is one hundredth. 99 hundredths are left.",
     "Then it could have stood still for only 43 minutes.",
     "You can't simply take 7.2 away from 100. First divide by 720.",
     "This would be 14.4 hours."
    ],
    "n": 1,
    "s": "A system should run day and night. In a month with 30 days (720 hours) it stood still for 7.2 hours."
   },
   {
    "q": "Which of the following is the BEST recommendation by the IS auditor?",
    "o": [
     "Forecast the peak demand and add capacity in advance",
     "Double the number of servers purchased each January",
     "Record customer complaints in greater detail",
     "Add servers in December as soon as response times rise"
    ],
    "a": 0,
    "x": [
     "Correct. Everybody knows that December is coming.",
     "Then they stand idle for eleven months. And they come too late again.",
     "Then you know exactly what you already know.",
     "Buying and setting up takes weeks. By then Christmas is over."
    ],
    "e": 1,
    "n": 1,
    "s": "An online shop is slow every December. IT adds servers each January, after customers have complained."
   },
   {
    "q": "Who should do this?",
    "o": [
     "The business, which knows what an hour off costs it",
     "The head of IT, because he knows what the machines can do",
     "The supplier, because he has experience with many customers",
     "The auditor, because he doesn't take anybody's side"
    ],
    "a": 0,
    "x": [
     "Correct. IT then says what it costs to make it so good.",
     "It says what's possible. What is needed is for others to say.",
     "He'd choose a number that he can easily keep.",
     "He looks whether there is a sensible number. He doesn't fix it."
    ],
    "n": 1,
    "s": "How often may a system stand still? Somebody has to fix the number."
   },
   {
    "q": "How much of the time does the whole run, roughly?",
    "o": [
     "97%",
     "99%",
     "99.9%",
     "33%"
    ],
    "a": 0,
    "x": [
     "Correct. 0.99 times 0.99 times 0.99. The more links in the chain, the more often it breaks.",
     "This is one alone. Three in a row are weaker.",
     "This would be better than each single one. In a chain that isn't possible.",
     "You multiply, you don't divide."
    ],
    "n": 1,
    "s": "For a payment, three systems have to work one after the other. Each of them runs 99% of the time."
   },
   {
    "q": "What does this show MOST likely?",
    "o": [
     "They are about the wrong things",
     "They are too hard, so the supplier cheats a little",
     "They are known only to the managers and not to the others",
     "They are kept only because the people complain so much"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps he measures how quickly he answers, and not whether it helps.",
     "This can happen. But then the people would have noticed breakdowns.",
     "It would help to tell people. But they still wouldn't be happy.",
     "Complaining makes nobody quicker if the numbers are green already."
    ],
    "n": 1,
    "s": "The supplier keeps his promises every month. The people in the company are still unhappy."
   },
   {
    "q": "Which of the following provides the BEST evidence?",
    "o": [
     "Forecasts are regularly compared with actual use",
     "The load of each server is displayed in real time",
     "Additional servers are ordered when users complain",
     "The servers have twice the capacity that is needed"
    ],
    "a": 0,
    "x": [
     "Correct. So the next forecast gets better.",
     "You see how it is now, not how it will be.",
     "This is the opposite: first the trouble, then the action.",
     "This is expensive, and nobody had to think ahead for it."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor evaluates whether a company's capacity management is proactive."
   },
   {
    "q": "Which of the following BEST describes how this improves availability?",
    "o": [
     "It redirects requests away from a failed server",
     "It restarts a failed server automatically",
     "It stores a copy of the data of each server",
     "It rejects requests when the load is too high"
    ],
    "a": 0,
    "x": [
     "Correct. Most people don't even notice.",
     "It only sees that the server doesn't answer. It repairs nothing.",
     "This is what backups and copies between servers do.",
     "Then some visitors stand in front of a closed door."
    ],
    "e": 1,
    "n": 1,
    "s": "A load balancer distributes requests among four identical web servers."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Define a maximum number of hours and fixed times for maintenance",
     "Increase the promised availability from 99.9% to 99.99%",
     "Increase the penalty if the promised availability is not met",
     "Require the supplier to announce maintenance in advance"
    ],
    "a": 0,
    "x": [
     "Correct. For example: at most 4 hours a month, on Sunday between 2 and 6.",
     "He can still call every stop \"planned\".",
     "He never misses it, as long as he may leave out so much.",
     "Then you know about it, but the system still stands."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A service level agreement promises 99.9% availability \"excluding planned maintenance\". The amount of maintenance is not limited."
   },
   {
    "q": "Which of the following provides the BEST evidence?",
    "o": [
     "Capacity forecasts are based on business plans",
     "Capacity reports are sent to management every month",
     "Servers are replaced according to a fixed three-year cycle",
     "Storage use is always kept below half of the total"
    ],
    "a": 0,
    "x": [
     "Correct. New shops, new products, a sale: this is where the work comes from.",
     "They show how it is. The question is what it is based on.",
     "A calendar doesn't know what the business is planning.",
     "This may be too much or too little. Nobody has asked the business."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor evaluates whether capacity management supports the business."
   },
   {
    "q": "Which of the following is the MOST likely cause?",
    "o": [
     "The operational level agreements do not add up to the SLA",
     "The operational level agreements are not measured correctly",
     "The SLA was agreed without the approval of the business",
     "The three teams do not have sufficient staff"
    ],
    "a": 0,
    "x": [
     "Correct. Each has 4 hours. That's 12. But the business was promised 8.",
     "All three would have to measure wrongly. The sum is a simpler reason.",
     "Then the business would complain about the number itself.",
     "Then they wouldn't keep their own times."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A service depends on three internal teams. The agreed level is often missed, although each team meets its own targets."
   },
   {
    "q": "Which of the following should be the auditor's MAIN concern?",
    "o": [
     "It may not reflect what the users experience",
     "It may not have been reported on time",
     "It may not include the cost of the outages",
     "It may not be comparable with other suppliers"
    ],
    "a": 0,
    "x": [
     "Correct. Between the computer room and the desk there's a long line that can break.",
     "Late or not: the question is whether it is right.",
     "This is another question. First you must know how long it stood still.",
     "This would be interesting when you choose a new one."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A supplier reports 99.95% availability. The figure is measured in the supplier's own data centre."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Agree on stricter targets for critical business hours",
     "Explain to the users that the agreed target was met",
     "Raise the target to 99.99% for all systems and hours",
     "Demand a service credit for the 43 minutes of outage"
    ],
    "a": 0,
    "x": [
     "Correct. 43 minutes at night are nothing. At noon on this day they are a disaster.",
     "This is true, and it helps nobody.",
     "Very expensive, also for hours when nobody is working.",
     "The target was kept, so there is nothing to demand."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A system had 99.9% availability this month. Its only outage lasted 43 minutes, at noon on the most important sales day."
   }
  ],
  "deep": [
   [
    "Availability arithmetic",
    [
     "**Availability = uptime / agreed service time**. Alternatively, availability ≈ MTBF / (MTBF + MTTR).",
     "|Target|Downtime per year (approx.)|Per month (approx.)\n|99%|3.65 days|7.3 hours\n|99.9%|8.8 hours|44 minutes\n|99.95%|4.4 hours|22 minutes\n|99.99%|53 minutes|4.4 minutes",
     "Components in **series** (all must work) multiply: two components at 99% each give 98.01% overall. Components in **parallel** (redundant) improve availability: two at 99% each, either sufficient, give 1 − (0.01 × 0.01) = 99.99%. This is why redundancy is the main tool for high availability."
    ]
   ],
   [
    "Capacity management activities",
    [
     "Capacity management works at three levels: **business** capacity (future demand from business plans, such as a new product launch), **service** capacity (performance of services against SLAs) and **component** capacity (CPU, memory, storage, network). Activities: monitoring utilisation, analysing trends, modelling and forecasting, tuning, and demand management (shifting or limiting demand). Outputs: a capacity plan with recommendations and costs. Thresholds trigger action before resources run out, for example alerting at 70% storage use."
    ]
   ],
   [
    "Service level management in depth",
    [
     "The service level manager negotiates SLAs with the business, makes sure OLAs and underpinning contracts support them, monitors and reports performance, and leads service reviews and improvement plans. A good SLA defines: the service and its hours, availability and performance targets, measurement method and data source, support and escalation, responsibilities of both parties, reporting frequency, exclusions (such as planned maintenance), and consequences for breach (service credits). Service credits compensate partly but rarely cover the real business impact, so SLAs are not a substitute for resilience."
    ]
   ]
  ],
  "walk": [
   {
    "s": "An online banking service depends on a web server (99.9% available), an application server (99.9%) and a database (99.9%), all in series with no redundancy. The business SLA requires 99.9%.",
    "q": "What should the IS auditor conclude?",
    "o": [
     "The SLA is achievable because each component meets 99.9%",
     "The SLA should be lowered to 99%",
     "Availability cannot be calculated",
     "Overall availability is about 99.7%, below the SLA, so redundancy or higher component availability is needed"
    ],
    "a": 3,
    "steps": [
     "Components in series multiply: 0.999 × 0.999 × 0.999 ≈ 0.997, about 99.7%.",
     "99.7% allows about 26 hours of downtime a year, versus 8.8 hours for 99.9%.",
     "A ignores the series effect. C is wrong: it can be estimated. B lets technology dictate business needs.",
     "D identifies the gap and the remedy: redundancy for components or higher-availability designs."
    ],
    "why": [
     "Series components reduce overall availability.",
     "The business need sets the target, not the current design.",
     "It can be estimated by multiplying.",
     ""
    ],
    "rule": "Series multiplies down; parallel (redundancy) multiplies up."
   }
  ],
  "case": {
   "title": "Peak season failure",
   "text": [
    "Duskmere's digital channels slowed and crashed during the festival season promotion. Capacity reports showed database CPU at 85% average for two months before. Marketing had not told IT about the promotion. The SLA with the business promises 99.9% availability but does not define performance targets. The provider's service credits for the outage were 2,000; lost business was estimated at 400,000."
   ],
   "tasks": [
    "What went wrong in capacity and service level management?",
    "What should change?"
   ],
   "answer": [
    "Capacity trend warnings were not acted on; no business capacity input (marketing plans); SLA lacks performance measures; service credits far below business impact, so the SLA gave little protection.",
    "Act on capacity thresholds; include business plans in capacity forecasting (a demand pipeline from marketing and product teams); add response time targets to SLAs; plan peak capacity (or cloud scaling) before campaigns; treat SLAs and credits as incentives, not substitutes for resilience."
   ]
  }
 },
 {
  "id": "d4d",
  "d": "d4",
  "n": "4.4",
  "title": "When something breaks: incidents, causes, logs",
  "why": "An incident is not a problem. This floor shows the difference, which trouble comes first, and how to protect logs.",
  "story": "The payment gateway froze six times in a month. Each time, support restarted it within minutes and closed the ticket. Nobody asked why it kept happening.",
  "body": [
   [
    "Incident management",
    [
     "An **incident** is an unplanned interruption or reduction in the quality of a service. **Incident management** restores normal service as quickly as possible: log, categorise, **prioritise** (by impact and urgency), diagnose, escalate, resolve, close, and communicate with users. **Major incidents** follow a faster, separate procedure with senior communication. Security incidents follow the security incident response process (Domain 5)."
    ]
   ],
   [
    "Problem management",
    [
     "A **problem** is the unknown underlying cause of one or more incidents. **Problem management** finds and removes **root causes** to prevent recurrence, using techniques such as the 5 whys or fishbone diagrams. A **known error** is a problem whose cause is known, with a documented **workaround**, kept in a known error database until permanently fixed through change management. Repeated similar incidents should trigger a problem record."
    ]
   ],
   [
    "The service desk",
    [
     "The **service desk** is the single point of contact for users. Useful measures include first-contact resolution, time to respond and resolve, backlog age and user satisfaction. Tickets give auditors evidence of how incidents are handled."
    ]
   ],
   [
    "Operational log management",
    [
     "Systems and devices record events: errors, job runs, logins, configuration changes. **Log management** covers deciding what to log, synchronised time stamps, central collection, protection against change or deletion (including by administrators), retention periods that meet business, legal and investigation needs, and regular review with alerting. Logs nobody reviews detect nothing."
    ]
   ]
  ],
  "terms": [
   [
    "Incident",
    "Unplanned interruption or reduction in quality of an IT service."
   ],
   [
    "Problem",
    "Unknown underlying cause of one or more incidents."
   ],
   [
    "Root cause analysis",
    "Finding the underlying reason for a problem, such as with 5 whys."
   ],
   [
    "Known error",
    "A problem with a known cause and a documented workaround."
   ],
   [
    "Workaround",
    "Temporary way to restore service while the root cause is fixed."
   ],
   [
    "Service desk",
    "Single point of contact between IT and users."
   ],
   [
    "Log retention",
    "How long logs are kept, set by business, legal and investigation needs."
   ]
  ],
  "tests": [
   "Sample tickets: correct priority, timely resolution, closure confirmed with the user.",
   "Look for repeated incidents without a problem record.",
   "Check logs are centrally collected, time-synchronised, protected from tampering, retained and reviewed."
  ],
  "traps": [
   "Incident management restores service; problem management removes the root cause.",
   "Administrators who can delete logs of their own actions defeat the log's purpose."
  ],
  "recap": [
   "Incident vs problem::restore service fast vs find and fix the root cause",
   "Priority::impact plus urgency",
   "Logs must be::collected, protected, retained, time-synced and reviewed"
  ],
  "order": [
   [
    "Order the life of an incident",
    [
     "Detect and log it",
     "Categorise and prioritise it",
     "Investigate and diagnose",
     "Resolve and restore service",
     "Close it after the user confirms"
    ],
    "Incident management is about restoring service quickly. The root cause belongs to problem management."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the BEST recommendation by the IS auditor?",
    "o": [
     "Open a problem record and identify the root cause",
     "Automate the restart to shorten each interruption",
     "Install a second payment system as a standby",
     "Inform users in advance about possible interruptions"
    ],
    "a": 0,
    "x": [
     "Correct. Restarting helps for a day. The reason is still there.",
     "Then it fails more quietly, but just as often.",
     "It would have the same fault inside.",
     "Polite, but the system goes on failing."
    ],
    "e": 1,
    "n": 1,
    "s": "A payment system has failed six times this month. Each time it was restarted and the ticket was closed."
   },
   {
    "q": "Which of the following is the PRIMARY objective?",
    "o": [
     "To restore normal service as quickly as possible",
     "To identify the root cause of each interruption",
     "To prevent similar interruptions in the future",
     "To document each interruption for later analysis"
    ],
    "a": 0,
    "x": [
     "Correct. First put the bucket under it. Then look for the hole.",
     "This is the next step: problem management.",
     "This also belongs to problem management.",
     "This helps later. But first, people must be able to work."
    ],
    "e": 1,
    "n": 1,
    "s": "A company defines the objectives of its incident management process."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "They could do something wrong and wipe out the traces",
     "They could delete old records to save room on the disk",
     "They could look up what single customers did in the system",
     "They could write down far too much, so nobody finds anything"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody should be able to clean up his own trail.",
     "There should be a rule for this. But the secret is worse.",
     "A worry too, and there should be a rule for it. But wiping out traces is worse.",
     "A good search helps against this. It hides nothing."
    ],
    "n": 1,
    "s": "The people who look after the servers can delete the records of what they themselves have done."
   },
   {
    "q": "Whom do you help first?",
    "o": [
     "The one with the largest damage and the least time",
     "The one who called first",
     "The one with the highest position in the whole company",
     "The one whose trouble can be solved the quickest"
    ],
    "a": 0,
    "x": [
     "Correct. This is called impact and urgency.",
     "Fair in a shop. But perhaps he only can't print, and with number 7 the tills stand still.",
     "Then the boss's mouse comes before the customers' money.",
     "Nice for the numbers. Meanwhile the big thing goes on burning."
    ],
    "n": 1,
    "s": "Ten people call at the same time. For each of them, something else doesn't work."
   },
   {
    "q": "Which of the following is the PRIMARY benefit?",
    "o": [
     "Similar incidents can be resolved more quickly",
     "The number of errors in the software decreases",
     "The performance of the support team can be measured",
     "Users can assess how reliable a system is"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody has to think it all out again.",
     "Writing an error down does not repair it.",
     "There are other numbers for this.",
     "Mostly they never see this list."
    ],
    "e": 1,
    "n": 1,
    "s": "A support team maintains a database of known errors with their causes and workarounds."
   },
   {
    "q": "What is it called?",
    "o": [
     "Pareto analysis",
     "5 whys",
     "Fishbone diagram",
     "Timeline analysis"
    ],
    "a": 0,
    "x": [
     "Correct. A few reasons make most of the trouble. You begin with them.",
     "Here you ask \"why?\" five times about ONE case.",
     "Here you draw all possible reasons for ONE problem like the bones of a fish.",
     "Here you put everything in order: what happened when?"
    ],
    "n": 1,
    "s": "80 out of 100 breakdowns come from only a few reasons. A method looks for just these few."
   },
   {
    "q": "What does it do?",
    "o": [
     "It acts on the numbers before trouble starts",
     "It repairs trouble as quickly as possible when it comes",
     "It looks for the reason after something has broken",
     "It tells the users early that there will be trouble"
    ],
    "a": 0,
    "x": [
     "Correct. \"The disk gets a little fuller each week.\" So you act now.",
     "This is incident management.",
     "This is the other way: reactive.",
     "Friendly. But the trouble still comes."
    ],
    "n": 1,
    "s": "There are two ways to look after problems. One way is called proactive."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "Something really important has to wait",
     "Something unimportant is written down twice",
     "The bosses get used to it and call more often",
     "The other employees feel that this is unfair"
    ],
    "a": 0,
    "x": [
     "Correct. The tills stand still, and somebody is repairing the boss's mouse.",
     "This doesn't harm anybody.",
     "This makes it worse. But the real danger is what stays undone.",
     "They are right. But the business suffers more from what has to wait."
    ],
    "n": 1,
    "s": "In a company, a call from the bosses always gets the number 1, no matter what it's about."
   },
   {
    "q": "Why should the clocks of all systems be the same?",
    "o": [
     "So that you can see what happened first",
     "So that all programs begin their work at the same time",
     "So that the records don't take up too much room",
     "So that nobody can change the records later"
    ],
    "a": 0,
    "x": [
     "Correct. If the clocks are wrong, the thief seems to leave before he came.",
     "Some do need this. But for the records, the order is what counts.",
     "The time takes up the same room, whether it's right or wrong.",
     "For this you need other locks. The right time doesn't protect a record."
    ],
    "n": 1,
    "s": "In one system it is 10:02. In another one, at the same moment, it is 10:09."
   },
   {
    "q": "What does this show MOST likely?",
    "o": [
     "Cases are closed before they are really solved",
     "Cases are written down too exactly",
     "Users call although everything is working for them",
     "Users have to wait too long for the first answer"
    ],
    "a": 0,
    "x": [
     "Correct. \"Closed\" looks good in the numbers. It still doesn't work.",
     "Too exact is hardly ever the problem.",
     "A few perhaps. But not many, and always about the same thing.",
     "This is measured by a different number."
    ],
    "n": 1,
    "s": "Many cases are closed, and two days later the same user calls again."
   },
   {
    "q": "What should be improved FIRST?",
    "o": [
     "A plan of who can be reached when, and who comes next",
     "A quicker database, so that it breaks down less often",
     "A longer report about what happened in the nine hours",
     "A course about databases for the engineer on duty"
    ],
    "a": 0,
    "x": [
     "Correct. This is about passing it on (escalation) and being on call.",
     "It wasn't slow. Nobody came.",
     "It should be written. But it brings nobody to the phone.",
     "He can't know everything. He has to be able to reach somebody."
    ],
    "n": 1,
    "s": "A big breakdown lasted nine hours. The engineer on duty couldn't reach anybody from the database team."
   },
   {
    "q": "Which of the following is MOST helpful to them?",
    "o": [
     "Logs in a central location, protected against changes",
     "Logs on each server, managed by its administrator",
     "Logs of the last seven days, with a high level of detail",
     "Logs in a shared folder, accessible to all of IT"
    ],
    "a": 0,
    "x": [
     "Correct. Otherwise the thief wipes them out as he leaves.",
     "Whoever gets into the server also gets to its log.",
     "Many break-ins are noticed only after weeks.",
     "Then nobody can say whether something was changed."
    ],
    "e": 1,
    "n": 1,
    "s": "After a security breach, investigators need to reconstruct the events."
   },
   {
    "q": "What is a workaround?",
    "o": [
     "A trick to go on working for now",
     "A repair that removes the reason for good",
     "A list of all the things that are broken",
     "A way to get past a lock without permission"
    ],
    "a": 0,
    "x": [
     "Correct. The safety pin instead of the zip.",
     "This is the real solution. It comes afterwards.",
     "This is the list of open cases.",
     "This would be an attack."
    ],
    "n": 1
   },
   {
    "q": "Which of the following processes is MOST appropriate to take over now?",
    "o": [
     "Problem management",
     "Incident management",
     "Change management",
     "Capacity management"
    ],
    "a": 0,
    "x": [
     "Correct. 40 times the same thing is no accident any more. Look for the reason.",
     "It has already helped 40 times, for a short while.",
     "It comes when you know what has to be changed.",
     "It asks whether there is enough room and speed."
    ],
    "e": 1,
    "n": 1,
    "s": "The same printer fault is reported 40 times in a month. Each time the printer is restarted and the ticket is closed."
   },
   {
    "q": "Which of the following brings the GREATEST benefit now?",
    "o": [
     "A review that identifies causes and assigns actions",
     "A report that documents the duration and the costs",
     "A message that thanks all employees for their patience",
     "A check whether the ticket was closed within the target"
    ],
    "a": 0,
    "x": [
     "Correct. Why did it happen? What will we change, and who does it by when?",
     "Good for the files. But nothing changes because of it.",
     "A kind gesture. The reason is still there.",
     "This looks at the clock and not at the reason."
    ],
    "e": 1,
    "n": 1,
    "s": "A major incident has been resolved, and all systems are running again."
   },
   {
    "q": "Which of the following logs would be MOST helpful?",
    "o": [
     "Log of the commands entered by administrators",
     "Log of the processor load of each server",
     "Log of failed logins by normal users",
     "Log of the entries to the server room"
    ],
    "a": 0,
    "x": [
     "Correct. There you see what they really did.",
     "It shows how busy a server is, not what somebody does.",
     "This is about people who try to get in. The administrators are inside.",
     "They do their work from their desk."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor wants to detect misuse of administrator rights."
   },
   {
    "q": "What is the MAIN concern?",
    "o": [
     "When you need the traces, they are gone",
     "When you need room on the disk, there is none",
     "When you want to read them all, it takes too long",
     "When you compare two servers, their times don't fit"
    ],
    "a": 0,
    "x": [
     "Correct. Then nobody can say any more what was stolen.",
     "Seven days don't take up much room.",
     "You don't read them all. Tools search through them.",
     "This happens if the clocks are different. It has nothing to do with the seven days."
    ],
    "n": 1,
    "s": "The records of 300 servers are kept for seven days. Break-ins are often noticed only after weeks."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "An attacker could take over the user's account",
     "The new password could be too easy to guess",
     "The number of calls to the help desk could increase",
     "The reset could be missing in the ticket system"
    ],
    "a": 0,
    "x": [
     "Correct. One call is enough. So ask something that only the real person knows.",
     "The user has to change it soon anyway.",
     "This costs time. A stranger in the account costs more.",
     "Then there is no trace. The stranger is still the larger trouble."
    ],
    "e": 1,
    "n": 1,
    "s": "A help desk employee resets a password by phone without verifying the caller's identity."
   },
   {
    "q": "Which of the following is the BEST indicator?",
    "o": [
     "A falling number of repeat incidents",
     "A rising number of documented problems",
     "A shorter time to resolve incidents",
     "A higher satisfaction with the help desk"
    ],
    "a": 0,
    "x": [
     "Correct. If the reason is gone, it doesn't come back.",
     "They write down a lot. Is anything solved?",
     "This shows that the quick help works, not the search for reasons.",
     "People like the friendly voice. The faults can still come back."
    ],
    "e": 1,
    "n": 1,
    "s": "Management wants to know whether problem management is effective."
   },
   {
    "q": "What is missing MOST clearly?",
    "o": [
     "One person who leads and has the overview",
     "One more team, so that it goes more quickly",
     "One report for the managers every ten minutes",
     "One new server that takes over from the broken one"
    ],
    "a": 0,
    "x": [
     "Correct. Otherwise one breaks what another has just repaired.",
     "Four that don't talk are worse than three.",
     "This is needed as well. But first somebody must have an overview.",
     "Perhaps this one could be running again long ago."
    ],
    "n": 1,
    "s": "Everything stands still. Three teams work on the same server at the same time, and nobody tells the others what he is changing."
   },
   {
    "q": "Which of the following should be done FIRST?",
    "o": [
     "Open a problem record and analyse the cause",
     "Replace the server on which the system runs",
     "Schedule an automatic restart every night",
     "Define a shorter recovery time for the system"
    ],
    "a": 0,
    "x": [
     "Correct. Three times the same: there is something behind it.",
     "Perhaps the server is fine. First look, then buy.",
     "This hides the fault. It doesn't go away.",
     "You can wish for it. The system still fails."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A system has failed for the third time with the same symptoms. Each time a restart has solved the issue temporarily."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Forward the logs in real time to a separately managed server",
     "Have the administrators sign a declaration of confidentiality",
     "Have the logs reviewed by the head of IT once a month",
     "Back up the logs every night to the same server"
    ],
    "a": 0,
    "x": [
     "Correct. What is already somewhere else, they can't wipe out any more.",
     "This is a promise. They could still do it.",
     "He only sees what is still there.",
     "They can delete the copy as well."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "System administrators are able to delete the logs of their own activities."
   },
   {
    "q": "Which of the following should be the PRIMARY basis for their priority?",
    "o": [
     "Business impact and urgency",
     "Order in which they were reported",
     "Expected time for the solution",
     "Position of the person who reports them"
    ],
    "a": 0,
    "x": [
     "Correct. How large is the damage, and how quickly does it grow?",
     "This is fair at the baker's, but not when the payments stand still.",
     "A quick one isn't more important because it's quick.",
     "A director's mouse can wait."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Several incidents are reported to the service desk at the same time."
   },
   {
    "q": "Which of the following is the MOST important reason for synchronised clocks?",
    "o": [
     "The sequence of events can be reconstructed",
     "The logs can be stored in one central location",
     "The origin of the attack can be identified",
     "The scheduled jobs of all systems start together"
    ],
    "a": 0,
    "x": [
     "Correct. First the front door, then the desk, then the safe.",
     "This works with wrong clocks too.",
     "The address shows this, not the time.",
     "Useful in daily work, but it doesn't help to solve the case."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An attacker moved through five systems. Each system has its own log."
   },
   {
    "q": "Which of the following is the BEST place to store the logs?",
    "o": [
     "A separate system with access for a different team",
     "An encrypted folder on the server they manage",
     "A backup tape created by the administrators",
     "A folder of the head of IT on the same network"
    ],
    "a": 0,
    "x": [
     "Correct. One does the work, the other one keeps the traces.",
     "They are the masters of this server. They get in, or delete the folder.",
     "They make it themselves, so they can leave something out.",
     "They look after this folder too."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company wants to ensure that system administrators cannot change the logs of their activities."
   },
   {
    "q": "Which of the following should be the PRIMARY basis for this period?",
    "o": [
     "Legal requirements and the needs of investigations",
     "The available storage space and its cost",
     "The practice of other companies in the industry",
     "The advice of the supplier of the log software"
    ],
    "a": 0,
    "x": [
     "Correct. It depends on what is in them. There is no number for everything.",
     "Room can be bought. A missing trace can't.",
     "They may have other laws and other data.",
     "He doesn't know your duties."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company defines how long system logs must be retained."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Set up automatic alerts for critical events and assign a reviewer",
     "Assign an employee to read all logs completely every day",
     "Reduce the number of systems from which logs are collected",
     "Extend the storage so that logs can be kept for longer"
    ],
    "a": 0,
    "x": [
     "Correct. A person can't read millions of lines. A machine can call him.",
     "After an hour he sees nothing any more.",
     "Then a trace could be missing, and still nobody looks.",
     "Then even more lies there that nobody reads."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Logs from 200 systems are collected centrally, but nobody reviews them."
   },
   {
    "q": "Which of the following is the MOST appropriate classification of this report?",
    "o": [
     "Possible security incident",
     "Request to restore files",
     "Fault in the application",
     "Problem for root cause analysis"
    ],
    "a": 0,
    "x": [
     "Correct. It looks like locked files and a demand for money (ransomware). Every minute counts.",
     "If the attacker is still there, he locks the restored ones too.",
     "Then somebody looks at it tomorrow. That's too late.",
     "The search for reasons comes later. First stop it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A user reports that files on a shared drive have unusual names and cannot be opened."
   },
   {
    "q": "Which of the following provides the BEST evidence?",
    "o": [
     "Incidents with the same cause rarely occur again",
     "Incidents are resolved within the agreed time",
     "Every incident is analysed and documented in detail",
     "Every major incident is reported to the board"
    ],
    "a": 0,
    "x": [
     "Correct. This is what it's all about.",
     "Quick help is good. But the reason may still be there.",
     "A lot of paper. Did anything change after it?",
     "The bosses know about it. That alone repairs nothing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company claims that it permanently removes the causes of its failures."
   }
  ],
  "deep": [
   [
    "The incident process in detail",
    [
     "1. **Detection and logging**: by users, monitoring tools or staff; every incident gets a ticket.\n2. **Categorisation and prioritisation**: priority from **impact** (how many users, how critical the service) and **urgency** (how fast it must be fixed). Example matrix: high impact and high urgency = priority 1.\n3. **Initial diagnosis** by the service desk; use the known error database.\n4. **Escalation**: functional (to specialist teams) or hierarchical (to management for major incidents).\n5. **Resolution and recovery**, then **closure** after confirming with the user.\n6. **Major incident procedure** for severe outages: dedicated manager, regular communication, post-incident review.",
     "Metrics: mean time to respond and resolve, first-contact resolution, percentage within SLA, backlog age, reopened tickets."
    ]
   ],
   [
    "Problem management techniques",
    [
     "Reactive problem management investigates the cause of incidents; **proactive** problem management analyses trends to prevent incidents before they happen. Techniques: **5 whys**, **Ishikawa (fishbone)** diagrams, **Pareto analysis** (80% of incidents from 20% of causes), fault tree analysis, and timeline analysis. Outcomes: known error records with workarounds, then permanent fixes through change management. Problem management reduces repeat incidents, which is why recurring incidents without a problem record are an audit finding."
    ]
   ],
   [
    "Operational log management in depth",
    [
     "Decide what to log based on risk and requirements (security events, privileged actions, job runs, configuration changes, errors). Ensure **time synchronisation** across systems (for example via NTP), so events can be correlated. Send logs to a central, protected store that administrators of the source systems cannot alter. Set **retention** by legal, regulatory and investigative needs. Review with tools and alerts, focusing on exceptions. Protect logs that contain personal data. Monitor for log failures: a system that stops logging is itself an alert."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Investigating a suspected fraud, the auditor finds that the payment server's clock was 47 minutes behind the database server's, and that payment server logs are kept locally and deleted after 7 days.",
    "q": "Which TWO weaknesses MOST hinder the investigation? Choose the option that names them.",
    "o": [
     "Weak passwords and slow servers",
     "Unsynchronised time stamps and short local log retention",
     "Too many users and old hardware",
     "Lack of encryption and high costs"
    ],
    "a": 1,
    "steps": [
     "Investigations rely on correlating events across systems and on logs being available for long enough.",
     "A 47-minute clock difference makes event correlation unreliable; logs deleted after 7 days may destroy evidence; local storage lets administrators alter them.",
     "Other options list issues not described in the scenario.",
     "Recommend NTP time synchronisation, central protected log storage and retention aligned with investigation and legal needs."
    ],
    "why": [
     "Not described.",
     "",
     "Not described.",
     "Not described."
    ],
    "rule": "Useful logs are synchronised, centralised, protected and retained long enough."
   }
  ],
  "case": {
   "title": "The incident report",
   "text": [
    "Over three months, the service desk logged 1,240 incidents. 180 concerned the same printing error, each closed by restarting the print service. Priority was set by whoever logged the ticket, and executives' tickets were always priority 1. Major outages had no post-incident review. 22% of tickets were reopened."
   ],
   "tasks": [
    "Identify the weaknesses.",
    "Recommend improvements."
   ],
   "answer": [
    "Recurring incidents without problem management; inconsistent, status-based prioritisation instead of impact and urgency; no major incident reviews; high reopen rate suggests poor resolution or premature closure.",
    "Introduce problem management (raise a problem for the print error, root cause analysis, known error); a priority matrix based on impact and urgency; a major incident procedure with post-incident reviews; closure confirmation with users; monitor reopen rates and service desk quality."
   ]
  }
 },
 {
  "id": "d4e",
  "d": "d4",
  "n": "4.5",
  "title": "Changing live systems safely",
  "why": "Many outages start with a change that nobody checked. This floor covers emergency changes, separate duties, testing and updates.",
  "story": "A developer at Duskmere fixed a bug at midnight directly in production 'because it was urgent'. No ticket, no test, no approval. The fix worked, but it also changed how fees were calculated.",
  "body": [
   [
    "The change process",
    [
     "Every change to production follows: request, impact and risk assessment, **approval** (by the change owner and, for significant changes, a **change advisory board (CAB)**), build, **test**, user acceptance where relevant, scheduled implementation by someone other than the developer, post-implementation verification, and closure. A back-out plan is prepared for each change."
    ]
   ],
   [
    "Types of change",
    [
     "- **Standard changes**: low-risk, pre-approved, repeatable (for example adding memory using a set procedure).\n- **Normal changes**: assessed and approved individually.\n- **Emergency changes**: made urgently to restore service. They may be approved by an emergency authority, but must be logged, documented and **reviewed and approved after the fact** as soon as possible. A high proportion of emergency changes signals poor planning or abuse."
    ]
   ],
   [
    "Detecting unauthorised change",
    [
     "Preventive controls (restricted production access, approvals) are backed by detective ones: comparing what actually changed (file integrity monitoring, version comparisons, system change logs) with approved change tickets. Any change without a ticket is investigated."
    ]
   ],
   [
    "Configuration and patch management",
    [
     "**Configuration management** keeps approved baselines of system settings in the CMDB and detects **configuration drift**. **Patch management**: monitor vendor releases, assess risk and urgency (critical security patches fast), test patches before deployment, deploy within defined timeframes, verify, and report compliance. Systems that cannot be patched need compensating controls. Patching follows change management, with emergency procedures for critical vulnerabilities."
    ]
   ]
  ],
  "terms": [
   [
    "Change advisory board",
    "Group that assesses and advises on approval of significant changes (CAB)."
   ],
   [
    "Standard change",
    "Low-risk, pre-approved, repeatable change."
   ],
   [
    "Emergency change",
    "Urgent change to restore service, reviewed and approved after the fact."
   ],
   [
    "Back-out plan",
    "Plan to reverse a change if it fails."
   ],
   [
    "Configuration baseline",
    "Approved reference set of configuration settings."
   ],
   [
    "Configuration drift",
    "Gradual divergence of actual settings from the approved baseline."
   ],
   [
    "Patch management",
    "Process to assess, test, deploy and verify software fixes."
   ],
   [
    "File integrity monitoring",
    "Tool that detects changes to critical files and settings."
   ]
  ],
  "tests": [
   "Extract all production changes from system logs and match them to approved tickets.",
   "Sample emergency changes for retrospective review and approval.",
   "Check patch compliance reports against the policy timeframes."
  ],
  "traps": [
   "BEST evidence of unauthorised change: compare actual system changes with approved tickets, not just review tickets.",
   "Emergency changes still need documentation and after-the-fact approval."
  ],
  "recap": [
   "Core of change control::approve, test, segregate, verify, document",
   "Emergency changes::allowed, but logged and approved after the fact",
   "Unauthorised change detection::match system change logs to approved tickets"
  ],
  "order": [
   [
    "Order a normal change",
    [
     "Request the change",
     "Assess its impact",
     "Approve it",
     "Test it outside production",
     "Deploy it",
     "Review the result"
    ],
    "Approval and testing always come before production."
   ]
  ],
  "qs": [
   {
    "q": "How do you find this out BEST?",
    "o": [
     "Compare what has really changed with what was allowed",
     "Compare the list of permissions with the plan for the year",
     "Ask the programmers whether they always ask first",
     "Read the rule that says how changes have to be made"
    ],
    "a": 0,
    "x": [
     "Correct. What isn't on the list of permissions is suspicious.",
     "Two papers. The system isn't among them.",
     "Those who didn't will hardly say so.",
     "It says how it should be."
    ],
    "n": 1,
    "s": "Somebody could change something in the real system without having asked."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "\"Emergency\" is used to get round the normal way",
     "\"Emergency\" is written on it, but nobody comes to help",
     "There are too many people who repair things at night",
     "There are too few forms for so many emergencies"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever says \"emergency\" doesn't have to ask. That's tempting.",
     "Help wasn't what was missing.",
     "It's not about the time of day.",
     "Forms can be printed. The check is what was missing."
    ],
    "n": 1,
    "s": "More than a third of all changes were called \"emergency\". Hardly any of them was looked at afterwards."
   },
   {
    "q": "What should happen BEFORE it goes into the real system?",
    "o": [
     "Try it out somewhere else, but quickly",
     "Put it in at once, because the hole is dangerous",
     "Wait a month, and see how others get on with it",
     "Ask the maker whether the repair is safe"
    ],
    "a": 0,
    "x": [
     "Correct. A repair can break something too. Hours are enough, it needn't be weeks.",
     "If the repair breaks the website, nobody can get at his money.",
     "In this month the hole is open.",
     "He'll say yes. But he doesn't know how your own system is set up."
    ],
    "n": 1,
    "s": "There's a very important repair (patch) for the bank's website. It closes a dangerous hole."
   },
   {
    "q": "What is this called?",
    "o": [
     "Configuration drift",
     "Configuration baseline",
     "Capacity shortage",
     "Change freeze"
    ],
    "a": 0,
    "x": [
     "Correct. Like a boat that nobody has tied up. It moves away slowly.",
     "This is the way it was agreed at the beginning.",
     "This would be: they no longer manage the work.",
     "This would be: for a time nothing may be changed."
    ],
    "n": 1,
    "s": "A year ago all servers were set up the same way. Today every third one is different."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Take away this access, and make a way for emergencies",
     "Take away this access, and let only his boss have it",
     "Leave him the access, because he was able to repair it",
     "Leave him the access, if he writes a report each time"
    ],
    "a": 0,
    "x": [
     "Correct. There ARE emergencies. For these there must be a door with a bell on it.",
     "Then the same thing happens with another person: no number, no test, no yes.",
     "This time it went well. Next time perhaps not.",
     "A report afterwards is good. But he could still change anything at any time, alone."
    ],
    "n": 1,
    "s": "At midnight, a programmer repaired something directly in the real system. No case number, no test, nobody had said yes."
   },
   {
    "q": "What does this mean?",
    "o": [
     "Only what really must be done may be changed",
     "Nothing at all may be changed, not even in an emergency",
     "Changes are made, but nobody writes them down",
     "Changes are collected and all made on 31 December"
    ],
    "a": 0,
    "x": [
     "Correct. Now most of the money comes in. Nobody wants a breakdown.",
     "If it burns, you still have to put it out.",
     "This would be just the wrong thing.",
     "This would be the most dangerous day of the year."
    ],
    "n": 1,
    "s": "A shop changes nothing in its systems between 1 and 31 December. It's called a \"change freeze\"."
   },
   {
    "q": "What is this?",
    "o": [
     "A stopgap, until the real repair comes",
     "A real repair, only that it's done from outside",
     "A test whether the hole is really dangerous",
     "A copy of the system on another computer"
    ],
    "a": 0,
    "x": [
     "Correct. The bucket under the hole in the roof. The hole is still there.",
     "The hole itself hasn't been touched.",
     "Nobody is testing here. Something is being stopped.",
     "\"Virtual\" can also mean this. Not here."
    ],
    "n": 1,
    "s": "There's a hole in a system, but no repair for it yet. A device in front of it stops all attacks that use this hole (virtual patching)."
   },
   {
    "q": "What should the auditor ask FIRST?",
    "o": [
     "\"Which servers aren't in the tool?\"",
     "\"Why isn't it 100%, like the rule asks for?\"",
     "\"How old are the other 3%?\"",
     "\"Who has written this report?\""
    ],
    "a": 0,
    "x": [
     "Correct. If 100 are missing, the 97% look much better than it is.",
     "A good second question. But first: 97% of what?",
     "This too comes later.",
     "The person isn't so important. The missing servers are."
    ],
    "n": 1,
    "s": "A report says: \"97% of our servers have all the repairs.\" But it only counts those servers that are in the tool."
   },
   {
    "q": "How do you find out BEST that settings have slowly changed?",
    "o": [
     "Compare them regularly with the agreed ones",
     "Set everything up again from the beginning once a year",
     "Forbid changes to all settings",
     "Look at whether the servers have all the updates"
    ],
    "a": 0,
    "x": [
     "Correct. A tool does this every night.",
     "Then it's right for a day. And you don't know what was changed.",
     "Some have to be changed. And who notices if somebody does it all the same?",
     "This is important too. But a server can have all the updates and still be set wrongly."
    ],
    "n": 1
   },
   {
    "q": "Which of the following MOST likely indicates that this process is being misused?",
    "o": [
     "A high share of all changes are emergency changes",
     "A high share of emergency changes are successful",
     "Most emergency changes are made outside office hours",
     "Most emergency changes concern the same system"
    ],
    "a": 0,
    "x": [
     "Correct. Emergencies are rare. If every third one is, something is wrong.",
     "This is what everybody hopes for.",
     "Things also break at night. This is normal.",
     "Perhaps this system is old and often breaks."
    ],
    "e": 1,
    "n": 1,
    "s": "The emergency change process allows changes without prior approval."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "It says yes without knowing about the tests",
     "It says yes more quickly than it needs to",
     "It thinks too well of the programmers",
     "It has too few people in it for so many changes"
    ],
    "a": 0,
    "x": [
     "Correct. Then you might as well leave out the round.",
     "Being quick isn't bad if you have looked.",
     "Trust is nice. But a yes needs a reason.",
     "This may be so. But even ten people have to look at the tests."
    ],
    "n": 1,
    "s": "A round of people has to say yes to changes. It always says yes, without looking at the tests. \"Our programmers know what they are doing.\""
   },
   {
    "q": "What shows BEST that emergencies are dealt with properly?",
    "o": [
     "Each one is written down and looked at soon after",
     "Each one is solved in less than an hour",
     "Each one is done by the most experienced person",
     "Each one is approved before it's made, like all the others"
    ],
    "a": 0,
    "x": [
     "Correct. First put out the fire, then explain.",
     "Quick is good. Was it also right?",
     "He too can be wrong. Or misuse it.",
     "Then it wouldn't be an emergency way any more."
    ],
    "n": 1
   },
   {
    "q": "What is the BEST way?",
    "o": [
     "Shield the system for now, until there's a repair that works",
     "Put in the repair all the same, and do without the program",
     "Leave everything as it is until the repair works",
     "Take the hole into the yearly report, so that everybody knows"
    ],
    "a": 0,
    "x": [
     "Correct. Cut it off or block the attack in front of it. And keep at the maker.",
     "Then you have caused the breakdown yourself.",
     "In the meantime the attackers are in.",
     "This takes too long, and it closes nothing."
    ],
    "n": 1,
    "s": "There's a hole that attackers are already using. The repair for it breaks a program in the test."
   },
   {
    "q": "Which of the following should the IS auditor do FIRST?",
    "o": [
     "Determine the reason and the effect of the early change",
     "Report a violation of the change management policy",
     "Recommend that the change be reversed immediately",
     "Obtain a new approval with the corrected date"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps there was a good reason. First understand, then judge.",
     "You can do this when you know what happened.",
     "If it runs well, this only does more damage.",
     "This makes the paper tidy and hides what happened."
    ],
    "e": 1,
    "n": 1,
    "s": "A change was approved for Saturday. It was implemented on Thursday, and no reason was recorded."
   },
   {
    "q": "Which of the following is MOST suitable as a standard change?",
    "o": [
     "Monthly renewal of a certificate",
     "Migration to a new database version",
     "Opening of the firewall for a new partner",
     "Correction of an urgent fault in production"
    ],
    "a": 0,
    "x": [
     "Correct. Often done, well known, hardly dangerous.",
     "A large step that is done for the first time.",
     "Each partner is different, and a door to the outside is dangerous.",
     "This is an emergency change."
    ],
    "e": 1,
    "n": 1,
    "s": "A company defines \"standard changes\", which are approved once in advance."
   },
   {
    "q": "Which of the following is the BEST next step?",
    "o": [
     "Agree on temporary controls and a dated plan for a solution",
     "Install the patch and restore the application afterwards",
     "Postpone the patch until the supplier offers a better one",
     "Record the risk and review it again after one year"
    ],
    "a": 0,
    "x": [
     "Correct. Without a date, \"for now\" becomes \"for ever\".",
     "Then the business stands still, and nobody knows for how long.",
     "This can take months. Until then the hole is open.",
     "A year with an open hole and no protection."
    ],
    "e": 1,
    "n": 1,
    "s": "A critical patch causes an old application to fail in the test. The business depends on this application."
   },
   {
    "q": "Which of the following is the PRIMARY purpose of this review?",
    "o": [
     "To confirm that the change works and has caused no harm",
     "To confirm that the change was approved in time",
     "To confirm that the change stayed within its budget",
     "To confirm that the change record is complete"
    ],
    "a": 0,
    "x": [
     "Correct. Only then is it really finished.",
     "This has to be clear before it is made.",
     "This is about money. First it has to work.",
     "Paper matters too, but it isn't the reason for looking."
    ],
    "e": 1,
    "n": 1,
    "s": "A change was implemented last night. The process requires a review after implementation."
   },
   {
    "q": "Which of the following is the BEST starting point?",
    "o": [
     "A system-generated list of actual changes",
     "A list of all approved change requests",
     "The minutes of the change advisory board",
     "A list of incidents caused by changes"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever didn't ask is on this list too.",
     "There you find only those who asked.",
     "There too, only what was put on the table.",
     "A secret change that went well is missing there."
    ],
    "e": 1,
    "n": 1,
    "s": "An IS auditor wants to test whether all changes in production were approved."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Afterwards nobody can say who it was",
     "Afterwards both have to change the password",
     "Two people can't work with it at the same time",
     "The account could be locked if somebody mistypes"
    ],
    "a": 0,
    "x": [
     "Correct. And whoever builds can bring it out himself as well.",
     "A small effort.",
     "This isn't so bad.",
     "A nuisance, but quickly solved."
    ],
    "n": 1,
    "s": "Programmers and the people who run the systems use the same account with special rights to bring out new programs."
   },
   {
    "q": "What is this good for MOST?",
    "o": [
     "You have something to compare with",
     "You can set up a new server more quickly",
     "You know which servers the company has",
     "You see who has changed something on a server"
    ],
    "a": 0,
    "x": [
     "Correct. Without a \"should be\", nobody can see what is different.",
     "This is a nice extra. Above all, you can see later whether something was changed.",
     "This stands on the list of devices. The baseline says how each one should be set.",
     "For this you need the records. The baseline only shows THAT something is different."
    ],
    "n": 1,
    "s": "A company writes down exactly how each server has to be set up (baseline)."
   },
   {
    "q": "Which of the following is the MOST appropriate next step for the IS auditor?",
    "o": [
     "Determine the nature and effect of the 18 changes",
     "Report that change management is not effective",
     "Recommend that the 18 changes be reversed",
     "Extend the test to the changes of the previous year"
    ],
    "a": 0,
    "x": [
     "Correct. 18 typing mistakes in a text are something else than 18 changed interest rates.",
     "Perhaps. But first you must know what the 18 were.",
     "Some of them may be useful and needed.",
     "First look at what is lying on the table."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A system-generated list shows 500 production changes. For 18 of them there is no approval."
   },
   {
    "q": "Which of the following controls is MOST important?",
    "o": [
     "Documented review and approval soon after the change",
     "Written approval by the complete board before the change",
     "Restriction of such changes to the head of IT",
     "Notification of all users before the change"
    ],
    "a": 0,
    "x": [
     "Correct. Without this look, \"emergency\" is a free ticket.",
     "In an emergency you can't wake up everybody.",
     "He can't be there every night. And who would check him?",
     "Nice, but it checks nothing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An emergency change was made at night without the usual approval by the change advisory board."
   },
   {
    "q": "Which of the following should a company do FIRST?",
    "o": [
     "Determine whether the vulnerability affects its systems",
     "Install the patch on all systems without delay",
     "Test the patch in a separate environment",
     "Inform management about the possible consequences"
    ],
    "a": 0,
    "x": [
     "Correct. If not, you can go on drinking your coffee. If yes: hurry.",
     "Perhaps you don't even have the program. And an untested patch can break things.",
     "This is the second step, if you need the patch at all.",
     "First you must know whether there are any."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A software manufacturer announces a critical vulnerability and provides a patch."
   },
   {
    "q": "Which of the following is the MOST likely underlying cause?",
    "o": [
     "The normal process is too slow for the needs of the business",
     "The systems have reached the end of their useful life",
     "The staff have not been trained in the change process",
     "The emergency process requires too much documentation"
    ],
    "a": 0,
    "x": [
     "Correct. If you make the normal way quicker, the \"emergencies\" disappear.",
     "Old systems break more often, but hardly this often.",
     "Most know the way quite well. That is why they avoid it.",
     "Then people would avoid it. Here they like to use it."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Forty percent of all changes are classified as emergency changes."
   },
   {
    "q": "Which of the following controls would BEST prevent this in the future?",
    "o": [
     "Automated enforcement of the approved settings",
     "Annual comparison of all servers with the baseline",
     "Written reminder to all administrators of the policy",
     "Adjustment of the baseline to the current settings"
    ],
    "a": 0,
    "x": [
     "Correct. It doesn't get tired, and it puts every small thing back.",
     "Then a wrong setting can stand there for a year.",
     "They know the rule. It happened all the same.",
     "Then the wrong thing is simply called right."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The settings of a server differ from the approved baseline. No change was recorded."
   },
   {
    "q": "Which of the following should be done FIRST?",
    "o": [
     "Assess the risk and test the patch before planning its installation",
     "Install the patch immediately because it is critical",
     "Wait until the annual shutdown of the production line",
     "Request a guarantee from the manufacturer of the patch"
    ],
    "a": 0,
    "x": [
     "Correct. If the machine stops at the wrong moment, it can be expensive or even dangerous.",
     "If it goes wrong, the whole factory stands still.",
     "The hole may be open for many months.",
     "He doesn't know your factory. And paper repairs no machine."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A critical patch is released for a system that controls a production line around the clock."
   },
   {
    "q": "Which of the following should the IS auditor do FIRST?",
    "o": [
     "Check whether an approved change explains the difference",
     "Report an unauthorised change to management",
     "Recommend that the original setting be restored",
     "Recommend that the baseline be updated"
    ],
    "a": 0,
    "x": [
     "Correct. If yes, only the list is out of date. If no, it gets exciting.",
     "Perhaps it was allowed. Look first.",
     "If it was changed for a good reason, this does damage.",
     "If somebody did it in secret, you would now make it official."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A comparison of a server with its approved baseline shows one difference."
   }
  ],
  "deep": [
   [
    "The change advisory board and change models",
    [
     "The **CAB** brings together IT, security, business and service owners to assess the risk, impact, resources and timing of significant changes, and to check testing and back-out readiness. An **emergency CAB** (ECAB) is a small group that can approve urgent changes quickly. **Change models** define pre-agreed steps for types of change. **Change calendars** and **freeze periods** (for example around year-end) reduce risk at critical times.",
     "Key change metrics: change success rate, emergency change percentage, changes causing incidents, unauthorised changes detected, and backlog age."
    ]
   ],
   [
    "Segregation in the change process",
    [
     "|Step|Who|Why separate\n|Request|Business or IT|Need is visible\n|Approve|Change owner, CAB|Independent judgement of risk\n|Build|Developer|Builds in development environment only\n|Test|Tester or user|Independent verification\n|Migrate to production|Operations or automated pipeline|Developer cannot push own code\n|Verify|Requester or owner|Confirms intended result",
     "The critical separation: the person who writes code must not be able to move it into production unreviewed. Library management software and version control help: code moves from development to test to production libraries only through controlled steps."
    ]
   ],
   [
    "Patch management life cycle",
    [
     "1. **Inventory** systems and software (you cannot patch what you do not know).\n2. **Monitor** vendor advisories and threat intelligence.\n3. **Assess** risk: severity scores, exploitation in the wild, exposure of the system.\n4. **Test** in a representative environment.\n5. **Approve** through change management (expedited for critical patches).\n6. **Deploy** within defined timelines (for example critical within days).\n7. **Verify** installation and report compliance.\n8. **Handle exceptions**: unpatchable systems get compensating controls and risk acceptance.",
     "Virtual patching (blocking the exploit with an IPS or WAF rule) can buy time but is not a permanent fix."
    ]
   ],
   [
    "Configuration management controls",
    [
     "Secure baselines (for example based on CIS benchmarks) define approved settings for each platform. Configuration changes go through change management. Automated tools compare actual settings with baselines and alert on **drift**. Configuration backups of network devices allow quick restoration. The CMDB records configuration items and their relationships, supporting impact analysis for changes."
    ]
   ]
  ],
  "walk": [
   {
    "s": "An auditor wants to determine whether any unauthorised changes reached the production version of Loanfern during the year.",
    "q": "Which approach is MOST effective?",
    "o": [
     "Review a sample of change tickets for approval",
     "Interview the change manager",
     "Obtain a system-generated list of all production changes (for example from version control or file integrity monitoring) and match each to an approved ticket",
     "Read the change management policy"
    ],
    "a": 2,
    "steps": [
     "The question is about **unauthorised** changes: by definition they have no ticket.",
     "Starting from tickets (A) can only test changes that went through the process; it cannot find ones that bypassed it.",
     "Inquiry (B) and policy (D) do not test operation.",
     "C starts from the full population of actual changes and looks for any without approval, which is the only way to detect bypass."
    ],
    "why": [
     "Only covers changes with tickets.",
     "Inquiry is weak.",
     "",
     "Shows design only."
    ],
    "rule": "To find unauthorised changes, start from what actually changed, then look for approval."
   }
  ],
  "case": {
   "title": "The patching report",
   "text": [
    "Duskmere's monthly report says '97% of servers patched'. The auditor finds: the percentage counts only servers in the patching tool, which covers 600 of the 750 servers in the CMDB; critical internet-facing servers have patches pending for 60 days because 'testing is slow'; 12 servers are excluded as 'legacy' with no compensating controls or risk acceptance."
   ],
   "tasks": [
    "What is the true picture, and why is the report misleading?",
    "What should the auditor recommend?"
   ],
   "answer": [
    "Coverage is incomplete: 150 servers are outside the tool, so the true compliance is unknown and likely much lower; critical exposed servers exceed reasonable timelines; legacy exclusions carry unmanaged risk. The metric measures the tool's population, not the estate.",
    "Bring all servers into patch management (reconcile with the CMDB); set risk-based timelines, prioritising internet-facing critical systems, with an expedited test route; apply compensating controls and formal risk acceptance for legacy systems; report compliance against the full inventory."
   ]
  }
 },
 {
  "id": "d4f",
  "d": "d4",
  "n": "4.6",
  "title": "What hurts most when it stops",
  "why": "RTO, RPO and MTD come up wherever recovery is planned. Know who sets them, how a BIA works and how each technique for staying up fits to them.",
  "story": "IT set a 4-hour recovery target for the payments system on its own. When Adam asks the business, Lucas Moreau says payments must be back in 1 hour or the bank breaches its obligations to the central bank.",
  "body": [
   [
    "Business impact analysis (BIA)",
    [
     "A **BIA** identifies the organisation's critical business processes, the impact over time of their disruption (financial, regulatory, reputational, safety), and the resources they depend on (systems, people, sites, suppliers). It is done with **business process owners**, not by IT alone, and approved by senior management. It sets recovery priorities and targets, and is the foundation of business continuity and disaster recovery planning. Risk assessment complements it by asking how likely disruptions are."
    ]
   ],
   [
    "The recovery targets",
    [
     "- **Maximum tolerable downtime (MTD)** (or maximum tolerable period of disruption): the longest the business can survive without the process.\n- **Recovery time objective (RTO)**: how quickly the system or process must be back. RTO must be shorter than MTD.\n- **Recovery point objective (RPO)**: the maximum acceptable data loss, measured in time. An RPO of 15 minutes means backups or replication must capture data at least every 15 minutes.",
     "Lower RTO and RPO mean higher cost. The right values balance the cost of downtime against the cost of recovery capability."
    ]
   ],
   [
    "Resilience techniques",
    [
     "**Resilience** means continuing to operate through failures. Techniques: **redundancy** (no single point of failure), **clustering** and **failover**, **load balancing**, **RAID** for disks (RAID 1 mirroring, RAID 5 and 6 parity), **replication** of data to another site (synchronous for near-zero RPO over short distances, asynchronous for longer distances with some lag), diverse network routes and telecom providers, **UPS** and generators for power, and designing applications to degrade gracefully. Each should be tested."
    ]
   ]
  ],
  "terms": [
   [
    "Business impact analysis",
    "Analysis of critical processes, disruption impacts over time and dependencies (BIA)."
   ],
   [
    "Maximum tolerable downtime",
    "Longest time a process can be unavailable before the impact is unacceptable (MTD)."
   ],
   [
    "Recovery time objective",
    "Target time to restore a system or process after disruption (RTO)."
   ],
   [
    "Recovery point objective",
    "Maximum acceptable data loss measured in time (RPO)."
   ],
   [
    "Single point of failure",
    "A component whose failure stops the whole service."
   ],
   [
    "RAID",
    "Redundant array of independent disks: protects against disk failure."
   ],
   [
    "Synchronous replication",
    "Writes data to both sites at once; near-zero data loss."
   ],
   [
    "Asynchronous replication",
    "Copies data to another site with a delay; some data loss possible."
   ]
  ],
  "tests": [
   "Check the BIA involved business owners and was approved by senior management.",
   "Check RTO and RPO values are achievable by the actual backup and recovery design.",
   "Look for single points of failure in critical services."
  ],
  "traps": [
   "RTO and RPO are set by the business through the BIA, not by IT alone.",
   "RPO is about data loss; RTO is about downtime.",
   "Replication copies errors and corruption too; it does not replace backups."
  ],
  "recap": [
   "RTO::how fast it must be back",
   "RPO::how much data you can afford to lose",
   "Who sets them::business owners through the BIA, approved by senior management"
  ],
  "order": [
   [
    "Order a business impact analysis",
    [
     "Identify the business processes",
     "Assess the impact of downtime over time",
     "Set MTD, RTO and RPO",
     "Map the systems and suppliers they depend on",
     "Get senior management approval"
    ],
    "The business impact drives the targets. Systems follow from the process."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The objectives may not reflect the impact on the business",
     "The objectives may be difficult for IT to achieve",
     "The objectives may differ from one system to another",
     "The objectives may not be documented in sufficient detail"
    ],
    "a": 0,
    "x": [
     "Correct. IT knows the machines. What an hour costs, only the business knows.",
     "IT has set them itself. It will know what it can do.",
     "This is right. Not everything is equally important.",
     "You can easily add this. The wrong number is worse."
    ],
    "e": 1,
    "n": 1,
    "s": "IT has set the recovery time objectives for all systems without consulting the business units."
   },
   {
    "q": "What is this number called?",
    "o": [
     "RPO",
     "RTO",
     "MTD",
     "SLA"
    ],
    "a": 0,
    "x": [
     "Correct. How much may be lost, looking BACK from the crash.",
     "This is the time until it's running again, looking FORWARD.",
     "This is the longest time that the bank can stand it.",
     "This is a promise between a supplier and a customer."
    ],
    "n": 1,
    "s": "A bank says: \"After a crash, at most the last 10 minutes of the payments may be missing.\""
   },
   {
    "q": "Which of the following is the GREATEST risk that remains despite this measure?",
    "o": [
     "Destruction or encryption of the data by an attacker",
     "Destruction of the first data centre by a fire",
     "Interruption of the power in the first data centre",
     "Failure of several disks in the first data centre"
    ],
    "a": 0,
    "x": [
     "Correct. The second room copies this at once as well. Only a separate old backup helps here.",
     "The second room has everything and takes over.",
     "The second room has its own power.",
     "The data also lies in the second room."
    ],
    "e": 1,
    "n": 1,
    "s": "A bank replicates all data to a second data centre in real time."
   },
   {
    "q": "Which is right?",
    "o": [
     "The RTO must be shorter than the MTD",
     "The RTO must be longer than the MTD",
     "The RTO must be equal to the RPO",
     "The RPO must be longer than the MTD"
    ],
    "a": 0,
    "x": [
     "Correct. You have to be back BEFORE it becomes unbearable.",
     "Then you'd be back when it's already too late.",
     "One is about time, the other one is about lost data. They can be very different.",
     "These two have nothing to do with each other."
    ],
    "n": 1
   },
   {
    "q": "What should the auditor speak about FIRST?",
    "o": [
     "If one of these breaks, all payments stand still",
     "If one of these is replaced, the work has to be planned",
     "If more payments come, one server won't be enough",
     "If somebody gets in, he finds everything in one place"
    ],
    "a": 0,
    "x": [
     "Correct. This is called a single point of failure.",
     "This is an evening of work that you choose yourself. A breakdown comes when it likes.",
     "This is about capacity. Also important, but not the first thing here.",
     "This is about attackers. Here it's about breaking down."
    ],
    "n": 1,
    "s": "All payments run on one server. It has one line to the network and one power supply."
   },
   {
    "q": "With which kind is nothing lost?",
    "o": [
     "RAID 6",
     "RAID 5",
     "RAID 0",
     "RAID 1 with two disks"
    ],
    "a": 0,
    "x": [
     "Correct. It has two spare signs. That's why two may break.",
     "It has only one spare sign. With two broken disks, it's all gone.",
     "It only shares out the work. If ONE breaks, it's all gone.",
     "If both are broken, there's nothing left."
    ],
    "n": 1,
    "s": "Several disks work together (RAID). Two of them break at the same time."
   },
   {
    "q": "When does this fit BEST?",
    "o": [
     "Nothing may be lost, and they're close together",
     "Nothing may be lost, and the places are far apart",
     "A little may be lost, and the places are far apart",
     "A little may be lost, and it should cost very little"
    ],
    "a": 0,
    "x": [
     "Correct. Each time, the first waits for the second. Over a long way this would take too long.",
     "Then each payment waits until the answer comes back from far away.",
     "For this you take the other way: a little later (asynchronous).",
     "Then a backup every night is enough."
    ],
    "n": 1,
    "s": "You can write into both places at the same moment (synchronous)."
   },
   {
    "q": "Who decides how much of the data may be lost at most?",
    "o": [
     "The head of the department whose work it is",
     "The head of IT whose machines it runs on",
     "The supplier who looks after the backups",
     "The auditor who looks at the plan afterwards"
    ],
    "a": 0,
    "x": [
     "Correct. He knows what it means to type in ten minutes of orders again.",
     "He says what it costs. He doesn't say what is needed.",
     "He does what is ordered.",
     "He asks whether it has been decided. He doesn't decide it."
    ],
    "n": 1
   },
   {
    "q": "What is the MAIN problem?",
    "o": [
     "Something that the payments need comes back too late",
     "One hour is much too short for a system for payments",
     "Logging in shouldn't be needed for payments",
     "Two systems have been given two different times"
    ],
    "a": 0,
    "x": [
     "Correct. What helps the best car if the garage door stays shut for 12 hours?",
     "For a bank this is usual.",
     "Of course it should. But it must be back just as quickly.",
     "This is normal. It's only bad if one needs the other."
    ],
    "n": 1,
    "s": "Payments should be running again after 1 hour. But for them you have to log in, and the system for this is only back after 12 hours."
   },
   {
    "q": "What is this MAINLY about?",
    "o": [
     "That the important things always go on",
     "That breakdowns no longer happen at all",
     "That each system has its own backup",
     "That everything is written down in a plan"
    ],
    "a": 0,
    "x": [
     "Correct. People, buildings, suppliers and computers, all together.",
     "They always happen. You have to be ready for them.",
     "This is one small part of it.",
     "A plan is only a part of it. It has to work too."
    ],
    "n": 1,
    "s": "Lately people often speak of \"operational resilience\"."
   },
   {
    "q": "What should the report say about it?",
    "o": [
     "One breakdown would stop both of them",
     "One of the two must wait until the other is done",
     "One of the two is probably not that important",
     "One server for two jobs saves the company money"
    ],
    "a": 0,
    "x": [
     "Correct. That's why this server needs a double more than all the others.",
     "This would be about speed.",
     "Perhaps. But it doesn't matter: one alone would be reason enough.",
     "It does. Until it breaks."
    ],
    "n": 1,
    "s": "Two very important jobs run on the same database server. There's no second one."
   },
   {
    "q": "Which kind of RAID is this?",
    "o": [
     "RAID 1",
     "RAID 0",
     "RAID 5",
     "RAID 6"
    ],
    "a": 0,
    "x": [
     "Correct. Like a mirror. That's what it's called too: mirroring.",
     "Here everything is only shared out. Nothing is there twice.",
     "Here there's a spare sign, shared out over at least three disks.",
     "Here there are even two spare signs."
    ],
    "n": 1,
    "s": "Everything is written on two disks, exactly the same on both."
   },
   {
    "q": "What is MOST likely?",
    "o": [
     "The last few seconds or minutes are missing",
     "The whole of the last day is missing",
     "Nothing at all is missing",
     "Everything is missing, because it was only a copy"
    ],
    "a": 0,
    "x": [
     "Correct. This is just what was still on its way.",
     "This would be so with one backup each night.",
     "This would be so if both were written at the same moment.",
     "A copy is just what you need now."
    ],
    "n": 1,
    "s": "The second computer room gets the data a little later than the first one (asynchronous). Now the first one burns down."
   },
   {
    "q": "What should he do?",
    "o": [
     "Ask for each one what a day without it costs",
     "Write down all of the 25 as \"most important\" in the plan",
     "Choose five by himself that seem important to him",
     "Ask the head of IT which of them are important"
    ],
    "a": 0,
    "x": [
     "Correct. Then you see by yourself what hurts first.",
     "Then you know no more than before. And it will be very expensive.",
     "He doesn't know the work.",
     "He knows the systems, not the damage."
    ],
    "n": 1,
    "s": "Somebody asks a department what is most important. The answer: \"All of our 25 jobs are.\""
   },
   {
    "q": "Which of the following is the BEST conclusion?",
    "o": [
     "The plan is not sufficient, because 28 hours exceed 24",
     "The plan is sufficient, because 16 hours are less than 24",
     "The plan is sufficient, because both steps can run at once",
     "The plan cannot be assessed, because the RPO is missing"
    ],
    "a": 0,
    "x": [
     "Correct. The catching up counts too. This is often forgotten.",
     "Then the systems run. But the work isn't back to normal yet.",
     "You can only catch up when the systems are running again.",
     "The RPO is about lost data. This is about time."
    ],
    "e": 1,
    "n": 1,
    "s": "A process can be interrupted for 24 hours at most (MTD). Restoring the systems takes 16 hours, and catching up on the work takes 12 hours."
   },
   {
    "q": "How often does it have to copy them at least?",
    "o": [
     "Every 15 minutes",
     "Every hour",
     "Every night",
     "Every 30 minutes"
    ],
    "a": 0,
    "x": [
     "Correct. Then never more than 15 minutes are missing. It's the RPO that tells you this.",
     "Then up to 60 minutes could be missing.",
     "Then up to a whole day could be missing.",
     "Then twice as much as allowed could be missing."
    ],
    "n": 1,
    "s": "A bank may lose the payments of 15 minutes at most."
   },
   {
    "q": "What is the MAIN weakness?",
    "o": [
     "If this socket is dead, both are dead",
     "If one breaks, nobody will notice",
     "If both are running, they need too much power",
     "If both are the same age, both will be old soon"
    ],
    "a": 0,
    "x": [
     "Correct. Two are only two if they don't hang on the same thing.",
     "This too would be bad. But the server would go on running.",
     "They share it.",
     "True, but it takes years."
    ],
    "n": 1,
    "s": "A server has two power supplies, in case one breaks. Both are plugged into the same socket."
   },
   {
    "q": "Why does it have to be made again?",
    "o": [
     "Other things may be important now",
     "Other people are working on it now",
     "Other systems are running on the servers now",
     "Other managers have signed the list now"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps the small shop has become the most important one.",
     "This alone doesn't change what is important.",
     "This may be so. But first you ask what matters, then where it runs.",
     "They should sign the new one. But a new signature alone doesn't make the old list right."
    ],
    "n": 1,
    "s": "Two companies have become one. The list of what is most important is from before."
   },
   {
    "q": "What happens to the costs?",
    "o": [
     "They rise, and near zero very steeply",
     "They fall, because a breakdown costs less",
     "They stay the same, only the plan changes",
     "They rise, but only in the first year"
    ],
    "a": 0,
    "x": [
     "Correct. For \"at once\" you need everything twice, always switched on.",
     "The damage gets smaller. But what you buy against it gets more expensive.",
     "A plan alone doesn't make it quicker.",
     "The second computer room costs money every year."
    ],
    "n": 1,
    "s": "Everything should be running again more and more quickly after a breakdown."
   },
   {
    "q": "Which question helps him MOST?",
    "o": [
     "\"What if this doesn't work for a day?\"",
     "\"How often has this broken down already?\"",
     "\"How many people are working on it?\"",
     "\"Which program do you use for it?\""
    ],
    "a": 0,
    "x": [
     "Correct. From the answer you hear how much it hurts.",
     "This tells you how likely it is. Not how bad.",
     "One person alone can do something very important.",
     "You'll need this later. First you need the damage."
    ],
    "n": 1,
    "s": "Somebody goes from department to department to find out what is important."
   },
   {
    "q": "Which of the following is the PRIMARY result?",
    "o": [
     "Recovery priorities and time objectives for processes",
     "A list of threats with their likelihood",
     "Detailed instructions for restoring each system",
     "An inventory of all systems with their value"
    ],
    "a": 0,
    "x": [
     "Correct. What has to run again first, and by when. All the plans are built on this.",
     "This comes from the risk assessment.",
     "They are written later, when you know what comes first.",
     "A useful list. But it doesn't say how long you can do without them."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has completed its business impact analysis (BIA)."
   },
   {
    "q": "Which of the following solutions is MOST appropriate?",
    "o": [
     "Synchronous replication to a second site",
     "Asynchronous replication to a second site",
     "Mirrored disks (RAID 1) in the same server",
     "Hourly backups to a second site"
    ],
    "a": 0,
    "x": [
     "Correct. The payment only counts when both places have it.",
     "The second place is always a little behind. The last payments can be lost.",
     "If the whole server burns, both disks are gone.",
     "Up to an hour could be missing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "No transaction of a payment system may be lost. The recovery point objective (RPO) is zero."
   },
   {
    "q": "Which of the following should concern the auditor MOST?",
    "o": [
     "The cost of downtime to the business was not considered",
     "The capabilities of the suppliers were not considered",
     "The objectives of comparable companies were not considered",
     "The age of the existing systems was not considered"
    ],
    "a": 0,
    "x": [
     "Correct. Without this number, each time is only a guess.",
     "You ask them when you know what you need.",
     "Others have other work. Their numbers don't help much.",
     "IT knows this better than anybody else."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor finds that the recovery time objectives were defined by the IT department alone."
   },
   {
    "q": "Which of the following is the GREATEST remaining risk?",
    "o": [
     "A regional event could affect both locations",
     "A fire could destroy one of the locations",
     "A hardware failure could slow down one location",
     "A short distance could delay the replication"
    ],
    "a": 0,
    "x": [
     "Correct. Five kilometres is near. The same river, the same power station.",
     "Then the other one takes over. It was built for this.",
     "You will notice it, and the other one helps.",
     "The other way round: the shorter the way, the quicker the copy."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Two data centres are located 5 kilometres apart. Each of them can take over the work of the other."
   },
   {
    "q": "Which of the following is the BEST response?",
    "o": [
     "Request an analysis of the impact of downtime over time",
     "Provide redundant equipment for all of these systems",
     "Set a uniform recovery time of one day for all systems",
     "Leave the decision on the priorities to the IT department"
    ],
    "a": 0,
    "x": [
     "Correct. What does an hour cost, and what does a day? Often a day is enough for most of them.",
     "Very expensive, and perhaps needed by only two of them.",
     "Perhaps one of them really can't wait that long.",
     "IT doesn't know what an hour costs the business."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A business unit demands that all of its systems be restored within one hour."
   },
   {
    "q": "Which of the following is the BEST conclusion?",
    "o": [
     "The current recovery solution does not meet the business need",
     "The recovery time objective should be changed to 7 hours",
     "The test conditions were more difficult than a real incident",
     "The maximum tolerable downtime was calculated incorrectly"
    ],
    "a": 0,
    "x": [
     "Correct. Either it gets quicker, or the business has to know about the damage.",
     "After 6 hours the damage is too great. A new number changes nothing.",
     "Mostly it's the other way round: a real one is harder.",
     "There is no sign of this. The recovery is slow, not the sum."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "The recovery time objective is 4 hours, and the maximum tolerable downtime is 6 hours. In a test, the recovery took 7 hours."
   }
  ],
  "deep": [
   [
    "Running a BIA step by step",
    [
     "1. **Scope and sponsor**: senior management sponsorship; define the business units in scope.\n2. **Identify processes**: list business processes and their owners.\n3. **Assess impact over time**: for each process, estimate financial, regulatory, customer, reputational and safety impact after 1 hour, 4 hours, 1 day, 3 days, 1 week.\n4. **Set targets**: MTD, RTO and RPO for each process, and minimum service levels during recovery (sometimes called the service delivery objective).\n5. **Identify dependencies**: systems, data, people, sites, suppliers, other processes.\n6. **Prioritise** processes for recovery.\n7. **Validate and approve** with process owners and senior management.\n8. **Review** periodically and after major changes.",
     "Methods: interviews, workshops and questionnaires with process owners. IT translates process RTOs into system RTOs, remembering dependencies: if payments need RTO 1 hour, every system payments depend on needs a recovery capability to match."
    ]
   ],
   [
    "Recovery metrics compared",
    [
     "|Metric|Question|Example\n|MTD (maximum tolerable downtime)|How long before the impact becomes unacceptable?|Payments: 4 hours\n|RTO (recovery time objective)|How fast must it be restored?|Payments system: 1 hour\n|RPO (recovery point objective)|How much data loss is acceptable?|Payments: near zero\n|SDO (service delivery objective)|What service level is needed during recovery?|50% of normal throughput\n|WRT (work recovery time)|How long to verify and catch up after systems return?|2 hours",
     "RTO + WRT should fit within MTD. Low RPO requires frequent backups or replication; low RTO requires standby systems. The cost of recovery capability rises sharply as RTO and RPO approach zero, so the BIA balances cost against impact."
    ]
   ],
   [
    "Resilience patterns",
    [
     "- **High availability clusters**: active-passive (standby takes over) or active-active (both serve traffic).\n- **Load balancing** spreads traffic and removes failed nodes.\n- **RAID**: RAID 0 stripes (no redundancy); RAID 1 mirrors; RAID 5 uses distributed parity (survives one disk failure); RAID 6 double parity (survives two); RAID 10 combines mirroring and striping.\n- **Replication**: synchronous (zero data loss, distance-limited, latency cost) or asynchronous (longer distance, some data loss).\n- **Geographic diversity**: second sites far enough apart not to share disasters.\n- **Diverse telecom routing**: separate cable paths and providers.\n- **Power**: dual feeds, UPS, generators.\n- **Operational resilience**: the organisation's ability to keep delivering important business services through disruption, including people, processes, third parties and technology, with tested tolerances for disruption. Regulators increasingly expect firms to map important business services and test against severe but plausible scenarios."
    ]
   ]
  ],
  "walk": [
   {
    "s": "The BIA sets the MTD for online banking at 6 hours. IT designs recovery with an RTO of 5 hours. After systems return, staff need 3 hours to reconcile and catch up before full service.",
    "q": "What should the IS auditor conclude?",
    "o": [
     "The design is adequate because RTO is less than MTD",
     "The MTD should be increased to 8 hours",
     "The design is inadequate because RTO plus work recovery time (8 hours) exceeds the MTD (6 hours)",
     "The work recovery time is irrelevant"
    ],
    "a": 2,
    "steps": [
     "Recovery is not complete when systems are back; the business needs work recovery time to verify and catch up.",
     "Total time to full service: RTO 5 + WRT 3 = 8 hours, which exceeds the MTD of 6 hours.",
     "A ignores WRT. B changes the business tolerance to fit the design, which is backwards. D is wrong.",
     "C: reduce RTO (or WRT) so the total fits within the MTD."
    ],
    "why": [
     "Ignores work recovery time.",
     "MTD is a business judgement, not adjusted to fit IT.",
     "",
     "WRT is part of recovery."
    ],
    "rule": "RTO + WRT must fit within MTD."
   }
  ],
  "case": {
   "title": "A BIA done by IT",
   "text": [
    "Duskmere's IT department produced a BIA in a week, without interviewing business units. It assigns RTO 24 hours to every system 'for simplicity'. It does not list dependencies on the identity provider, DNS or the payment network provider. The payments business says a 2-hour outage would breach central bank rules."
   ],
   "tasks": [
    "What is wrong with this BIA?",
    "How should it be redone?"
   ],
   "answer": [
    "Business owners not involved; uniform RTO ignores criticality (payments need far less than 24 hours); missing dependencies (identity, DNS, third-party networks) mean even correct RTOs could not be met; not approved by senior management.",
    "Redo with process owners through interviews and workshops; assess impact over time per process; set MTD, RTO and RPO per process and translate to systems including dependencies and suppliers; prioritise; obtain senior management approval; review annually and after major changes."
   ]
  }
 },
 {
  "id": "d4g",
  "d": "d4",
  "n": "4.7",
  "title": "Backups that really come back",
  "why": "There are many ways to back up, and one question above all: did anybody try to get the data back?",
  "story": "Duskmere backs up every night and the reports say 'success'. When Adam asks to see a test restore, the team admits no one has tried one in two years.",
  "body": [
   [
    "Backup types",
    [
     "- **Full**: copies everything; simplest restore, most storage and time.\n- **Incremental**: copies changes since the last backup of any kind; fastest backup, but restore needs the last full plus every incremental since.\n- **Differential**: copies changes since the last full backup; restore needs the last full plus the latest differential.\n- **Snapshots and continuous data protection**: capture point-in-time states frequently.",
     "The backup design must meet each system's RPO and RTO."
    ]
   ],
   [
    "Storage and rotation",
    [
     "Keep copies **off-site** or in another region, far enough to survive the same disaster. A common rule is **3-2-1**: three copies, on two different media, one off-site, with at least one copy **offline or immutable** so ransomware cannot encrypt or delete it. Rotation schemes such as **grandfather-father-son** keep daily, weekly and monthly sets. Backups should be **encrypted**, with keys available at the recovery site. Retention must meet business and legal needs."
    ]
   ],
   [
    "Restoration",
    [
     "A backup is only as good as its last successful **restore test**. Test restores regularly, including full system recovery for critical systems, and compare results with expectations. Monitor backup jobs, investigate failures and check that new systems are added to the backup scope. Media handling, transport and storage locations need physical and environmental protection and inventory records."
    ]
   ]
  ],
  "terms": [
   [
    "Full backup",
    "Copy of all selected data."
   ],
   [
    "Incremental backup",
    "Copy of changes since the last backup of any type."
   ],
   [
    "Differential backup",
    "Copy of changes since the last full backup."
   ],
   [
    "3-2-1 rule",
    "Three copies, two media types, one off-site; ideally one offline or immutable."
   ],
   [
    "Immutable backup",
    "Backup that cannot be changed or deleted for a set period."
   ],
   [
    "Grandfather-father-son",
    "Rotation keeping daily, weekly and monthly backup sets."
   ],
   [
    "Restore test",
    "Restoring backup data to prove it is complete and usable."
   ]
  ],
  "tests": [
   "Review restore test records for critical systems and witness a restore.",
   "Check backup failures are investigated and resolved.",
   "Check off-site and immutable copies exist and that encryption keys are available at recovery."
  ],
  "traps": [
   "Successful backup logs do not prove data can be restored; restore testing does.",
   "Backups stored next to the servers do not survive a site disaster.",
   "Incremental: fastest backup, slowest restore. Differential: the reverse balance."
  ],
  "recap": [
   "Proof backups work::regular restore tests",
   "Ransomware defence::offline or immutable copy",
   "Restore needs::full + all incrementals, or full + latest differential"
  ],
  "order": [
   [
    "Order these from fewest to most backup sets needed for a restore",
    [
     "Full backup only, taken last night",
     "Full backup plus the latest differential",
     "Full backup plus every incremental since"
    ],
    "A full restore is simplest. A differential needs two sets. Incrementals need the full plus each one in order."
   ]
  ],
  "qs": [
   {
    "q": "What is the GREATEST danger?",
    "o": [
     "When it's needed, it turns out to be useless",
     "When it's needed, it takes a few minutes longer",
     "When it's needed, only one person knows how to do it",
     "When it's needed, it's full of things that are too old"
    ],
    "a": 0,
    "x": [
     "Correct. \"Written\" doesn't mean \"can be read\". You only know this when you've tried.",
     "This would be the smaller trouble.",
     "This can be a problem too. But even he can't help if the copy can't be read.",
     "It's made every night. So it isn't old."
    ],
    "n": 1,
    "s": "Every night the report says: \"Backup successful.\" For two years nobody has tried to bring something back from it."
   },
   {
    "q": "With which way do you get everything back the MOST quickly?",
    "o": [
     "A full copy each day, so that nothing else is needed",
     "A full copy each week, and in between only what's new each day",
     "A full copy each week, and in between all that's new since then",
     "A full copy each month, and in between only what's new each day"
    ],
    "a": 0,
    "x": [
     "Correct. One copy is enough. But making it takes long.",
     "Here you may need seven copies one after the other.",
     "Here you need two.",
     "Here you may need thirty."
    ],
    "n": 1
   },
   {
    "q": "What would have helped MOST?",
    "o": [
     "A copy that isn't connected to the network",
     "A copy that is made every hour instead of every night",
     "A copy on a second server in the same network",
     "A copy that is locked with a password"
    ],
    "a": 0,
    "x": [
     "Correct. What isn't plugged in, he can't reach. This is called offline.",
     "He would have reached this one as well.",
     "And this one too.",
     "He doesn't want to read it. He destroys it."
    ],
    "n": 1,
    "s": "An attacker made all the servers unreadable. The backup hung on the same network, and it was unreadable as well."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The key could be lost together with the server",
     "The tapes could be delayed on the way back",
     "The tapes could be read by the storage company",
     "The encryption could slow down the backup"
    ],
    "a": 0,
    "x": [
     "Correct. Then you have a safe full of data, and nobody can open it.",
     "80 km is about an hour. You can plan for this.",
     "They are locked. Without the key nobody can read them.",
     "A few minutes at night hurt nobody."
    ],
    "e": 1,
    "n": 1,
    "s": "Backup tapes are encrypted and stored 80 km away. The encryption key is kept only on the primary server."
   },
   {
    "q": "What is the MAIN reason for keeping a copy in another place?",
    "o": [
     "A fire or a flood doesn't get both",
     "A copy takes up less room there",
     "Somebody else can look after it then",
     "The copy is made more quickly like this"
    ],
    "a": 0,
    "x": [
     "Correct. If they lie next to each other, you've lost both.",
     "It's just as large there as here.",
     "He needn't be somewhere else for this.",
     "It rather takes longer, because the way is longer."
    ],
    "n": 1
   },
   {
    "q": "With which way do you need the MOST copies to get everything back?",
    "o": [
     "Incremental: each day only what's new since yesterday",
     "Differential: each day all that's new since the full one",
     "Full: each day everything",
     "Mirror: everything twice at the same time"
    ],
    "a": 0,
    "x": [
     "Correct. You need the full one and then each single day, in the right order.",
     "You need two: the full one and the last one.",
     "You need one.",
     "You need none at all, the other disk just goes on."
    ],
    "n": 1,
    "s": "A computer has broken down on Friday."
   },
   {
    "q": "Why isn't this enough as a backup?",
    "o": [
     "If the disk breaks, the picture is gone too",
     "If you take many pictures, the disk fills up",
     "If you take a picture, somebody can look at it",
     "If you want it back, it takes very long"
    ],
    "a": 0,
    "x": [
     "Correct. It helps if you've deleted something by mistake. Not if the disk dies.",
     "This can happen, and you can delete old ones. It isn't why a picture is no backup.",
     "This is true of every copy.",
     "No, this is very quick."
    ],
    "n": 1,
    "s": "You can take a picture (snapshot) of a disk in a second. The picture lies on the same disk."
   },
   {
    "q": "What should the auditor look at?",
    "o": [
     "Whether the company does this, and has tried it out",
     "Whether the provider has a good computer room",
     "Whether the contract can be changed",
     "Whether the program can be used without the internet"
    ],
    "a": 0,
    "x": [
     "Correct. Many think the provider does it. He doesn't.",
     "Good, but he has said clearly that he doesn't make a copy for you.",
     "You can try. Until then, you still need a copy.",
     "This is a different question."
    ],
    "n": 1,
    "s": "A company uses a program on the internet. In the contract it says: \"The customer looks after the backup of his data himself.\""
   },
   {
    "q": "What is the \"father\"?",
    "o": [
     "The copy from each week",
     "The copy from each day",
     "The copy from each month",
     "The copy from the very beginning"
    ],
    "a": 0,
    "x": [
     "Correct. The son is from each day, the grandfather from each month.",
     "This is the son. He's the youngest.",
     "This is the grandfather.",
     "There's no name for this one."
    ],
    "n": 1,
    "s": "A company keeps copies like a family: grandfather, father and son."
   },
   {
    "q": "What proves BEST that the backups are any good?",
    "o": [
     "They were brought back once, and in time",
     "They were made every night without an error",
     "They are kept in a very safe room far away",
     "They were set up by a firm with a good name"
    ],
    "a": 0,
    "x": [
     "Correct. Everything else is only hope.",
     "This shows that something was written. Not that you can read it.",
     "Important too. But a bad copy doesn't get better there.",
     "The name doesn't bring any data back."
    ],
    "n": 1
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "Whoever takes over the server also has the key",
     "Whoever looks after the server has to remember the key",
     "Whoever makes the backup has to wait longer",
     "Whoever wants to read the backup needs the program"
    ],
    "a": 0,
    "x": [
     "Correct. And if the server is broken, you haven't got one any more.",
     "It's saved there. Nobody has to remember it.",
     "Locking takes a little time. This isn't dangerous.",
     "This is normal."
    ],
    "n": 1,
    "s": "The backup is locked. The key lies on the same server as the backup program."
   },
   {
    "q": "What helps BEST?",
    "o": [
     "No new system may start before it has a backup",
     "Only the head of IT may buy new systems",
     "Somebody looks once a year for systems without one",
     "Somebody reminds everybody of it in an email"
    ],
    "a": 0,
    "x": [
     "Correct. Then nobody can forget it.",
     "He could forget the backup too.",
     "Until then, one may have been without protection for eleven months.",
     "After two weeks nobody thinks of it any more."
    ],
    "n": 1,
    "s": "Again and again there are new systems for which nobody makes a backup."
   },
   {
    "q": "What decides MAINLY how long you keep a backup?",
    "o": [
     "What the law and the business need",
     "What the maker of the disks advises",
     "How much room is left on the disks",
     "What other companies of this size do"
    ],
    "a": 0,
    "x": [
     "Correct. For tax papers it's many years. For the menu of the canteen a few days.",
     "He says how long the disk lasts. Not how long you need the data.",
     "If there's too little, buy another disk. The law doesn't wait for this.",
     "They may have other laws and other needs."
    ],
    "n": 1
   },
   {
    "q": "Which of the following controls would have been MOST effective?",
    "o": [
     "A backup copy that is kept offline",
     "A backup that is made twice a day",
     "A second backup drive on the same server",
     "A weekly virus scan of the backup drive"
    ],
    "a": 0,
    "x": [
     "Correct. He can't reach what isn't plugged in.",
     "Both copies are on the same drive. Both are gone.",
     "He reaches this one too.",
     "The attack takes minutes, not a week."
    ],
    "e": 1,
    "n": 1,
    "s": "Ransomware encrypted the servers of a company and also its backups. The backup drive was permanently connected."
   },
   {
    "q": "What is on the copy from Wednesday?",
    "o": [
     "Everything that is new since Sunday",
     "Everything that is new since Tuesday",
     "Everything there is, both old and new",
     "Everything that was deleted since Sunday"
    ],
    "a": 0,
    "x": [
     "Correct. So it also has Monday and Tuesday in it.",
     "This would be incremental.",
     "This would be a full copy.",
     "Deleted things aren't collected."
    ],
    "n": 1,
    "s": "On Sunday everything is copied. On the other days, a \"differential\" copy is made."
   },
   {
    "q": "Which of the following backups are needed to restore the data MOST completely?",
    "o": [
     "Sunday's full backup and those of Monday, Tuesday and Wednesday",
     "Sunday's full backup and the one of Wednesday",
     "The incremental backup of Wednesday",
     "The full backup of Sunday"
    ],
    "a": 0,
    "x": [
     "Correct. All in the right order. If one is missing, you can't go on.",
     "This would be right for differential backups. Here, Monday and Tuesday are missing.",
     "It only has what was new on Wednesday.",
     "Three days of work are missing."
    ],
    "e": 1,
    "n": 1,
    "s": "A full backup is made on Sunday, and incremental backups are made every night. The server fails on Thursday morning."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "A single disaster could destroy both locations",
     "The storage building could have weaker access control",
     "The tapes could be damaged by frequent transport",
     "The tapes could be mixed up in the storage building"
    ],
    "a": 0,
    "x": [
     "Correct. One fire or one flood gets both. Next door isn't far enough away.",
     "You can put in a better lock. You can't move the building.",
     "The way is short. This hardly matters.",
     "Clear labels help against this."
    ],
    "e": 1,
    "n": 1,
    "s": "The backup tapes of a data centre are stored in the building next door."
   },
   {
    "q": "Which of the following is the BEST test?",
    "o": [
     "Restore a backup to a separate system and verify the data",
     "Restore a backup to the production system at the weekend",
     "Verify the size and the date of each backup file",
     "Review the backup reports for error messages"
    ],
    "a": 0,
    "x": [
     "Correct. A separate one, so that you don't break the real one while you test.",
     "If the backup is bad, you have destroyed the good data.",
     "The file is there. Can it be read? Nobody knows.",
     "\"No error\" only means that something was written."
    ],
    "e": 1,
    "n": 1,
    "s": "A company wants to be certain that its backups can be used in an emergency."
   },
   {
    "q": "Which of the following is the MOST important point for the IS auditor to report?",
    "o": [
     "The backups contain personal data longer than permitted",
     "The backups require more storage space than necessary",
     "The backups may no longer be readable after ten years",
     "The backups have a longer retention than in other companies"
    ],
    "a": 0,
    "x": [
     "Correct. Copies count too. Many forget this.",
     "This is about money. The law comes first.",
     "You could test this. It's not the real trouble here.",
     "The others don't count. The law does."
    ],
    "e": 1,
    "n": 1,
    "s": "By law, personal data must be deleted after five years. The company retains its backups for ten years."
   },
   {
    "q": "What does it say?",
    "o": [
     "3 copies, 2 kinds of thing, 1 in another place",
     "3 times a day, by 2 different people, on 1 list",
     "3 years, 2 months, 1 day to keep them",
     "3 servers, 2 lines, 1 password"
    ],
    "a": 0,
    "x": [
     "Correct. So one accident never gets everything.",
     "This isn't about people or times.",
     "It doesn't say anything about how long.",
     "This would be about breaking down, not about copies."
    ],
    "n": 1,
    "s": "For backups there's a simple rule: 3-2-1."
   },
   {
    "q": "Which of the following is the BEST conclusion?",
    "o": [
     "The ability to restore data has not been demonstrated",
     "The backup process is effective, since no job has failed",
     "The backup process is ineffective and must be replaced",
     "The backup reports are incorrect and should be ignored"
    ],
    "a": 0,
    "x": [
     "Correct. He doesn't say \"it doesn't work\". He says \"nobody knows\".",
     "Something was written each night. Whether it can be read is another matter.",
     "Perhaps it works well. Nobody has tried it.",
     "There is no sign of this. They just don't say enough."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Backup jobs have been reported as successful for a year. No restore has ever been tested."
   },
   {
    "q": "Which of the following provides the BEST protection for the backups?",
    "o": [
     "Storage in which data cannot be deleted for 30 days",
     "Storage that is accessible only to administrators",
     "Encryption of all backup files with a strong key",
     "Replication of the backups to a second server"
    ],
    "a": 0,
    "x": [
     "Correct. \"Cannot\" is true for the head of IT as well. This is called immutable.",
     "The attacker is one of them now.",
     "He can't read them. But he can delete them.",
     "He reaches this server too."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An attacker has obtained administrator rights and can perform any action in the network."
   },
   {
    "q": "Which of the following is the MOST efficient way to restore the data completely?",
    "o": [
     "Sunday's full backup and Thursday's differential backup",
     "Sunday's full backup and all four differential backups",
     "Thursday's differential backup only",
     "Sunday's full backup only"
    ],
    "a": 0,
    "x": [
     "Correct. Everything that is new since Sunday is on Thursday's.",
     "It works too, but three of them are for nothing.",
     "Everything older than Sunday is missing.",
     "The work of four days is missing."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A full backup is made on Sunday, and differential backups are made every night. The server fails on Friday morning."
   },
   {
    "q": "Which of the following is the MOST likely consequence?",
    "o": [
     "The backups are available but cannot be decrypted",
     "The backups can be restored, but only with a delay",
     "The backups can be decrypted by the software manufacturer",
     "The backups can be restored without their latest changes"
    ],
    "a": 0,
    "x": [
     "Correct. The key must also lie in a second, safe place.",
     "Waiting doesn't help. The key is gone.",
     "If he could do this, the lock would be worth nothing.",
     "Without the key you get nothing at all, neither old nor new."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Encrypted backups are stored off site. The key exists only on the server that is backed up. This server is destroyed by fire."
   },
   {
    "q": "Which of the following sets is the MOST appropriate for a complete restore?",
    "o": [
     "Four sets: the full backup and three incremental ones",
     "Two sets: the full backup and the latest incremental one",
     "Three sets: the full backup and two incremental ones",
     "Five sets: the full backup and four incremental ones"
    ],
    "a": 0,
    "x": [
     "Correct. Sunday, and then Monday, Tuesday and Wednesday night.",
     "This is right for differential ones.",
     "Count again: Monday, Tuesday, Wednesday. That's three small ones.",
     "The one from Thursday night doesn't exist yet."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A full backup is made on Sunday, and incremental backups are made every night. A disk fails on Thursday morning."
   },
   {
    "q": "Which of the following findings is MOST serious?",
    "o": [
     "The only copy of the key is stored on the server being backed up",
     "The key is known to two administrators instead of one",
     "The key was last changed eleven months ago",
     "The encryption extends the duration of the backup by an hour"
    ],
    "a": 0,
    "x": [
     "Correct. If it breaks, all the copies are worthless.",
     "This is even good: if one is ill, the other one can help.",
     "Once a year is usual.",
     "This costs a little time at night."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor reviews the encryption of a company's backups."
   }
  ],
  "deep": [
   [
    "Backup types and restore paths",
    [
     "|Type|Backs up|Backup time|Restore needs\n|Full|Everything|Longest|One set\n|Incremental|Changes since last backup (any type)|Shortest|Last full + every incremental since\n|Differential|Changes since last full|Grows during the week|Last full + latest differential\n|Synthetic full|Builds a full from previous full and incrementals|Low impact on production|One set\n|Snapshot|Point-in-time image|Very fast|Same storage system; not a substitute for off-site copies\n|Continuous data protection|Every change|Continuous|Any point in time",
     "Example: full on Sunday, incrementals Monday to Saturday. A Friday failure needs Sunday's full plus Monday to Thursday's incrementals, five sets in order. With differentials, it needs Sunday's full plus Thursday's differential."
    ]
   ],
   [
    "Media, storage and retention",
    [
     "Media types: disk, tape (cheap, portable, good for offline copies), cloud object storage (with immutability options). **Grandfather-father-son** keeps daily (son), weekly (father) and monthly (grandfather) generations. Retention depends on business needs, legal requirements and investigation windows; long retention increases cost and privacy exposure, so it must be justified.",
     "Off-site location considerations: distance from primary site (not affected by the same disaster), access time for retrieval, physical and environmental security, transport security (sealed, logged, encrypted media), and an inventory of media in each location reconciled regularly."
    ]
   ],
   [
    "Restore testing and backup monitoring",
    [
     "Restore tests range from single files to full systems and complete environments at the DR site. They check that data is complete and readable, that restore times meet RTO, and that procedures and keys work. Backup monitoring: daily review of job status, investigation of failures and partial successes, alerting, and periodic confirmation that new systems and databases are included in backup scope. Backup of SaaS data is often the customer's responsibility; check the contract."
    ]
   ]
  ],
  "walk": [
   {
    "s": "A company takes a full backup every Sunday and differential backups Monday to Saturday. Its file server fails on Thursday afternoon.",
    "q": "Which backups are needed for the fastest complete restore to Wednesday night's position?",
    "o": [
     "Sunday full, plus Monday, Tuesday and Wednesday differentials",
     "All backups since last month",
     "Wednesday's differential only",
     "Sunday full plus Wednesday's differential"
    ],
    "a": 3,
    "steps": [
     "A differential contains all changes since the last full backup.",
     "So Wednesday's differential already includes Monday's and Tuesday's changes.",
     "Restore needs only Sunday's full plus Wednesday's differential (D).",
     "A confuses differential with incremental. C lacks the base full. B is unnecessary."
    ],
    "why": [
     "That would be the incremental approach.",
     "Unnecessary.",
     "A differential alone has no base.",
     ""
    ],
    "rule": "Differential: last full + latest differential. Incremental: last full + every incremental since."
   }
  ],
  "case": {
   "title": "Backup review",
   "text": [
    "Duskmere backs up servers nightly to a disk appliance in the same data centre; weekly copies go to tape, stored in a cupboard next to the server room. Backup reports show 2% failures each night, closed without investigation. Restore tests: none in 18 months. The new cloud CRM is not backed up because 'the vendor handles it'; the contract says customers are responsible for their own data backups."
   ],
   "tasks": [
    "List the risks.",
    "Recommend improvements."
   ],
   "answer": [
    "No off-site copy (tapes next to the server room); no offline or immutable copy against ransomware; failures not investigated; no restore testing; SaaS CRM data unprotected contrary to the contract.",
    "Move a copy off-site or to another region, with at least one offline or immutable copy (3-2-1); investigate every failure; schedule regular restore tests including full system recovery; back up CRM data with a suitable tool; encrypt backups with keys available at recovery; reconcile backup scope with the asset inventory."
   ]
  }
 },
 {
  "id": "d4h",
  "d": "d4",
  "n": "4.8",
  "title": "Keeping the business going",
  "why": "BCP questions focus on ownership, the BIA as the starting point, people and communication, keeping plans current and testing.",
  "story": "A flood closes Duskmere's Riverton office. The business continuity plan lists phone numbers of staff who left a year ago, and the alternate office lease expired.",
  "body": [
   [
    "What a BCP is",
    [
     "A **business continuity plan (BCP)** keeps critical business processes running, or restores them quickly, during and after a disruption: building loss, IT failure, pandemic, supplier failure or cyberattack. It covers people, premises, processes, technology and suppliers. The **disaster recovery plan (DRP)** is the IT part, restoring systems and data. ISO 22301 is the international standard for business continuity management systems."
    ]
   ],
   [
    "Building the plan",
    [
     "1. Get **senior management** commitment and assign a business owner for continuity.\n2. Perform the **BIA** and risk assessment.\n3. Choose recovery strategies for each critical process (alternate sites, work from home, manual workarounds, supplier alternatives).\n4. Write plans: activation criteria, roles and responsibilities, contact lists, step-by-step procedures, **crisis communication** with staff, customers, regulators and media.\n5. Train people and **test** the plan.\n6. Maintain it: review after changes in the business, staff, systems or suppliers, and at least annually."
    ]
   ],
   [
    "People first",
    [
     "Life safety always comes first. Plans name primary and backup people for key roles, because key staff may themselves be affected. Copies of the plan must be available off-site, including if systems and buildings are unavailable."
    ]
   ],
   [
    "Testing BCP",
    [
     "Tests range from **checklist** reviews and **tabletop** walk-throughs to **simulations** and full exercises (see 4.9 for DR test types). Each test has objectives, records results, and leads to tracked corrective actions and plan updates."
    ]
   ]
  ],
  "terms": [
   [
    "Business continuity plan",
    "Plan to keep or restore critical business processes during disruption (BCP)."
   ],
   [
    "Disaster recovery plan",
    "The IT part of continuity: restoring systems and data (DRP)."
   ],
   [
    "Crisis communication",
    "Planned communication with staff, customers, regulators and media during a disruption."
   ],
   [
    "Tabletop exercise",
    "Discussion-based walk-through of a scenario by plan participants."
   ],
   [
    "ISO 22301",
    "International standard for business continuity management systems."
   ],
   [
    "Plan maintenance",
    "Keeping the BCP current after changes and through regular review."
   ]
  ],
  "tests": [
   "Check the BCP is based on a current BIA and approved by senior management.",
   "Check contact lists, sites and suppliers in the plan are current.",
   "Review test reports and the tracking of corrective actions."
  ],
  "traps": [
   "The FIRST step in BCP is usually senior management support and the BIA, not buying a recovery site.",
   "Human safety takes priority over everything else.",
   "An untested or outdated plan gives false comfort."
  ],
  "recap": [
   "BCP starts from::the BIA, with senior management support",
   "Most important in a disaster::people's safety",
   "Plan must be::current, tested, available off-site"
  ],
  "order": [
   [
    "Order the business continuity life cycle",
    [
     "Get management support and policy",
     "Do the business impact analysis",
     "Choose the recovery strategies",
     "Write the plan",
     "Train and test",
     "Maintain and update"
    ],
    "You cannot choose a strategy before you know the impact, and an untested plan is only a guess."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following should be done FIRST?",
    "o": [
     "Perform a business impact analysis",
     "Select an alternative location for the employees",
     "Define the roles of the crisis management team",
     "Conduct an emergency exercise with all departments"
    ],
    "a": 0,
    "x": [
     "Correct. Find out what hurts most if it stops working. Without this, you don't know what the plan is for.",
     "First you must know who has to work there, and how soon.",
     "This belongs to the plan. It comes later.",
     "There is nothing yet that you could practise."
    ],
    "e": 1,
    "n": 1,
    "s": "A company plans to develop a business continuity plan (BCP) for the first time."
   },
   {
    "q": "Which of the following is the MOST likely conclusion?",
    "o": [
     "The plan is not maintained regularly",
     "The plan was not approved by management",
     "The plan was not based on an impact analysis",
     "The plan was not distributed to the employees"
    ],
    "a": 0,
    "x": [
     "Correct. If the numbers are old, other things in it are old too.",
     "It may have been approved, but long ago.",
     "The names say nothing about this.",
     "Perhaps everybody has it. It is still out of date."
    ],
    "e": 1,
    "n": 1,
    "s": "The contact list of a business continuity plan includes three employees who left the company a year ago."
   },
   {
    "q": "What comes first in every plan?",
    "o": [
     "That all the people get out safely",
     "That the most important data is saved",
     "That the customers can go on ordering",
     "That the fire doesn't get to the machines"
    ],
    "a": 0,
    "x": [
     "Correct. In the exam too: people always come first. Before data, money and machines.",
     "Data can be brought back. People can't.",
     "This comes later, when everybody is safe.",
     "New machines can be bought."
    ],
    "n": 1,
    "s": "A building is on fire."
   },
   {
    "q": "What is the MAIN weakness?",
    "o": [
     "If the building burns, the plan is gone too",
     "If somebody changes it, the others don't notice",
     "If many people open it, the server gets slow",
     "If it's on a server, only IT can read it"
    ],
    "a": 0,
    "x": [
     "Correct. Just when you need it. So: on paper too, and somewhere else.",
     "This can happen. But you can solve it with a date and a version.",
     "A plan is a small file.",
     "You can give everybody the right to read it."
    ],
    "n": 1,
    "s": "The plan for emergencies is stored in only one place: on the server in the main building."
   },
   {
    "q": "Which of the following is the BEST recommendation by the IS auditor?",
    "o": [
     "Assign an owner and a due date to each weakness",
     "Repeat the exercise to confirm the weaknesses",
     "Rewrite the plan with the help of a consultant",
     "Report the weaknesses to all heads of department"
    ],
    "a": 0,
    "x": [
     "Correct. Without a name, nobody does it.",
     "They are known. Another look repairs nothing.",
     "Six repairs are quicker than a whole new plan.",
     "Then all know it, and each waits for the others."
    ],
    "e": 1,
    "n": 1,
    "s": "An exercise revealed six weaknesses in the business continuity plan. Three months later, none of them has been corrected."
   },
   {
    "q": "What is ISO 22301 about?",
    "o": [
     "How a company goes on working after something bad",
     "How a company protects its data from strangers",
     "How a company makes things of good quality",
     "How a company looks after its IT services"
    ],
    "a": 0,
    "x": [
     "Correct. Business continuity. The number is asked in the exam.",
     "This is ISO 27001.",
     "This is ISO 9001.",
     "This is ISO 20000."
    ],
    "n": 1
   },
   {
    "q": "What helps BEST?",
    "o": [
     "A second person learns it, and it's written down",
     "She gets more money, so that she stays",
     "A firm from outside is found when she falls ill",
     "She has to be reachable by phone, also when she's ill"
    ],
    "a": 0,
    "x": [
     "Correct. Both together. Paper alone doesn't answer questions.",
     "She can be ill all the same.",
     "In an emergency nobody can explain to it how the work is done.",
     "And if she's lying in hospital?"
    ],
    "n": 1,
    "s": "Only one woman knows how the wages are worked out. If she's ill, nobody gets any money."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "Ask him for proof, and put it into the contract",
     "Ask him to tell you about each breakdown",
     "Write the plan for him, so that there is one",
     "Leave him tomorrow and look for another one"
    ],
    "a": 0,
    "x": [
     "Correct. His bad day is your bad day too.",
     "Good to know. But then it has happened already, and you're standing still too.",
     "You don't know his business.",
     "Too quick. First talk to him. A second supplier would be good too."
    ],
    "n": 1,
    "s": "Without a certain supplier, the company stands still. He can't show any plan for emergencies of his own."
   },
   {
    "q": "What is it there for MAINLY?",
    "o": [
     "The bosses decide what happens and what is said",
     "The bosses repair the computers together with IT",
     "The bosses write the plan for the emergency",
     "The bosses work out who has to pay for the damage"
    ],
    "a": 0,
    "x": [
     "Correct. \"Do we close? What do we tell the newspapers?\"",
     "Others can do this better.",
     "It should have been ready long ago.",
     "This comes much later."
    ],
    "n": 1,
    "s": "In a really bad case, a small group sits together and leads (crisis management)."
   },
   {
    "q": "What is a reason to change it?",
    "o": [
     "The company moves to another building",
     "The company has tried out the plan, and all went well",
     "The plan is longer than that of other companies",
     "The company has sold a little more than it did last year"
    ],
    "a": 0,
    "x": [
     "Correct. Other ways out, other rooms, other neighbours. Nearly everything is different.",
     "Then it's right as it is. You only write down the date.",
     "Long isn't a mistake. It must fit your own company.",
     "A little more changes nothing."
    ],
    "n": 1,
    "s": "A company has a plan for emergencies."
   },
   {
    "q": "Who is responsible for the part of the warehouse?",
    "o": [
     "The head of the warehouse",
     "The head of IT",
     "The auditor who looks at the plan",
     "The firm that has helped to write it"
    ],
    "a": 0,
    "x": [
     "Correct. He knows what is needed there, and he answers for it.",
     "He is responsible for the computers in it.",
     "He asks whether it's good. He doesn't write it.",
     "It goes away again. The warehouse stays."
    ],
    "n": 1,
    "s": "Each department has its own part in the plan for emergencies."
   },
   {
    "q": "What is the GREATEST concern?",
    "o": [
     "Three quarters of the people couldn't work",
     "Three quarters of the people would rather come in",
     "A quarter of the people have a slow line at home",
     "A quarter of the people would have to do all the work"
    ],
    "a": 0,
    "x": [
     "Correct. The plan reads well. It just doesn't fit reality.",
     "In an emergency they can't.",
     "Possible. But the big hole is somewhere else.",
     "This is what follows from it. The cause is the narrow way."
    ],
    "n": 1,
    "s": "In the plan it says: \"In an emergency, everybody works from home.\" But the way into the company's network is wide enough for only a quarter of the people."
   },
   {
    "q": "Which of the following provides the BEST evidence?",
    "o": [
     "The recovery objectives were met in an exercise",
     "The plan covers all departments and scenarios",
     "The plan was approved by the board of directors",
     "All employees attended the last exercise"
    ],
    "a": 0,
    "x": [
     "Correct. Tried out beats written down.",
     "It is complete on paper. Does it work?",
     "A signature is not a test.",
     "They were there. Was everything running again in time?"
    ],
    "e": 1,
    "n": 1,
    "s": "Management wants assurance that the business continuity plan is effective."
   },
   {
    "q": "Which of the following should be established FIRST?",
    "o": [
     "The scope and the support of senior management",
     "The location and the equipment of the recovery site",
     "The schedule and the methods for testing the plan",
     "The structure and the contents of the contact lists"
    ],
    "a": 0,
    "x": [
     "Correct. Without the board there's no money and no time.",
     "First you must know what has to run there.",
     "You can only test what has been written.",
     "They come almost at the end."
    ],
    "e": 1,
    "n": 1,
    "s": "A company starts a project to develop a business continuity plan."
   },
   {
    "q": "What has to be made better?",
    "o": [
     "It must say in the plan who decides this",
     "It must say in the plan how to reach the staff",
     "It must say in the plan who calls whom",
     "It must be practised more often, just like this time"
    ],
    "a": 0,
    "x": [
     "Correct. Otherwise everybody waits for somebody else, and an hour is gone.",
     "This is needed too. But nobody starts to call before somebody has said yes.",
     "This is needed too. But here nobody knew who may say yes.",
     "If it isn't in the plan, practising doesn't help."
    ],
    "n": 1,
    "s": "In an exercise nobody knew who may say: \"This is an emergency now, we start the plan.\""
   },
   {
    "q": "Which of the following BEST describes the difference?",
    "o": [
     "The BCP covers the business, and the DRP covers the recovery of IT",
     "The BCP covers IT systems, and the DRP covers the whole business",
     "The BCP applies before a disaster, and the DRP applies afterwards",
     "The BCP is approved by the board, and the DRP by the auditors"
    ],
    "a": 0,
    "x": [
     "Correct. The DRP is a part of the BCP.",
     "Exactly the wrong way round.",
     "Both are for the bad day itself.",
     "Auditors approve no plans. They give an opinion."
    ],
    "e": 1,
    "n": 1,
    "s": "A company has a business continuity plan (BCP) and a disaster recovery plan (DRP)."
   },
   {
    "q": "How should the auditor describe it?",
    "o": [
     "\"Not proven\"",
     "\"Not usable\"",
     "\"Good, because it's complete\"",
     "\"Good, because nothing has happened so far\""
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps it's good, perhaps not. Nobody knows.",
     "You can't know this either.",
     "Complete on paper. That's all.",
     "This is luck, not a plan."
    ],
    "n": 1,
    "s": "A company has a plan for emergencies. It has never been tried out."
   },
   {
    "q": "What is the MAIN problem?",
    "o": [
     "The plan can't do what it promises",
     "The hotel will be too expensive for so many days",
     "The hotel is too far away for some of the people",
     "The customers will notice that something is wrong"
    ],
    "a": 0,
    "x": [
     "Correct. Two thirds of the people have no seat. Nobody has counted.",
     "Perhaps. But the seats are missing first.",
     "This can be a problem too. But 80 have no seat at all.",
     "They notice it even more when nobody picks up."
    ],
    "n": 1,
    "s": "If something happens, 120 people from the call centre should work in a hotel. There are 40 seats there."
   },
   {
    "q": "Which of the following should be informed FIRST?",
    "o": [
     "The persons at the top of the call tree",
     "All employees, by a message to their phones",
     "The most important customers, by telephone",
     "The media, by an official statement"
    ],
    "a": 0,
    "x": [
     "Correct. Each of them then calls the next ones. So all know it quickly.",
     "First somebody must decide what they should do.",
     "First you need to know what you can tell them.",
     "This comes later, and only from the crisis team."
    ],
    "e": 1,
    "n": 1,
    "s": "A serious incident occurs at night, and the business continuity plan is activated."
   },
   {
    "q": "What gives you the MOST certainty?",
    "o": [
     "Be there when he tries it out, or see the results",
     "Get a letter in which he promises it",
     "Get a copy of the plan, and read it",
     "Ask whether he has a certificate for this"
    ],
    "a": 0,
    "x": [
     "Correct. You see with your own eyes whether it works.",
     "Paper is patient.",
     "Better. But you don't see whether it works.",
     "This is a good sign. But it doesn't show whether his plan works for you."
    ],
    "n": 1,
    "s": "An important supplier says: \"We have a plan for emergencies too.\""
   },
   {
    "q": "Which of the following is the BEST evidence?",
    "o": [
     "Results of an exercise in which the recovery objectives were met",
     "A positive review of the plan by an external specialist",
     "An update of all contact details during the last month",
     "A certificate that all employees have been trained"
    ],
    "a": 0,
    "x": [
     "Correct. This isn't an opinion, it was measured: everything was back in time.",
     "He has read it. He hasn't seen it work.",
     "The numbers are right. But does the plan work?",
     "They know the plan. Whether it's quick enough, nobody knows."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor evaluates whether a business continuity plan is likely to work in a real event."
   },
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "Name a deputy for each key role in the plan",
     "Repeat the exercise when he has returned",
     "Require him to be reachable at all times",
     "Allow all managers to activate the plan"
    ],
    "a": 0,
    "x": [
     "Correct. Real bad days don't ask who is on holiday.",
     "Then it goes well, and the hole in the plan is still there.",
     "He can be ill, or on a plane.",
     "Then five people decide five different things."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "During an exercise the main decision maker was on holiday. Nobody knew who was authorised to act on his behalf."
   },
   {
    "q": "Which of the following is the MOST important concern?",
    "o": [
     "Safety of employees and visitors",
     "Transport of the backups to a safe location",
     "Orderly shutdown of the critical systems",
     "Information of customers and business partners"
    ],
    "a": 0,
    "x": [
     "Correct. Don't forget the visitors. They don't know the ways out.",
     "Data can be replaced. People can't.",
     "Only if there is time, and nobody is in danger.",
     "They can wait until everybody is safe."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A flood threatens the head office of a company."
   },
   {
    "q": "Which of the following should be done FIRST?",
    "o": [
     "Perform a business impact analysis for the new company",
     "Combine both plans into one common document",
     "Test both plans and adopt the more successful one",
     "Adopt the plan of the larger company for all locations"
    ],
    "a": 0,
    "x": [
     "Correct. It isn't simply the sum of the two old ones. Other things may be important now.",
     "Then you have a thick folder that fits nobody.",
     "Both were made for companies that no longer exist.",
     "Then the needs of the smaller one are missing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Two companies have merged. The new company now has two different business continuity plans."
   },
   {
    "q": "What helps the board MOST?",
    "o": [
     "What didn't work, who repairs it, and by when",
     "What did work, so that nobody needs to worry",
     "How many hours were needed for the exercise",
     "How many people took part, and from where"
    ],
    "a": 0,
    "x": [
     "Correct. With this, it can do something.",
     "Nice to hear. But then nothing changes.",
     "This doesn't show whether it helped.",
     "This too says nothing about the plan."
    ],
    "n": 1,
    "s": "The plan was tried out. The board would like to know how it went."
   }
  ],
  "deep": [
   [
    "Business continuity management as a system",
    [
     "Business continuity management (BCM) is an ongoing program, not a document: policy and governance, BIA and risk assessment, strategy, plans, exercises, maintenance and review, with continual improvement. **ISO 22301** specifies requirements for a business continuity management system (BCMS) and can be certified. Roles: a senior sponsor, a BCM manager or coordinator, business unit plan owners, crisis management team, and recovery teams."
    ]
   ],
   [
    "Recovery strategies for people, places and suppliers",
    [
     "|Area|Strategies\n|People|Cross-training, succession, remote working, split teams across sites\n|Premises|Alternate sites, work-area recovery centres, work from home\n|Technology|DR sites, cloud recovery, resilient architecture (see 4.6, 4.9)\n|Information|Backups, replication, paper fallbacks for critical records\n|Suppliers|Dual sourcing, supplier BCP reviews, contractual continuity commitments, exit plans\n|Processes|Manual workarounds, reduced service modes, prioritisation",
     "Plans also address crisis management (strategic decisions by senior leaders), incident management (immediate response) and communication (internal, customers, regulators, media, with pre-approved templates)."
    ]
   ],
   [
    "Plan contents and maintenance",
    [
     "A BCP typically includes: purpose and scope; activation and escalation criteria; roles and contact details (primary and alternates); call trees; recovery priorities from the BIA; step-by-step procedures; locations; resource requirements; vendor contacts; communication templates; and return-to-normal steps. Maintenance triggers: organisational changes, new systems, new sites or suppliers, staff changes, test results and incidents. Version control ensures everyone uses the current plan; copies must be accessible off-site and offline."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Duskmere's business continuity plan was tested last year with a tabletop exercise. Since then, the bank moved its operations team to a new building, replaced its telephone system and changed its payment network provider. The plan has not been updated.",
    "q": "What is the GREATEST risk?",
    "o": [
     "The tabletop exercise format was too simple",
     "The plan may fail in a real event because it no longer reflects current locations, systems and suppliers",
     "The new building is far away",
     "Staff may dislike exercises"
    ],
    "a": 1,
    "steps": [
     "Plans are only useful if they match reality. Three major changes (site, telephony, payment provider) each affect recovery procedures and contacts.",
     "An outdated plan can send people to the wrong place, call the wrong numbers, or miss a new supplier dependency.",
     "A is a lesser issue; C and D are irrelevant.",
     "Recommend updating the plan after each significant change, then exercising the changed parts."
    ],
    "why": [
     "Secondary to the outdated content.",
     "",
     "Distance is not the issue.",
     "Irrelevant."
    ],
    "rule": "Update the plan whenever the organisation changes; an outdated plan is a false comfort."
   }
  ],
  "case": {
   "title": "The pandemic test",
   "text": [
    "A scenario exercise simulated 40% staff absence for 6 weeks. Findings: the payments team has two people who can run end-of-day settlement, both in the same office; remote access licences cover only 30% of staff; the main card processor (Tarnwick) could not show its own continuity plan; the crisis team contact list was out of date."
   ],
   "tasks": [
    "What weaknesses did the exercise reveal?",
    "What actions should follow?"
   ],
   "answer": [
    "Key-person and location concentration for settlement; insufficient remote working capacity; unassessed supplier continuity; poor plan maintenance.",
    "Cross-train more staff and split critical teams across sites; increase remote access capacity or have scalable licences; obtain and review Tarnwick's BCP and test evidence, with contract commitments; update contact lists and set maintenance responsibilities; track actions to closure and retest."
   ]
  }
 },
 {
  "id": "d4i",
  "d": "d4",
  "n": "4.9",
  "title": "Getting IT back: sites and tests",
  "why": "Each kind of recovery site and each kind of test costs something and gives something. You need to know the trade-offs.",
  "story": "Duskmere's DR plan relies on a reciprocal agreement with another bank. When Adam asks whether the other bank has capacity to run both banks' systems, nobody knows.",
  "body": [
   [
    "Recovery site options",
    [
     "- **Hot site**: fully equipped, systems ready; recovery in hours. Most expensive.\n- **Warm site**: partly equipped (hardware, network), needs data and some configuration; recovery in a day or days.\n- **Cold site**: space, power and cooling only; recovery in weeks.\n- **Mirrored site**: a duplicate site processing in parallel; near-zero downtime and data loss; highest cost.\n- **Mobile site**: a transportable facility.\n- **Reciprocal agreement**: two organisations agree to host each other; cheap but often unenforceable, capacity is doubtful, and confidentiality is a concern.\n- **Cloud-based DR**: recovery into a cloud provider, often cost-effective, but needs tested procedures, capacity and contracts."
    ]
   ],
   [
    "The DR plan",
    [
     "The DRP sets out: declaration criteria and authority, recovery teams and roles, the order of recovery (by BIA priority, including dependencies such as directory services, network and databases first), step-by-step technical procedures, vendor contacts, and return to normal operations. Recovery capability must meet the RTO and RPO for each system. After any major infrastructure change, the plan must be updated."
    ]
   ],
   [
    "Testing DR",
    [
     "- **Checklist (desk check)**: review the plan for completeness.\n- **Structured walk-through or tabletop**: teams talk through a scenario.\n- **Simulation**: act out a scenario without moving production.\n- **Parallel test**: recover systems at the alternate site and process alongside production, without stopping production.\n- **Full interruption test**: shut down the primary site and run on the recovery site. Most realistic, but highest risk; done rarely and with great care.",
     "Tests should have objectives, measure actual recovery times against RTO, and produce tracked actions."
    ]
   ]
  ],
  "terms": [
   [
    "Hot site",
    "Fully equipped recovery site ready within hours."
   ],
   [
    "Warm site",
    "Partly equipped recovery site needing data and configuration."
   ],
   [
    "Cold site",
    "Basic facility with power and space only; slow recovery."
   ],
   [
    "Mirrored site",
    "Duplicate site running in parallel; near-zero downtime."
   ],
   [
    "Reciprocal agreement",
    "Two organisations agree to host each other's processing in a disaster."
   ],
   [
    "Parallel test",
    "DR test recovering systems at the alternate site while production continues."
   ],
   [
    "Full interruption test",
    "DR test that shuts down the primary site and runs on the recovery site."
   ]
  ],
  "tests": [
   "Check the recovery site capability matches RTOs of critical systems.",
   "Review DR test results: were RTOs met, issues tracked, plan updated?",
   "Check the DR plan was updated after major changes."
  ],
  "traps": [
   "Most realistic test: full interruption; most practical realistic test that does not disrupt production: parallel.",
   "Reciprocal agreements are the weakest option for critical systems because of capacity and enforceability.",
   "Recover in BIA priority order, including dependencies first."
  ],
  "recap": [
   "Hot, warm, cold::hours, days, weeks",
   "Reciprocal agreement weakness::capacity and enforceability",
   "Parallel test::recover at the alternate site without stopping production"
  ],
  "order": [
   [
    "Order recovery sites from slowest to fastest",
    [
     "Cold site",
     "Warm site",
     "Hot site",
     "Mirrored site"
    ],
    "Faster recovery costs more. The BIA tells you how much speed is worth paying for."
   ],
   [
    "Order DR tests from least to most disruptive",
    [
     "Checklist review",
     "Tabletop walk-through",
     "Simulation",
     "Parallel test",
     "Full interruption test"
    ],
    "Start with the safe ones. Full interruption proves the most and risks the most."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The site cannot be ready within the required time",
     "The site causes costs although it is rarely used",
     "The site has less physical protection than the main site",
     "The site may be unknown to some of the employees"
    ],
    "a": 0,
    "x": [
     "Correct. You need weeks until everything is there. The room doesn't fit the goal.",
     "This is true for every room for emergencies.",
     "You can improve this. The two hours you can't reach.",
     "You tell them the address. Then there are still no devices."
    ],
    "e": 1,
    "n": 1,
    "s": "The core system of a bank must be restored within 2 hours. The recovery site is a cold site with power and cabling only."
   },
   {
    "q": "Which of the following tests is MOST appropriate?",
    "o": [
     "Parallel test",
     "Full interruption test",
     "Tabletop exercise",
     "Checklist review"
    ],
    "a": 0,
    "x": [
     "Correct. You start up the second room and let it run along beside the first.",
     "More real, but the first room is switched off. If it goes wrong, all stands still.",
     "You only talk about it. No device is started.",
     "You only read whether everything is in the plan."
    ],
    "e": 1,
    "n": 1,
    "s": "A company wants to test its recovery site as realistically as possible without disrupting production."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "The partner may lack sufficient capacity when it is needed",
     "The partner may be located too far away for the employees",
     "The partner may demand a fee for the use of its facilities",
     "The partner may use the agreement more often than expected"
    ],
    "a": 0,
    "x": [
     "Correct. He has his own work to do.",
     "You see this on the map before you sign.",
     "You can settle this in the contract.",
     "This would be annoying. No room in an emergency is worse."
    ],
    "e": 1,
    "n": 1,
    "s": "Two banks have agreed to use each other's computer facilities in the event of a disaster (reciprocal agreement)."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Identify the causes, correct them and repeat the test",
     "Document the causes and inform senior management",
     "Increase the recovery time objective to 9 hours",
     "Repeat the test with more experienced employees"
    ],
    "a": 0,
    "x": [
     "Correct. All three. Without the second test, you don't know whether it helped.",
     "They know it then. The recovery is as slow as before.",
     "The business needs 4. A new number doesn't change this.",
     "On the real day, they may not be there."
    ],
    "e": 1,
    "n": 1,
    "s": "The recovery time objective is 4 hours. In the last test, the recovery took 9 hours. No action has been taken since."
   },
   {
    "q": "What is the GREATEST danger?",
    "o": [
     "The steps in it no longer fit what is there",
     "The steps in it can no longer be read easily",
     "The steps in it are too few for a new network",
     "The steps in it are known to people outside"
    ],
    "a": 0,
    "x": [
     "Correct. \"Pull out the blue cable.\" There's no blue cable any more.",
     "Reading isn't the trouble. They're wrong.",
     "Perhaps. But first of all they're the wrong ones.",
     "This would be another danger. Nothing here speaks for it."
    ],
    "n": 1,
    "s": "Half a year ago, the network was rebuilt. The plan for emergencies is from before."
   },
   {
    "q": "Which second computer room helps the MOST quickly?",
    "o": [
     "One that does the same work all the time",
     "One in which all the devices are ready",
     "One in which some of the devices are ready",
     "One that comes on a lorry"
    ],
    "a": 0,
    "x": [
     "Correct. A mirrored site. It takes over at once.",
     "A hot site. It needs a few hours.",
     "A warm site. It needs a few days.",
     "A mobile site. First it has to get to you."
    ],
    "n": 1
   },
   {
    "q": "What is this test called?",
    "o": [
     "Full interruption test",
     "Parallel test",
     "Simulation",
     "Tabletop exercise"
    ],
    "a": 0,
    "x": [
     "Correct. The most honest one, and the most dangerous one.",
     "Here the first one goes on running.",
     "Here you act as if something had happened.",
     "Here you only talk about it."
    ],
    "n": 1,
    "s": "The first computer room is really switched off. Now everything has to run from the second one."
   },
   {
    "q": "What has to go into the plan?",
    "o": [
     "Start first what the others need",
     "Start first what is most important for the customers",
     "Start first what is quickest to start",
     "Start everything at the same moment"
    ],
    "a": 0,
    "x": [
     "Correct. First the network and logging in, then the data, then the programs.",
     "It's the most important. But it can't walk without legs.",
     "Quick, but perhaps useless.",
     "Then half of it fails, because the other half isn't ready."
    ],
    "n": 1,
    "s": "In a test, the program for loans was started first. It didn't work, because logging in wasn't possible yet."
   },
   {
    "q": "What do you test a plan for emergencies for MAINLY?",
    "o": [
     "To see whether you're back quickly enough",
     "To see whether everybody knows where the exits are",
     "To see whether the attackers can get into the second room",
     "To see whether the plan was written by the right people"
    ],
    "a": 0,
    "x": [
     "Correct. RTO and RPO: reached or not?",
     "This is a fire drill.",
     "This is a different test, the one with the friendly attacker.",
     "The number doesn't matter."
    ],
    "n": 1
   },
   {
    "q": "What does \"failback\" mean?",
    "o": [
     "You move back into the first one",
     "You move into the second one",
     "You copy the first one once more",
     "You test the second one once again"
    ],
    "a": 0,
    "x": [
     "Correct. Back home. This too has to be planned and tested.",
     "This was the way there (failover).",
     "This may be part of it. But the word means the way back.",
     "It has just shown for real that it works."
    ],
    "n": 1,
    "s": "After an emergency, the work runs in the second computer room. Then the first one is repaired."
   },
   {
    "q": "What is the MAIN concern?",
    "o": [
     "A flood or a power cut would hit both",
     "A flood would hit only the provider",
     "The provider would ask for more money for this",
     "The provider would have other customers in town"
    ],
    "a": 0,
    "x": [
     "Correct. The second place must be far enough away.",
     "Then your own ones would still be running.",
     "The price doesn't depend on the town.",
     "He has them everywhere. This alone does no harm."
    ],
    "n": 1,
    "s": "For emergencies, a bank would like to use the computers of a cloud provider. They are in the same town as its own."
   },
   {
    "q": "When does a \"warm\" second room fit BEST?",
    "o": [
     "A few days are bearable, and it should cost less",
     "A few minutes are too much",
     "A few weeks are bearable, and it should cost very little",
     "A few hours are too much, and money doesn't matter"
    ],
    "a": 0,
    "x": [
     "Correct. Not everything needs to be back in an hour.",
     "Then you need a mirror.",
     "Then an empty room is enough.",
     "Then take a hot one, or better: a mirror."
    ],
    "n": 1
   },
   {
    "q": "Which test fits BEST?",
    "o": [
     "Sit at a table and talk it through",
     "Start the second room and let it run along",
     "Switch off the first room",
     "Let each one read the plan alone"
    ],
    "a": 0,
    "x": [
     "Correct. \"The servers are on fire. What do you do now?\" Cheap, and you learn a lot.",
     "Here computers are touched.",
     "Here even everything is touched.",
     "Reading isn't knowing."
    ],
    "n": 1,
    "s": "You want to know whether everybody knows what he has to do. Nothing may be touched."
   },
   {
    "q": "Which of the following is the BEST conclusion?",
    "o": [
     "The type of site does not match the recovery objective",
     "The site is acceptable if equipment can be ordered quickly",
     "The site is acceptable if the plan is tested every year",
     "The location of the site does not match the objective"
    ],
    "a": 0,
    "x": [
     "Correct. A cold room and two hours don't go together.",
     "Even a quick order takes days.",
     "A test only shows once more that it doesn't work.",
     "It isn't about where it is. It's about what is in it."
    ],
    "e": 1,
    "n": 1,
    "s": "The recovery time objective of a system is 2 hours. The recovery site has power and cabling, but no equipment."
   },
   {
    "q": "What happens to the real work during this?",
    "o": [
     "It simply goes on, as on every day",
     "It moves over into the second room for a day",
     "It stands still until the test is over",
     "It goes on, but only half as much"
    ],
    "a": 0,
    "x": [
     "Correct. The second room does the same beside it. Afterwards you compare.",
     "This would be the test with switching off.",
     "This is just what you don't want.",
     "Nothing is taken away from it."
    ],
    "n": 1,
    "s": "A \"parallel test\" is being made."
   },
   {
    "q": "When should the company go back into the first one?",
    "o": [
     "When somebody has checked that it all works",
     "As soon as the fire is out and the smoke is gone",
     "As soon as the second one costs too much",
     "When all the devices have been replaced with new ones"
    ],
    "a": 0,
    "x": [
     "Correct. Going back too early makes a second emergency out of one.",
     "Then everything is still wet, and nobody has tried out the devices.",
     "The costs push. But they don't say whether the first one is ready.",
     "New isn't enough. Somebody has to check that it works."
    ],
    "n": 1,
    "s": "After a fire, everything runs from the second computer room."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Keep copies at other locations, including on paper",
     "Keep a copy on every server in the data centre",
     "Protect the plan with encryption and a password",
     "Make the plan shorter so that it is easier to learn"
    ],
    "a": 0,
    "x": [
     "Correct. Paper needs no power and no password.",
     "If the data centre burns, all the copies are gone.",
     "Nobody can read it then. In an emergency, you can't either.",
     "On a bad day, nobody remembers it all."
    ],
    "e": 1,
    "n": 1,
    "s": "The disaster recovery plan is stored only on the servers that it is intended to restore."
   },
   {
    "q": "What matters MOST?",
    "o": [
     "That it isn't hit by the same thing as the first",
     "That it can be reached on foot from the first",
     "That it costs less than half of the first one",
     "That it has just as many devices as the first one"
    ],
    "a": 0,
    "x": [
     "Correct. Not the same river, not the same power station.",
     "Then it's surely too near.",
     "Money counts too. But a cheap room doesn't help if the same flood gets it.",
     "Perhaps you only need the most important things there."
    ],
    "n": 1,
    "s": "A company is looking for a place for its second computer room."
   },
   {
    "q": "What is the MAIN lesson from this?",
    "o": [
     "It hangs on one man, and not on the plan",
     "It hangs on the test plan, and it should be written anew",
     "It was a good test, so the plan is good",
     "It should be tested once more before he leaves"
    ],
    "a": 0,
    "x": [
     "Correct. What Karl knows has to be written down, and others have to do it once.",
     "Perhaps the plan is good. Nobody knows, because Karl didn't need it.",
     "Without Karl it might have gone wrong.",
     "Good, but this time he should only watch."
    ],
    "n": 1,
    "s": "The test went well, but only because old Karl was there. He knows it all by heart. He retires next month."
   },
   {
    "q": "Which of the following is the MOST significant change?",
    "o": [
     "The recovery environment is operated by a third party",
     "The accountability for recovery passes to the provider",
     "The recovery objectives are defined by the provider",
     "The recovery tests are no longer necessary"
    ],
    "a": 0,
    "x": [
     "Correct. The provider runs it. You still have to test it and answer for it.",
     "The board still has to answer for it.",
     "The business sets them. It knows what an hour costs.",
     "You have to try it out, even if somebody else runs it."
    ],
    "e": 1,
    "n": 1,
    "s": "A company replaces its own recovery site by disaster recovery as a service (DRaaS)."
   },
   {
    "q": "Which of the following strategies is MOST cost-effective?",
    "o": [
     "A hot site with a daily backup",
     "A mirrored site with real-time replication",
     "A cold site with a daily backup",
     "A cold site with real-time replication"
    ],
    "a": 0,
    "x": [
     "Correct. A quick room for the 4 hours, a simple backup for the 24.",
     "This works very well, but you pay for more than you need.",
     "Cheap. But you need weeks and not 4 hours.",
     "You lose no data, but there is no computer to use it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A system has a recovery time objective (RTO) of 4 hours and a recovery point objective (RPO) of 24 hours."
   },
   {
    "q": "Which of the following is the MOST likely gap in the plan?",
    "o": [
     "The dependency on the authentication system was overlooked",
     "The recovery time objective was too short",
     "The users were not informed about the test",
     "The network capacity of the site was insufficient"
    ],
    "a": 0,
    "x": [
     "Correct. All the programs need it. That's why it must be there first.",
     "All the programs were there in time.",
     "Then they wouldn't have tried to log in at all.",
     "Then it would be slow. Here nobody gets in."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "In a disaster recovery test all applications were restored on time, but no user was able to log in."
   },
   {
    "q": "Which of the following tests is MOST appropriate?",
    "o": [
     "Parallel test",
     "Full interruption test",
     "Simulation at the table",
     "Review of the plan"
    ],
    "a": 0,
    "x": [
     "Correct. You see whether it really works, and the real work isn't touched.",
     "It proves the most, but it is the most dangerous one.",
     "No danger at all, but you only see whether people know the plan.",
     "Also without danger. It only shows whether something is missing on paper."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management asks for a disaster recovery test that provides high assurance with little risk to daily operations."
   },
   {
    "q": "Which of the following is the GREATEST weakness of this arrangement?",
    "o": [
     "Spare capacity may not be available when it is needed",
     "Confidential data may be visible to the other company",
     "Employees may need time to travel to the other location",
     "Costs may be difficult to divide between the companies"
    ],
    "a": 0,
    "x": [
     "Correct. The other one needs his computers himself. And he can't throw himself out.",
     "You must settle this. But it only counts if there is room at all.",
     "An hour on the road. This can be planned.",
     "You can talk about this afterwards."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Two companies agree that each may use the computer facilities of the other in an emergency."
   },
   {
    "q": "Which of the following strategies is MOST appropriate?",
    "o": [
     "A hot site with real-time replication",
     "A hot site with nightly backups",
     "A warm site with real-time replication",
     "A cold site with nightly backups"
    ],
    "a": 0,
    "x": [
     "Correct. A room with everything ready for the 2 hours, and copying at once for the data.",
     "Quick enough, but the work of a day can be missing.",
     "The data is there. But some devices are missing, and this takes days.",
     "Too slow, and too much is missing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A system must be restored within 2 hours, with almost no loss of data."
   }
  ],
  "deep": [
   [
    "Recovery sites compared",
    [
     "|Site|Ready time|Cost|Notes\n|Mirrored (active-active)|Near zero|Highest|Duplicate processing; RPO near zero\n|Hot|Hours|High|Equipment and systems ready; data needs restoring or is replicated\n|Warm|One day to a few days|Medium|Some equipment and network; needs installation and data\n|Cold|Weeks|Low|Space, power, cooling only\n|Mobile|Days|Medium|Transported to site; useful for branches\n|Reciprocal agreement|Uncertain|Low|Capacity, compatibility, confidentiality and enforceability concerns\n|Cloud DR|Minutes to hours|Pay as used|Needs tested automation, capacity reservations and contracts",
     "Selection depends on RTO and RPO from the BIA, cost, distance from the primary site, and contractual terms (for commercial hot sites, check how many customers share the site and what happens in a regional disaster when several invoke it at once)."
    ]
   ],
   [
    "DR plan structure and recovery order",
    [
     "The DRP includes: declaration criteria and authority; team structure (damage assessment, recovery, salvage, communication); contact lists; recovery sequence; technical runbooks for each system; vendor and provider contacts; data restoration steps; testing and verification of recovered systems; and return to the primary site (failback).",
     "Recovery order follows BIA priorities and technical dependencies: network and security services, identity and directory services, DNS, core databases, core applications, then less critical systems. Restoring an application before the directory service it authenticates against will fail."
    ]
   ],
   [
    "DR testing: types, frequency and evaluation",
    [
     "|Test|What happens|Risk to production|Value\n|Checklist|Review plan for completeness and currency|None|Low\n|Structured walk-through (tabletop)|Team talks through a scenario step by step|None|Medium\n|Simulation|Role-play a scenario with realistic timing|None|Medium-high\n|Parallel|Recover systems at the DR site and process in parallel|Low|High\n|Full interruption|Shut down primary; run on DR site|High|Highest",
     "Good practice: test critical systems at least annually, increase realism over time, define objectives and success criteria (meeting RTO and RPO), involve business users to validate recovered systems, document results, track remediation, and update the plan. Unannounced elements test real readiness."
    ]
   ]
  ],
  "walk": [
   {
    "s": "Duskmere contracts a commercial hot site shared by 15 customers in the same city. A regional flood could affect several customers at once.",
    "q": "What is the GREATEST concern?",
    "o": [
     "Hot sites are expensive",
     "The hot site is too modern",
     "In a regional disaster, multiple customers may invoke the site simultaneously and capacity may not be available",
     "Staff must travel"
    ],
    "a": 2,
    "steps": [
     "A commercial hot site is shared on the assumption that not everyone needs it at once.",
     "A regional disaster (flood) can hit many customers simultaneously; the provider may allocate on a first-come basis, and both the site and the customers may be affected.",
     "A is about cost, not the risk. B and D are minor.",
     "Recommend checking contract terms on oversubscription and priority, choosing a geographically distant site, or a dedicated or cloud alternative for the most critical systems."
    ],
    "why": [
     "Cost was accepted when contracting.",
     "Irrelevant.",
     "",
     "Minor logistics."
    ],
    "rule": "Shared recovery sites carry oversubscription risk in regional disasters; check capacity and distance."
   }
  ],
  "case": {
   "title": "DR test results",
   "text": [
    "Duskmere's annual DR test of core banking was a tabletop exercise. The technical team said recovery 'should take about 4 hours'. The RTO is 4 hours. No system was actually restored. Backup encryption keys are stored only in the primary data centre. The DR runbook refers to servers decommissioned last year."
   ],
   "tasks": [
    "Why does this test give little assurance?",
    "What should the next test look like?"
   ],
   "answer": [
    "No actual recovery, so the 4-hour estimate is unproven; keys unavailable at the DR site would block restoration; outdated runbook shows poor maintenance.",
    "Update the runbook; make keys available securely at the DR site; perform a parallel test recovering core banking at the DR site with business users validating data; measure actual recovery time against RTO and data loss against RPO; record issues and track fixes; retest failed areas."
   ]
  }
 },
 {
  "id": "d4j",
  "d": "d4",
  "n": "4.10",
  "title": "Cables, boxes and network addresses",
  "why": "You do not need to build a network. You need to know what each part does, what can go wrong with it, and who could listen in.",
  "story": "The branch office's line keeps failing at noon. Adam learns that a cable runs beside the lift motor. Every lunch hour, the lift gets busy and the network gets sick.",
  "body": [
   [
    "What carries the signal",
    [
     "- **Twisted pair**: copper, cheap and common, easy to tap.\n- **Fibre-optic**: light through glass. Fast, not affected by electrical noise and hard to tap.\n- **Radio and infrared**: no cable, so anyone in range may listen."
    ]
   ],
   [
    "Why signals go bad",
    [
     "- **Attenuation**: the signal gets weaker with distance.\n- **Electromagnetic interference (EMI)**: noise from motors or power lines.\n- **Crosstalk**: one wire's signal leaks into the next."
    ]
   ],
   [
    "The boxes, from simple to clever",
    [
     "- **Repeater**: boosts a weak signal.\n- **Hub**: sends everything to everyone. Anyone can listen, so avoid it.\n- **Switch**: sends data only to the right device.\n- **Router**: joins networks and chooses the path.\n- **Gateway**: translates between networks that speak different languages."
    ]
   ],
   [
    "Addresses",
    [
     "**DHCP** hands out IP addresses automatically. Convenient, but a stranger who plugs in gets one too. **NAT** hides many internal addresses behind one public address. A **proxy server** makes requests for users, so it can filter and record them."
    ]
   ],
   [
    "Watching the network",
    [
     "**SNMP** collects status from devices. Old versions send passwords in clear text, so use version 3. A **protocol analyser** captures traffic to find faults. In the wrong hands it captures passwords, so control who has one. **Telnet** sends everything in clear text. Use **SSH** instead."
    ]
   ]
  ],
  "terms": [
   [
    "Attenuation",
    "A signal getting weaker as it travels further."
   ],
   [
    "Crosstalk",
    "A signal leaking from one wire into another."
   ],
   [
    "Electromagnetic interference",
    "Electrical noise that disturbs a signal (EMI)."
   ],
   [
    "Fibre-optic cable",
    "Glass cable that carries light, fast and hard to tap."
   ],
   [
    "Gateway",
    "A device that translates between different kinds of network."
   ],
   [
    "Network address translation",
    "Hiding internal addresses behind a public one (NAT)."
   ],
   [
    "Proxy server",
    "A server that makes requests on behalf of users."
   ],
   [
    "SNMP",
    "A protocol for collecting status from network devices."
   ],
   [
    "Protocol analyser",
    "A tool that captures and reads network traffic."
   ],
   [
    "SSH",
    "Encrypted remote access that replaces Telnet."
   ]
  ],
  "tests": [
   "Compare the diagram with a scan of what is really connected.",
   "Sample router changes and find their approvals."
  ],
  "traps": [
   "A hub sends all traffic to every port, so it makes listening easy. A switch does not.",
   "Telnet and old SNMP versions send passwords in clear text."
  ],
  "recap": [
   "Best cable against noise and tapping::fibre-optic",
   "Signal weakens over distance::attenuation",
   "Secure replacement for Telnet::SSH"
  ],
  "order": [
   [
    "Order devices from simplest to cleverest",
    [
     "Repeater: boosts the signal",
     "Switch: sends to the right device",
     "Router: joins networks",
     "Gateway: translates between network types"
    ],
    "Each step understands more about the data it handles."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following transmission media is MOST suitable?",
    "o": [
     "Fibre-optic cable",
     "Shielded twisted-pair cable",
     "Coaxial cable",
     "Wireless network (Wi-Fi)"
    ],
    "a": 0,
    "x": [
     "Correct. Light runs through it. Motors don't disturb light.",
     "The metal around it helps a little. But strong motors still get through.",
     "It is better protected than thin wires, but it still carries electricity.",
     "Radio waves are disturbed by the motors as well."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Network cables must be installed in a factory with large electric motors that cause strong interference."
   },
   {
    "q": "Which of the following controls is MOST effective in preventing access to the internal network?",
    "o": [
     "Authentication of each device at the port (802.1X)",
     "Assignment of addresses to each device by DHCP",
     "Translation of internal addresses by NAT",
     "Encryption of the internal web pages with TLS"
    ],
    "a": 0,
    "x": [
     "Correct. The socket asks each device first who it is. Only those that it knows get in.",
     "This is the opposite: the stranger gets an address too.",
     "It hides the inside from the internet. The visitor already sits inside.",
     "Nobody reads along on the way. But he is still in the network."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A visitor connects his own laptop to a network socket in a meeting room."
   },
   {
    "q": "Which of the following should the IS auditor verify FIRST?",
    "o": [
     "Its use is authorised and recorded",
     "Its software version is up to date",
     "Its use does not slow down the network",
     "Its results are reported to management"
    ],
    "a": 0,
    "x": [
     "Correct. With the same tool you can also collect passwords.",
     "This matters too, but only if he may use it at all.",
     "It only listens. This hardly costs any speed.",
     "First: is he allowed to do it?"
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A network administrator uses a protocol analyser on the production network every week."
   },
   {
    "q": "What is the MAIN danger?",
    "o": [
     "Whoever listens in can read the password",
     "Whoever makes a typing mistake stops the router",
     "Whoever has a new computer can't use Telnet",
     "Whoever signs in may change everything on the router"
    ],
    "a": 0,
    "x": [
     "Correct. Telnet doesn't lock anything. Take SSH instead.",
     "This can happen with any program. It isn't because of Telnet.",
     "Most can. That's just the trouble.",
     "This is true of SSH too, if the rights are too large. Telnet has a worse weakness."
    ],
    "n": 1,
    "s": "The people from IT control the routers with an old program called Telnet."
   },
   {
    "q": "Which of the following BEST describes the security benefit?",
    "o": [
     "Internal addresses are hidden from outsiders",
     "Internal traffic is encrypted before it leaves",
     "Incoming files are checked for malicious software",
     "Internal users are identified before each connection"
    ],
    "a": 0,
    "x": [
     "Correct. Like a hotel with only one address. But it isn't a firewall.",
     "NAT only changes the address. It locks nothing.",
     "This is the work of a virus scanner.",
     "This is the work of a login."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "200 office computers share a single public internet address by network address translation (NAT)."
   },
   {
    "q": "Which of the following is the MOST likely cause?",
    "o": [
     "Attenuation",
     "Crosstalk",
     "Electromagnetic interference",
     "Latency"
    ],
    "a": 0,
    "x": [
     "Correct. The signal gets weaker on the way. A repeater helps.",
     "Here a wire hears its neighbour. It's about how close they are.",
     "It comes from motors and lamps nearby, not from the length.",
     "This means that the signal comes late, not that it is wrong."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "On a copper cable, the number of transmission errors increases with the length of the cable."
   },
   {
    "q": "Which of the following is the GREATEST security concern?",
    "o": [
     "Any connected computer can read all of the traffic",
     "Any connected computer can slow down the network",
     "A failure of the hub interrupts all connections",
     "A hub cannot be managed from a distance"
    ],
    "a": 0,
    "x": [
     "Correct. A switch passes a message on only to the right one.",
     "This happens too, but it is no question of safety.",
     "A pity for the work. But nobody's secrets get out.",
     "Then somebody has to walk there."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "In an office, all computers are connected by a hub, which passes every message to all connected devices."
   },
   {
    "q": "Which of the following devices is MOST appropriate?",
    "o": [
     "Gateway",
     "Router",
     "Switch",
     "Repeater"
    ],
    "a": 0,
    "x": [
     "Correct. The interpreter: it translates from one language into the other.",
     "It finds the way between networks that speak the same language.",
     "It joins the devices inside one network.",
     "It makes a weak signal strong again."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Two networks that use completely different protocols must exchange data."
   },
   {
    "q": "Which of the following is the MOST likely cause?",
    "o": [
     "Electromagnetic interference",
     "Attenuation",
     "Crosstalk",
     "Congestion"
    ],
    "a": 0,
    "x": [
     "Correct. The motor disturbs the wires. Put them somewhere else, or take glass fibre.",
     "Then the errors would be there all the time, not only with the lift.",
     "Then the neighbour's wire would be to blame, not the motor.",
     "Then it would happen when many people work, not when the lift moves."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Network cables run beside the motor of a lift. Transmission errors occur whenever the lift moves."
   },
   {
    "q": "Which of the following is the BEST reason for this recommendation?",
    "o": [
     "It adds authentication and encryption",
     "It reduces the amount of network traffic",
     "It supports a larger number of devices",
     "It reports faults more quickly"
    ],
    "a": 0,
    "x": [
     "Correct. Version 1 sends its password so that everybody can read it.",
     "This would be nice, but it isn't the point.",
     "Version 1 can also look after many devices.",
     "A few seconds are not worth the change. A real login is."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company monitors its network devices with version 1 of SNMP. The IS auditor recommends version 3."
   },
   {
    "q": "What should he do FIRST?",
    "o": [
     "Find out whether somebody has allowed it",
     "Delete the tool from the laptop at once",
     "Block the employee's account at once",
     "Write in the report that he's an attacker"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps it's part of his work. First ask, then judge.",
     "He looks, he doesn't repair. And perhaps he's destroying a trace.",
     "This isn't his job. And perhaps the tool was allowed.",
     "You don't know this."
    ],
    "n": 1,
    "s": "On the laptop of an employee, the auditor finds a tool with which you can read along in the network."
   },
   {
    "q": "Which of the following controls reduces the risk MOST effectively?",
    "o": [
     "Verification of each device before it is granted access",
     "Assignment of addresses for a shorter period",
     "Logging of all addresses that are assigned",
     "Reduction of the number of available addresses"
    ],
    "a": 0,
    "x": [
     "Correct. Only the ones that are known get an address.",
     "The stranger simply gets a new one.",
     "You read later that somebody was there.",
     "If one is free, the stranger gets it too."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A network assigns an address by DHCP to every device that is connected, including unknown devices."
   },
   {
    "q": "How does this help MOST with safety?",
    "o": [
     "It can stop bad pages and keep a list",
     "It can make all pages open more quickly",
     "It can read what somebody types on his own laptop",
     "It can protect a laptop at home as well"
    ],
    "a": 0,
    "x": [
     "Correct. In one place for everybody.",
     "Sometimes, because it remembers some. But this isn't safety.",
     "Only what goes through it to the internet.",
     "Only if this one goes through it too."
    ],
    "n": 1,
    "s": "All the employees go to the internet through one helper computer (proxy)."
   },
   {
    "q": "Which of the following findings should concern the auditor MOST?",
    "o": [
     "A connection to a supplier is missing from the diagram",
     "A printer in the diagram was removed last year",
     "The diagram was last approved eleven months ago",
     "The diagram does not show the models of the devices"
    ],
    "a": 0,
    "x": [
     "Correct. A door that nobody knows about, nobody looks after.",
     "The drawing is a little old. This opens no door.",
     "Once a year is usual.",
     "This belongs on the list of devices."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor compares a network diagram with the actual network."
   },
   {
    "q": "Which of the following is the PRIMARY purpose?",
    "o": [
     "To restrict which devices can connect to a port",
     "To encrypt the data that passes through a port",
     "To distribute the traffic evenly across the ports",
     "To detect cables that are damaged or unplugged"
    ],
    "a": 0,
    "x": [
     "Correct. Only the ones that are known get in at this socket.",
     "This is done by other tools, such as a VPN.",
     "This is about speed, not about who may come in.",
     "The switch sees this anyway."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An administrator activates port security on the switches of an office."
   }
  ],
  "deep": [
   [
    "Media compared",
    [
     "|Medium|Speed and distance|Noise|Easy to tap?\n|Twisted pair|Short distance|Sensitive|Yes\n|Coaxial|Medium|Better|Yes\n|Fibre-optic|Fast, long|Not affected|Very hard\n|Radio, microwave|Varies|Weather, other signals|Yes, by anyone in range\n|Satellite|World|Delay|Yes"
    ]
   ],
   [
    "Ports and services worth knowing",
    [
     "|Service|Usual port|Safe?\n|SSH|22|Yes\n|Telnet|23|No, use SSH\n|SMTP email|25|Add encryption\n|DNS|53|Add DNSSEC\n|HTTP|80|No, use HTTPS\n|HTTPS|443|Yes",
     "You will not be asked to list ports, but recognising an unsafe service helps."
    ]
   ],
   [
    "Network management",
    [
     "Tools show response time, downtime, errors, line use and open connections. Look at trends, not only alarms. The network diagram must be current: an unknown line is an uncontrolled door."
    ]
   ],
   [
    "What the auditor checks",
    [
     "Who can change routers? Are defaults removed? Are changes approved and backed up? Is there a second route? Who gets alerts at night? Is equipment locked away?"
    ]
   ]
  ],
  "case": {
   "title": "The second box",
   "text": [
    "A scan finds a router under a desk. A team bought it 'because the Wi-Fi was slow'. Its password is 'admin'."
   ],
   "tasks": [
    "What are the risks?",
    "What do you recommend?"
   ],
   "answer": [
    "It opens a way around the firewall, with a known password, and nobody patches it.",
    "Disconnect it, check its logs and traffic, fix the slow Wi-Fi, block unknown devices at the port and explain why it matters."
   ]
  }
 },
 {
  "id": "d4k",
  "d": "d4",
  "n": "4.11",
  "title": "Storage, USB, tags and the heart of the system",
  "why": "Small things cause big losses: a USB stick, a wrong clock, a changed setting. This floor covers the parts that people forget to audit.",
  "story": "Someone leaves USB sticks marked 'Salaries' in the car park. By 10 a.m., four have been plugged in. They were Marcus's test. 'Four,' he says to Adam, 'in one hour.'",
  "body": [
   [
    "The heart of a computer",
    [
     "The **kernel** is the core of the operating system. It runs with full power, so a changed kernel means nothing above it can be trusted. The **registry**, on some systems, stores key settings. Limit who can change it, and record every change. **Utility programs** can bypass normal controls, so restrict and log them."
    ]
   ],
   [
    "Where data lives",
    [
     "- **NAS**: a storage box on the normal network that shares files. Simple.\n- **SAN**: a separate fast network just for storage. Used for large systems.\nBoth need access control, encryption and updates like any server."
    ]
   ],
   [
    "Close to the user, on time",
    [
     "A **content delivery network (CDN)** keeps copies of web content near users, for speed and to absorb attacks. Check what is copied and who controls it.\n**NTP** keeps clocks the same. If clocks disagree, logs cannot be put in order. If an attacker can move your clock, expired certificates may look valid."
    ]
   ],
   [
    "USB devices",
    [
     "Risks: malware, data theft and loss. Controls:\n- block or limit ports\n- allow only encrypted, approved devices\n- scan on connection\n- teach staff never to plug in found devices"
    ]
   ],
   [
    "RFID tags",
    [
     "**RFID** tags answer to a reader by radio. Used in badges, stock and passports. Risks: a stranger reads the tag (**skimming**), copies it, or tracks a person. Controls: encryption, shielding, and switching the tag off when it is no longer needed."
    ]
   ]
  ],
  "terms": [
   [
    "Kernel",
    "The core of the operating system, with full control of the computer."
   ],
   [
    "Registry",
    "A central store of system settings."
   ],
   [
    "Network attached storage",
    "A storage device that shares files over the normal network (NAS)."
   ],
   [
    "Storage area network",
    "A separate high-speed network used only for storage (SAN)."
   ],
   [
    "Content delivery network",
    "Servers that keep copies of content near users (CDN)."
   ],
   [
    "Network Time Protocol",
    "A protocol that keeps clocks in step (NTP)."
   ],
   [
    "RFID",
    "Tags that identify things by radio."
   ],
   [
    "Skimming",
    "Secretly reading data from a card or tag."
   ]
  ],
  "tests": [
   "Try an unapproved USB stick on a test computer.",
   "Compare clocks on five important systems."
  ],
  "traps": [
   "If logs from different systems do not match in time, check NTP first.",
   "Encrypting a USB stick protects lost data. It does not stop malware coming in."
  ],
  "recap": [
   "Files over the normal network::NAS",
   "Dedicated storage network::SAN",
   "Clocks in step::NTP"
  ],
  "order": [],
  "qs": [
   {
    "q": "Which of the following is the BEST control?",
    "o": [
     "Permit only company drives that encrypt all data",
     "Block the USB ports of all company computers",
     "Require employees to report the loss of a drive",
     "Scan each drive for viruses when it is connected"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever finds one can't read anything on it.",
     "Safe, but they need the drives for their work.",
     "You know about it then. The finder can still read everything.",
     "This keeps bad programs out. It doesn't keep data in."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Employees need USB drives for their work. Management wants to reduce the risk of data loss."
   },
   {
    "q": "Which of the following is the MOST likely cause?",
    "o": [
     "The system clocks are not synchronised",
     "The server log was changed by an attacker",
     "The connection was delayed by heavy traffic",
     "The server processed the request in a queue"
    ],
    "a": 0,
    "x": [
     "Correct. With NTP they'd all get the time from the same place.",
     "This is possible. But wrong clocks are far more common.",
     "A delay lasts seconds, not 14 minutes.",
     "Then you would see the arrival and the work as two entries."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "During an investigation, the firewall log shows an event at 10:00. The server log shows the same event at 10:14."
   },
   {
    "q": "Which of the following should be the auditor's GREATEST concern?",
    "o": [
     "Data can be changed without passing the normal controls",
     "Performance can suffer when several utilities are used",
     "Licences for the utilities can be more expensive than needed",
     "New employees can find the utilities difficult to operate"
    ],
    "a": 0,
    "x": [
     "Correct. A key that fits every door, also the back door.",
     "It gets slower for a moment. Nothing is damaged.",
     "This is about money. Secret changes are worse.",
     "They shouldn't have them anyway."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Powerful system utilities are installed on a production server. There is no record of who uses them."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "Customers could be tracked without their knowledge",
     "Customers could be charged twice for the same item",
     "Stock records could include items that were sold",
     "Tags could interfere with the radio network of the shop"
    ],
    "a": 0,
    "x": [
     "Correct. This is about private life. Switch the tag off at the till.",
     "The till sees what has already been paid.",
     "The till takes them off the list.",
     "They are far too weak for this."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A retailer attaches RFID tags to its clothing. The tags remain active after the sale."
   },
   {
    "q": "Which of the following is the MOST serious consequence?",
    "o": [
     "Expired credentials could be accepted as valid",
     "Log entries could be shown in the wrong order",
     "Scheduled backups could start at the wrong time",
     "Users could be required to change passwords too early"
    ],
    "a": 0,
    "x": [
     "Correct. For the computer it's still last year, so an old pass works again.",
     "This makes the search harder. An open door is worse.",
     "You notice this soon and start them again.",
     "This is annoying, but safe."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An attacker is able to change the system time of an authentication server."
   },
   {
    "q": "Which of the following findings is MOST serious?",
    "o": [
     "The kernel was modified without a change record",
     "The system log is retained for only 90 days",
     "The latest driver for the printer is not installed",
     "The server name does not follow the naming standard"
    ],
    "a": 0,
    "x": [
     "Correct. If the heart isn't all right, you can't believe anything any more.",
     "Many companies do this. You can talk about it.",
     "This does no harm on a server.",
     "This is about tidiness."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews the operating system of a critical server."
   },
   {
    "q": "Which of the following components is MOST critical?",
    "o": [
     "Kernel",
     "Registry",
     "User interface",
     "Device driver"
    ],
    "a": 0,
    "x": [
     "Correct. It can do everything and may do everything.",
     "It holds the settings. Important, but the kernel stands above it.",
     "It shows windows and buttons.",
     "It speaks with one device, such as a printer."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor evaluates which component of an operating system requires the strongest protection."
   },
   {
    "q": "Which of the following BEST describes the difference?",
    "o": [
     "A SAN uses its own network, and NAS uses the normal network",
     "A SAN provides whole files, and NAS provides blocks of data",
     "A SAN stores backups only, and NAS stores current data only",
     "A SAN needs no access control, and NAS needs a login"
    ],
    "a": 0,
    "x": [
     "Correct. SAN: the goods lift. NAS: the cupboard in the corridor.",
     "It's the other way round.",
     "Both can hold both.",
     "Both need somebody who looks at who may get in."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company compares a storage area network (SAN) with network attached storage (NAS)."
   },
   {
    "q": "Which of the following is MOST important for this comparison?",
    "o": [
     "All servers use the same trusted time source",
     "All servers use the same log format",
     "All servers keep their logs for one year",
     "All servers have the same administrator"
    ],
    "a": 0,
    "x": [
     "Correct. Otherwise you can't see what came first.",
     "This makes it easier. But you can also change it later.",
     "Good, if they are long enough. But wrong times stay wrong.",
     "This tells you nothing about what happened."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "After an attack, investigators need to compare the logs of five servers."
   },
   {
    "q": "What should you do with it?",
    "o": [
     "Take it to IT security without opening it",
     "Plug it in quickly, to see whose it is",
     "Plug it in at home, where nothing can happen",
     "Leave it there, because it belongs to somebody else"
    ],
    "a": 0,
    "x": [
     "Correct. Attackers put them there on purpose. The label should make you curious.",
     "This is just what the attacker is waiting for.",
     "There's a lot at home too. And tomorrow you take the laptop to work.",
     "Then the next one plugs it in."
    ],
    "n": 1,
    "s": "In the car park there's a USB stick. On it, it says: \"Wages 2026\"."
   },
   {
    "q": "Which of the following methods is MOST reliable?",
    "o": [
     "Destruction of the encryption key",
     "Destruction in a shredder",
     "Degaussing with a strong magnet",
     "Deletion of all files and folders"
    ],
    "a": 0,
    "x": [
     "Correct. What is left is only nonsense. And the disk is still whole.",
     "This is certain too. But then you can't use the disk any more.",
     "An SSD does not store with magnetism.",
     "A simple tool brings them back."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Data on a solid-state drive (SSD) must be made unreadable. The drive will continue to be used."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "A badge could be read and copied without being noticed",
     "A door could be opened by an employee who only walks past",
     "A badge could be damaged by frequent reading",
     "A reader could mix up two badges that are close together"
    ],
    "a": 0,
    "x": [
     "Correct. This is called skimming. A cover of metal helps.",
     "This is annoying, but he is an employee.",
     "Reading does not wear it out.",
     "He holds it up once more, and it works."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "The RFID tags of employee badges can be read from a distance of five metres."
   },
   {
    "q": "Which of the following is the PRIMARY benefit?",
    "o": [
     "Better speed and availability for users",
     "Better confidentiality of the content",
     "Better control over changes to the content",
     "Better identification of the visitors"
    ],
    "a": 0,
    "x": [
     "Correct. One copy is always near you. And if one breaks, the next one helps.",
     "The pages lie in even more places now.",
     "There are more copies that have to be kept the same.",
     "A CDN doesn't ask who you are."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company distributes copies of its website worldwide by means of a content delivery network (CDN)."
   },
   {
    "q": "Which of the following is the BEST way to limit the risk?",
    "o": [
     "Restrict access to a few persons and record each use",
     "Remove the utilities and install them again when needed",
     "Grant access to all administrators after a training",
     "Describe the permitted use in a policy"
    ],
    "a": 0,
    "x": [
     "Correct. Few, and with a trace.",
     "In an emergency, this takes too long.",
     "Too many people. And nobody sees what they do.",
     "A rule on paper stops nobody."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Powerful system utilities are needed on a server for emergencies."
   },
   {
    "q": "Which of the following should be done FIRST?",
    "o": [
     "Degauss or securely overwrite the tapes",
     "Delete the backup files from the tapes",
     "Update the owner of the tapes in the inventory",
     "Obtain a signed agreement from the department"
    ],
    "a": 0,
    "x": [
     "Correct. With a magnet, or by writing over them. With tapes, this works.",
     "The data is still there, only its name is gone.",
     "This has to be done as well, but after the wiping.",
     "They promise not to look. The data shouldn't be there at all."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Old backup tapes are to be reused by another department."
   }
  ],
  "deep": [
   [
    "Storage compared",
    [
     "|Type|What it is|Main audit question\n|DAS|Disk inside one server|Is it backed up?\n|NAS|File storage on the normal network|Who can reach the shares?\n|SAN|Separate block storage network|Who manages zones and access?\n|Object storage|Cloud storage by web|Is it closed to the public?"
    ]
   ],
   [
    "Operating system integrity",
    [
     "Processors run in at least two modes: **supervisor**, which can do everything, and **user**, which is limited. If user programs can enter supervisor mode without control, no other protection holds. So: protect the kernel, limit installed services, remove what you do not need, watch key files and compare settings with a baseline."
    ]
   ],
   [
    "Time as a control",
    [
     "Use more than one trusted source, allow only your own servers to ask outside, sign the time where possible and alert on sudden jumps. Without good time, login tickets, certificates, logs and evidence all fail together."
    ]
   ],
   [
    "Destroying data",
    [
     "|Media|Works|Does not work\n|Hard disk|Overwrite, degauss, shred|Delete, format\n|Solid-state drive|Built-in secure erase, destroy keys, shred|Degauss, simple overwrite\n|Paper|Cross-cut shred|Bin\n|Tape|Degauss, shred|Erase the label"
    ]
   ]
  ],
  "case": {
   "title": "Lost in the post",
   "text": [
    "A USB stick with 8,000 customer records is lost. The policy says 'encrypt'. The stick was private and not encrypted."
   ],
   "tasks": [
    "Why did the policy not work?",
    "What would?"
   ],
   "answer": [
    "A policy alone cannot stop a copy to a private device.",
    "Block unapproved devices, give staff encrypted ones or a safe way to share files, alert on large copies, and test the block."
   ]
  }
 },
 {
  "id": "d4l",
  "d": "d4",
  "n": "4.12",
  "title": "Inside the database",
  "why": "Most audits end at a database, because that is where the truth is kept. Know the types, the controls and the ways it can fail.",
  "story": "Two clerks open the same loan at the same moment. Both save. One change disappears. 'The system lost it,' they say. 'No,' says Daniel, 'the control that prevents this was missing.'",
  "body": [
   [
    "Shapes of databases",
    [
     "- **Hierarchical**: a tree. Each child has one parent.\n- **Network**: like a web. A child can have several parents.\n- **Relational**: tables linked by keys. The most common.\n- **Object-oriented**: stores data together with its actions, good for drawings and media.\n- **NoSQL**: flexible, for huge or fast-changing data. It may give up some consistency for speed."
    ]
   ],
   [
    "Keys and the dictionary",
    [
     "A **primary key** identifies one row. A **foreign key** points to a row in another table. The **data dictionary** describes every field: name, type and rules. It holds **metadata**, data about data, and auditors love it, because it shows what should be there."
    ]
   ],
   [
    "Working at the same time",
    [
     "**Concurrency control** locks a record while someone changes it, so updates are not lost. A **deadlock** is when two transactions wait for each other forever. The database must notice and cancel one."
    ]
   ],
   [
    "Getting back after a failure",
    [
     "- **Checkpoint**: a saved point to restart from.\n- **Commit**: make the change permanent. **Rollback**: undo it.\n- **Before and after images** in the log let you undo or redo work."
    ]
   ],
   [
    "Who may do what",
    [
     "Separate the **DBA** from developers, operators and security. Log the DBA's actions where the DBA cannot change them. Use **views** to show users only what they need. Watch for direct access that goes round the application."
    ]
   ]
  ],
  "terms": [
   [
    "Hierarchical database",
    "Data arranged as a tree, with one parent for each child."
   ],
   [
    "Foreign key",
    "A field that points to a row in another table."
   ],
   [
    "Data dictionary",
    "A description of every data field and its rules."
   ],
   [
    "Metadata",
    "Data that describes other data."
   ],
   [
    "Concurrency control",
    "Locking that stops two users overwriting each other."
   ],
   [
    "Deadlock",
    "Two transactions waiting for each other forever."
   ],
   [
    "Commit",
    "Making a transaction's changes permanent."
   ],
   [
    "Rollback",
    "Undoing a transaction that was not completed."
   ],
   [
    "Database view",
    "A limited window onto selected data."
   ],
   [
    "NoSQL",
    "Flexible databases for very large or changing data."
   ]
  ],
  "tests": [
   "Search for child records that have no parent.",
   "List everyone with administrator rights and ask why."
  ],
  "traps": [
   "Denormalising adds duplicate data for speed. It must be a planned decision, because copies can disagree.",
   "Two users overwriting each other is a concurrency problem, not an access problem."
  ],
  "recap": [
   "Where field rules are described::data dictionary",
   "Order without a customer::referential integrity failed",
   "Show only some columns::a view"
  ],
  "order": [
   [
    "Order a safe update",
    [
     "Lock the record",
     "Record the old value in the log",
     "Make the change",
     "Commit it",
     "Release the lock"
    ],
    "If anything fails before the commit, the old value is restored."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following controls was MOST likely missing?",
    "o": [
     "Concurrency control",
     "Referential integrity",
     "Transaction logging",
     "Input validation"
    ],
    "a": 0,
    "x": [
     "Correct. A lock, so that only one can write at a time.",
     "It looks after links between tables, such as order and customer.",
     "It writes down both changes. It doesn't stop one from covering the other.",
     "It looks at what is typed in, not at who else is typing."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Two users update the same customer record at the same time. One of the two updates is lost."
   },
   {
    "q": "Which of the following is the BEST source of information?",
    "o": [
     "Data dictionary",
     "Transaction log",
     "User manual",
     "Access control list"
    ],
    "a": 0,
    "x": [
     "Correct. There it says for each field what it means and what may be in it.",
     "It shows what was changed and when, not what a field means.",
     "It explains the screens. Many fields never appear there.",
     "It shows who may do what in the database."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews an unfamiliar database and needs to understand the meaning of each field."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "The addresses in the five tables may become inconsistent",
     "The address may become visible to unauthorised users",
     "The database may require considerably more storage",
     "The queries may become slower over time"
    ],
    "a": 0,
    "x": [
     "Correct. If he moves, somebody only changes four of the five.",
     "One table or five: this depends on who may look into them.",
     "Five addresses need hardly any room.",
     "The other way round: it was done to make them quicker."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "To improve performance, a company stores the customer address in five tables instead of one."
   },
   {
    "q": "Which of the following should concern the auditor MOST?",
    "o": [
     "The DBA also approves changes to application programs",
     "The DBA also schedules the backups of the database",
     "The DBA also forecasts the storage that will be needed",
     "The DBA also defines the structure of the tables"
    ],
    "a": 0,
    "x": [
     "Correct. He can change data AND the programs. Nobody checks him any more.",
     "This is a normal part of his work.",
     "This too is his work. He knows the database best.",
     "This is what he is there for."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews the duties of a database administrator (DBA)."
   },
   {
    "q": "Which of the following is the GREATEST concern?",
    "o": [
     "The access controls of the application are bypassed",
     "The reports of different employees may not agree",
     "The employees may need training in the new tool",
     "The licences for the tool may be expensive"
    ],
    "a": 0,
    "x": [
     "Correct. The program says: \"You may only see your own customers.\" The tool doesn't know this.",
     "This leads to discussions. Strangers' data in the wrong hands is worse.",
     "This can be arranged in an afternoon.",
     "This is about money, not about safety."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Employees use a reporting tool to query the tables of the production database directly."
   },
   {
    "q": "Which of the following functions MOST appropriately returns the database to its previous state?",
    "o": [
     "Rollback",
     "Commit",
     "Checkpoint",
     "Restore from the backup"
    ],
    "a": 0,
    "x": [
     "Correct. Take everything back, as if it had never begun.",
     "This is the opposite: it says \"done, keep it\".",
     "This is a point from which you can go on. It takes nothing back by itself.",
     "Far too much. All the other work of the day would be lost too."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A transfer from account A to account B fails after A has been debited."
   },
   {
    "q": "Which of the following terms BEST describes the customer number in the order table?",
    "o": [
     "Foreign key",
     "Primary key",
     "Index",
     "Metadata"
    ],
    "a": 0,
    "x": [
     "Correct. It points to a row in ANOTHER table.",
     "It names the row in its OWN table. In the customer table, it would be this.",
     "It helps to find rows quickly, like the one at the back of a book.",
     "This is data about data, such as \"this field has six digits\"."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Each record in the order table contains a customer number that refers to a record in the customer table."
   },
   {
    "q": "Which of the following terms BEST describes this situation?",
    "o": [
     "Deadlock",
     "Rollback",
     "Race condition",
     "Bottleneck"
    ],
    "a": 0,
    "x": [
     "Correct. Nobody lets go. The database has to stop one of the two.",
     "This is what the database may do now, to get out of it.",
     "Here two are running, and it depends on who is quicker. In our case, both stand still.",
     "This is a narrow place where everything gets slow. But it moves on."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "Transaction A has locked customer 1 and waits for customer 2. Transaction B has locked customer 2 and waits for customer 1."
   },
   {
    "q": "Which of the following controls is MOST appropriate?",
    "o": [
     "A database view that excludes the salary column",
     "A policy that prohibits clerks from viewing salaries",
     "A log of every access to the salary table",
     "A separate table without salaries, updated manually"
    ],
    "a": 0,
    "x": [
     "Correct. He looks through a window in which the wages don't show.",
     "He sees them all the same. He only knows that he shouldn't.",
     "Then you know that he has looked. But he has seen them.",
     "After a month, the two tables no longer agree."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A payroll clerk needs to see the names and departments of employees, but not their salaries."
   },
   {
    "q": "Which of the following is MOST important for recovering the transactions of the current day?",
    "o": [
     "Transaction log",
     "Data dictionary",
     "Database view",
     "An additional copy of the same backup"
    ],
    "a": 0,
    "x": [
     "Correct. The diary with all the changes. You play it once more, up to 3 o'clock.",
     "It says what each field means. The changes of the day are not in it.",
     "It is only a window to the tables.",
     "It also ends last night."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A database fails at 3 p.m. The most recent backup was made during the previous night."
   },
   {
    "q": "Which of the following is the PRIMARY benefit?",
    "o": [
     "Inconsistent copies of the same data are avoided",
     "The response time of all queries is reduced",
     "Confidential data is hidden from unauthorised users",
     "Deleted data can be recovered more easily"
    ],
    "a": 0,
    "x": [
     "Correct. If something changes, you change it in one place only.",
     "Often it's the other way round: more tables have to be put together.",
     "This is done with rights and views.",
     "This is done with backups and the diary of changes."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A database is restructured so that each fact is stored only once (normalisation)."
   },
   {
    "q": "Which of the following is the BEST reason to consider this serious?",
    "o": [
     "The password is publicly known",
     "The password is probably too short",
     "The password has probably expired",
     "The password is shared by several administrators"
    ],
    "a": 0,
    "x": [
     "Correct. It's in the handbook and on the internet. Every attacker tries it first.",
     "Even a long one would be bad, if everybody knows it.",
     "Such passwords mostly never run out. This makes it even worse.",
     "This is bad too. But here the whole world shares it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor finds that a database still uses the default password supplied by the manufacturer."
   },
   {
    "q": "How do you notice this BEST?",
    "o": [
     "Records on a computer that he can't get at",
     "Records in the database itself",
     "A yearly talk with him about what he's done",
     "A look at whether the database is running well"
    ],
    "a": 0,
    "x": [
     "Correct. He can't wipe out his trail there.",
     "There he can change everything, the records too.",
     "What should he say?",
     "It can run perfectly and still be cheating."
    ],
    "n": 1,
    "s": "The man for the database could do something forbidden."
   },
   {
    "q": "Which of the following BEST describes its contents?",
    "o": [
     "Definitions of the fields, their types and their rules",
     "Names of the users and their access rights",
     "Changes made by each transaction",
     "Explanations of technical terms for the users"
    ],
    "a": 0,
    "x": [
     "Correct. For example: \"Post code: six digits. Must be filled in.\"",
     "This is in the list of rights.",
     "This is in the transaction log.",
     "The name sounds like it. But it's about the fields of the database."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A new developer needs information about the structure of a database and asks for the data dictionary."
   },
   {
    "q": "Which of the following is the BEST recommendation?",
    "o": [
     "Provide a separate copy of the data for reporting",
     "Allow reports only after office hours",
     "Disable the locking of the tables",
     "Install a more powerful database server"
    ],
    "a": 0,
    "x": [
     "Correct. Then nobody gets in anybody's way.",
     "This helps a little. But finance needs its numbers during the day.",
     "Then two people can spoil each other's data.",
     "The locks stay. They only last a little less long."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Large reports from the finance department lock tables in the sales database. During this time, no orders can be entered."
   },
   {
    "q": "Which of the following is the BEST alternative?",
    "o": [
     "A copy of the data in which the names are masked",
     "Read access that is limited to one week",
     "Read access after signing a confidentiality agreement",
     "An empty database with the same structure"
    ],
    "a": 0,
    "x": [
     "Correct. He can try everything out and sees nobody's secrets.",
     "In a week he can read all the customers.",
     "This is a promise. He still sees everything.",
     "With no data, every report is quick. He would find nothing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A developer needs realistic data to improve a slow report. He requests direct read access to the live customer database."
   }
  ],
  "deep": [
   [
    "Models compared",
    [
     "|Model|Shape|Strength|Weakness\n|Hierarchical|Tree|Fast for fixed questions|Hard to change\n|Network|Web|Flexible links|Complex\n|Relational|Tables|Easy to change and ask|Needs care to stay fast\n|Object-oriented|Objects|Pictures, drawings|Less common skills\n|NoSQL|Many kinds|Huge, fast-changing data|Consistency may be weaker"
    ]
   ],
   [
    "Three views, called schemas",
    [
     "**Conceptual**: the whole picture for the business. **External**: what one user sees. **Internal**: how it is stored. Languages: **DDL** defines the structure, **DML** changes the data."
    ]
   ],
   [
    "Database controls to look for",
    [
     "Definition standards, backup and recovery steps, access by level, only authorised updates, control of simultaneous updates, checks on accuracy and completeness, checkpoints at good moments, reorganisation when slow, performance reports and very few tools that go around the application."
    ]
   ],
   [
    "What the auditor tests",
    [
     "Is there a primary key in every table? Do links hold? Are fields that must be filled really filled? Are indexes sensible? Who has administrator rights? Are direct changes logged and reviewed? Can a backup be restored to one moment in time?"
    ]
   ]
  ],
  "case": {
   "title": "The quick fix",
   "text": [
    "A DBA corrects 300 wrong balances directly in the database. The balances are now right. Nothing was written down."
   ],
   "tasks": [
    "Is this a problem, if the result is right?",
    "What should have happened?"
   ],
   "answer": [
    "Yes. Nobody can tell a correction from a fraud, and the cause may still be there.",
    "A change request, approval by the data owner, a tested script, a log that the DBA cannot change, a check afterwards, and a problem record for the cause."
   ]
  }
 },
 {
  "id": "d4m",
  "d": "d4",
  "n": "4.13",
  "title": "Keeping lines and data alive in a disaster",
  "why": "You can restore every server and still be closed if the phone line is dead. Each kind of backup route has its own name, and you need to know them.",
  "story": "A digger cuts a cable outside Duskmere. Both internet lines stop. 'But we paid for two!' says the CIO. Both ran through the same trench.",
  "body": [
   [
    "Two lines are not always two lines",
    [
     "- **Redundancy**: extra capacity ready to take over.\n- **Alternative routing**: a different kind of medium, such as cable plus mobile or satellite.\n- **Diverse routing**: the same kind of traffic sent by separate cables or paths.\n- **Last-mile protection**: covers the stretch from the provider to your building, where many failures happen.\n- **Long-haul diversity**: different long-distance carriers."
    ]
   ],
   [
    "Servers that cover for each other",
    [
     "In a **cluster**, several servers act as one. **Active-passive**: one waits. **Active-active**: all work, and the others carry on if one fails."
    ]
   ],
   [
    "Getting data off site",
    [
     "- **Electronic vaulting**: sends backup copies in bulk to another site.\n- **Remote journaling**: sends the transaction log as it happens, so less is lost.\n- **Mirroring**: keeps a live copy, so almost nothing is lost.\n**Grandfather-father-son** rotation keeps monthly, weekly and daily copies."
    ]
   ],
   [
    "More recovery words",
    [
     "- **Interruption window**: how long you can wait before losses cannot be accepted.\n- **Service delivery objective (SDO)**: the level of service you need while working in recovery mode.\n- **Mobile site**: a recovery site on wheels."
    ]
   ],
   [
    "Insurance",
    [
     "It pays money after the event. **Business interruption** cover replaces lost income. **Extra expense** cover pays to keep going. It never brings back data or customers, so it is not a substitute for a plan. Check that cover matches current values."
    ]
   ]
  ],
  "terms": [
   [
    "Alternative routing",
    "Using a different kind of medium as a backup route."
   ],
   [
    "Diverse routing",
    "Sending traffic through separate cables or paths."
   ],
   [
    "Last-mile protection",
    "Backup for the link between the provider and the building."
   ],
   [
    "Electronic vaulting",
    "Sending backup data in bulk to another site."
   ],
   [
    "Remote journaling",
    "Sending transaction logs off site as they happen."
   ],
   [
    "Cluster",
    "Several servers that act as one."
   ],
   [
    "Interruption window",
    "The time an organisation can wait before losses are unacceptable."
   ],
   [
    "Service delivery objective",
    "The service level needed during recovery (SDO)."
   ],
   [
    "Mobile site",
    "A recovery site that can be driven to where it is needed."
   ]
  ],
  "tests": [
   "Ask both line providers for their physical routes.",
   "Match insured values with the asset list."
  ],
  "traps": [
   "Two providers can still share one trench. Always ask about the physical route.",
   "Insurance transfers money risk only. It recovers nothing."
  ],
  "recap": [
   "Different medium::alternative routing",
   "Separate paths::diverse routing",
   "Transactions sent as they happen::remote journaling"
  ],
  "order": [
   [
    "Order these from most data lost to least",
    [
     "Weekly tape sent off site",
     "Nightly electronic vaulting",
     "Remote journaling",
     "Synchronous mirroring"
    ],
    "The closer to live the copy is, the less you lose and the more it costs."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the GREATEST weakness?",
    "o": [
     "A single incident could interrupt both lines",
     "A fault could be difficult to assign to one provider",
     "Two contracts could be more expensive than one",
     "Both lines could be operated at different speeds"
    ],
    "a": 0,
    "x": [
     "Correct. Two contracts, but only one hole in the ground. One digger is enough.",
     "This costs time on the phone. First, both must not break at once.",
     "This is about money. It was paid for safety.",
     "This hardly matters in an emergency."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has lines from two providers. Both lines enter the building through the same cable duct."
   },
   {
    "q": "Which of the following terms BEST describes this arrangement?",
    "o": [
     "Alternative routing",
     "Diverse routing",
     "Last-mile protection",
     "Load balancing"
    ],
    "a": 0,
    "x": [
     "Correct. A different KIND of line. Not the train any more, but the bus.",
     "This would be the same kind of line, but along another way.",
     "This is about the short piece between the provider and your house.",
     "This shares out the work between several servers or lines."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company uses a fibre-optic cable as its main connection. In case of a failure, a satellite link is available."
   },
   {
    "q": "Which of the following methods provides the BEST protection against loss of the most recent data?",
    "o": [
     "Synchronous mirroring",
     "Remote journaling",
     "Electronic vaulting",
     "Tape backup stored off site"
    ],
    "a": 0,
    "x": [
     "Correct. Each change is written into both places at once. Nothing is missing.",
     "The diary is sent along. The last few seconds can be missing.",
     "The backup goes over a line at certain times. Hours can be missing.",
     "At least the work since the last tape is missing."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company compares several methods of protecting its data against the destruction of its data centre."
   },
   {
    "q": "Which of the following does it BEST describe?",
    "o": [
     "The minimum level of service during recovery",
     "The maximum time until a system is restored",
     "The maximum amount of data that may be lost",
     "The normal level of service agreed with a customer"
    ],
    "a": 0,
    "x": [
     "Correct. For example: \"Half of the tills must be open.\"",
     "This is the RTO.",
     "This is the RPO.",
     "This is the SLA, for normal days."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A continuity plan includes a \"service delivery objective\" (SDO)."
   },
   {
    "q": "Which of the following is the BEST response?",
    "o": [
     "Insurance does not restore data or operations",
     "Insurance is more expensive than a recovery plan",
     "Insurance is only valid if a plan has been tested",
     "Insurance does not cover damage to IT equipment"
    ],
    "a": 0,
    "x": [
     "Correct. It pays money. The customers buy somewhere else tomorrow.",
     "Perhaps, perhaps not. But this isn't the point.",
     "Some contracts ask for this, but not all.",
     "There are contracts for this too."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A manager states that a disaster recovery plan is unnecessary because the company is fully insured."
   },
   {
    "q": "Which of the following is MOST important to verify?",
    "o": [
     "The cover reflects the current replacement cost",
     "The premium is in line with that of other companies",
     "The policy has been in force for several years",
     "The policy is held by a well-known insurance company"
    ],
    "a": 0,
    "x": [
     "Correct. If the sum is from five years ago, you stand there with half of the money.",
     "A low price is no use if too little is paid.",
     "How old it is says nothing about what it pays.",
     "A good name doesn't make the sum any larger."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews the insurance policy for the IT equipment of a company."
   },
   {
    "q": "Which of the following should the auditor recommend FIRST?",
    "o": [
     "Move one of the lines to a physically separate route",
     "Rent an additional line from a third provider",
     "Agree on penalties for failures with both providers",
     "Install automatic switching between the two lines"
    ],
    "a": 0,
    "x": [
     "Correct. Only then are two lines really two.",
     "If it runs through the same tunnel, it breaks as well.",
     "This brings money, but no connection.",
     "If both are broken, there is nothing to switch to."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has rented lines from two providers. The IS auditor finds that both lines run through the same tunnel."
   },
   {
    "q": "Which of the following methods is MOST appropriate?",
    "o": [
     "Remote journaling",
     "Electronic vaulting",
     "Tape rotation",
     "Differential backup"
    ],
    "a": 0,
    "x": [
     "Correct. The diary runs along, line by line.",
     "Here whole backups are sent over the line, but only now and then.",
     "Here a tape is carried away, once a day or once a week.",
     "Here all that's new since the last full copy is saved, mostly at night."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company wants copies of its transactions to be sent to a second location continuously, as they occur."
   },
   {
    "q": "Which of the following is the BEST reason to choose active-active?",
    "o": [
     "Almost no interruption can be tolerated",
     "The cost must be kept as low as possible",
     "The configuration must be as simple as possible",
     "The servers must be located in different countries"
    ],
    "a": 0,
    "x": [
     "Correct. If one drops out, the other one is already in the middle of it.",
     "Two servers that both work cost more to set up and look after.",
     "Active-active is the more difficult one.",
     "It works best over short ways."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company must choose between an active-active and an active-passive server cluster."
   },
   {
    "q": "Which of the following BEST describes this term?",
    "o": [
     "The maximum time the company can wait until service is restored",
     "The time in which maintenance work may interrupt a service",
     "The time that the last recovery test took",
     "The time between two backups of the same system"
    ],
    "a": 0,
    "x": [
     "Correct. After this, the damage is too great.",
     "This is a maintenance window. The names sound alike.",
     "This is what you measured, not what you can stand.",
     "This tells you how much data can be missing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company defines its interruption window as part of continuity planning."
   },
   {
    "q": "Which of the following is the BEST argument against this view?",
    "o": [
     "RAID does not protect against accidental deletion of files",
     "RAID does not protect against the failure of a disk",
     "RAID does not work with more than four disks",
     "RAID does not improve the availability of data"
    ],
    "a": 0,
    "x": [
     "Correct. Then the file is gone on all the disks. RAID isn't a backup.",
     "This is exactly what it does protect against.",
     "It works with many more.",
     "It does. The server runs on when a disk breaks."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company uses RAID 5 for its file server and considers additional backups unnecessary."
   },
   {
    "q": "In which of the following situations is it MOST useful?",
    "o": [
     "Employees must continue to work near a damaged branch",
     "Systems must be available again within a few minutes",
     "Roads to the damaged building are blocked by water",
     "Data must be mirrored continuously to another place"
    ],
    "a": 0,
    "x": [
     "Correct. For example in a branch far away from everything.",
     "The lorry needs hours or days.",
     "Then the lorry can't get there either.",
     "For this you need a room that is always running."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company considers a contract for a mobile recovery site that is delivered by lorry."
   },
   {
    "q": "Which of the following is the MOST likely cause?",
    "o": [
     "Each payment waits for confirmation from the distant site",
     "Each payment is processed twice by the application",
     "Each payment is encrypted with a very long key",
     "Each payment is held until the nightly backup has ended"
    ],
    "a": 0,
    "x": [
     "Correct. That's why \"at the same moment\" only works over short ways.",
     "It is worked on once and stored twice.",
     "This takes hardly any time today.",
     "Then it would be slow only at night."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A bank mirrors each payment synchronously to a site 1,500 km away. The application has become very slow."
   },
   {
    "q": "Which of the following does \"last-mile protection\" BEST describe?",
    "o": [
     "Protection of the link between the building and the provider",
     "Protection of the long-distance lines between two countries",
     "Protection of the cables between floors of the building",
     "Protection of the link between the main and the recovery site"
    ],
    "a": 0,
    "x": [
     "Correct. This last bit is what breaks most often.",
     "These belong to the large providers.",
     "This is inside the house.",
     "This is a line of its own."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company reviews the protection of its connection to the telephone and internet provider."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "The insurance company may refuse to pay",
     "The insurance premium may increase next year",
     "The insurance company may request an expert opinion",
     "The payment may be delayed by several weeks"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever doesn't keep to the contract gets nothing. Read the small print.",
     "This would hurt a little. No money at all hurts more.",
     "This is usual after every fire.",
     "Annoying, but the money would come."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An insurance policy requires working fire detectors. They were switched off for repairs when a fire occurred."
   }
  ],
  "deep": [
   [
    "Recovery targets in one line of time",
    [
     "Last good backup, then the disaster, then systems back, then business back. **RPO** looks backward from the disaster. **RTO** looks forward to systems back. **Work recovery time** is checking and catching up. RTO plus work recovery time must fit inside the **maximum tolerable downtime**."
    ]
   ],
   [
    "Which protection for which target?",
    [
     "|Need|Choose|Cost\n|Lose nothing|Synchronous mirroring|Highest\n|Lose seconds|Asynchronous copy|High\n|Lose minutes|Remote journaling|Medium\n|Lose a day|Nightly vaulting or tape|Low\n|Back in minutes|Mirrored or active-active|Highest\n|Back in hours|Hot site|High\n|Back in days|Warm site|Medium\n|Back in weeks|Cold site|Low"
    ]
   ],
   [
    "RAID in short",
    [
     "|Level|Idea|Survives\n|0|Split for speed|Nothing\n|1|Two copies|One disk\n|5|Split with parity|One disk\n|6|Split with double parity|Two disks\n|10|Copies and split|One disk in each pair",
     "RAID protects from disk failure. It is **not** a backup."
    ]
   ],
   [
    "Insurance types",
    [
     "Equipment, media rebuilding, extra expense, business interruption, valuable papers, errors and omissions, employee dishonesty, transport and cyber. Check limits, exclusions and duties such as fast notice."
    ]
   ]
  ],
  "case": {
   "title": "The cheap second site",
   "text": [
    "A second data centre is 300 metres away. A flood closes the whole street."
   ],
   "tasks": [
    "What was the mistake?",
    "What questions should be asked for the next site?"
   ],
   "answer": [
    "Both sites share the same local risk.",
    "Is it on a different flood plain, power grid and telecom route? Can staff reach it? Does distance still allow the needed copy method?"
   ]
  }
 },
 {
  "id": "d4n",
  "d": "d4",
  "n": "4.14",
  "title": "Seven layers and the shapes of networks",
  "why": "You will not be asked to build a network, but you may be asked at which layer a device or control works.",
  "story": "Marcus writes seven words on the board, bottom to top. 'A parcel,' he says. 'Each layer adds a wrapper. At the other end, each layer takes one off.'",
  "body": [
   [
    "The seven OSI layers, bottom to top",
    [
     "1. **Physical**: cables, signals, hubs, repeaters.\n2. **Data link**: hardware (MAC) addresses, switches, bridges.\n3. **Network**: IP addresses and routes. Routers, packet filters.\n4. **Transport**: complete delivery. TCP and UDP.\n5. **Session**: opens and closes conversations.\n6. **Presentation**: format, encryption, compression.\n7. **Application**: what programs use: web, email.\nMemory line: Please Do Not Throw Sausage Pizza Away."
    ]
   ],
   [
    "TCP or UDP?",
    [
     "**TCP** checks that everything arrives, in order. Used for web, email and files. **UDP** just sends. Fast, with no check. Used for voice and video, where a late packet is useless anyway."
    ]
   ],
   [
    "Sizes of network",
    [
     "- **PAN**: around one person, such as Bluetooth.\n- **LAN**: one building.\n- **MAN**: a city.\n- **WAN**: a country or the world.\n- **SAN**: storage only."
    ]
   ],
   [
    "Shapes",
    [
     "- **Bus**: one shared cable. If it breaks, all stop.\n- **Ring**: a circle. One break can stop it.\n- **Star**: all connect to the centre. Easy to manage, but the centre is a weak point.\n- **Mesh**: many links between devices. Most reliable, most expensive."
    ]
   ],
   [
    "Ways to use a wide area network",
    [
     "**Circuit switching** keeps one path open for the whole call. **Packet switching** cuts data into pieces that find their own way. **MPLS** labels packets so providers can guide them. **Dedicated lines** are private and costly.\n**Message authentication**, encryption and a VPN protect data on lines you do not own."
    ]
   ],
   [
    "Client and server",
    [
     "In a **client-server** system, your device asks and a server answers. **Three tiers** separate screen, logic and data. **Middleware** connects the parts. Each connection needs login, input checks and logging."
    ]
   ]
  ],
  "terms": [
   [
    "OSI model",
    "Seven layers that describe how network communication works."
   ],
   [
    "Network layer",
    "Layer 3, which handles IP addresses and routes."
   ],
   [
    "Transport layer",
    "Layer 4, which handles delivery, with TCP or UDP."
   ],
   [
    "TCP",
    "A protocol that checks that data arrives complete and in order."
   ],
   [
    "UDP",
    "A fast protocol that sends without checking delivery."
   ],
   [
    "Star topology",
    "All devices connect to one centre."
   ],
   [
    "Mesh topology",
    "Devices have many links to each other."
   ],
   [
    "Packet switching",
    "Cutting data into pieces that travel separately."
   ],
   [
    "MPLS",
    "A method that labels packets so providers can guide them."
   ]
  ],
  "tests": [
   "Check that firewall rules cover IPv6 as well as IPv4.",
   "Ask what happens when the central switch fails, then ask for the test result."
  ],
  "traps": [
   "Routers work at layer 3, switches at layer 2, hubs and repeaters at layer 1.",
   "UDP is not 'worse'. It suits voice and video, where speed matters more than perfection."
  ],
  "recap": [
   "Layer of a router::3, network",
   "Layer of a switch::2, data link",
   "Most reliable shape::mesh"
  ],
  "order": [
   [
    "Order the OSI layers from bottom to top",
    [
     "Physical",
     "Data link",
     "Network",
     "Transport",
     "Session",
     "Presentation",
     "Application"
    ],
    "Please Do Not Throw Sausage Pizza Away."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following OSI layers BEST matches its main function?",
    "o": [
     "Network layer (3)",
     "Data link layer (2)",
     "Transport layer (4)",
     "Physical layer (1)"
    ],
    "a": 0,
    "x": [
     "Correct. Here the way through the networks is looked for.",
     "This is where a normal switch works, with MAC addresses.",
     "Here TCP makes sure that everything arrives.",
     "These are the cables and the signals."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor examines a router, which forwards packets according to their IP addresses."
   },
   {
    "q": "Which of the following protocols is MOST suitable for the transmission?",
    "o": [
     "UDP",
     "TCP",
     "FTP",
     "SMTP"
    ],
    "a": 0,
    "x": [
     "Correct. It sends and doesn't ask. A word that comes too late is no use any more anyway.",
     "It asks for each lost piece again. This takes time.",
     "It is made for sending whole files.",
     "It is made for sending emails."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company introduces video calls. Occasional loss of data is acceptable, but delays are not."
   },
   {
    "q": "Which of the following is the MOST likely result?",
    "o": [
     "All computers lose their connection",
     "Only the computers nearest to the switch are affected",
     "All computers continue to communicate at a lower speed",
     "Traffic is redirected over the remaining cables"
    ],
    "a": 0,
    "x": [
     "Correct. This is the weakness of the star.",
     "Near or far makes no difference. All hang on the same box.",
     "Without the box there is no way at all.",
     "All the cables end at the broken box."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "All computers of an office are connected to one central switch (star topology). The switch fails."
   },
   {
    "q": "Which of the following topologies is the MOST reliable?",
    "o": [
     "Full mesh",
     "Star",
     "Ring",
     "Bus"
    ],
    "a": 0,
    "x": [
     "Correct. All are joined to all. There's always another way.",
     "If the box in the middle breaks, all stand still.",
     "If two places break, some are cut off.",
     "One cable for all. If it breaks, all stand still."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company requires a network in which the failure of any single connection has no effect."
   },
   {
    "q": "Which of the following is the PRIMARY basis for its decisions?",
    "o": [
     "Addresses and port numbers",
     "Content of the messages",
     "Identity of the users",
     "State of the connections"
    ],
    "a": 0,
    "x": [
     "Correct. Where from, where to, which door. Like a postman who looks at the envelope.",
     "It doesn't open the envelope.",
     "It sees a computer's address, not who sits there.",
     "A cleverer firewall remembers them (stateful). The simple one doesn't."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company uses a simple packet-filtering firewall."
   },
   {
    "q": "Which of the following controls BEST protects the confidentiality of the data?",
    "o": [
     "Encryption of the traffic before it leaves the office",
     "A confidentiality clause in the contract with the provider",
     "Use of a line that is reserved for the company",
     "Distribution of the traffic over two providers"
    ],
    "a": 0,
    "x": [
     "Correct. Then not even the provider can read it.",
     "A sentence on paper stops nobody from reading along.",
     "Nobody else is on it. But the provider still is.",
     "Then two of them can read a part of it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Two offices are connected by lines that belong to a telecommunications provider."
   },
   {
    "q": "Which of the following OSI layers is MOST closely associated with these functions?",
    "o": [
     "Presentation layer (6)",
     "Session layer (5)",
     "Application layer (7)",
     "Transport layer (4)"
    ],
    "a": 0,
    "x": [
     "Correct. Form, locking, making it smaller.",
     "It opens and closes a conversation.",
     "This is where the programs of the users get in touch.",
     "It makes sure that everything arrives."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Before transmission, data is converted into a common format and encrypted."
   },
   {
    "q": "Which of the following protocols is MOST appropriate?",
    "o": [
     "TCP",
     "UDP",
     "IP",
     "ARP"
    ],
    "a": 0,
    "x": [
     "Correct. It counts and asks for the missing ones again.",
     "It sends and doesn't ask whether it has arrived.",
     "It finds the way, but doesn't look whether something is missing.",
     "It finds the MAC address for an IP address."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An application transfers files and requires that every packet arrives completely and in the correct order."
   },
   {
    "q": "Which of the following OSI layers BEST matches its main function?",
    "o": [
     "Data link layer (2)",
     "Network layer (3)",
     "Physical layer (1)",
     "Transport layer (4)"
    ],
    "a": 0,
    "x": [
     "Correct. The MAC address lives here.",
     "Here the IP address counts. This is for routers.",
     "Here a hub works. It reads no address at all.",
     "Here it is about ports and about everything arriving."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A standard switch forwards data according to the hardware (MAC) address of each device."
   },
   {
    "q": "Which of the following topologies does the network MOST likely have?",
    "o": [
     "Star",
     "Bus",
     "Ring",
     "Tree with a single trunk"
    ],
    "a": 0,
    "x": [
     "Correct. Each one has his own cable to the middle.",
     "All share one cable. If it breaks, all have trouble.",
     "One cable leads from each to the next. A break touches the whole circle.",
     "If the trunk breaks, whole branches are cut off."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "In a network, a damaged cable affects only one computer. All others continue to work."
   },
   {
    "q": "Which of the following is the GREATEST weakness of this design?",
    "o": [
     "The central device is a single point of failure",
     "The failure of one cable interrupts the entire network",
     "The addition of a computer requires an interruption",
     "The computers must take turns to transmit data"
    ],
    "a": 0,
    "x": [
     "Correct. If the box in the middle breaks, everything stands still.",
     "One cable is one computer. The others go on.",
     "You only plug one more cable into the box.",
     "This was so with the old bus and ring."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company plans a network with a star topology."
   },
   {
    "q": "Which of the following was the PRIMARY reason for the development of IPv6?",
    "o": [
     "The number of IPv4 addresses is insufficient",
     "The speed of IPv4 is insufficient for video",
     "The use of IPv4 is restricted by law",
     "The encryption of IPv4 has been broken"
    ],
    "a": 0,
    "x": [
     "Correct. More devices than addresses. IPv6 has more than enough.",
     "The speed depends on the line, not on the address.",
     "There is no such law.",
     "IPv4 itself has no encryption at all."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company plans the introduction of IPv6 in its network."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "IPv6 traffic may pass without being checked",
     "IPv4 traffic may be processed more slowly",
     "IPv6 devices may not be able to reach IPv4 devices",
     "IPv4 addresses may be assigned twice"
    ],
    "a": 0,
    "x": [
     "Correct. A side door that nobody has thought of.",
     "This would be annoying, but not dangerous.",
     "Then something doesn't work, and you notice it.",
     "IPv6 changes nothing about this."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "IPv6 was activated by default on the devices of a company. The firewall rules cover IPv4 only."
   },
   {
    "q": "Which of the following is the MOST likely cause?",
    "o": [
     "Jitter",
     "Latency",
     "Attenuation",
     "Crosstalk"
    ],
    "a": 0,
    "x": [
     "Correct. The delay is different each time. For talking, this is terrible.",
     "This is a delay too, but always the same one.",
     "The signal gets weaker on a long cable.",
     "Here one wire hears its neighbour."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "During internet telephone calls, words arrive with irregular delays. The quality is poor."
   },
   {
    "q": "Which of the following is the MOST likely location of the business rules?",
    "o": [
     "In the client program or in the database",
     "In a separate application server",
     "In the web server in front of the database",
     "In the router between client and server"
    ],
    "a": 0,
    "x": [
     "Correct. There's no third place. This is why three parts are often better.",
     "This would be the third part. There is none here.",
     "This would be a third part as well.",
     "It only passes messages on. It knows no rules of the business."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A two-tier client-server application consists of a client program and a database server only."
   }
  ],
  "deep": [
   [
    "Layers, devices and attacks",
    [
     "|Layer|Devices and protocols|Typical problem\n|7 Application|Web, email, proxy|Injection, phishing\n|6 Presentation|Encryption, formats|Weak encryption\n|5 Session|Opening and closing, circuit-level firewall|Session theft\n|4 Transport|TCP, UDP|Floods of half-open connections\n|3 Network|Routers, IP, IPsec|False addresses\n|2 Data link|Switches, MAC, VLAN|Changed address tables\n|1 Physical|Cables, hubs|Cut or tapped line"
    ]
   ],
   [
    "TCP/IP compared with OSI",
    [
     "|TCP/IP layer|Covers OSI\n|Application|5, 6, 7\n|Transport|4\n|Internet|3\n|Network access|1, 2"
    ]
   ],
   [
    "IPv4 and IPv6",
    [
     "IPv4 addresses are running out. IPv6 gives far more, and IPsec was part of its design. Watch for IPv6 switched on but forgotten: rules may cover only IPv4, which leaves a side door."
    ]
   ],
   [
    "Performance words",
    [
     "**Bandwidth**: how much can pass. **Latency**: how long it takes. **Throughput**: what really passes. **Jitter**: uneven delay, bad for voice."
    ]
   ]
  ],
  "case": {
   "title": "Half a firewall",
   "text": [
    "A firewall has 200 careful rules for IPv4. A tester enters by IPv6 in ten minutes."
   ],
   "tasks": [
    "How is that possible?",
    "What do you recommend?"
   ],
   "answer": [
    "IPv6 was on by default and had no rules.",
    "Turn it off if it is not needed or write equal rules, scan both, and add this to the build standard."
   ]
  }
 },
 {
  "id": "d4o",
  "d": "d4",
  "n": "4.15",
  "title": "Hardware, operating systems and the help desk",
  "why": "These are the daily reports and reviews that keep systems healthy. You learn what each report tells you.",
  "story": "'Everything is green,' says the operations manager. Adam points at a chart: utilisation has been 97% for a month. 'Green today,' he says, 'and red by Friday.'",
  "body": [
   [
    "Computers, big to small",
    [
     "- **Supercomputer**: huge calculations.\n- **Mainframe**: millions of transactions, for banks and airlines.\n- **Server**: serves many users.\n- **Workstation, laptop, tablet, phone**: for one person.\nOther terms: **multitasking** runs several programs at once, **multiprocessing** uses several processors, **multithreading** splits one program into parts."
    ]
   ],
   [
    "Reports worth reading",
    [
     "- **Availability report**: when was it up?\n- **Hardware error report**: what failed, and how often?\n- **Utilisation report**: how busy is it? Above about 85 to 95% for long periods calls for action.\n- **Asset report**: what do we own?"
    ]
   ],
   [
    "Maintenance",
    [
     "Follow the vendor's schedule, use approved engineers, watch them on site, remove sensitive data before a device leaves and compare cost with plan."
    ]
   ],
   [
    "Auditing an operating system",
    [
     "- Is it a supported version, and patched?\n- Were the settings chosen for security, or left at default?\n- Who can change system files, and is it logged?\n- Were changes tested, with a way back?\n**Parameters** decide how the system behaves, including what it logs. One wrong setting can switch off a control quietly."
    ]
   ],
   [
    "Software you own, and code you wrote",
    [
     "**Licence types**: per user, per device, per site, shared (**concurrent**), subscription and free. Check with regular scans and one central list. **Source code** belongs in a controlled library: who took it, what changed, who approved."
    ]
   ],
   [
    "The help desk",
    [
     "It records problems, solves simple ones, passes hard ones on (**escalation**) and tells users what is happening. Good signs: every call logged, clear times for escalation, identity checked before a password reset, trends reported."
    ]
   ]
  ],
  "terms": [
   [
    "Mainframe",
    "A large computer for very many transactions."
   ],
   [
    "Utilisation report",
    "A report of how busy a system is."
   ],
   [
    "Hardware error report",
    "A report of equipment failures."
   ],
   [
    "Multiprocessing",
    "Using several processors at the same time."
   ],
   [
    "System parameters",
    "Settings that decide how an operating system behaves."
   ],
   [
    "Concurrent licence",
    "A licence for a number of people using software at the same time."
   ],
   [
    "Escalation",
    "Passing a problem to someone with more skill or authority."
   ],
   [
    "Preventive maintenance",
    "Planned work that stops equipment from failing."
   ]
  ],
  "tests": [
   "Take three failed jobs and follow what was done.",
   "Compare the running version of one program with its approved source."
  ],
  "traps": [
   "High utilisation for a long time means plan more capacity. Very low utilisation means money is wasted.",
   "Default settings are made for easy installation, not for security."
  ],
  "recap": [
   "How often did it fail?::hardware error report",
   "How busy is it?::utilisation report",
   "Too hard for first line::escalate"
  ],
  "order": [
   [
    "Order what happens to a help desk call",
    [
     "Log the call",
     "Check who is calling",
     "Try to solve it",
     "Escalate if needed",
     "Confirm with the user and close",
     "Record the pattern for problem management"
    ],
    "Logging first means that nothing is lost."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following should the IS auditor recommend FIRST?",
    "o": [
     "A review of current capacity and expected demand",
     "The immediate purchase of a more powerful server",
     "The transfer of all batch jobs to the night",
     "An increase of the alarm threshold to 98%"
    ],
    "a": 0,
    "x": [
     "Correct. Perhaps it needs a second server, perhaps some work can go to another one. First look, then buy.",
     "Perhaps one old program eats up half of it.",
     "This may help. But first you must know what fills the server.",
     "Then it only rings later. The server is just as full."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A server has been operating at 96% of its capacity for six weeks."
   },
   {
    "q": "Which of the following reports is MOST useful?",
    "o": [
     "Hardware error report",
     "Utilisation report",
     "Availability report",
     "Asset management report"
    ],
    "a": 0,
    "x": [
     "Correct. First one error a week, then one a day. That's a warning.",
     "It shows how much the device has to do.",
     "It shows how long it was down. Then it's too late.",
     "It shows how old it is and what it cost."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management wants an early warning when a storage device is likely to fail."
   },
   {
    "q": "Which of the following should have been ensured FIRST?",
    "o": [
     "The data on the disk was encrypted or erased",
     "The visit of the technician was recorded",
     "The technician signed a receipt for the disk",
     "The disk was still covered by the warranty"
    ],
    "a": 0,
    "x": [
     "Correct. Otherwise it leaves the building with him.",
     "You know who was there. The data is still gone.",
     "Good, but he can still read what is on it.",
     "This is about the price of the repair."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A technician from an external company removes a defective disk for repair. The disk contains customer data."
   },
   {
    "q": "What should worry him MOST?",
    "o": [
     "Nobody can see any more who has done what",
     "Nobody has written down why a setting was chosen",
     "Nobody may choose a password of fewer than 14 letters",
     "Nobody is told when the computer looks for updates"
    ],
    "a": 0,
    "x": [
     "Correct. Somebody has switched off the records. Now there are no traces.",
     "It should be written down. But the settings themselves may be good.",
     "This is a good setting.",
     "Not nice. But this is hardly a danger."
    ],
    "n": 1,
    "s": "An auditor looks at the settings of an operating system."
   },
   {
    "q": "Which of the following licence models is MOST economical?",
    "o": [
     "Concurrent licences",
     "Licences per user",
     "Licences per device",
     "Site licence"
    ],
    "a": 0,
    "x": [
     "Correct. You pay for 60 at the same time, no matter which 60.",
     "You pay for all 200.",
     "You pay for each computer on which it could run.",
     "You pay for the whole company. This is worth it only if nearly all use it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has 200 employees. No more than 60 of them use a certain program at the same time."
   },
   {
    "q": "What matters MOST here?",
    "o": [
     "That it's checked whether it is really him",
     "That he gets it as quickly as possible",
     "That the new password is easy to remember",
     "That it's written down how long the call took"
    ],
    "a": 0,
    "x": [
     "Correct. A stranger can use a nice voice too.",
     "Quickly is good. But to the right person.",
     "It should be changed straight away in any case.",
     "This is good for the numbers. It doesn't stop any thief."
    ],
    "n": 1,
    "s": "Somebody calls the help desk and wants a new password."
   },
   {
    "q": "Which of the following should concern the IS auditor MOST?",
    "o": [
     "Data could be changed without being detected",
     "Jobs could be restarted in the wrong order",
     "Failures could be missing from the shift report",
     "Processing could be delayed by too many tasks"
    ],
    "a": 0,
    "x": [
     "Correct. A number changed in the file, started again, done.",
     "This is a mistake that you mostly notice.",
     "You have to look at this too. But first the wrong numbers.",
     "Then it takes longer. Nothing is wrong."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An operator can restart failed batch jobs and can also change the input files of these jobs."
   },
   {
    "q": "Which of the following is the MOST appropriate basis?",
    "o": [
     "Manufacturer's recommendations, at times of low use",
     "Number of failures that occurred last year",
     "Available budget at the end of each quarter",
     "Expiry of the warranty period of each device"
    ],
    "a": 0,
    "x": [
     "Correct. At night or on Sunday, and as often as the maker says.",
     "Then you wait until something breaks.",
     "A machine doesn't look at the money.",
     "You also have to look after them before that."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A company defines a schedule for the preventive maintenance of its hardware."
   },
   {
    "q": "Which of the following provides the BEST basis for this decision?",
    "o": [
     "Trend of its utilisation over the past months",
     "Peak utilisation measured during the current day",
     "Number of hardware errors in the past year",
     "Capacity of comparable servers in other companies"
    ],
    "a": 0,
    "x": [
     "Correct. If the line goes up steadily, you can see when it will touch the ceiling.",
     "One day can be an exception.",
     "This shows whether it will break, not whether it's large enough.",
     "They have other work to do."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Management wants to know whether a server will have sufficient capacity next year."
   },
   {
    "q": "Which of the following is the MOST important point to report?",
    "o": [
     "The legal and financial risk of unlicensed use",
     "The poor quality of the software inventory",
     "The security risk of outdated program versions",
     "The unnecessary use of storage on 30 computers"
    ],
    "a": 0,
    "x": [
     "Correct. The maker can ask for money and go to court.",
     "This may be the reason. What can happen now counts more.",
     "Nobody has said that they are old.",
     "This costs nearly nothing."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "An IS auditor finds a program on 120 computers. The company has purchased 90 licences."
   },
   {
    "q": "How do you find programs BEST that nobody has allowed?",
    "o": [
     "A tool compares each computer with a list",
     "Each employee writes down what he has installed",
     "Somebody looks through the orders and bills for programs",
     "Each department names a person who reports it"
    ],
    "a": 0,
    "x": [
     "Correct. It never gets tired, and it does it every week.",
     "Whoever has something to hide doesn't write it down.",
     "There you only see what is open just now.",
     "He'd have to tell on his colleagues."
    ],
    "n": 1
   },
   {
    "q": "What should the help desk do?",
    "o": [
     "Pass it on to those who look for the reason",
     "Go on helping quickly each time",
     "Put the printer cases at the top of the list from now on",
     "Close the 40 cases and open one new one"
    ],
    "a": 0,
    "x": [
     "Correct. This is called problem management.",
     "Kind. But next month it's 50 times.",
     "Then they are solved more quickly. But the reason is still there.",
     "Then there's one case. And still nobody has looked for the reason."
    ],
    "n": 1,
    "s": "The same trouble with a printer comes 40 times in a month."
   },
   {
    "q": "Which of the following settings should be reviewed FIRST?",
    "o": [
     "Logging of important actions by user",
     "Minimum length of passwords",
     "Automatic locking of inactive sessions",
     "Automatic installation of updates"
    ],
    "a": 0,
    "x": [
     "Correct. Without a name, nobody did it.",
     "This keeps strangers out. It doesn't show who did what.",
     "This helps against somebody who sits down at another's desk.",
     "This closes holes. It leaves no trace of people."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor reviews an operating system in order to determine whether actions can be traced to individuals."
   },
   {
    "q": "Why not?",
    "o": [
     "They could change it and run it themselves",
     "They could delete the text by mistake",
     "They could read it and learn how it works",
     "They could take too long to run the programs"
    ],
    "a": 0,
    "x": [
     "Correct. Then nobody would notice. Building and running belong apart.",
     "For this there are backups.",
     "Knowing how it works isn't yet the danger.",
     "This has nothing to do with the text."
    ],
    "n": 1,
    "s": "The people who run the programs shouldn't get at the text of the programs (source code)."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "Reports may show problems as solved although they are not",
     "Tickets may be closed later than the agreed time",
     "Users may be contacted more often than necessary",
     "Employees of the help desk may have too little work"
    ],
    "a": 0,
    "x": [
     "Correct. The board sees beautiful numbers and believes them.",
     "The other way round: they are closed too early.",
     "Here nobody asks them at all.",
     "They will get more when the users call again."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A help desk closes tickets without confirming with the user that the problem has been solved."
   }
  ],
  "deep": [
   [
    "Reading the reports",
    [
     "|Sign|Possible meaning|Next step\n|Utilisation always above 90%|Too small|Plan capacity\n|Utilisation always below 20%|Too big, or wrong job|Combine or move work\n|Short outages each night|Clash with backups or jobs|Check the schedule\n|Rising disk errors|Failure is coming|Replace early\n|Many restarts|Hidden problem|Start problem management"
    ]
   ],
   [
    "Computer operations: what must be under control",
    [
     "Job instructions, shift logs, handover between shifts, error handling, separate duties, limited access to the room, output given only to the right people, and rerun steps. In a **lights-out** room nobody is present, so ask: who gets the alarm, how, and what if that person is asleep?"
    ]
   ],
   [
    "Software licences and risk",
    [
     "More copies than licences: legal claims. Fewer copies than licences: wasted money. Unknown copies: weaknesses. Open source is free of cost, not free of duties: check licence terms and patch it."
    ]
   ],
   [
    "Program libraries",
    [
     "Keep **source** and **executable** in step. Test: compare their dates and versions, or build again and compare. If the running program does not match the approved source, nobody knows what it does."
    ]
   ]
  ],
  "case": {
   "title": "Silent night",
   "text": [
    "At 2 a.m. a backup fails in a room without staff. The alert goes to a colleague who left in May. It is found in August."
   ],
   "tasks": [
    "Which controls failed?",
    "What do you recommend?"
   ],
   "answer": [
    "Alert contacts were not updated, nobody checked daily results, and leavers were not removed from duties.",
    "Send alerts to a role, not a person, add a second contact, check results each morning, and review contacts each quarter."
   ]
  }
 },
 {
  "id": "d4p",
  "d": "d4",
  "n": "4.16",
  "title": "Continuity teams, offsite storage and bad news",
  "why": "A plan is people, places and boxes, not a document. This floor covers the practical parts.",
  "story": "The alarm is a test, but nobody knows it yet. The tapes arrive in 40 minutes. The key to the case is in the locked office. Daniel smiles sadly: 'Write that down.'",
  "body": [
   [
    "Kinds of trouble",
    [
     "Natural events, power loss, cyber attack, supplier failure, people unavailable (**pandemic**), and damage to **reputation**. In a pandemic buildings are fine but people are missing, so plan for remote work, cross-training and longer periods."
    ]
   ],
   [
    "Speaking when it goes wrong",
    [
     "One trained spokesperson, prepared messages, facts only. Staff send all questions to that person. Silence and contradictions do more damage than the event."
    ]
   ],
   [
    "The teams",
    [
     "- **Incident response**: first look, contains the problem.\n- **Emergency action**: evacuation and safety of people.\n- **Damage assessment**: how bad is it, and how long will it take?\n- **Emergency management**: decides and coordinates.\n- **Offsite storage, software, network, hardware**: rebuild.\n- **Relocation** and **salvage**: move back, save what can be saved."
    ]
   ],
   [
    "What the plan must hold",
    [
     "When to activate, who decides, call tree, roles, step-by-step recovery, supplies, forms, contacts of suppliers, insurance and maps. Kept off site, on paper and digitally, in the current version."
    ]
   ],
   [
    "Offsite library",
    [
     "- as secure as the main site, but **not marked** as a storage place\n- fire, water and climate protection\n- far enough away, near enough to reach\n- a record of every item, with dates and labels\n- sealed, encrypted transport\n- regular checks against the record\nKeep there: data, programs, documents, forms, the plan and the keys, stored separately."
    ]
   ],
   [
    "Testing in four steps",
    [
     "**Pretest** sets the stage, the **test** does the real work, the **post-test** cleans up and returns items, and the **review** measures time, amount, count and accuracy. Update the plan after each test and each big change."
    ]
   ],
   [
    "New equipment in a hurry",
    [
     "Options: vendor agreements, off-the-shelf, or stored spares. Special equipment takes longest, so solve that first."
    ]
   ]
  ],
  "terms": [
   [
    "Pandemic planning",
    "Preparing for many people being unavailable for a long time."
   ],
   [
    "Damage assessment team",
    "People who judge how bad a disaster is and how long recovery will take."
   ],
   [
    "Salvage team",
    "People who save what they can from the damaged site."
   ],
   [
    "Call tree",
    "A list showing who calls whom in an emergency."
   ],
   [
    "Offsite library",
    "A secure place away from the main site for backups and documents."
   ],
   [
    "Activation criteria",
    "Conditions that decide when the plan starts."
   ],
   [
    "Pretest",
    "The steps that prepare for a continuity test."
   ],
   [
    "Spokesperson",
    "The one trained person who speaks for the organisation in a crisis."
   ]
  ],
  "tests": [
   "Pick five items from the offsite list and ask to see them.",
   "Ask a new employee where the assembly point is."
  ],
  "traps": [
   "An offsite store should be as secure as the main site and should carry no sign.",
   "In a pandemic the systems work and the people are missing."
  ],
  "recap": [
   "Judges how bad it is::damage assessment team",
   "Speaks to the media::one trained spokesperson",
   "Offsite building::no sign that shows its purpose"
  ],
  "order": [
   [
    "Order the first hours of a disaster",
    [
     "Get people to safety",
     "Assess the damage",
     "Decide whether to activate the plan",
     "Call the teams",
     "Recover the critical services",
     "Return to the normal site"
    ],
    "People first, then facts, then decisions."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the GREATEST weakness?",
    "o": [
     "Access control is weaker than at the main site",
     "The facility is one hour's drive from the main site",
     "The inventory is checked only once every six months",
     "Paper documents are stored in the same room"
    ],
    "a": 0,
    "x": [
     "Correct. On the tapes there's the same data. So they need the same protection.",
     "This is a good distance: far enough, but you can still get there.",
     "More often would be better. An open door is worse.",
     "Unusual, but no harm as long as both are safe."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor visits the off-site storage facility for a company's backup tapes."
   },
   {
    "q": "Which of the following teams is MOST appropriate to provide it?",
    "o": [
     "Damage assessment team",
     "Emergency action team",
     "Salvage team",
     "Relocation team"
    ],
    "a": 0,
    "x": [
     "Correct. First look, then guess, then report it.",
     "It gets the people out and puts out small fires.",
     "It saves what is left, when the building is safe again.",
     "It brings everything back into the old or a new building."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "After an earthquake, management needs an estimate of how long the recovery will take."
   },
   {
    "q": "Which of the following is the MOST appropriate response?",
    "o": [
     "Refer the journalist to the official spokesperson",
     "Explain the technical situation as accurately as possible",
     "Confirm the outage without giving any details",
     "State that operations are not affected"
    ],
    "a": 0,
    "x": [
     "Correct. One voice, one story.",
     "He may be right, and still say too much.",
     "Even this is for the speaker to say.",
     "This is a lie, and it will be in the newspaper."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "During a serious outage, a journalist calls a network engineer and asks for information."
   },
   {
    "q": "Which of the following is the MOST significant difference?",
    "o": [
     "Many employees may be absent for a long period",
     "Systems must be restored at an alternative location",
     "Data must be recovered from off-site backups",
     "Customers must be informed about the disruption"
    ],
    "a": 0,
    "x": [
     "Correct. The building is fine. You need other people who can do it, and work from home.",
     "This is the plan for the fire. Here the computers are running.",
     "No data is lost when people are ill.",
     "You do this in every emergency."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has a plan for fire and flood. It now develops a plan for a pandemic."
   },
   {
    "q": "Which of the following is the PRIMARY purpose of this test?",
    "o": [
     "To verify that the items needed for recovery are present",
     "To verify that the facility has sufficient space",
     "To verify that access to the facility is restricted",
     "To verify that old items are disposed of in time"
    ],
    "a": 0,
    "x": [
     "Correct. In an emergency, a list alone is no use.",
     "This is a question for the landlord.",
     "For this she looks at the doors and who has a key.",
     "A useful side effect, but not the reason."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "An IS auditor compares the inventory of an off-site storage facility with the items on the shelves."
   },
   {
    "q": "Which of the following is the MOST important next step?",
    "o": [
     "Evaluate the results and update the plan",
     "Report the completion of the test to the board",
     "Repeat the test under the same conditions",
     "Define the date of the next annual test"
    ],
    "a": 0,
    "x": [
     "Correct. You talk about the mistakes while everybody still remembers them.",
     "\"Done\" alone doesn't make the plan any better.",
     "The same mistakes would come again.",
     "This can wait a week. The mistakes can't."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has completed a test of its continuity plan."
   },
   {
    "q": "Who may say: \"This is an emergency now, we start the plan\"?",
    "o": [
     "The person whose name is in the plan, or his deputy",
     "The person who notices the trouble first of all",
     "The person who has worked there the longest",
     "The person who looks after the computers"
    ],
    "a": 0,
    "x": [
     "Correct. It was fixed beforehand. So nobody has to argue.",
     "He reports it. Somebody else decides.",
     "Experience is good. But it must be in the plan.",
     "Only if his name is in the plan."
    ],
    "n": 1
   },
   {
    "q": "Which of the following is the MOST important criterion?",
    "o": [
     "Not exposed to the same disaster, but reachable in time",
     "Within walking distance of the main data centre",
     "As far away as possible, preferably on another continent",
     "Connected to the same power supply as the main site"
    ],
    "a": 0,
    "x": [
     "Correct. So far that the same flood doesn't reach it, so near that you can still fetch something.",
     "Then the same fire or flood gets both.",
     "Then you wait for days until the tapes are there.",
     "If the power fails, it fails in both."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company selects a location for the off-site storage of its backups."
   },
   {
    "q": "What should lie there too?",
    "o": [
     "The newest plan for emergencies",
     "The contracts of all the employees",
     "The list of what all the devices cost",
     "A spare key for the main building"
    ],
    "a": 0,
    "x": [
     "Correct. If the building burns, you need it at once.",
     "You can fetch these later.",
     "This helps with the insurance. But not in the first hour.",
     "Perhaps the building isn't standing any more."
    ],
    "n": 1,
    "s": "The backups are in a store outside."
   },
   {
    "q": "Which of the following is the MOST likely conclusion?",
    "o": [
     "The plan is not kept up to date",
     "The plan was not approved by management",
     "The employees have not been trained in the plan",
     "The number of persons in the call tree is too large"
    ],
    "a": 0,
    "x": [
     "Correct. If even the numbers are wrong, other things will be old too.",
     "The wrong numbers say nothing about this.",
     "Perhaps. But here the numbers are wrong, not the people.",
     "With fewer people, the numbers would be just as old."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A call tree is tested. Thirty percent of the telephone numbers are incorrect."
   },
   {
    "q": "Which of the following should be done FIRST?",
    "o": [
     "Evacuate the technicians from the basement",
     "Shut down the servers in an orderly manner",
     "Transfer the processing to the recovery site",
     "Move the backup tapes to a dry location"
    ],
    "a": 0,
    "x": [
     "Correct. Always people first. In the exam too.",
     "Only when nobody is in danger.",
     "This is the next step for the business. People come before it.",
     "Data can be replaced. People can't."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Water is entering the basement in which the servers are located. Several technicians are working there."
   },
   {
    "q": "What should the auditor recommend?",
    "o": [
     "A copy in a sealed envelope for his deputy",
     "A copy with the firm that looks after the computers",
     "A copy in the drawer of the man himself",
     "A copy in the email of the head of IT"
    ],
    "a": 0,
    "x": [
     "Correct. Whoever opens it signs for it. So you can see it.",
     "Then people outside the company have the most important passwords.",
     "If he isn't there, nobody knows about it.",
     "In an emergency, the email isn't working."
    ],
    "n": 1,
    "s": "Only one man knows the passwords for an emergency."
   },
   {
    "q": "When does a plan for emergencies have to be changed?",
    "o": [
     "After each large change, and after each test",
     "After some years, when there's time for it",
     "After an emergency, when everything is over",
     "After the auditor has found a mistake in it"
    ],
    "a": 0,
    "x": [
     "Correct. Whatever has changed in reality has to change in the plan as well.",
     "By then half of it no longer fits.",
     "Too late for this one.",
     "Then too. But don't wait for him."
    ],
    "n": 1
   },
   {
    "q": "Which of the following BEST describes the task of the salvage team?",
    "o": [
     "To examine and repair what is left at the damaged site",
     "To bring employees out of the building safely",
     "To restore the systems at the recovery site",
     "To estimate the damage and the recovery time"
    ],
    "a": 0,
    "x": [
     "Correct. It works in the damaged building when it's safe again.",
     "This is done by the emergency action team.",
     "This is done by the recovery team.",
     "This is done by the damage assessment team."
    ],
    "e": 1,
    "h": 1,
    "r": 1,
    "n": 1,
    "s": "A disaster recovery plan assigns tasks to several teams, including a salvage team."
   },
   {
    "q": "Which of the following is the GREATEST risk?",
    "o": [
     "The site may be occupied during a regional disaster",
     "The site may contain data left behind by other companies",
     "The site may be more expensive than one's own",
     "The site may have equipment of a different manufacturer"
    ],
    "a": 0,
    "x": [
     "Correct. All of them call at once. Then one gets the room, and 29 don't.",
     "This has to be settled too. But first you must get the room.",
     "The other way round: sharing makes it cheaper.",
     "You notice this in the test and can plan for it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A supplier has sold the same recovery site to 30 companies. In an emergency it is allocated in the order of the calls."
   }
  ],
  "deep": [
   [
    "Tests compared",
    [
     "|Test|What happens|Risk|Proof\n|Checklist|People review their part|None|Low\n|Walk-through|Team talks it through|None|Low\n|Simulation|Act out a scenario|Low|Medium\n|Parallel|Recovery systems run beside production|Low|High\n|Full interruption|Production is stopped|High|Highest",
     "Move up step by step. Never start with the last one."
    ]
   ],
   [
    "Rating a disruption",
    [
     "|Level|Example|Action\n|Negligible|Short, no damage|Log it\n|Minor|Little effect|Fix locally\n|Major|Hurts one process or customers|Inform management\n|Crisis|Threatens the organisation|Activate the plan",
     "Judge again as time passes. A minor event can become a crisis on day two."
    ]
   ],
   [
    "Auditing a continuity plan",
    [
     "Read the latest copy. Call ten numbers from the list. Compare it with the BIA. Visit the offsite store. Read the contract of the alternate site: how fast, how long, who else has priority, may we test? Look at the last test: were problems fixed? Ask staff what they would do. Check who may declare a disaster, and who replaces that person."
    ]
   ],
   [
    "Alternate site contract",
    [
     "Configuration, how it is reached, how long you may stay, how many customers share it, preference rules, security, insurance, right to audit, testing time and technical support."
    ]
   ]
  ],
  "case": {
   "title": "The shared site",
   "text": [
    "A company pays for a hot site. After a storm, the provider says six customers are already there."
   ],
   "tasks": [
    "What was missed in the contract?",
    "What do you recommend?"
   ],
   "answer": [
    "Limits on how many customers in the same area share it, and rules about priority.",
    "Ask for a maximum number of subscribers per region, a priority rule, a second location, and test rights. Check this before renewal."
   ]
  }
 },
 {
  "id": "d4q",
  "d": "d4",
  "n": "4.17",
  "title": "The leftovers that decide marks: recovery tests, manual work and telling people",
  "why": "These topics are often read once and then forgotten: three test levels, working by hand, telling people, and unusual ways that computers share files.",
  "story": "The booking system is down. The hotel manager looks at Adam. 'How do we check in guests?' There is a folder called Manual Procedure. It is from nine years ago, and the paper forms ran out in the first year.",
  "body": [
   [
    "Three levels of recovery test",
    [
     "- **Paper test**: the key people read the plan together and talk through who does what.\n- **Preparedness test**: a small real version. You use real resources for one part, such as restoring one system. It is cheaper than a full test, and it is repeated on different parts until all are covered.\n- **Full operational test**: one step away from a real disaster. Normal work may stop. Do it only after the first two have gone well.\nTests should run when they disturb the business least, and always involve the people who would do the real work."
    ]
   ],
   [
    "Working by hand",
    [
     "A **manual procedure** keeps the most important work alive while systems are down. It needs printed forms, clear limits (what can we safely do by hand?), trained staff, and a plan for **entering the backlog** afterwards without missing or doubling anything."
    ]
   ],
   [
    "Telling people",
    [
     "A **crisis communication plan** says who speaks, to whom, how fast and through which channel. It covers staff, customers, suppliers, regulators and the press. It holds ready-made messages and a channel that does not depend on the broken system. One voice prevents rumours."
    ]
   ],
   [
    "Insurance that rebuilds data",
    [
     "**Media reconstruction** cover pays to re-create lost data and software. **Business interruption** cover pays for lost profit. **Extra expense** cover pays for the added cost of keeping going. None of them brings the data back."
    ]
   ],
   [
    "Computers that share without a boss",
    [
     "In **peer-to-peer** networks each computer both gives and takes. There is no central server, so there is no central control. Files may carry malware, break copyright or leak data. **Instant messaging** has the same problem: business decisions and files move outside email controls and records. Policy, blocking at the firewall and an approved tool are the usual answers."
    ]
   ],
   [
    "Batch jobs at night",
    [
     "A **job schedule** runs work in the right order. Check who can change it, whether one job waits for the one before, who reads the failure messages, and whether an override is recorded."
    ]
   ]
  ],
  "terms": [
   [
    "Paper test",
    "A walk through the recovery plan on paper with the key people."
   ],
   [
    "Preparedness test",
    "A small real test of one part of the plan, using real resources."
   ],
   [
    "Full operational test",
    "A test that is one step away from a real service disruption."
   ],
   [
    "Manual procedure",
    "A way to keep important work going by hand while systems are down."
   ],
   [
    "Crisis communication plan",
    "A plan for who speaks to whom, and how, when something goes wrong."
   ],
   [
    "Media reconstruction cover",
    "Insurance that pays the cost of re-creating lost data and software."
   ],
   [
    "Peer-to-peer network",
    "A network where computers share directly with each other, without a central server."
   ],
   [
    "Instant messaging",
    "Short messages sent in real time, often outside email controls."
   ],
   [
    "Backlog entry",
    "Putting transactions recorded by hand into the system after it returns."
   ],
   [
    "Dependency",
    "A rule that one job must finish before another may start."
   ]
  ],
  "tests": [
   "Ask to see the forms used for manual work, and who last practised.",
   "Compare actual recovery times in the last test with the targets.",
   "Check that the contact list works when email and phones are down."
  ],
  "traps": [
   "Preparedness test means one part, for real. It does not mean only talking.",
   "Working by hand is not finished when the system returns. The backlog must be entered and checked."
  ],
  "recap": [
   "Talk it through::paper test",
   "One part, for real::preparedness test",
   "Everything, for real::full operational test",
   "One voice in a crisis::named spokesperson"
  ],
  "order": [
   [
    "Put the recovery tests in order, from least to most disruptive",
    [
     "Paper test with the key people",
     "Preparedness test on one system",
     "Preparedness tests on the remaining parts",
     "Full operational test"
    ],
    "Each level finds problems that would be expensive to find at the next one."
   ]
  ],
  "qs": [
   {
    "q": "Which of the following tests should be performed FIRST?",
    "o": [
     "Paper test",
     "Preparedness test",
     "Full operational test",
     "Unannounced shutdown of one system"
    ],
    "a": 0,
    "x": [
     "Correct. All sit down together and go through it on paper. It costs an afternoon and finds the worst gaps.",
     "Here one part is really tried out. This comes second.",
     "Here everything is really switched over. This comes last, when the rest works.",
     "Without the first two steps, this is a gamble."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A company has completed its first disaster recovery plan. The plan has never been tested."
   },
   {
    "q": "What matters MOST now?",
    "o": [
     "Compare the sum on paper with the sum in the till",
     "Type in the largest sales first",
     "Lock up the slips as soon as they're typed in",
     "Repair the till so that it won't happen again"
    ],
    "a": 0,
    "x": [
     "Correct. If both are the same, nothing is missing and nothing is in twice.",
     "The order doesn't matter. All of them have to go in.",
     "You should keep them, yes. But first somebody has to compare the sums.",
     "Important too. But that's a second task."
    ],
    "n": 1,
    "s": "The till was down. The shop wrote 600 sales on paper. Now the till is running again, and everything is being typed in."
   },
   {
    "q": "What's wrong with this?",
    "o": [
     "Perhaps the email is broken just then",
     "Perhaps not everybody reads long emails",
     "Perhaps some people see the email too late",
     "Perhaps the email falls into the wrong hands"
    ],
    "a": 0,
    "x": [
     "Correct. You need a way that doesn't hang on the broken thing. For example the phone.",
     "You can write them short.",
     "This happens too. But it's worse if it doesn't even go out.",
     "This can happen with any email. Here it's about whether it goes out at all."
    ],
    "n": 1,
    "s": "The plan says: \"In a crisis, we'll tell everybody by company email.\""
   },
   {
    "q": "Which of the following terms BEST describes this kind of test?",
    "o": [
     "Preparedness test",
     "Paper test",
     "Full operational test",
     "Structured walk-through"
    ],
    "a": 0,
    "x": [
     "Correct. One part is really tried out. Next time, another part.",
     "Here you only talk about it. Nothing is brought back.",
     "Here everything is really switched off and moved over.",
     "Here the teams go through the plan in a meeting."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "Every quarter, a company restores one of its systems at the recovery site, using real equipment."
   },
   {
    "q": "What is the GREATEST danger?",
    "o": [
     "Secret files get outside and nobody notices it",
     "Large files make the network slow for everybody",
     "Large files take a long time to arrive",
     "Old files lie on several computers at once"
    ],
    "a": 0,
    "x": [
     "Correct. There's nobody in the middle who watches.",
     "This may be so. But it's the smaller danger.",
     "A nuisance, nothing more.",
     "Untidy. But as long as they stay in the house, it's not so bad."
    ],
    "n": 1,
    "s": "Employees swap large files with a program where one computer sends straight to the other one."
   },
   {
    "q": "Which of the following is the BEST time to train them?",
    "o": [
     "During a planned exercise before any disruption",
     "During the first hour of an actual disruption",
     "During the review that follows a disruption",
     "During the activation of the recovery site"
    ],
    "a": 0,
    "x": [
     "Correct. Then nobody is nervous, and mistakes cost nothing.",
     "Then customers are standing in the queue, and everybody is in a hurry.",
     "Then it's too late for this one.",
     "Then all have their hands full."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "In an emergency, orders are to be processed manually. New employees have never used the paper forms."
   },
   {
    "q": "Which of the following types of insurance covers this cost MOST directly?",
    "o": [
     "Media reconstruction",
     "Business interruption",
     "Extra expense",
     "Fidelity coverage"
    ],
    "a": 0,
    "x": [
     "Correct. It pays for making lost data once more.",
     "It pays for the profit that you lose while you stand still.",
     "It pays for what the emergency costs more, such as rented rooms.",
     "It pays when your own people steal."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "A server was lost without a backup. The company must pay specialists to recreate the lost data."
   },
   {
    "q": "Which of the following controls was MOST likely missing?",
    "o": [
     "A defined dependency between the two jobs",
     "A fixed starting time for each of the jobs",
     "A copy of the payment file made in advance",
     "A log of all jobs that were run in the night"
    ],
    "a": 0,
    "x": [
     "Correct. The second one must wait until the first one is finished.",
     "If the first one takes longer one night, the clock is no help.",
     "It helps to repair. It doesn't hold back the second one.",
     "It shows in the morning what went wrong at night."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "At night, one job checks the payments and another transmits them. Last night, the second job started before the first had finished."
   },
   {
    "q": "Which of the following should be done FIRST?",
    "o": [
     "Stop the test and return to normal as agreed in advance",
     "Continue the test, as this could also happen in reality",
     "Determine the cause of the failure before going further",
     "Correct the recovery plan and repeat the same step"
    ],
    "a": 0,
    "x": [
     "Correct. This way back has to be agreed on before you begin.",
     "An exercise must not turn into a real emergency.",
     "This comes afterwards, when customers are being served again.",
     "You change the plan in peace, not in the middle of it."
    ],
    "e": 1,
    "h": 1,
    "n": 1,
    "s": "During a full operational test of the recovery plan, a critical system fails unexpectedly."
   },
   {
    "q": "What should worry the auditor MOST?",
    "o": [
     "Later nobody can prove who said yes",
     "Later nobody can read the chat because it's too long",
     "Later the chat might no longer be found among all the others",
     "Later the payment might arrive one day too late"
    ],
    "a": 0,
    "x": [
     "Correct. Deleted, new phone, gone. For money you need a trace that stays.",
     "You can search for words.",
     "Possible. But above all the proof is missing.",
     "In the chat it's even faster. This is why they do it."
    ],
    "n": 1,
    "s": "A team says \"yes\" to urgent payments in a chat on the phone."
   }
  ],
  "deep": [
   [
    "Recovery tests in one view",
    [
     "|Test|Real systems?|Cost|Finds\n|Paper|No|Low|Missing steps, wrong names\n|Preparedness|Yes, one part|Medium|Backups that do not restore, missing access\n|Full operational|Yes, all|High|Timing, capacity and teamwork problems",
     "After each test, record what was tested, time taken against target, what failed, who fixes it and by when. A test with no problems at all is often a test that was too easy."
    ]
   ],
   [
    "A manual procedure that works",
    [
     "|Part|Question\n|Trigger|Who decides to start working by hand, and when?\n|Limits|What will we not do by hand, such as large payments?\n|Forms|Are they printed, numbered and stored nearby?\n|People|Who has practised this year?\n|Control|Who checks work done by hand?\n|Return|How is the backlog entered, checked and signed off?"
    ]
   ],
   [
    "Who must hear what",
    [
     "|Audience|They need|Common mistake\n|Staff|What to do now|Hearing it from the news\n|Customers|What works and when|Promising a time too early\n|Regulators|Facts within the legal deadline|Waiting for full certainty\n|Press|One clear message|Several people answering\n|Suppliers|What you need from them|Forgetting them"
    ]
   ],
   [
    "Insurance words",
    [
     "|Cover|Pays for\n|Equipment and facilities|Damaged hardware and rooms\n|Media reconstruction|Re-creating data and software\n|Extra expense|Added cost of continuing elsewhere\n|Business interruption|Lost profit\n|Valuable papers|Records that are not media\n|Errors and omissions|Claims by clients for mistakes\n|Fidelity|Dishonest acts by employees"
    ]
   ]
  ],
  "case": {
   "title": "Six hundred paper slips",
   "text": [
    "A clinic's system was down for nine hours. Staff recorded 600 visits by hand. After recovery, 571 were entered. The team reported the recovery as complete."
   ],
   "tasks": [
    "What is the main finding?",
    "What would you recommend?"
   ],
   "answer": [
    "The records are not complete. 29 visits are missing, which may affect treatment and billing.",
    "Find the missing slips by number and enter them, check that none was entered two times, and add a step to the plan: the outage is closed only when a second person confirms that paper totals match the system. Use numbered forms."
   ]
  }
 }
]);
