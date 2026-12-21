import http from "node:http";import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
http.createServer((req,res)=>{const f=req.url==="/"?"/public/index.html":req.url;const p=path.join(root,f.replace(/^\//,""));if(!p.startsWith(root)||!fs.existsSync(p)){res.writeHead(404);return res.end("not found")}res.writeHead(200,{"content-type":p.endsWith(".js")?"text/javascript":"text/html"});fs.createReadStream(p).pipe(res)}).listen(4175,()=>console.log("http://localhost:4175"));
