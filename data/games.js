DATA("games", {
 "job": {
  "name": "Whose job is it?",
  "sub": "Auditor or management? Many questions turn on this",
  "bins": [
   "Auditor",
   "Management"
  ],
  "items": [
   [
    "Accept a risk",
    1,
    "Only someone who owns the risk can accept it."
   ],
   [
    "Test whether a control works",
    0,
    "Testing and reporting is the auditor's work."
   ],
   [
    "Fix a control weakness",
    1,
    "If audit fixes it, audit cannot check it."
   ],
   [
    "Report a finding",
    0,
    "Reporting is the auditor's main tool."
   ],
   [
    "Set the risk appetite",
    1,
    "The board and senior management decide this."
   ],
   [
    "Recommend an improvement",
    0,
    "Advice is fine. Deciding is not."
   ],
   [
    "Approve a change to production",
    1,
    "This is an operating control."
   ],
   [
    "Follow up on agreed actions",
    0,
    "Audit checks that management did what it promised."
   ],
   [
    "Choose the software vendor",
    1,
    "A business decision, not an audit one."
   ],
   [
    "Evaluate the vendor selection process",
    0,
    "Audit reviews the process, not the choice."
   ],
   [
    "Write the security policy",
    1,
    "Management writes and owns policy."
   ],
   [
    "Check that the policy is followed",
    0,
    "This is compliance testing."
   ],
   [
    "Sign off user acceptance testing",
    1,
    "The business owner signs off."
   ],
   [
    "Collect and evaluate evidence",
    0,
    "Every audit opinion needs evidence."
   ],
   [
    "Classify the data",
    1,
    "The data owner in the business decides."
   ],
   [
    "Give independent assurance",
    0,
    "This is why audit exists."
   ],
   [
    "Set the RTO for payments",
    1,
    "The process owner sets it through the BIA."
   ],
   [
    "Declare a disaster",
    1,
    "A management decision made under the plan."
   ]
  ]
 },
 "type": {
  "name": "Stop it, spot it, fix it",
  "sub": "Sort each control by what it does",
  "bins": [
   "Prevents",
   "Detects",
   "Corrects"
  ],
  "items": [
   [
    "Password at login",
    0,
    "It blocks people who should not get in."
   ],
   [
    "Daily review of failed logins",
    1,
    "It finds trouble after it happens."
   ],
   [
    "Restoring from a backup",
    2,
    "The damage is done. This repairs it."
   ],
   [
    "Segregation of duties",
    0,
    "One person alone cannot complete the fraud."
   ],
   [
    "Bank reconciliation",
    1,
    "It finds errors after processing."
   ],
   [
    "Mantrap at the door",
    0,
    "It stops tailgating."
   ],
   [
    "Smoke detector",
    1,
    "It tells you there is a fire. It does not put it out."
   ],
   [
    "Input validation",
    0,
    "Bad data never gets in."
   ],
   [
    "Intrusion detection system",
    1,
    "It raises an alert. An IPS would block."
   ],
   [
    "Rolling back a failed release",
    2,
    "It returns the system to a good state."
   ],
   [
    "Encryption of a laptop",
    0,
    "It prevents disclosure if the laptop is stolen."
   ],
   [
    "CCTV recording review",
    1,
    "Reviewing footage finds what happened."
   ],
   [
    "Removing malware from a PC",
    2,
    "The infection has happened. This cleans it up."
   ],
   [
    "Firewall rule",
    0,
    "It blocks unwanted traffic."
   ],
   [
    "Hash total check",
    1,
    "It reveals lost or changed records."
   ],
   [
    "Rebuilding a hacked server",
    2,
    "This is recovery after an incident."
   ],
   [
    "Approval before payment",
    0,
    "The payment cannot go out without it."
   ],
   [
    "Exception report review",
    1,
    "It shows what already went wrong."
   ]
  ]
 },
 "evid": {
  "name": "Strong or weak evidence?",
  "sub": "Would you bet your audit opinion on it?",
  "bins": [
   "Strong",
   "Weak"
  ],
  "items": [
   [
    "Bank confirms a balance directly to you",
    0,
    "Independent and received directly."
   ],
   [
    "The manager says the review was done",
    1,
    "Inquiry alone is never enough."
   ],
   [
    "You recalculate the interest yourself",
    0,
    "Reperformance is direct evidence."
   ],
   [
    "A photocopy handed over by the auditee",
    1,
    "Copies can be altered."
   ],
   [
    "You watch the system reject a bad entry",
    0,
    "You saw it happen."
   ],
   [
    "A report whose completeness nobody checked",
    1,
    "It may be missing the records that matter."
   ],
   [
    "A log pulled by you from a protected server",
    0,
    "Direct, original and hard to tamper with."
   ],
   [
    "A screenshot emailed by the person being audited",
    1,
    "It can be edited or out of date."
   ],
   [
    "Original signed contract",
    0,
    "Original and written."
   ],
   [
    "A colleague heard the control works",
    1,
    "Hearsay is not evidence."
   ],
   [
    "System settings you inspect yourself",
    0,
    "Direct inspection."
   ],
   [
    "A policy, used as proof that people follow it",
    1,
    "It shows intent, not practice."
   ]
  ]
 },
 "test": {
  "name": "Control test or data test?",
  "sub": "Compliance testing against substantive testing",
  "bins": [
   "Control test",
   "Data test"
  ],
  "items": [
   [
    "Check that changes were approved",
    0,
    "You are asking whether the control was followed."
   ],
   [
    "Recalculate loan interest",
    1,
    "You are checking the numbers themselves."
   ],
   [
    "Check that leavers lost access on time",
    0,
    "You are testing the leaver control."
   ],
   [
    "Count the inventory and compare with records",
    1,
    "You are checking that the balance is right."
   ],
   [
    "Look for reviewer signatures on reports",
    0,
    "You are asking whether the review happened."
   ],
   [
    "Confirm customer balances by letter",
    1,
    "You are proving the amounts."
   ],
   [
    "Check password settings against the standard",
    0,
    "You are testing a control setting."
   ],
   [
    "Search for duplicate payments",
    1,
    "You are testing the transactions for errors."
   ],
   [
    "Check that access requests have owner approval",
    0,
    "Approval is the control."
   ],
   [
    "Add up invoices and compare with the ledger",
    1,
    "You are testing the total itself."
   ],
   [
    "Attribute sampling: yes or no",
    0,
    "Did the control happen? Yes or no."
   ],
   [
    "Variable sampling: how much",
    1,
    "It estimates an amount."
   ]
  ]
 },
 "rpo": {
  "name": "RTO or RPO?",
  "sub": "Time you are down, or data you lose",
  "bins": [
   "RTO",
   "RPO"
  ],
  "items": [
   [
    "The shop must sell again within 4 hours",
    0,
    "How fast it must be back is the RTO."
   ],
   [
    "We can lose at most 15 minutes of orders",
    1,
    "How much data you can lose is the RPO."
   ],
   [
    "It decides how often you copy the data",
    1,
    "An RPO of 15 minutes needs a copy at least every 15 minutes."
   ],
   [
    "It decides how ready the recovery site must be",
    0,
    "A short RTO needs a site that is ready to go."
   ],
   [
    "Look back from the disaster to the last good copy",
    1,
    "The RPO looks back."
   ],
   [
    "Look forward from the disaster to running again",
    0,
    "The RTO looks forward."
   ],
   [
    "It must be shorter than the maximum tolerable downtime",
    0,
    "You must be back before the business can no longer survive."
   ],
   [
    "Near zero needs a live mirror of the data",
    1,
    "Almost no data loss means copying all the time."
   ],
   [
    "A hot site helps most with this",
    0,
    "A ready site shortens the time you are down."
   ],
   [
    "Remote journaling helps most with this",
    1,
    "Sending transactions as they happen means less is lost."
   ],
   [
    "Staff must type in the last hour of orders again",
    1,
    "That hour of lost data is about the RPO."
   ],
   [
    "Customers wait until the website is back",
    0,
    "Waiting time is about the RTO."
   ]
  ]
 },
 "cia": {
  "name": "Which one is hit?",
  "sub": "Confidentiality, integrity or availability",
  "bins": [
   "Confidentiality",
   "Integrity",
   "Availability"
  ],
  "items": [
   [
    "A customer list is posted online",
    0,
    "People who should not see it can see it."
   ],
   [
    "A clerk changes a salary without approval",
    1,
    "The data is now wrong."
   ],
   [
    "A flood stops the data centre",
    2,
    "Nobody can use the systems."
   ],
   [
    "A stranger reads your email on the train",
    0,
    "The secret is out."
   ],
   [
    "A file arrives with one digit changed",
    1,
    "It is no longer what was sent."
   ],
   [
    "An attack floods the website with traffic",
    2,
    "Real customers cannot get in."
   ],
   [
    "A laptop without encryption is stolen",
    0,
    "The thief can read the data."
   ],
   [
    "Two people overwrite the same record",
    1,
    "One correct change is lost."
   ],
   [
    "The backup cannot be restored",
    2,
    "The data is not there when needed."
   ],
   [
    "A hacker changes a supplier's bank details",
    1,
    "The record is now false."
   ],
   [
    "Old disks are sold without wiping",
    0,
    "The buyer can read what was on them."
   ],
   [
    "The only network line is cut",
    2,
    "The service is down."
   ]
  ]
 },
 "gov": {
  "name": "Governance or management?",
  "sub": "Who steers, and who rows?",
  "bins": [
   "Governance",
   "Management"
  ],
  "items": [
   [
    "Set how much risk is acceptable",
    0,
    "Risk appetite comes from the board."
   ],
   [
    "Run the help desk",
    1,
    "This is daily work."
   ],
   [
    "Evaluate, direct and monitor",
    0,
    "The three verbs of governance."
   ],
   [
    "Plan, build and run",
    1,
    "The verbs of management."
   ],
   [
    "Check whether IT gives the value that was promised",
    0,
    "The board monitors results."
   ],
   [
    "Write the patching schedule",
    1,
    "Daily control of IT is management's work."
   ],
   [
    "Hold the chief information officer to account",
    0,
    "The board oversees management."
   ],
   [
    "Hire a database administrator",
    1,
    "Staffing is a management task."
   ],
   [
    "Ask: are we doing the right things?",
    0,
    "Direction is governance."
   ],
   [
    "Fix a failed backup job",
    1,
    "Operations belong to management."
   ],
   [
    "Make sure IT strategy follows business strategy",
    0,
    "Alignment is a governance goal."
   ],
   [
    "Report project progress each week",
    1,
    "Management reports, and the board monitors."
   ]
  ]
 },
 "doc": {
  "name": "Policy, standard or procedure?",
  "sub": "Which paper says this?",
  "bins": [
   "Policy",
   "Standard",
   "Procedure",
   "Guideline"
  ],
  "items": [
   [
    "Passwords must have at least 14 characters",
    1,
    "An exact, binding rule is a standard."
   ],
   [
    "We protect the information of our customers",
    0,
    "A statement of direction from the top is a policy."
   ],
   [
    "1. Open the ticket. 2. Check the approval.",
    2,
    "Steps are a procedure."
   ],
   [
    "We suggest a passphrase of four words",
    3,
    "Advice is a guideline."
   ],
   [
    "Approved by the board and rarely changed",
    0,
    "This describes a policy."
   ],
   [
    "The only one that is not mandatory",
    3,
    "Guidelines advise."
   ],
   [
    "Laptops must use AES-256 encryption",
    1,
    "A specific rule that supports the policy."
   ],
   [
    "How to restore a server, step by step",
    2,
    "Step by step means procedure."
   ],
   [
    "Says what management wants, not how",
    0,
    "Policy gives intent."
   ],
   [
    "Ideas for writing clear audit reports",
    3,
    "Helpful, but not binding."
   ],
   [
    "Critical patches must be installed within 14 days",
    1,
    "A measurable rule is a standard."
   ],
   [
    "The order of calls in an evacuation",
    2,
    "An ordered list of actions is a procedure."
   ]
  ]
 },
 "keys": {
  "name": "Which key?",
  "sub": "Signing and secrets use different keys",
  "bins": [
   "Sender's private",
   "Sender's public",
   "Receiver's private",
   "Receiver's public"
  ],
  "items": [
   [
    "Lock a secret message",
    3,
    "Then only the receiver can open it."
   ],
   [
    "Open a secret message",
    2,
    "Only the receiver has this key."
   ],
   [
    "Make a digital signature",
    0,
    "Only the sender could have made it."
   ],
   [
    "Check a digital signature",
    1,
    "Everyone may have this key, so everyone can check."
   ],
   [
    "Lock the session key in a digital envelope",
    3,
    "The envelope is addressed to the receiver."
   ],
   [
    "Open the digital envelope",
    2,
    "Only the receiver can open it."
   ],
   [
    "If it leaks, strangers can sign as the sender",
    0,
    "Revoke the certificate at once."
   ],
   [
    "If it leaks, strangers can read the receiver's mail",
    2,
    "This key must never leave its owner."
   ],
   [
    "It gives non-repudiation",
    0,
    "Only the sender holds it, so the sender cannot deny it."
   ],
   [
    "You find it in the sender's certificate",
    1,
    "A certificate ties a public key to a name."
   ]
  ]
 },
 "cloud": {
  "name": "You or the provider?",
  "sub": "Shared responsibility in the cloud",
  "bins": [
   "You",
   "Provider"
  ],
  "items": [
   [
    "Lock the doors of the data centre",
    1,
    "The building is always the provider's."
   ],
   [
    "Decide who may see the data",
    0,
    "Access is always yours."
   ],
   [
    "Patch the operating system in IaaS",
    0,
    "In IaaS you rent the machine and look after what runs on it."
   ],
   [
    "Patch the operating system in SaaS",
    1,
    "In SaaS the provider runs everything underneath."
   ],
   [
    "Keep a storage folder private",
    0,
    "Settings are yours. This is the most common mistake."
   ],
   [
    "Replace a broken disk",
    1,
    "Hardware is the provider's."
   ],
   [
    "Turn on a second factor for your users",
    0,
    "Your users, your logins."
   ],
   [
    "Patch the application in SaaS",
    1,
    "You use the application. They run it."
   ],
   [
    "Answer to the regulator for customer data",
    0,
    "Accountability never moves."
   ],
   [
    "Protect the hypervisor in a public cloud",
    1,
    "You never touch that layer."
   ],
   [
    "Classify the data before it moves",
    0,
    "Only you know what the data is worth."
   ],
   [
    "Patch the program you installed in IaaS",
    0,
    "You installed it, so you look after it."
   ]
  ]
 },
 "site": {
  "name": "Hot, warm or cold?",
  "sub": "Pick the recovery site",
  "bins": [
   "Hot",
   "Warm",
   "Cold"
  ],
  "items": [
   [
    "Systems ready, back in hours",
    0,
    "Hot means ready."
   ],
   [
    "Space, power and cooling only",
    2,
    "Cold is an empty room."
   ],
   [
    "Some equipment, but no current data",
    1,
    "Warm is half ready."
   ],
   [
    "The most expensive of the three",
    0,
    "Being ready costs money."
   ],
   [
    "The cheapest of the three",
    2,
    "An empty room costs little."
   ],
   [
    "Back in weeks",
    2,
    "You must bring everything."
   ],
   [
    "Back in a day or a few days",
    1,
    "You load the data and finish the set-up."
   ],
   [
    "A payment system with an RTO of 2 hours",
    0,
    "Only a hot site is quick enough here."
   ],
   [
    "An archive that nobody needs this month",
    2,
    "A slow recovery is acceptable."
   ],
   [
    "Servers and network are there. You bring the data",
    1,
    "That is a warm site."
   ]
  ]
 },
 "itil": {
  "name": "Incident, problem or change?",
  "sub": "Three processes that are easy to mix up",
  "bins": [
   "Incident",
   "Problem",
   "Change"
  ],
  "items": [
   [
    "Email is down. Get it back",
    0,
    "Restore the service fast."
   ],
   [
    "Find out why email fails every Monday",
    1,
    "Looking for the root cause."
   ],
   [
    "Install the approved fix",
    2,
    "Altering a live system is a change."
   ],
   [
    "Restart the server so people can work",
    0,
    "A quick way back to service."
   ],
   [
    "Look for one cause behind six crashes",
    1,
    "Many incidents, one problem."
   ],
   [
    "Record a known error and its workaround",
    1,
    "Known errors come from problem management."
   ],
   [
    "Move a tested release into production",
    2,
    "It needs approval and a way back."
   ],
   [
    "A manager cannot print before a meeting",
    0,
    "One user, one interruption."
   ],
   [
    "Ask for approval, test, plan a way back",
    2,
    "The steps of change control."
   ],
   [
    "Success means: back quickly",
    0,
    "Speed of restoring is the measure."
   ],
   [
    "Success means: it never happens again",
    1,
    "Removing the cause is the goal."
   ],
   [
    "Open a new port on the firewall",
    2,
    "Rule changes need change control too."
   ]
  ]
 },
 "treat": {
  "name": "What did they do with the risk?",
  "sub": "Avoid, mitigate, transfer or accept",
  "bins": [
   "Avoid",
   "Mitigate",
   "Transfer",
   "Accept"
  ],
  "items": [
   [
    "Buy cyber insurance",
    2,
    "Someone else shares the money loss."
   ],
   [
    "Stop selling where fraud is too high",
    0,
    "No activity, no risk."
   ],
   [
    "Add a second approval for large payments",
    1,
    "A control makes the risk smaller."
   ],
   [
    "The owner signs that this small risk may stay",
    3,
    "A documented decision to live with it."
   ],
   [
    "Install a firewall",
    1,
    "It lowers the likelihood."
   ],
   [
    "Cancel a project that is too dangerous",
    0,
    "The risk is gone with the project."
   ],
   [
    "The contract makes the supplier pay for damage",
    2,
    "The cost moves. The accountability does not."
   ],
   [
    "The control costs more than the loss, so do nothing and record why",
    3,
    "Accepting is a valid choice when it is a conscious one."
   ],
   [
    "Train staff to spot fake emails",
    1,
    "Fewer clicks, less risk."
   ],
   [
    "Do not collect the data at all",
    0,
    "What you do not have cannot leak."
   ]
  ]
 },
 "owner": {
  "name": "Owner, custodian or user?",
  "sub": "Who does what with data",
  "bins": [
   "Owner",
   "Custodian",
   "User"
  ],
  "items": [
   [
    "Decides how secret the data is",
    0,
    "Classification is the owner's decision."
   ],
   [
    "Makes the backup",
    1,
    "The custodian looks after the data."
   ],
   [
    "Follows the rules in daily work",
    2,
    "Everyone who uses data does this."
   ],
   [
    "Approves who gets access",
    0,
    "The owner decides who needs it."
   ],
   [
    "Sets up the access that was approved",
    1,
    "The custodian carries it out."
   ],
   [
    "Is a senior person from the business",
    0,
    "Not IT."
   ],
   [
    "Is usually the IT team",
    1,
    "IT keeps the data on behalf of the owner."
   ],
   [
    "Reports a lost laptop",
    2,
    "Quick reporting is a user's duty."
   ],
   [
    "Answers for the data if something goes wrong",
    0,
    "Ownership means accountability."
   ],
   [
    "Switches on encryption as instructed",
    1,
    "Technical protection is the custodian's work."
   ],
   [
    "Locks the screen when leaving the desk",
    2,
    "A simple habit for every user."
   ]
  ]
 },
 "sod": {
  "name": "One person or two?",
  "sub": "Which duties must be kept apart",
  "bins": [
   "Fine together",
   "Keep apart"
  ],
  "items": [
   [
    "Writes code and moves it live",
    1,
    "Nobody would see a hidden change."
   ],
   [
    "Runs the network and plans its capacity",
    0,
    "One job supports the other."
   ],
   [
    "Enters payments and approves them",
    1,
    "The classic way to steal."
   ],
   [
    "Answers the help desk and records the calls",
    0,
    "Recording is part of the job."
   ],
   [
    "Gives out access and reviews the access logs",
    1,
    "Nobody should check themselves."
   ],
   [
    "Tests software and writes the test report",
    0,
    "The tester reports what was found."
   ],
   [
    "Runs the database and checks its logs",
    1,
    "The database administrator could hide things."
   ],
   [
    "Asks for access and approves the same request",
    1,
    "That is not an approval."
   ],
   [
    "Orders goods and confirms that they arrived",
    1,
    "Fake deliveries become easy."
   ],
   [
    "Studies a system and draws its data flows",
    0,
    "Both are analysis."
   ],
   [
    "Writes a program and gives it the final quality check",
    1,
    "We do not see our own mistakes."
   ],
   [
    "Describes the business need and accepts the result",
    0,
    "Both belong to the business user."
   ]
  ]
 }
});
