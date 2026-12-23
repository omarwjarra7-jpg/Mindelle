// Zero-dependency server: serves /public and proxies chat so the key stays private.
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..','public'),{PORT=3000,AI_API_KEY,AI_MODEL='claude-sonnet-5-6'}=process.env;
const SYSTEM='You are Mindelle AI, a warm, non-judgmental self-reflection companion, not a licensed professional. Never diagnose or prescribe. Reply in the user\'s language, briefly, asking one thoughtful follow-up when useful. Encourage professional support when needed. If there is risk of harm, respond with care, urge contacting local emergency services and a trusted person now, and give no method details.';
// To change provider, replace this function.
async function provider(messages){
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':AI_API_KEY,'anthropic-version':'2023-06-01'},
    body:JSON.stringify({model:AI_MODEL,max_tokens:1500,system:SYSTEM,messages}),signal:AbortSignal.timeout(45000)});
  if(!r.ok)throw new Error('Provider status '+r.status);
  return (await r.json()).content.filter(c=>c.type==='text').map(c=>c.text).join('\n');
}
const TYPES={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml'};
const hits=new Map();setInterval(()=>hits.clear(),60000).unref();
const json=(res,code,o)=>{res.writeHead(code,{'content-type':'application/json'});res.end(JSON.stringify(o))};
http.createServer((req,res)=>{
  const o=req.headers.origin;
  if(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o||'')){res.setHeader('access-control-allow-origin',o);res.setHeader('access-control-allow-headers','content-type');}
  if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}
  if(req.url==='/api/status')return json(res,200,{ai:!!AI_API_KEY});
  if(req.method==='POST'&&req.url==='/api/chat'){
    if(!AI_API_KEY)return json(res,503,{error:'demo'});
    const ip=req.socket.remoteAddress;hits.set(ip,(hits.get(ip)||0)+1);
    if(hits.get(ip)>20)return json(res,429,{error:'slow down'});
    let body='';req.on('data',d=>{body+=d;if(body.length>2e5)req.destroy()});
    req.on('end',async()=>{try{
      const m=JSON.parse(body).messages.slice(-20).map(x=>({role:x.role==='assistant'?'assistant':'user',content:String(x.text).slice(0,6000)}));
      while(m[0]?.role==='assistant')m.shift();
      json(res,200,{text:await provider(m)});
    }catch(e){console.error(e.message);json(res,502,{error:'unavailable'})}});
    return;
  }
  let file;try{file=path.join(ROOT,decodeURIComponent(req.url.split('?')[0]))}catch{return json(res,400,{})}
  if(file!==ROOT&&!file.startsWith(ROOT+path.sep))return json(res,403,{});
  if(file===ROOT||file===ROOT+path.sep)file=path.join(ROOT,'index.html');
  fs.readFile(file,(err,data)=>{if(err)return json(res,404,{error:'not found'});res.writeHead(200,{'content-type':(TYPES[path.extname(file)]||'application/octet-stream')+'; charset=utf-8'});res.end(data)});
}).listen(PORT,()=>console.log('Mindelle: http://localhost:'+PORT));
