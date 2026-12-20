// English texts of the cases, keyed by case id.
export default {
  "healthy": {
    team: "6 people, 2-week sprint, mature product.",
    fact: "The team usually completes around twenty tickets per sprint.",
    hint: "Compare the width of “Planned” and “Completed”, then look at where the few remaining tickets end up.",
    title: "A healthy sprint",
    proves: [
      "19 of the 21 planned tickets are completed (90%).",
      "Only 2 additions, both completed.",
      "The 2 remaining tickets have been started: none is still in “To Do”.",
    ],
    suggests: [
      "The commitment matches the team's capacity.",
      "Work moves forward without piling up in one status.",
    ],
    check: [
      "Was the Sprint Goal reached? The diagram counts tickets, not value.",
    ],
    context: "The team planned according to what it really completes. Two small fixes came in along the way and found their place. Two tickets narrowly missed the end.",
    questions: [
      "What worked well that we want to keep?",
      "Are the two remaining tickets still a priority?",
    ],
    actions: [
      "Do not chase 100% at all costs: one or two remaining tickets are normal.",
      "Keep this diagram as a reference for reading the next ones.",
    ],
    compare: "a sprint at 100% is not necessarily better than this one.",
  },
  "overcommitted": {
    team: "5 people, 2-week sprint.",
    fact: "The team usually completes 14 to 16 tickets per sprint.",
    hint: "Compare the number of planned tickets with what the team usually completes. What happened to the surplus?",
    title: "A sprint overloaded from the start",
    proves: [
      "35 tickets planned, 14 completed (40%).",
      "15 tickets end in “To Do”.",
      "A single addition: unplanned work explains nothing.",
    ],
    suggests: [
      "The team worked at its normal pace; the commitment was more than double its capacity.",
    ],
    check: [
      "The velocity or the number of tickets completed in the last sprints.",
      "Absences: was the capacity reduced?",
    ],
    context: "Before an important demo, the Product Owner asked to “put everything in the sprint so that nothing is forgotten”. Nobody compared the list with the capacity. The team delivered as much as usual, yet the sprint looks like a failure.",
    questions: [
      "What did we base ourselves on when we accepted 35 tickets?",
      "If we could have taken only 15, which ones would we have chosen?",
    ],
    actions: [
      "Plan from the number of tickets really completed.",
      "Word a Sprint Goal, then take only what serves it.",
      "Leave the rest, ordered, in the Product Backlog.",
    ],
    compare: "there too the planned work is not done, but because of a large “Added” branch.",
  },
  "acceptance": {
    team: "6 people, 2-week sprint. The Product Owner accepts every ticket.",
    fact: "The Product Owner follows three teams.",
    hint: "Look at the status in which the tickets that are not completed end. Who has to act for them to move on?",
    title: "Tickets waiting for acceptance",
    proves: [
      "Only 6 of the sprint's 19 tickets are completed (32%).",
      "12 of the 13 tickets not completed end in “Waiting for acceptance”.",
      "A single ticket is still in development.",
    ],
    suggests: [
      "The team's work is almost finished; it is the last step that cannot keep up.",
      "The 32% rate strongly understates the work done.",
    ],
    check: [
      "The time spent in this status: have the tickets been waiting for days, or did they all arrive the day before the end?",
    ],
    context: "The Product Owner, shared between three teams, accepted everything on the last day. Something came up that day, and almost nothing was accepted.",
    questions: [
      "When does the Product Owner see a ticket for the first time?",
      "Which tickets could be accepted by someone else, against clear criteria?",
    ],
    actions: [
      "Have tickets accepted as they come, in a short and regular slot.",
      "Write the acceptance criteria before the sprint.",
      "Limit the number of waiting tickets: beyond it, help with acceptance before starting others.",
    ],
    compare: "same shape, but the bottleneck is inside the team.",
  },
  "unplanned": {
    team: "5 people, 2-week sprint. The team does both development and support.",
    fact: "Requests arrive by chat, by e-mail and in the corridor.",
    hint: "Follow the “Planned” branch and the “Added” branch separately. Which one gets completed?",
    title: "A sprint invaded by unplanned requests",
    proves: [
      "14 tickets added to 19 planned: 42% of the sprint was not planned.",
      "12 of the 14 additions are completed (86%), against 6 of the 19 planned tickets (32%).",
      "10 tickets end in “To Do”.",
    ],
    suggests: [
      "The additions went ahead of the planned work.",
      "The team is not slow: it completed 18 tickets.",
    ],
    check: [
      "Who asked for these additions, and were they really urgent?",
      "The size of the additions: 12 small fixes do not weigh as much as 12 features.",
    ],
    context: "Every support request looked small and urgent. The developers picked them up directly, without going through the Product Owner. The team was busy all the time, but the Sprint Goal was missed.",
    questions: [
      "How many of these requests could have waited for the next sprint?",
      "Who decides today what enters the sprint?",
    ],
    actions: [
      "A single entry point: every request goes through the Product Owner.",
      "Reserve a share of the capacity for unplanned work, based on history.",
      "For each addition, decide what leaves the sprint.",
      "Appoint one person for support, in turn.",
    ],
    compare: "many additions too, but all the planned work is completed.",
  },
  "undercommitted": {
    team: "6 people, 2-week sprint.",
    fact: "The team usually completes around twenty tickets per sprint.",
    hint: "The “Added” branch is thick. Did it harm the “Planned” branch?",
    title: "Too few tickets at the start, sprint topped up along the way",
    proves: [
      "The 8 planned tickets are all completed.",
      "12 tickets added: more than were planned.",
      "9 of the 12 additions are completed.",
    ],
    suggests: [
      "The team reached the end of the Sprint Backlog and refilled it as it went.",
      "The additions fill a gap; they do not disturb.",
    ],
    check: [
      "The dates of the additions: after the planned tickets were finished (top-up) or from the first day (unfinished planning)?",
    ],
    context: "At Sprint Planning, only 8 tickets were ready. The team started with those, then drew from the Product Backlog from the fourth day on, taking whatever was available.",
    questions: [
      "Why were only 8 tickets ready?",
      "Were the added tickets the most important ones, or just the easiest to pick up?",
    ],
    actions: [
      "Keep the backlog refined ahead, with one to two sprints of ready work.",
      "Plan according to the usual capacity.",
      "Prepare a short ordered list of “next” tickets for the end of the sprint.",
    ],
    compare: "there the additions take the place of the planned work.",
  },
  "too-much-wip": {
    team: "7 people, 2-week sprint. Everyone takes their own tickets.",
    fact: "At the daily, everybody says “I'm making progress”.",
    hint: "How many tickets end “In Progress”, for how many people?",
    title: "Too many tickets in progress in parallel",
    proves: [
      "15 tickets end in “In Progress”, for 7 people.",
      "5 tickets completed out of 23 (22%).",
      "Only 2 tickets in “To Do”: almost everything was started.",
    ],
    suggests: [
      "The team starts more than it finishes.",
      "More than two open tickets per person: people switch from one subject to another.",
    ],
    check: [
      "The number of tickets in progress day after day: the diagram shows only the last moment.",
      "The age of the tickets in progress.",
      "The size of the tickets: are they simply too big?",
    ],
    context: "As soon as a ticket slowed down, everyone opened another one to stay busy. Everything moved a little, almost nothing reached the end, and nobody stopped to help a colleague finish.",
    questions: [
      "Which ticket could we finish today if two of us worked on it?",
      "Why do we open a new ticket instead of finishing this one?",
    ],
    actions: [
      "Set a limit on tickets in progress, for example the number of people, then adjust it.",
      "At the daily, walk the board from right to left: first what is close to the end.",
      "Work together on a ticket and split the biggest ones.",
    ],
    compare: "there the surplus stays in “To Do” instead of being started.",
  },
  "not-ready": {
    team: "6 people, 2-week sprint. The analysis is done within the team.",
    fact: "Sprint Planning took four hours.",
    hint: "Start with the left column: in what state do the tickets enter the sprint?",
    title: "Tickets not ready for development",
    proves: [
      "14 of the 24 planned tickets enter in “To Analyse”.",
      "7 tickets end in “To Analyse”.",
      "11 tickets completed out of 24 (46%), without any addition.",
      "The matrix: 9 of the 10 tickets that entered in “To Do” are completed, against 2 of the 14 that entered in “To Analyse”.",
    ],
    suggests: [
      "Preparation makes the difference: the ready tickets get completed, the others rarely.",
    ],
    check: [
      "Were the two groups comparable, in size and in difficulty?",
      "What is missing: a business rule, a mock-up, a decision?",
    ],
    context: "The backlog had not been refined for a month. The team accepted titles without content, expecting to clarify them during the sprint. The answers were slow to come.",
    questions: [
      "What do we need to start a ticket with confidence?",
      "When do we take the time to refine?",
    ],
    actions: [
      "Agree on what “ready” means, in a few points.",
      "Schedule short and regular refinement.",
      "If a subject is vague but urgent, plan a time-boxed study rather than a development ticket.",
    ],
    compare: "there the tickets were ready, but a dependency stopped them.",
  },
  "stalled": {
    team: "5 people, 2-week sprint. The team also runs production.",
    fact: "The Sprint Review was cancelled: there was almost nothing to show.",
    hint: "Compare the first and the last column. Then read the known fact again.",
    title: "Nothing moves: the team was elsewhere",
    proves: [
      "2 tickets completed out of 20 (10%).",
      "The matrix: 18 of the 20 tickets are on the diagonal, with the same status at the end as on entry.",
      "No addition recorded.",
    ],
    suggests: [
      "The team worked very little on the sprint.",
      "As there was nothing to show, merely forgetting to update the board is unlikely.",
    ],
    check: [
      "Absences, incidents, requests made to the team outside Jira.",
      "The logged time, if there is any.",
    ],
    context: "A major production incident kept the whole team busy for eight days. Nobody created a ticket: in Jira, this work does not exist.",
    questions: [
      "What did we do during these two weeks?",
      "From when did we know that the goal was out of reach?",
    ],
    actions: [
      "Make unplanned work visible: one ticket, however minimal, per incident.",
      "Renegotiate the sprint as soon as the goal is at risk; if the goal becomes obsolete, the Product Owner can cancel the sprint.",
      "Deal with the cause of the incident so that it does not come back.",
    ],
    compare: "the diagram is almost identical, but the cause is entirely different.",
  },
  "absorbed": {
    team: "7 people, 2-week sprint. The team does both development and support.",
    fact: "The team keeps about a quarter of its time for unplanned work.",
    hint: "There are additions. Are they a problem here?",
    title: "Urgent requests absorbed without damage",
    proves: [
      "6 additions out of 23 tickets (26%), all completed.",
      "15 of the 17 planned tickets completed (88%).",
      "No ticket is left in “To Do”.",
    ],
    suggests: [
      "The margin kept for unplanned work matches reality.",
    ],
    check: [
      "The share of additions over several sprints: is the margin still well set?",
    ],
    context: "The team knows from experience that support takes about a quarter of its time. It plans less, and the urgent requests fit in the reserved space.",
    questions: [
      "Do the urgent requests share a cause that we could remove?",
    ],
    actions: [
      "Keep the margin and recalculate it regularly.",
      "Group the urgent requests by cause to reduce their number.",
    ],
    compare: "there the additions exceed the available margin and push out the planned work.",
  },
  "review": {
    team: "8 people, 2-week sprint. Every change must be reviewed.",
    fact: "Two senior developers do most of the reviews.",
    hint: "One status holds almost all the tickets not completed. How many people deal with it?",
    title: "A bottleneck in code review",
    proves: [
      "11 of the 14 tickets not completed end in “In Review”.",
      "6 tickets completed out of 20 (30%).",
      "No ticket ends in “In Progress”.",
    ],
    suggests: [
      "The code is written, but reviewing moves more slowly than development.",
    ],
    check: [
      "The waiting time before the first review.",
      "The size of the changes to review.",
    ],
    context: "Six people were producing, two were reviewing on top of their own work. The changes were big, so their review was put off.",
    questions: [
      "Who can review, and why only these people?",
      "What do we do when our ticket is finished: review, or open another one?",
    ],
    actions: [
      "Review before starting a new ticket.",
      "Share reviewing among everyone, in pairs to learn.",
      "Make smaller changes.",
      "Limit the number of tickets “In Review”.",
    ],
    compare: "there the tickets pile up before they even reach review.",
  },
  "carry-over": {
    team: "6 people, 2-week sprint.",
    fact: "The previous sprint had ended badly.",
    hint: "In which status should a new ticket enter a sprint? And here?",
    title: "A sprint weighed down by carry-over from the previous one",
    proves: [
      "14 of the 22 planned tickets were already started at the beginning.",
      "12 tickets completed out of 22 (55%).",
      "6 tickets end in “To Do”, without any addition.",
      "The matrix: 10 of the 12 completed tickets had already been started; of the 8 that entered in “To Do”, only 2 are completed.",
    ],
    suggests: [
      "The carry-over may well happen again in the next sprint.",
    ],
    check: [
      "Were these tickets really in the previous sprint?",
      "For how many sprints have some of them been carried over?",
    ],
    context: "The unfinished tickets were moved into the new sprint, then the team added new tickets without counting the work left on the old ones.",
    questions: [
      "Does each carried-over ticket still deserve to be done now?",
      "Did we count the carry-over in our capacity?",
    ],
    actions: [
      "Decide for each leftover: finish it, split it again or put it back in the backlog.",
      "Deduct the carry-over from the capacity before taking new work.",
      "Look for the cause of the carry-over instead of only managing it.",
    ],
    compare: "tickets already started too, but very close to the end, which gives a good but misleading rate.",
  },
  "too-easy": {
    team: "8 people, 3-week sprint.",
    fact: "The team usually completes about 18 tickets per sprint.",
    hint: "The diagram is perfect. Compare it with the known fact.",
    title: "100% completed, but an overcautious commitment",
    proves: [
      "9 tickets planned, 9 completed, no addition.",
      "That is half of what the team usually completes.",
    ],
    suggests: [
      "The commitment was well below capacity, or the tickets were clearly bigger.",
    ],
    check: [
      "The size of the tickets and the absences.",
      "The date on which the last ticket was completed.",
      "Is the completion rate used to judge the team?",
    ],
    context: "Management was tracking the percentage of completed tickets. After two remarks, the team learned to promise little. Everything was finished halfway through the sprint, and nobody said so.",
    questions: [
      "What do we risk if we do not complete everything?",
      "What did we do once the last ticket was completed?",
    ],
    actions: [
      "Look at whether the goal is reached rather than at the percentage.",
      "Explain to stakeholders that 100% every sprint is a signal, not a target.",
      "When everything is finished, take the next ticket from the backlog.",
    ],
    compare: "same light start, but there the team topped up its sprint.",
  },
  "goal-change": {
    team: "6 people, 3-week sprint.",
    fact: "A major new customer signed in the middle of the sprint.",
    hint: "Look at the number of removed tickets, given below the diagram.",
    title: "A change of goal during the sprint",
    proves: [
      "10 tickets were removed from the sprint and 9 were added to it.",
      "7 of the 9 additions are completed, against 5 of the 16 planned tickets.",
      "Leaving out the removals, only 3 tickets are not completed.",
    ],
    suggests: [
      "A deliberate exchange: some work went out to let other work in.",
      "Here “Not completed” mixes removed and unfinished work: reading it alone would be misleading.",
    ],
    check: [
      "The dates: did the removals and the additions happen at the same time?",
      "Was the Sprint Goal reworded?",
    ],
    context: "When the customer signed, the priority changed. The Product Owner and the team removed ten planned tickets and took in nine new ones. The decision made sense, but two tickets already under way were left hanging.",
    questions: [
      "Did the old goal still make sense? Should the sprint have been cancelled?",
      "Could we have waited for the next sprint?",
    ],
    actions: [
      "Make the change explicit: a new goal, announced to everyone.",
      "Finish the work under way, or put it away properly.",
      "If it happens again and again, shorten the sprints.",
    ],
    compare: "additions too, but nothing is removed in exchange.",
  },
  "blocked": {
    team: "5 people, 2-week sprint. The product depends on two other teams and a supplier.",
    fact: "The team flags its blocked tickets in Jira.",
    hint: "Look at the largest end status among the tickets not completed, then look for the same status on entry.",
    title: "Tickets blocked from outside",
    proves: [
      "10 of the 11 tickets not completed end in “Blocked”.",
      "2 tickets were already blocked when they entered the sprint.",
      "9 tickets completed out of 20 (45%).",
    ],
    suggests: [
      "The work stops because of dependencies rather than for lack of capacity.",
    ],
    check: [
      "The reason for each blockage: the diagram does not say who is blocking.",
      "The duration: since when, and who is following up?",
    ],
    context: "The supplier delivered its interface ten days late, and another team was slow to open access rights. The blocked tickets were properly flagged, but nobody was in charge of unblocking them.",
    questions: [
      "Which blockages were foreseeable at Sprint Planning?",
      "Who is dealing with each blockage, and by when?",
    ],
    actions: [
      "Do not take a ticket that is already blocked without an unblocking date.",
      "Record the cause and an owner for each blockage.",
      "Spot dependencies during refinement and coordinate early.",
      "Develop against a simulated interface in the meantime.",
    ],
    compare: "there the team is also waiting for someone, but at the very end of the process.",
  },
  "nearly-done": {
    team: "6 people, 2-week sprint.",
    fact: "The team is congratulated on its good completion rate.",
    hint: "The rate is good. But how much work was left to do on the first day?",
    title: "A good rate, carried by almost finished tickets",
    proves: [
      "16 tickets completed out of 21 (76%).",
      "13 tickets enter already in “In Test” or “Waiting for acceptance”.",
      "The matrix: 14 of the 16 completed tickets had already been started; of the 7 that entered in “To Do”, only 2 are completed.",
    ],
    suggests: [
      "The rate mostly measures the end of the previous sprint's work.",
    ],
    check: [
      "Were these tickets really in the previous sprint?",
      "The date on which they were completed: in the first days?",
    ],
    context: "Many tickets had narrowly missed the end of the previous sprint. They were finished in two days and counted here. Of the 7 new tickets, only 2 reached the end.",
    questions: [
      "What did we both start and finish in this sprint?",
      "Why do so many tickets miss the end by so little?",
    ],
    actions: [
      "Read the rate with the entry status next to it.",
      "Start fewer tickets at the end of the sprint and help finish.",
      "Track cycle time, which does not depend on the sprint boundaries.",
    ],
    compare: "same origin, but there the tickets were less advanced.",
  },
  "testing": {
    team: "7 people, including one tester. 2-week sprint.",
    fact: "The tests are mostly manual.",
    hint: "Find the status that holds back the tickets and compare it with the make-up of the team.",
    title: "A bottleneck in testing",
    proves: [
      "10 of the 12 tickets not completed end in “In Test”.",
      "9 tickets completed out of 21 (43%).",
      "Only 2 tickets are left in “In Progress”.",
    ],
    suggests: [
      "Tickets reach testing faster than they leave it.",
    ],
    check: [
      "When they get there: steadily, or all in the last days?",
      "The back-and-forth between testing and development, which the diagram does not show.",
    ],
    context: "The whole team was delivering to a single tester, and most tickets reached testing in the last three days. Meanwhile, the developers were already starting the next ones.",
    questions: [
      "Who else in the team can test?",
      "What could we automate first?",
    ],
    actions: [
      "Make quality the whole team's business: the developers help with testing.",
      "Limit the tickets “In Test”; beyond it, start nothing new.",
      "Automate the repetitive checks.",
      "Split the work so that testing can start in the first days.",
    ],
    compare: "same shape, but the waiting depends on the Product Owner.",
  },
  "stale-statuses": {
    team: "5 people, 2-week sprint.",
    fact: "At the Sprint Review, the team demonstrated most of the planned features.",
    hint: "Do the diagram and the known fact tell the same story?",
    title: "Statuses that are not up to date",
    proves: [
      "According to Jira, 2 tickets completed out of 19 (11%).",
      "No ticket ends in review, in test or waiting for acceptance.",
    ],
    suggests: [
      "Jira contradicts the demonstration: it is probably the data that is wrong, not the work.",
      "The empty intermediate steps suggest that the board is not used from day to day.",
    ],
    check: [
      "Open a few demonstrated tickets and look at their status.",
      "The dates of the status changes: are they all grouped after the end of the sprint?",
    ],
    context: "The team works well, but updates Jira “when it thinks of it”. The sprint was closed before the usual big clean-up.",
    questions: [
      "What is the board for? What would have to change for it to help us?",
      "Does the workflow have too many steps?",
    ],
    actions: [
      "Update the board during the daily, together.",
      "Simplify the workflow or automate the transitions from the code.",
      "Draw no conclusion about the team from this diagram.",
    ],
    compare: "the diagram is almost the same, but nothing had been delivered.",
  },
  "mixed": {
    team: "7 people, including one tester. 2-week sprint. The team also does support.",
    fact: "At the retrospective, everyone has a different explanation.",
    hint: "There is more than one problem. Read the columns one after the other and note one finding for each.",
    title: "Several problems at once",
    proves: [
      "Entry: 4 tickets arrive in “To Analyse”, and 4 end in that status. The matrix shows that they are the same ones.",
      "Origin: 9 additions out of 29 tickets (31%). 6 additions are completed, against 6 of the 20 planned tickets.",
      "End: 8 of the 17 tickets not completed end in “In Test”.",
    ],
    suggests: [
      "Three causes add up: insufficient preparation, unplanned requests and a bottleneck in testing.",
      "The additions probably make the bottleneck worse, because they go through testing too.",
    ],
    check: [
      "Which of the three weighs the most? Compare with the previous sprints.",
    ],
    context: "No explanation was wrong. Support kept interrupting the team, the only tester could no longer keep up, and a few vague tickets never got started.",
    questions: [
      "If we could solve only one problem, which one would also relieve the others?",
      "How will we know in the next sprint that things are better?",
    ],
    actions: [
      "Choose a single improvement at a time. Here, start with testing: that is where most tickets stop.",
      "Then put a filter on incoming unplanned requests.",
      "Draw the diagram again for the next sprint and compare.",
    ],
    compare: "the testing bottleneck alone, without the other causes.",
  },
};
