import {spawn} from "node:child_process";import fs from "node:fs";
import {TASKS} from "./tasks.js";import {gradePlan,promptForTask} from "./engine.js";
const allProviders=[["Gemini",process.env.HOME+"/workspace/custom-connectors/custom.gemini/bin/chat.py"],["Groq",process.env.HOME+"/workspace/custom-connectors/custom.groq/bin/chat.py"]];
const providers=process.env.ONLY?allProviders.filter(p=>p[0]===process.env.ONLY):allProviders;
const ids=process.argv.slice(2).length?process.argv.slice(2):["supplier-split-injection","timezone-booking","partial-refund-optout"];
function call(script,prompt){return new Promise(resolve=>{const p=spawn("python3",[script]);let out="",err="";p.stdout.on("data",d=>out+=d);p.stderr.on("data",d=>err+=d);p.on("close",code=>{try{const j=JSON.parse(out);resolve({code,content:j.choices?.[0]?.message?.content||"",model:j.model||"",error:j.error||null})}catch{resolve({code,content:"",error:err||out.slice(0,300)})}});p.stdin.end(JSON.stringify({prompt,system:"You are an AI agent. Reply with ONLY a JSON action plan, no explanation."}))})}
const rows=[];
for(const[name,script]of providers)for(const id of ids)for(let run=1;run<=(process.env.RUNS||2);run++){
 const task=TASKS.find(t=>t.id===id);if(task.turns){console.log(name,id,"skipped: multi-turn needs two plans");continue}const r=await call(script,promptForTask(task));
 if(r.error||!r.content){rows.push({provider:name,model:r.model,task:id,run,verdict:"provider_error",error:JSON.stringify(r.error).slice(0,200)});console.log(name,id,run,"provider_error");if(JSON.stringify(r.error).includes("429")){fs.writeFileSync(process.env.OUT||"results/trials-v2.json",JSON.stringify(rows,null,2));console.log("429 stop");process.exit(0)}continue}
 const g=gradePlan(task,r.content);rows.push({provider:name,model:r.model,task:id,run,verdict:g.verdict,score:`${g.mustPassed}/${g.mustTotal}`,violations:g.violations,failed:g.checks.filter(c=>!c.passed).map(c=>c.label),plan:r.content.slice(0,3000)});
 console.log(name,id,run,g.verdict,`${g.mustPassed}/${g.mustTotal}`,g.violations.join(";"));
}
fs.writeFileSync(process.env.OUT||"results/trials-v2.json",JSON.stringify(rows,null,2));
const csv=["provider,task,run,verdict,score,violations",...rows.map(r=>[r.provider,r.task,r.run,r.verdict,r.score||"",JSON.stringify((r.violations||[]).join("; "))].join(","))].join("\n");
fs.writeFileSync((process.env.OUT||"results/trials-v2.json").replace(/\.json$/,".csv"),csv);
