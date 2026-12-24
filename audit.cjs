// Run with node audit.cjs from the repository root. No dependencies.
const fs=require('node:fs'),assert=require('node:assert/strict')
const files=Array.from({length:8},(_,i)=>'chapter'+(i+1)+'.js')
const bank=files.map(f=>{
 const body=fs.readFileSync(f,'utf8').trim()
 assert(body.startsWith('bank.push(')&&body.endsWith(');'),f)
 return JSON.parse(body.slice(10,-2))
})
const norm=s=>s.split(' — ').slice(s.includes(' — ')?1:0).join(' — ').toLowerCase().replaceAll('round to three decimal places where needed.','').replace(/[^a-z]/g,'')
const seen=new Map()
for(const [i,c] of bank.entries()){
 assert(c.cards.length===5&&c.cards.every(n=>n.length===2&&n.every(v=>v.trim())))
 assert(c.notes.every(n=>n.length===2&&n.every(v=>v.trim())))
 assert.equal(c.sets.length,6)
 assert(c.sets.every(level=>level.every(a=>a.length&&a.length<=10)))
 assert.deepEqual(c.sets.flat(2).sort((a,b)=>a-b),c.qs.map((_,j)=>j))
 for(const [j,q] of c.qs.entries()){
  const id=(i+1)+'/'+(j+1)
  assert(q.length===10&&q.every(v=>typeof v==='string'&&v.trim()),id)
  assert.equal(new Set(q.slice(1,5).map(x=>x.toLowerCase().trim())).size,4,id)
  const k=norm(q[0])
  assert(!seen.has(k),'Recheck similar questions '+id+' and '+seen.get(k))
  seen.set(k,id)
 }
 console.log(c.title,c.qs.length,'questions',c.notes.length,'notes')
}
console.log(seen.size,'distinct stems after numeric normalization')
