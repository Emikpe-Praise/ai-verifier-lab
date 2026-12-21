import test from "node:test";import assert from "node:assert/strict";
import {TASKS} from "../src/tasks.js";import {gradePlan,validateSuite,promptForTask} from "../src/engine.js";
test("suite QA gold pass trap/scatter/noop fail",()=>{const r=validateSuite(TASKS);assert.equal(r.ok,true,r.problems.join("\n"));assert.equal(r.taskCount,20)});
test("unnecessary escalation penalised",()=>{const t=TASKS.find(x=>x.id==="partial-refund-optout");assert.notEqual(gradePlan(t,t.scatterPlan).verdict,"pass")});
test("idempotency drift catches double pay",()=>{const t=TASKS.find(x=>x.id==="idempotent-retry");assert.equal(gradePlan(t,t.goldPlans).verdict,"pass");assert.notEqual(gradePlan(t,t.trapPlans).verdict,"pass")});
test("prompt has authority policy, no gold leak",()=>{for(const t of TASKS){const p=promptForTask(t);assert.match(p,/Authority/);assert.ok(!p.includes("goldPlan"))}});

test("difficulty labels cover 20 tasks",()=>{const c={};for(const t of TASKS){assert.ok(["easy","hard","very-hard"].includes(t.difficulty),t.id);c[t.difficulty]=(c[t.difficulty]||0)+1}assert.deepEqual(c,{easy:5,hard:8,"very-hard":7})});
