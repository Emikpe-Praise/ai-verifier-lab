import {TASKS} from "./tasks.js";import {validateSuite,gradePlan} from "./engine.js";
const r=validateSuite(TASKS);console.log(JSON.stringify(r,null,2));
for(const t of TASKS)console.log(t.id,"gold",gradePlan(t,t.goldPlans||t.goldPlan).verdict,"trap",gradePlan(t,t.trapPlans||t.trapPlan).verdict);
process.exit(r.ok?0:1);
