// node render.js      -> video (memakai narasi.mp3 bila ada, jika tidak tanpa suara)
// node render.js 2 9  -> gambar cek pada detik tertentu
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path'),fs=require('fs'),os=require('os');
const run=(a,stdin)=>{const f=spawn('ffmpeg',['-y','-loglevel','error',...a],{stdio:[stdin?'pipe':'ignore','inherit','inherit']});f.done=new Promise((r,j)=>f.on('close',c=>c?j(Error('ffmpeg '+c)):r()));return f};
(async()=>{const b=await chromium.launch(),open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto(require('url').pathToFileURL(path.join(__dirname,'adegan.html')).href);await p.evaluate(()=>document.fonts.ready);return p};
const ts=process.argv.slice(2),p0=await open();
if(ts.length){for(const t of ts){await p0.evaluate(t=>render(t),+t);await p0.screenshot({path:`${process.env.OUT||'.'}/e1-${t}.png`})}return b.close()}
const fps=30,D=await p0.evaluate(()=>TOTAL),N=Math.ceil(D*fps),K=Math.min(4,os.cpus().length),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ep1-'));
await Promise.all([...Array(K).keys()].map(async k=>{const p=await open(),f=run(['-f','image2pipe','-framerate',fps,'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-pix_fmt','yuv420p',`${tmp}/${k}.mp4`],true);
for(let i=Math.floor(N*k/K);i<Math.floor(N*(k+1)/K);i++){await p.evaluate(t=>render(t),i/fps);if(!f.stdin.write(await p.screenshot({type:'jpeg',quality:95})))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await f.done}));
fs.writeFileSync(`${tmp}/l.txt`,[...Array(K).keys()].map(k=>`file '${k}.mp4'`).join('\n'));
const n=path.join(__dirname,'narasi.mp3'),has=fs.existsSync(n);
await run(['-f','concat','-i',`${tmp}/l.txt`,...(has?['-i',n,'-af','loudnorm=I=-14:TP=-1.5,aresample=48000,apad','-c:a','aac','-b:a','192k','-t',String(N/fps)]:[]),'-c:v','copy','-movflags','+faststart',path.join(__dirname,'..',has?'episode-01.mp4':'episode-01-draf-tanpa-suara.mp4')]).done;
fs.rmSync(tmp,{recursive:true});await b.close()})();
