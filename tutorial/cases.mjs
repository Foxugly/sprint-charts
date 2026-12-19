// The 18 cases, without their texts (see locales/). A group is
// [status on entry, P(lanned) | A(dded), d(one) | n(ot done) | r(emoved), status at the end, count].
export const STATUSES = {
  BA: ["To Analyse", "todo"], TD: ["To Do", "todo"], IP: ["In Progress", "doing"], BL: ["Blocked", "doing"],
  RV: ["In Review", "doing"], TS: ["In Test", "doing"], AC: ["Waiting for acceptance", "doing"], DN: ["Done", "done"],
};

// `compare` is the case to compare this one with.
export const CASES = [
  { id: "healthy", compare: "too-easy", groups: [["TD","P","d","DN",17],["IP","P","d","DN",2],["TD","A","d","DN",2],["TD","P","n","IP",1],["TD","P","n","TS",1]] },
  { id: "overcommitted", compare: "unplanned", groups: [["TD","P","d","DN",14],["TD","P","n","TD",15],["TD","P","n","IP",4],["TD","P","n","TS",2],["TD","A","d","DN",1]] },
  { id: "acceptance", compare: "testing", groups: [["TD","P","d","DN",6],["TD","P","n","AC",9],["IP","P","n","AC",2],["TD","P","n","IP",1],["TD","A","n","AC",1]] },
  { id: "unplanned", compare: "undercommitted", groups: [["TD","P","d","DN",6],["TD","P","n","TD",10],["TD","P","n","IP",3],["TD","A","d","DN",12],["TD","A","n","IP",2]] },
  { id: "undercommitted", compare: "unplanned", groups: [["TD","P","d","DN",8],["TD","A","d","DN",9],["TD","A","n","IP",2],["TD","A","n","TD",1]] },
  { id: "too-much-wip", compare: "overcommitted", groups: [["TD","P","d","DN",5],["TD","P","n","IP",12],["IP","P","n","IP",2],["TD","P","n","RV",1],["TD","P","n","TD",2],["TD","A","n","IP",1]] },
  { id: "not-ready", compare: "blocked", groups: [["BA","P","n","BA",7],["BA","P","n","BL",2],["BA","P","n","IP",3],["BA","P","d","DN",2],["TD","P","d","DN",9],["TD","P","n","IP",1]] },
  { id: "stalled", compare: "stale-statuses", groups: [["TD","P","n","TD",11],["IP","P","n","IP",4],["TS","P","n","TS",1],["BL","P","n","BL",2],["TD","P","d","DN",2]] },
  { id: "absorbed", compare: "unplanned", groups: [["TD","P","d","DN",13],["IP","P","d","DN",2],["TD","P","n","IP",1],["TD","P","n","TS",1],["TD","A","d","DN",6]] },
  { id: "review", compare: "too-much-wip", groups: [["TD","P","d","DN",6],["TD","P","n","RV",9],["IP","P","n","RV",1],["TD","P","n","TS",1],["TD","P","n","TD",2],["TD","A","n","RV",1]] },
  { id: "carry-over", compare: "nearly-done", groups: [["IP","P","d","DN",4],["TS","P","d","DN",4],["RV","P","d","DN",2],["TD","P","d","DN",2],["IP","P","n","IP",3],["RV","P","n","TS",1],["TD","P","n","TD",6]] },
  { id: "too-easy", compare: "undercommitted", groups: [["TD","P","d","DN",9]] },
  { id: "goal-change", compare: "unplanned", groups: [["TD","P","r","TD",8],["IP","P","r","IP",2],["TD","P","d","DN",5],["TD","P","n","TS",1],["TD","A","d","DN",7],["TD","A","n","IP",2]] },
  { id: "blocked", compare: "acceptance", groups: [["TD","P","d","DN",8],["TD","P","n","BL",6],["IP","P","n","BL",2],["BL","P","n","BL",2],["TD","P","n","IP",1],["TD","A","d","DN",1]] },
  { id: "nearly-done", compare: "carry-over", groups: [["TS","P","d","DN",7],["AC","P","d","DN",6],["IP","P","d","DN",1],["TD","P","d","DN",2],["TD","P","n","IP",4],["TD","P","n","TD",1]] },
  { id: "testing", compare: "acceptance", groups: [["TD","P","d","DN",7],["RV","P","d","DN",1],["TD","P","n","TS",8],["IP","P","n","TS",2],["TD","P","n","IP",2],["TD","A","d","DN",1]] },
  { id: "stale-statuses", compare: "stalled", groups: [["TD","P","n","TD",10],["TD","P","n","IP",4],["IP","P","n","IP",3],["TD","P","d","DN",2]] },
  { id: "mixed", compare: "testing", groups: [["BA","P","n","BA",4],["TD","P","d","DN",5],["IP","P","d","DN",1],["TD","P","n","TS",5],["IP","P","n","IP",2],["TD","P","n","TD",3],["TD","A","d","DN",6],["TD","A","n","TS",3]] },
];
