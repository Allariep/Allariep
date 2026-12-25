// node render.js            -> video penuh
// node render.js 2 14 ...   -> gambar cek pada detik tertentu
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto(require('url').pathToFileURL(path.join(__dirname,'adegan.html')).href);await p.evaluate(()=>document.fonts.ready);
const ts=process.argv.slice(2);
if(ts.length){for(const t of ts){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`${process.env.OUT||'.'}/cek-${t}.png`})}return b.close()}
const fps=30,D=49.6,ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',fps,'-c:v','mjpeg','-i','-','-i',path.join(__dirname,'narasi.mp3'),'-af','loudnorm=I=-14:TP=-1.5,aresample=48000,apad','-t',D,'-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',path.join(__dirname,'..','episode-01.mp4')],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<D*fps;i++){await p.evaluate(t=>render(t),i/fps);const s=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(s))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()})();
