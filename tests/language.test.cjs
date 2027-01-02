// 언어 선택의 우선순위·개인정보 경계·늦은 국가 응답을 검증한다.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'../assets/language.js'),'utf8');

function setup({query='',saved=null,country='US',status=200,host='svil.dev',blocked=false,fetcher}={}){
  const writes=[],calls=[],shown=[],anchors=[];
  const location={href:'https://svil.dev/'+query,hostname:'svil.dev',origin:'https://svil.dev'};
  const context={URL,WeakMap,AbortController,setTimeout,clearTimeout,location,
    localStorage:{getItem(){if(blocked)throw Error('blocked');return saved;},setItem(k,v){if(blocked)throw Error('blocked');writes.push([k,v]);}},
    document:{querySelectorAll(){return anchors;}},history:{replaceState(_s,_t,url){location.href=new URL(url,location.href).href;}},
    fetch:async(...args)=>{calls.push(args);return fetcher?fetcher():{ok:status===200,text:async()=>`h=${host}\nloc=${country}\nip=example-not-retained\n`};},window:{}};
  vm.runInNewContext(code,context);
  return{api:context.window.svilLanguage,writes,calls,shown,anchors,location,start(){return this.api.start(l=>shown.push(l));}};
}

for(const [country,expected] of [['KR','ko'],['US','en'],['JP','en'],['','en'],['UNKNOWN','en']]){
  test('국가 '+(country||'미상')+' 기본값',async()=>{const s=setup({country});await s.start();assert.equal(s.api.get(),expected);assert.equal(s.writes.length,0);});
}
test('직접 링크가 저장 언어와 한국 기본값보다 우선',async()=>{const s=setup({query:'?lang=en',saved:'ko',country:'KR'});await s.start();assert.equal(s.api.get(),'en');assert.equal(s.calls.length,0);assert.equal(s.writes.length,0);});
for(const saved of ['ko','en','ja','zh','vi'])test('저장 선택 '+saved+' 유지',async()=>{const s=setup({saved,country:'KR'});await s.start();assert.equal(s.api.get(),saved);assert.equal(s.calls.length,0);});
test('잘못된 링크는 유효한 저장 선택으로 복귀',async()=>{const s=setup({query:'?lang=invalid',saved:'ja'});await s.start();assert.equal(s.api.get(),'ja');});
test('저장소 차단 시에도 직접 링크와 수동 선택 동작',async()=>{const s=setup({query:'?lang=en',blocked:true});await s.start();s.api.choose('ko');assert.equal(s.api.get(),'ko');assert.match(s.location.href,/lang=ko/);});
test('국가 엔드포인트 404는 영어',async()=>{const s=setup({status:404,country:'KR'});await s.start();assert.equal(s.api.get(),'en');});
test('다른 호스트의 국가 응답은 무시',async()=>{const s=setup({host:'other.example',country:'KR'});await s.start();assert.equal(s.api.get(),'en');});
test('연결 실패는 영어',async()=>{const s=setup({fetcher:()=>{throw Error('offline');}});await s.start();assert.equal(s.api.get(),'en');});
test('늦게 도착한 한국 응답이 수동 영어 선택을 덮지 않음',async()=>{let release;const s=setup({fetcher:()=>new Promise(r=>release=r)});const pending=s.start();s.api.choose('en');release({ok:true,text:async()=>`h=svil.dev\nloc=KR\n`});await pending;assert.equal(s.api.get(),'en');assert.deepEqual(s.writes,[['site-lang','en']]);});
test('국가 조회는 같은 출처·자격증명 제외·리다이렉트 금지',async()=>{const s=setup();await s.start();assert.equal(s.calls[0][0],'/cdn-cgi/trace');const opts=s.calls[0][1];assert.equal(opts.credentials,'omit');assert.equal(opts.redirect,'error');assert.equal(opts.referrerPolicy,'no-referrer');assert.equal(s.writes.length,0);});
test('내부 링크만 선택 언어를 이어가고 명시 링크·외부·이미지는 보존',async()=>{const s=setup({query:'?lang=en'});function anchor(href){return{getAttribute:()=>href,setAttribute(_k,v){this.href=v;},href};}s.anchors.push(anchor('projects.html#txtone'),anchor('./?lang=ja#book'),anchor('https://www.youtube.com/@SVIL-LAB'),anchor('assets/cover.png'));await s.start();assert.equal(s.anchors[0].href,'/projects.html?lang=en#txtone');assert.equal(s.anchors[1].href,'./?lang=ja#book');assert.equal(s.anchors[2].href,'https://www.youtube.com/@SVIL-LAB');assert.equal(s.anchors[3].href,'assets/cover.png');s.api.choose('ko');assert.equal(s.anchors[0].href,'/projects.html?lang=ko#txtone');});
