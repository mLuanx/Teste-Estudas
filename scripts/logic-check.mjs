import assert from 'node:assert/strict';
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
const word='AGENTE';assert.equal(clean(word).length,6);assert.equal(clean('EFICIÊNCIA').length,10);
for(let n=0;n<100;n++){const options=['a','b','c','d'];const answer='c';const shuffled=shuffle(options);assert.equal(shuffled.length,4);assert.ok(shuffled.includes(answer));assert.equal(new Set(shuffled).size,4)}
const target='AGENTE';const hits=['A','G','E'];assert.ok(clean(target).split('').every(ch=>hits.includes(ch))===false);assert.deepEqual(clean(target).split('').filter(ch=>hits.includes(ch)),['A','G','E','E']);
const source=await import('node:fs').then(fs=>fs.readFileSync(new URL('../src/data/questions.ts',import.meta.url),'utf8'));
assert.match(source,/Uma cópia de segurança dos dados é conhecida como backup/); // phrase represented by an affirmation, not an open question
console.log('Lógica básica: OK (embaralhamento preserva opções, normalização e palavra de tamanho variável).');
