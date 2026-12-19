function sky(seed){
 let r=seed+41
 const rand=()=>{r=r*48271%2147483647;return r/2147483647}
 return Array.from({length:24},(_,i)=>rand()<.13?0:Math.min(10,Math.round(2+rand()*4+4*Math.sin((i+seed)*.24)**2)))
}
function song(row,lag){
 let out=[]
 row.forEach((v,i)=>{if(!v)return
 let hz=261.625565*2**([0,2,4,7,9,12,14,16,19,21][v-1]/12)
 out.push({time:i,hz,echo:false},{time:i+lag,hz:hz/2,echo:true})})
 return out
}
function picture(row,lag,bpm){
 let art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#211e46"/><circle cx="868" cy="332" r="214" fill="#ff9079"/>'
 for(let i=0;i<390;i++){
 let x=(i*731)%1200,y=80+(i*i*17)%550
 art+='<path d="M'+x+' '+y+'l-4 12" stroke="#eee7fa" opacity=".23"/>'
 }
 row.forEach((v,i)=>{
 let x=24+48*i,y=634-v*48,c=['#5951ad','#9885f3','#d5c9fa','#504498'][i%4]
 art+='<g><rect x="'+x+'" y="'+y+'" width="45" height="'+v*48+'" fill="'+c+'"/>'
 for(let a=0;a<v;a++)for(let j=0;j<3;j++)art+='<rect x="'+(x+j*13+6)+'" y="'+(y+9+a*48)+'" width="7" height="19" fill="'+((i*3+j*2+a*7)%5<2?'#ffe197':'#272346')+'"/>'
 art+='<path d="M'+x+' '+y+'h45" stroke="#ffeda0" stroke-width="5"/><text x="'+(x+22)+'" y="677" text-anchor="middle" font-size="21" fill="white">'+(v||'–')+'</text></g>'
 })
 return art+'<text x="25" y="66" font-family="Georgia" font-size="50" fill="white">Rain Canon</text><text x="25" y="748" font-size="25" fill="#ffdc8a">C D E G A · Two octaves   /   One step per beat   /   '+bpm+' bpm   /   Echo after '+lag+' beats, one octave down</text></svg>'
}
if(typeof module!=='undefined')module.exports={song,sky,picture}
