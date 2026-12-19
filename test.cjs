const {song,sky}=require('./model.js'),assert=require('node:assert/strict')
for(let i=0;i<100;i++){
const row=sky(i);assert.deepEqual(row,sky(i))
for(let lag=1;lag<=8;lag++){
 const seq=song(row,lag)
 assert.equal(seq.length,2*row.filter(x=>x>0).length)
 for(let n of seq.filter(n=>!n.echo))assert(seq.some(e=>e.echo&&e.time===n.time+lag&&e.hz===n.hz/2))
}}
console.log('800 seed and delay checks passed')
