import{f as e}from"./math-Cm21eNpH.js";var t={f32:`f`,i32:`i`,u32:`u`,bool:`b`,f16:`f`},n={f:`f`,i:`i`,u:`u`,h:`f`},r=class extends Error{},i=e=>e===!0?1:e===!1||e==null?0:e;function a(e,t,n={}){let a=[],o=[],s=new Set,c={...n},l=(e,t)=>{let n=e.replace(/\/\/.*$/,``).replace(/\bdefined\((\w+)\)/g,(e,t)=>t in c?`1`:`0`).replace(/[A-Za-z_]\w*/g,e=>e in c?`(${i(c[e])})`:`0`);try{return!!Function(`return (`+n+`)`)()}catch{throw new r(`${t}: #if 식이 잘못됨: ${e}`)}},u=(t,n)=>{if(s.has(t))return;s.add(t);let d=e[t];if(d===void 0)throw new r(`${n}: 셰이더 파일이 없음: ${t}`);let f=[],p=()=>f.length===0||f[f.length-1].on;if(d.split(`
`).forEach((e,n)=>{let s=`${t}:${n+1}`,d=/^\s*#(\w+)\s*(.*?)\s*$/.exec(e);if(d){let[,e,t]=d,n=f[f.length-1];if(e===`if`){let e=p(),n=e&&l(t,s);f.push({on:n,done:n,up:e})}else if(e===`elif`){let e=n.up&&!n.done&&l(t,s);n.on=e,n.done||=e}else if(e===`else`)n.on=n.up&&!n.done,n.done=!0;else if(e===`endif`)f.pop();else if(p()){if(e===`include`)u(t.replace(/["']/g,``),s);else if(e===`define`){let e=/^(\w+)\s*(.*)$/.exec(t.replace(/\/\/.*$/,``).trim());e[1]in c||(c[e[1]]=e[2]||1)}else throw new r(`${s}: 모르는 지시문 #${e}`)}}else p()&&(a.push(e.replace(/\b[A-Z][A-Z0-9_]*\b/g,e=>e in c?String(i(c[e])):e)),o.push(s))}),f.length)throw new r(`${t}: #endif 가 빠짐`)};return u(t,`(시작)`),{code:a.join(`
`),map:o}}var o=/(\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(0[xX][0-9a-fA-F]+[iu]?|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?[fhiu]?)|([A-Za-z_]\w*)|(->|&&|\|\||==|!=|<=|>=|<<|>>|\+\+|--|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|[-+*/%&|^~!<>=(){}[\],;:.@])/gy;function s(e,t){let n=[],r=0;for(o.lastIndex=0;o.lastIndex<e.length;){let i=o.lastIndex,a=o.exec(e);if(a||t(r,`읽을 수 없는 문자 '${e[i]}'`),a[1]!==void 0)for(let e of a[1])e===`
`&&r++;else n.push({k:a[2]===void 0?a[3]===void 0?`p`:`w`:`n`,s:a[0],pos:i,line:r})}return n.push({k:`e`,s:`<끝>`,pos:e.length,line:r}),n}var c=/^(vec[234]|mat[234]x[234]|array|ptr|atomic|bitcast|texture_\w+)$/,l={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},u=new Set([`=`,`+=`,`-=`,`*=`,`/=`,`%=`,`&=`,`|=`,`^=`]);function d(e,i=[]){let a=(t,n)=>{throw new r(`${i[t]??`line `+(t+1)}: ${n}
    ${e.split(`
`)[t]?.trim()}`)},o=s(e,a),d={structs:{},alias:{},consts:{},vars:{},fns:{},order:[],code:e,map:i},f=0,p=()=>o[f].s,m=()=>o[f++],h=e=>o[f].s===e,g=e=>a(o[f].line,e),_=e=>(h(e)||g(`'${e}' 가 와야 하는데 '${p()}' 가 있음`),o[f++]),v=e=>h(e)?(f++,!0):!1,y=()=>(o[f].k!==`w`&&g(`이름이 와야 하는데 '${p()}' 가 있음`),o[f++].s),b=()=>{h(`>>`)?o[f]={...o[f],s:`>`,pos:o[f].pos+1}:_(`>`)},x=()=>{let e={};for(;v(`@`);){let t=y();if(e[t]=[],v(`(`)){for(;!h(`)`);)e[t].push(w()),v(`,`);_(`)`)}}return e};function S(e){if(e.k===`num`)return Number(e.v);if(e.k===`id`){let t=d.consts[e.n];return t||a(e.line,`상수가 아님: ${e.n}`),S(t.e)}if(e.k===`un`&&e.op===`-`)return-S(e.e);if(e.k===`call`&&e.args.length===1)return Math.trunc(S(e.args[0]));if(e.k===`bin`){let t=S(e.a),n=S(e.b);return{"+":t+n,"-":t-n,"*":t*n,"/":Math.trunc(t/n),"%":t%n,"<<":t<<n,">>":t>>n}[e.op]}return a(e.line,`정수 상수식이 아님`)}function C(){let e=o[f].line,r=y(),i;if(t[r])return t[r];if(i=/^vec([234])([fiuh])$/.exec(r))return`v`+i[1]+n[i[2]];if(i=/^mat([234])x([234])[fh]$/.exec(r))return`m`+i[1]+i[2];if(r===`sampler`)return`s`;if(r===`sampler_comparison`)return`sc`;if(i=/^texture_depth_(2d|2d_array|cube|cube_array)$/.exec(r))return`D:`+i[1];if(c.test(r)&&h(`<`)){_(`<`);let e;if(i=/^vec([234])$/.exec(r))e=`v`+i[1]+C();else if(i=/^mat([234])x([234])$/.exec(r))C(),e=`m`+i[1]+i[2];else if(r===`array`){let t=C();e=`A:`+(v(`,`)&&!h(`>`)?S(w(9)):0)+`:`+t}else if(r===`ptr`)y(),_(`,`),e=`P:`+C(),v(`,`)&&y();else if(r===`atomic`)e=`X:`+C();else if(i=/^texture_storage_(\w+)$/.exec(r)){let t=y();_(`,`),e=`W:${i[1]}:${t}:${y()}`}else e=(i=/^texture_(\w+)$/.exec(r))?`T:${i[1]}:${C()}`:`B:`+C();return b(),e}return d.alias[r]?d.alias[r]:/^[A-Z]/.test(r)?`S:`+r:a(e,`모르는 타입 ${r}`)}function w(e=1){let t=T();for(;;){let n=p(),r=o[f].k===`p`?l[n]:0;if(!r||r<e)return t;let i=m().line;t={k:`bin`,op:n,a:t,b:w(r+1),line:i}}}function T(){let e=o[f];if(e.k===`p`&&(e.s===`-`||e.s===`!`||e.s===`~`||e.s===`&`||e.s===`*`))return f++,{k:`un`,op:e.s,e:T(),line:e.line};let t=E();for(;;){let e=o[f].line;if(v(`.`))t={k:`mem`,e:t,m:y(),line:e};else if(v(`[`))t={k:`idx`,e:t,i:w(),line:e},_(`]`);else return t}}function E(){let e=o[f],r=e.line;if(e.k===`n`){f++;let t=/^(.*?)([fhiu]?)$/.exec(e.s),i=/^0[xX]/.test(e.s),a=i?e.s.replace(/[iu]$/,``):t[1],o=i?/[iu]$/.exec(e.s)?.[0]??``:t[2],s=!i&&(/[.eE]/.test(a)||o===`f`||o===`h`);return{k:`num`,v:Number(a),t:o?n[o]:s?`F`:`I`,line:r}}if(v(`(`)){let e=w();return _(`)`),{k:`par`,e,line:r}}if(e.k!==`w`&&g(`식이 와야 하는데 '${e.s}' 가 있음`),e.s===`true`||e.s===`false`)return f++,{k:`bool`,v:e.s===`true`,line:r};if(t[e.s]||/^vec[234][fiuh]$/.test(e.s)||/^mat[234]x[234][fh]$/.test(e.s)||c.test(e.s)&&o[f+1].s===`<`||d.alias[e.s])return{k:`ctor`,ct:C(),args:D(),line:r};if(f++,!h(`(`))return{k:`id`,n:e.s,line:r};if(/^vec[234]$/.test(e.s))return{k:`ctor`,ct:`v`+e.s[3]+`?`,args:D(),line:r};if(e.s===`array`){let e=D();return{k:`ctor`,ct:`A:${e.length}:?`,args:e,line:r}}return{k:`call`,n:e.s,args:D(),line:r}}function D(){let e=[];for(_(`(`);!h(`)`)&&(e.push(w()),v(`,`)););return _(`)`),e}function O(){let e=[],t=_(`{`).line;for(;!h(`}`);)e.push(...A());return _(`}`),{k:`block`,b:e,line:t}}function k(){let e=o[f].line,t=p();if(t===`let`||t===`const`){f++;let n=y(),r=v(`:`)?C():null;return _(`=`),{k:t,n,t:r,e:w(),line:e}}if(t===`var`)return f++,v(`<`)&&(y(),_(`>`)),{k:`var`,n:y(),t:v(`:`)?C():null,e:v(`=`)?w():null,line:e};if(t===`_`)return f++,_(`=`),{k:`expr`,e:w(),line:e};let n=T();if(v(`++`))return{k:`inc`,l:n,op:`++`,line:e};if(v(`--`))return{k:`inc`,l:n,op:`--`,line:e};if(u.has(p()))return{k:`set`,l:n,op:m().s,e:w(),line:e};if(p()===`<<`||p()===`>>`){let t=m().s;return _(`=`),{k:`set`,l:n,op:t+`=`,e:w(),line:e}}return{k:`expr`,e:n,line:e}}function A(){let e=o[f].line,t=p(),n;if(v(`;`))return[];if(t===`{`)return[O()];if(t===`if`){f++;let t=w(),n=O(),r=null;return v(`else`)&&(r=h(`if`)?A()[0]:O()),[{k:`if`,c:t,a:n,b:r,line:e}]}if(t===`for`){f++,_(`(`);let t=h(`;`)?null:k();_(`;`);let n=h(`;`)?null:w();_(`;`);let r=h(`)`)?null:k();return _(`)`),[{k:`for`,init:t,c:n,step:r,body:O(),line:e}]}if(t===`while`)return f++,[{k:`while`,c:w(),body:O(),line:e}];if(t===`loop`)return f++,[{k:`while`,c:{k:`bool`,v:!0,line:e},body:O(),line:e}];if(t===`switch`){f++;let t=w(),n=[];for(_(`{`);!v(`}`);){let e=[];if(v(`default`))e.push(null);else{_(`case`);do e.push(v(`default`)?null:w());while(v(`,`)&&!h(`:`)&&!h(`{`))}v(`:`),n.push({vals:e,body:O()})}return[{k:`switch`,e:t,cases:n,line:e}]}return t===`return`?(f++,n={k:`ret`,e:h(`;`)?null:w(),line:e}):t===`discard`||t===`break`||t===`continue`?(f++,n={k:t,line:e}):n=k(),_(`;`),[n]}for(let e=0;e<o.length-1;e++)o[e].s===`struct`&&(d.structs[o[e+1].s]=null);for(;o[f].k!==`e`;){if(v(`;`))continue;let e=o[f].pos,t=x(),n=o[f].line,r=p();if(r===`enable`||r===`requires`||r===`diagnostic`)for(;!v(`;`);)f++;else if(r===`struct`){f++;let e=y(),t=[];for(_(`{`);!h(`}`);){let e=x(),n=y();if(_(`:`),t.push({n,t:C(),at:e}),!v(`,`))break}_(`}`),d.structs[e]=t,d.order.push([`struct`,e])}else if(r===`alias`){f++;let e=y();_(`=`),d.alias[e]=C(),_(`;`)}else if(r===`const`||r===`override`){f++;let e=y(),t=v(`:`)?C():null;_(`=`),d.consts[e]={n:e,t,e:w(),line:n},d.order.push([`const`,e]),_(`;`)}else if(r===`const_assert`)for(;!v(`;`);)f++;else if(r===`var`){f++;let r=`handle`,i=null;v(`<`)&&(r=y(),v(`,`)&&(i=y()),_(`>`));let a=y(),o=v(`:`)?C():null,s=v(`=`)?w():null;d.vars[a]={n:a,t:o,e:s,space:r,access:i,pos:e,at:t,line:n},d.order.push([`var`,a]),_(`;`)}else if(r===`fn`){f++;let e=y(),r=[];for(_(`(`);!h(`)`);){let e=x(),t=y();if(_(`:`),r.push({n:t,t:C(),at:e}),!v(`,`))break}_(`)`);let i=null,a={};v(`->`)&&(a=x(),i=C()),d.fns[e]={n:e,params:r,ret:i,ra:a,at:t,body:O(),line:n,stage:t.vertex?`vertex`:t.fragment?`fragment`:t.compute?`compute`:null},d.order.push([`fn`,e])}else g(`전역 선언이 아님: '${r}'`)}return d.constInt=S,d}function f(e,t){if(Array.isArray(e))for(let n of e)f(n,t);else if(e&&typeof e==`object`){e.k&&t(e);for(let n in e){let r=e[n];r&&typeof r==`object`&&f(r,t)}}}function p(e,t){if(t.uses)return t.uses;let n=new Set(t.params.map(e=>e.n)),r=new Set,i=new Set,a=new Set;f(t.body,e=>{(e.k===`let`||e.k===`var`||e.k===`const`)&&n.add(e.n)});let o=e=>{for(let t of(e??``).matchAll(/S:(\w+)/g))a.add(t[1])};return t.params.forEach(e=>o(e.t)),o(t.ret),f(t.body,t=>{t.k===`id`&&!n.has(t.n)&&(e.vars[t.n]||e.consts[t.n])&&r.add(t.n),t.k===`call`&&(e.fns[t.n]?i.add(t.n):e.structs[t.n]&&a.add(t.n)),o(t.t),o(t.ct)}),t.uses={g:r,calls:i,types:a}}function m(e,t){let n=[],i=new Set,a=new Set,o={},s=t=>{if(o[t]===2)return;if(o[t]===1)throw new r(`재귀 호출: ${t}`);o[t]=1;let c=e.fns[t];if(!c)throw new r(`함수가 없음: ${t}`);let l=p(e,c);l.calls.forEach(s),l.g.forEach(e=>i.add(e)),l.types.forEach(e=>a.add(e)),o[t]=2,n.push(t)};s(t);let c=t=>f(t,t=>{t.k===`id`&&e.consts[t.n]&&!i.has(t.n)&&(i.add(t.n),c(e.consts[t.n].e))});for(let t of[...i])c(e.consts[t]?.e),c(e.vars[t]?.e);let l=t=>{for(let n of e.structs[t]??[])for(let e of n.t.matchAll(/S:(\w+)/g))a.has(e[1])||(a.add(e[1]),l(e[1]))};for(let t of i)for(let n of(e.vars[t]?.t??``).matchAll(/S:(\w+)/g))a.add(n[1]);return[...a].forEach(l),{fns:n,globals:i,types:a}}var h=e=>e.space===`handle`||e.space===`uniform`||e.space===`storage`;function g(e){let t=e.order.filter(e=>e[0]===`var`).map(t=>e.vars[t[1]]).filter(h),n=``,r=0;return t.forEach((t,i)=>{t.binding=i,n+=e.code.slice(r,t.pos)+`@group(0) @binding(${i}) `,r=t.pos}),n+e.code.slice(r)}function _(e,t){let n=new Map;for(let r of t)for(let t of m(e,r).globals){let r=e.vars[t];r&&h(r)&&n.set(t,r)}return[...n.values()].sort((e,t)=>e.binding-t.binding)}function v(e,t){let n;if(/^[fiu]$/.test(t)||t[0]===`X`)return{align:4,size:4};if(n=/^v([234])/.exec(t))return{align:n[1]===`2`?8:16,size:n[1]*4};if(n=/^m(\d)(\d)$/.exec(t)){let e=n[2]===`2`?8:16;return{align:e,size:n[1]*e}}if(t.startsWith(`A:`)){let[,n,r]=/^A:(\d+):(.*)$/.exec(t),i=v(e,r),a=Math.ceil(i.size/i.align)*i.align;return{align:i.align,size:Math.max(1,+n)*a,stride:a,n:+n,elem:r}}if(t.startsWith(`S:`)){let n=e.structs[t.slice(2)],r=0,i=4,a={};for(let t of n){let n=v(e,t.t);r=Math.ceil(r/n.align)*n.align,a[t.n]={offset:r,t:t.t,...n},r+=n.size,i=Math.max(i,n.align)}return{align:i,size:Math.ceil(r/i)*i,fields:a}}throw new r(`배치를 알 수 없는 타입 ${t}`)}var y=1,b=()=>y++,x={r8unorm:1,rg8unorm:2,rgba8unorm:4,"rgba8unorm-srgb":4,bgra8unorm:4,rgb10a2unorm:4,rg11b10ufloat:4,rgb9e5ufloat:4,r16float:2,rg16float:4,rgba16float:8,r32float:4,rg32float:8,rgba32float:16,r32uint:4,depth32float:4,depth24plus:4},S=e=>e.startsWith(`depth`),C=e=>e.startsWith(`bc`),w=class{constructor(e,t){this.id=b(),this.tex=e,this.mip=t.mip??0,this.mips=t.mips??1,this.layer=t.layer??0,this.dim=t.dim??`2d`,this.all=!!t.all}},T=class{constructor(e,t){this.id=b(),this.gpu=e,this.label=t.label??`tex`,this.fmt=t.fmt,[this.w,this.h,this.d]=[t.size[0],t.size[1]??1,t.size[2]??1],this.dim=t.dim??`2d`,this.samples=t.samples??1,this.storage=!!t.storage,this.sampled=t.sampled??!0,this.target=t.target??!C(t.fmt);let n=Math.floor(Math.log2(Math.max(this.w,this.h,this.dim===`3d`?this.d:1)))+1;this.mips=t.mips===!0?n:Math.min(t.mips??1,n),this.views=new Map}view(e={}){let t=`${e.mip??0},${e.mips??1},${e.layer??0},${e.dim??`2d`},${+!!e.all}`,n=this.views.get(t);return n||this.views.set(t,n=new w(this,e)),n}get size(){return[this.w,this.h,this.d]}get bytesAll(){let e=0;for(let t=0;t<this.mips;t++){let n=Math.max(1,this.w>>t),r=Math.max(1,this.h>>t),i=this.dim===`3d`?Math.max(1,this.d>>t):this.d;e+=C(this.fmt)?Math.ceil(n/4)*Math.ceil(r/4)*16*i:n*r*i*(x[this.fmt]??4)}return e*this.samples}},E=class{constructor(e,t,n){this.id=b(),this.gpu=e,this.struct=t,this.layout=n,this.size=Math.ceil(n.size/16)*16,this.f=new Float32Array(this.size/4),this.i=new Int32Array(this.f.buffer),this.u=new Uint32Array(this.f.buffer),this.dirty=!0}set(e){for(let t in e){let n=this.layout.fields[t];if(!n)throw Error(`${this.struct} 에 ${t} 가 없음`);let r=e[t],i=n.offset/4,a=n.t.replace(/^A:\d+:/,``),o=/[iu]$/.test(a)?a.endsWith(`i`)?this.i:this.u:this.f;if(typeof r==`number`||typeof r==`boolean`)o[i]=+r;else for(let e=0;e<r.length;e++)o[i+e]=r[e]}return this.dirty=!0,this}},D=class{constructor(e){this.files=e,this.res=new Set,this.mem=0,this.mods=new Map,this.pending=new Set,this.total=0,this.done=0,this.errors=[],this.times={},this.frame=0}own(e,t){let n=e.destroy;return e.bytes=t,this.res.add(e),this.mem+=t,e.destroy=()=>{this.res.delete(e)&&(this.mem-=t,n())},e}module(e,t={}){let n=e+`|`+JSON.stringify(t),r=this.mods.get(n);if(!r){let{code:i,map:o}=a(this.files,e,t),s=d(i,o);r={name:e,key:n,ast:s,map:o,wgsl:g(s),gl:{}},this.mods.set(n,r)}return r}ubo(e,t,n){let r=this.module(e,n);return this._ubo(new E(this,t,v(r.ast,`S:`+t)))}track(e){this.total++,this.pending.add(e);let t=()=>{this.pending.delete(e),this.done++};return e.then(t,e=>{t(),this.fail(e)}),e}fail(e){let t=String(e?.message??e);this.errors.push(t),console.error(t)}async settle(e){for(;this.pending.size;)await Promise.race(this.pending).catch(()=>{}),e?.(this.done,this.total)}async keep(){let e=this.sent??=[];e.push(this.idle()),e.length>=3&&await e.shift()}look(e,t,n){if(Array.isArray(e)){for(let n of e)if(n&&n[t]!==void 0)return n[t]}else if(e&&e[t]!==void 0)return e[t];throw Error(`${n}: '${t}' 바인딩이 비어 있음`)}time(e,t){let n=this.times[e];this.times[e]=n===void 0?t:n+(t-n)*.12}},O=[`float32-filterable`,`float32-blendable`,`timestamp-query`,`rg11b10ufloat-renderable`,`texture-compression-bc`,`texture-formats-tier1`,`shader-f16`,`subgroups`,`indirect-first-instance`],k=[`maxTextureDimension2D`,`maxTextureDimension3D`,`maxSampledTexturesPerShaderStage`,`maxStorageBufferBindingSize`,`maxBufferSize`,`maxComputeWorkgroupStorageSize`,`maxStorageTexturesPerShaderStage`,`maxStorageBuffersPerShaderStage`,`maxColorAttachmentBytesPerSample`,`maxInterStageShaderVariables`,`maxComputeInvocationsPerWorkgroup`,`maxComputeWorkgroupSizeX`],A={alpha:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}},premul:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}},add:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`one`,dstFactor:`one`}},max:{color:{srcFactor:`one`,dstFactor:`one`,operation:`max`},alpha:{srcFactor:`one`,dstFactor:`one`,operation:`max`}},mul:{color:{srcFactor:`zero`,dstFactor:`src`},alpha:{srcFactor:`zero`,dstFactor:`one`}}},j=class e extends D{kind=`webgpu`;compute_=!0;static async create(t,n,r={}){let i=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!i)return null;let a=O.filter(e=>i.features.has(e)),o={};for(let e of k)i.limits[e]!==void 0&&(o[e]=i.limits[e]);let s=await i.requestDevice({requiredFeatures:a,requiredLimits:o}),c=new e(n);return c.device=s,c.adapter=i,c.canvas=t,c.features=new Set(a),c.limits=s.limits,c.name=[i.info?.vendor,i.info?.architecture,i.info?.description].filter(Boolean).join(` `),s.lost.then(e=>{c.lost=!0,e.reason!==`destroyed`&&(c.fail(`WebGPU 장치를 잃음: `+e.message),r.onLost?.())}),s.addEventListener(`uncapturederror`,e=>c.fail(`WebGPU: `+e.error.message)),c.ctx=t.getContext(`webgpu`),c.canvasFmt=navigator.gpu.getPreferredCanvasFormat(),c.ctx.configure({device:s,format:c.canvasFmt,alphaMode:`opaque`}),c.features.has(`timestamp-query`)&&r.timing!==!1&&(c.qs=s.createQuerySet({type:`timestamp`,count:256}),c.qbuf=s.createBuffer({size:2048,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),c.qread=[0,1,2].map(()=>({buf:s.createBuffer({size:2048,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),busy:!1}))),c}tex(e){let t=new T(this,e),n=0;return t.sampled&&(n|=GPUTextureUsage.TEXTURE_BINDING),t.target&&(n|=GPUTextureUsage.RENDER_ATTACHMENT),t.storage&&(n|=GPUTextureUsage.STORAGE_BINDING),t.samples===1&&(n|=GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC),t.raw=this.device.createTexture({label:t.label,size:[t.w,t.h,t.d],format:t.fmt,mipLevelCount:t.mips,sampleCount:t.samples,dimension:t.dim===`3d`?`3d`:`2d`,usage:n}),t.destroy=()=>{t.raw.destroy(),t.dead=!0},this.own(t,t.bytesAll),e.data&&this.write(t,e.data),t}write(e,t,n={}){let r=n.mip??0,i=n.w??Math.max(1,e.w>>r),a=n.h??Math.max(1,e.h>>r),o=n.d??(n.layer===void 0?e.dim===`3d`?Math.max(1,e.d>>r):e.d:1),s=C(e.fmt)?Math.ceil(i/4)*16:i*x[e.fmt],c=C(e.fmt)?Math.ceil(a/4):a;this.device.queue.writeTexture({texture:e.raw,mipLevel:r,origin:[n.x??0,n.y??0,n.layer??0]},t,{bytesPerRow:s,rowsPerImage:c},[C(e.fmt)?Math.ceil(i/4)*4:i,C(e.fmt)?Math.ceil(a/4)*4:a,o])}image(e,t,n=0){this.device.queue.copyExternalImageToTexture({source:t,flipY:!1},{texture:e.raw,origin:[0,0,n],premultipliedAlpha:!1},[t.width,t.height])}smp(e={}){let t={repeat:`repeat`,clamp:`clamp-to-edge`,mirror:`mirror-repeat`},[n,r,i]=Array.isArray(e.wrap)?e.wrap:[e.wrap,e.wrap,e.wrap],a=e.filter??`linear`,o=e.mip??`linear`,s=this.device.createSampler({magFilter:a,minFilter:a,mipmapFilter:o,addressModeU:t[n??`clamp`],addressModeV:t[r??`clamp`],addressModeW:t[i??`clamp`],maxAnisotropy:a===`linear`&&o===`linear`?e.aniso??1:1,compare:e.compare});return{id:b(),raw:s,kind:`smp`}}buf(e){let t=Math.ceil((e.size??e.data.byteLength)/4)*4,n=GPUBufferUsage,r=Array.isArray(e.kind)?e.kind:[e.kind??`storage`],i=n.COPY_DST|n.COPY_SRC;for(let e of r)i|={vertex:n.VERTEX,index:n.INDEX,storage:n.STORAGE,indirect:n.INDIRECT,uniform:n.UNIFORM,read:n.MAP_READ}[e];r.includes(`read`)&&(i=n.MAP_READ|n.COPY_DST);let a=this.device.createBuffer({label:e.label,size:t,usage:i}),o={id:b(),raw:a,size:t,kind:`buf`,destroy:()=>a.destroy()};return e.data&&this.writeBuf(o,e.data),r.includes(`read`)?o:this.own(o,t)}writeBuf(e,t,n=0){this.device.queue.writeBuffer(e.raw,n,t.buffer??t,t.byteOffset??0,t.byteLength)}_ubo(e){return e.raw=this.device.createBuffer({label:e.struct,size:e.size,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),e}_module(e){return e.raw||(e.raw=this.device.createShaderModule({label:e.name,code:e.wgsl}),e.raw.getCompilationInfo().then(t=>{for(let n of t.messages)n.type===`error`&&this.fail(`${e.map[n.lineNum-1]??e.name}: ${n.message}
    ${e.wgsl.split(`
`)[n.lineNum-1]?.trim()}`)})),e.raw}render(e){let t=this.module(e.shader,e.defines),n=this._module(t),r=e.vs??`vs`,i=e.fs===null?null:e.fs??`fs`,a=e.label??`${e.shader}:${i??r}`,o={id:b(),label:a,bindings:_(t.ast,i?[r,i]:[r]).map(e=>({name:e.n,binding:e.binding,t:e.t})),cache:new Map,raw:null,ready:!1},s=(e.targets??[]).map(e=>typeof e==`string`?{format:e}:{format:e.fmt===`canvas`?this.canvasFmt:e.fmt,blend:A[e.blend],writeMask:e.mask??15}).map(e=>e.format===`canvas`?{...e,format:this.canvasFmt}:e),c={label:a,layout:`auto`,vertex:{module:n,entryPoint:r,buffers:(e.vb??[]).map(e=>({arrayStride:e.stride,stepMode:e.step??`vertex`,attributes:e.attrs.map(e=>({shaderLocation:e.loc,format:e.fmt,offset:e.off}))}))},primitive:{topology:e.topo??`triangle-list`,cullMode:e.cull??`none`,frontFace:`ccw`,stripIndexFormat:e.topo===`triangle-strip`&&e.stripFmt?e.stripFmt:void 0},multisample:{count:e.samples??1,alphaToCoverageEnabled:!!e.a2c}};return i&&(c.fragment={module:n,entryPoint:i,targets:s}),e.depth&&(c.depthStencil={format:e.depth.fmt??`depth32float`,depthWriteEnabled:e.depth.write??!0,depthCompare:e.depth.cmp??`greater-equal`,depthBias:e.depth.bias??0,depthBiasSlopeScale:e.depth.slope??0}),e.sync?(o.raw=this.device.createRenderPipeline(c),o.ready=!0,o):(this.track(this.device.createRenderPipelineAsync(c).then(e=>{o.raw=e,o.ready=!0},e=>{throw Error(`${a} 파이프라인: ${e.message}`)})),o)}compute(e){let t=this.module(e.shader,e.defines),n=this._module(t),r=e.entry??`main`,i=e.label??`${e.shader}:${r}`,a={id:b(),label:i,compute:!0,bindings:_(t.ast,[r]).map(e=>({name:e.n,binding:e.binding,t:e.t})),cache:new Map,raw:null,ready:!1};return this.track(this.device.createComputePipelineAsync({label:i,layout:`auto`,compute:{module:n,entryPoint:r}}).then(e=>{a.raw=e,a.ready=!0},e=>{throw Error(`${i} 파이프라인: ${e.message}`)})),a}_view(e,t){if(e instanceof T)return t?t[0]===`W`?e._st??=e.raw.createView({dimension:{"2d":`2d`,"2d_array":`2d-array`,"3d":`3d`}[t.split(`:`)[1]],mipLevelCount:1}):e._full??=e.raw.createView({dimension:e.dim===`cube`?`cube`:e.dim,aspect:S(e.fmt)?`depth-only`:`all`}):e._rt??=e.raw.createView({dimension:`2d`,baseMipLevel:0,mipLevelCount:1,baseArrayLayer:0,arrayLayerCount:1});let n=t?t[0]===`W`?`_w`:`_b`:`_t`;return e[n]??=e.tex.raw.createView(e.tex.dim===`3d`?{dimension:`3d`,baseMipLevel:e.mip,mipLevelCount:t?e.mips:1}:{dimension:e.all?e.tex.dim===`cube`&&t?.[0]!==`W`?`cube`:`2d-array`:e.dim,baseMipLevel:e.mip,mipLevelCount:t&&t[0]!==`W`?e.mips:1,baseArrayLayer:e.all?0:e.layer,arrayLayerCount:e.all?e.tex.d:1})}_group(e,t){let n=``,r=[];for(let i of e.bindings){let a=this.look(t,i.name,e.label);a instanceof E&&a.dirty&&(this.device.queue.writeBuffer(a.raw,0,a.f),a.dirty=!1),r.push(a),n+=a.id+`,`}let i=e.cache.get(n);if(!i){let t=e.bindings.map((e,t)=>{let n=r[t];return{binding:e.binding,resource:n instanceof E||n.kind===`buf`?{buffer:n.raw}:n.kind===`smp`?n.raw:this._view(n,e.t)}});e.cache.size>400&&e.cache.clear(),e.cache.set(n,i=this.device.createBindGroup({label:e.label,layout:e.raw.getBindGroupLayout(0),entries:t}))}return i}begin(){this.enc=this.device.createCommandEncoder(),this.qn=0,this.qlabels=[],this.frame++}end(){let e=null;if(this.qs&&this.qn&&(e=this.qread.find(e=>!e.busy))&&(this.enc.resolveQuerySet(this.qs,0,this.qn,this.qbuf,0),this.enc.copyBufferToBuffer(this.qbuf,0,e.buf,0,this.qn*8)),this.device.queue.submit([this.enc.finish()]),this.enc=null,e){e.busy=!0;let t=this.qlabels,n=this.qn;e.buf.mapAsync(GPUMapMode.READ,0,n*8).then(()=>{let r=new BigInt64Array(e.buf.getMappedRange(0,n*8)),i={},a=r[0],o=r[0];t.forEach((e,t)=>{let n=r[t*2],s=r[t*2+1];s>n&&(i[e]=(i[e]??0)+Number(s-n)/1e6),n<a&&(a=n),s>o&&(o=s)});for(let e in this.times)!(e in i)&&e!==`GPU`&&this.time(e,0);for(let e in i)this.time(e,i[e]);this.time(`GPU`,Number(o-a)/1e6),e.buf.unmap(),e.busy=!1},()=>{e.busy=!1})}}_stamp(e){if(!this.qs||this.qn>254)return;let t=this.qn;return this.qn+=2,this.qlabels.push(e),{querySet:this.qs,beginningOfPassWriteIndex:t,endOfPassWriteIndex:t+1}}canvasView(){return{id:`canvas`,canvas:!0,raw:this.ctx.getCurrentTexture().createView()}}pass(e,t){let n=(e.color??[]).map(e=>{let t=e.view??e.tex??e,n=e.clear;return{view:t.canvas?t.raw:this._view(t,null),depthSlice:t.tex?.dim===`3d`?t.layer:void 0,loadOp:n?`clear`:`load`,storeOp:`store`,clearValue:n,resolveTarget:e.resolve?this._view(e.resolve,null):void 0}}),r=e.depth,i={label:e.label,colorAttachments:n,timestampWrites:this._stamp(e.label??`pass`)};r&&(i.depthStencilAttachment={view:this._view(r.view??r.tex,null),...r.readOnly?{depthReadOnly:!0}:{depthLoadOp:r.clear===void 0?`load`:`clear`,depthClearValue:r.clear,depthStoreOp:`store`}});let a=this.enc.beginRenderPass(i);e.viewport&&a.setViewport(...e.viewport,0,1);let o=null;t({draw:(e,t,n={})=>{e.ready&&(o!==e&&(a.setPipeline(e.raw),o=e),e.bindings.length&&a.setBindGroup(0,this._group(e,t)),(n.vb??[]).forEach((e,t)=>a.setVertexBuffer(t,e.raw)),n.ib?(a.setIndexBuffer(n.ib.raw,n.ibFmt??`uint32`),n.indirect?a.drawIndexedIndirect(n.indirect.raw,n.offset??0):a.drawIndexed(n.n,n.inst??1,n.first??0,0,0)):n.indirect?a.drawIndirect(n.indirect.raw,n.offset??0):a.draw(n.n??3,n.inst??1,n.first??0,0))},viewport:(e,t,n,r)=>a.setViewport(e,t,n,r,0,1)}),a.end()}comp(e,t){let n=this.enc.beginComputePass({label:e,timestampWrites:this._stamp(e)});t({run:(e,t,r,i=1,a=1)=>{e.ready&&(n.setPipeline(e.raw),e.bindings.length&&n.setBindGroup(0,this._group(e,t)),typeof r==`object`?n.dispatchWorkgroupsIndirect(r.raw,i??0):n.dispatchWorkgroups(r,i,a))}}),n.end()}copy(e,t){this.enc.copyTextureToTexture({texture:e.raw},{texture:t.raw},[Math.min(e.w,t.w),Math.min(e.h,t.h),Math.min(e.d,t.d)])}genMips(e,t=0){this._mip??={},this._mipSmp??=this.smp({mip:`nearest`});let n=this._mip[e.fmt]??=this.render({shader:`mip`,targets:[e.fmt],label:`mip`,sync:!0}),r=e.dim===`3d`?0:e.d;for(let i=0;i<r;i++)for(let r=Math.max(1,t+1);r<e.mips;r++)this.pass({label:`mip`,color:[{view:e.view({mip:r,layer:i}),clear:[0,0,0,0]}]},t=>t.draw(n,{tSrc:e.view({mip:r-1,layer:i}),sLin:this._mipSmp}))}async read(e,t={}){if(e.kind===`buf`){let t=this.device.createBuffer({size:e.size,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),n=this.device.createCommandEncoder();n.copyBufferToBuffer(e.raw,0,t,0,e.size),this.device.queue.submit([n.finish()]),await t.mapAsync(GPUMapMode.READ);let r=t.getMappedRange().slice(0);return t.unmap(),t.destroy(),r}let n=t.x??0,r=t.y??0,i=t.w??e.w,a=t.h??e.h,o=x[e.fmt],s=Math.ceil(i*o/256)*256,c=this.device.createBuffer({size:s*a,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),l=this.device.createCommandEncoder();l.copyTextureToBuffer({texture:e.raw,mipLevel:t.mip??0,origin:[n,r,t.layer??0],aspect:S(e.fmt)?`depth-only`:`all`},{buffer:c,bytesPerRow:s},[i,a,1]),this.device.queue.submit([l.finish()]),await c.mapAsync(GPUMapMode.READ);let u=new Uint8Array(c.getMappedRange()),d=new Uint8Array(i*a*o);for(let e=0;e<a;e++)d.set(u.subarray(e*s,e*s+i*o),e*i*o);return c.unmap(),c.destroy(),d.buffer}async idle(){await this.device.queue.onSubmittedWorkDone()}},M={f:`float`,i:`int`,u:`uint`,b:`bool`},N=new Set(`input output sample filter common partition active resource half fixed double varying attribute in out inout texture buffer shared packed smooth flat centroid patch template this union unsigned long short precise layout lowp mediump highp coherent volatile readonly writeonly subroutine interface extern external goto inline noinline public static typedef using cast namespace class enum asm sizeof superp noise mod inverse lessThan greaterThan equal notEqual not matrixCompMult outerProduct texelFetch textureLod textureGrad textureSize main uniform void discard float int uint bool hvec2 hvec3 hvec4 dvec2 dvec3 dvec4 fvec2 fvec3 fvec4`.split(` `)),P=e=>N.has(e)||e.startsWith(`gl_`)?e+`_`:e.replace(/__+/g,`_`),ee=new Set(`abs acos acosh asin asinh atan atanh ceil cos cosh degrees exp exp2 floor fract log log2 radians sign sin sinh sqrt tan tanh trunc normalize`.split(` `)),F={inverseSqrt:`inversesqrt`,round:`roundEven`,dpdx:`dFdx`,dpdy:`dFdy`,dpdxFine:`dFdx`,dpdyFine:`dFdy`,dpdxCoarse:`dFdx`,dpdyCoarse:`dFdy`,fwidth:`fwidth`,fwidthFine:`fwidth`,fwidthCoarse:`fwidth`},te=new Set(`min max clamp mix step smoothstep pow reflect faceForward`.split(` `)),I={pack2x16float:[`packHalf2x16`,`v2f`,`u`],unpack2x16float:[`unpackHalf2x16`,`u`,`v2f`],pack2x16unorm:[`packUnorm2x16`,`v2f`,`u`],unpack2x16unorm:[`unpackUnorm2x16`,`u`,`v2f`],pack2x16snorm:[`packSnorm2x16`,`v2f`,`u`],unpack2x16snorm:[`unpackSnorm2x16`,`u`,`v2f`]},ne=`float fmod_(float a, float b) { return a - b * trunc(a / b); }
vec2 fmod_(vec2 a, vec2 b) { return a - b * trunc(a / b); }
vec3 fmod_(vec3 a, vec3 b) { return a - b * trunc(a / b); }
vec4 fmod_(vec4 a, vec4 b) { return a - b * trunc(a / b); }
ivec2 sel_(ivec2 a, ivec2 b, bvec2 c) { return ivec2(c.x ? b.x : a.x, c.y ? b.y : a.y); }
ivec3 sel_(ivec3 a, ivec3 b, bvec3 c) { return ivec3(c.x ? b.x : a.x, c.y ? b.y : a.y, c.z ? b.z : a.z); }
uvec2 sel_(uvec2 a, uvec2 b, bvec2 c) { return uvec2(c.x ? b.x : a.x, c.y ? b.y : a.y); }
uvec3 sel_(uvec3 a, uvec3 b, bvec3 c) { return uvec3(c.x ? b.x : a.x, c.y ? b.y : a.y, c.z ? b.z : a.z); }
`,L=e=>e===`I`||e===`F`,R=e=>e[0]===`v`?e[2]:e[0]===`m`?`f`:e,z=(e,t)=>t===`f`||t===`F`?Number.isInteger(e)&&Math.abs(e)<1e15?e+`.0`:String(e):t===`u`?(e>>>0)+`u`:String(t===`b`?!!e:e);function B(e,t){let n=e.fns[t],i=n.stage,a=m(e,t),o=new Map,s=[];if(i===`compute`)throw new r(`${t}: compute 는 WebGL 2 로 옮길 수 없음`);let c=(n,i)=>{throw new r(`${e.map[n?.line]??t}: ${i}
    ${e.code.split(`
`)[n?.line]?.trim()??``}`)},l=e=>{for(let t=s.length-1;t>=0;t--)if(e in s[t])return s[t][e]};function u(e){if(M[e])return M[e];let t;if(t=/^v(\d)(\w)$/.exec(e))return{f:`vec`,i:`ivec`,u:`uvec`,b:`bvec`}[t[2]]+t[1];if(t=/^m(\d)(\d)$/.exec(e))return t[1]===t[2]?`mat`+t[1]:`mat${t[1]}x${t[2]}`;if(e.startsWith(`S:`))return P(e.slice(2));if(t=/^A:(\d+):(.*)$/.exec(e))return`${u(t[2])}[${t[1]}]`;if(e.startsWith(`P:`))return u(e.slice(2));throw new r(`GLSL 로 옮길 수 없는 타입 ${e}`)}let d=(e,t)=>{let n=/^A:(\d+):(.*)$/.exec(e);return n?`${u(n[2])} ${t}[${n[1]}]`:`${u(e)} ${t}`};function f(e,t){let n;return(n=/^D:(\w+)$/.exec(e))?{"2d":`sampler2D`,"2d_array":`sampler2DArray`,cube:`samplerCube`}[n[1]]+(t?`Shadow`:``):(n=/^T:(\w+):(\w)$/.exec(e),{f:``,i:`i`,u:`u`}[n[2]]+{"2d":`sampler2D`,"2d_array":`sampler2DArray`,"3d":`sampler3D`,cube:`samplerCube`}[n[1]])}function p(t){let n;return M[t]?z(0,t):(n=/^v\d(\w)$/.exec(t))?`${u(t)}(${z(0,n[1])})`:t[0]===`m`?`${u(t)}(0.0)`:(n=/^A:(\d+):(.*)$/.exec(t))?`${u(t)}(${Array(+n[1]).fill(p(n[2])).join(`, `)})`:`${u(t)}(${e.structs[t.slice(2)].map(e=>p(e.t)).join(`, `)})`}let h=e=>/^[TD]:/.test(e??``),g=e=>e===`s`||e===`sc`;function _(t){if(t.pair)return t.pair;let n={},r=e=>e?.k===`id`?e.n:null,i=e=>t.params.findIndex(t=>t.n===e),a=(r,a)=>{let o=i(r);if(o<0||!h(t.params[o].t)||!a)return;let s=i(a);n[o]=s>=0?{param:s,cmp:t.params[s].t===`sc`}:{global:a,cmp:e.vars[a].t===`sc`}},o=t=>{if(Array.isArray(t))return t.forEach(o);if(t&&typeof t==`object`){if(t.k===`call`){if(/^textureSample/.test(t.n))a(r(t.args[0]),r(t.args[1]));else if(e.fns[t.n]){let n=_(e.fns[t.n]);for(let e in n)a(r(t.args[e]),n[e].global??r(t.args[n[e].param]))}}for(let e in t)t[e]&&typeof t[e]==`object`&&o(t[e])}};return o(t.body),t.pair=n}function y(t,n){let r=e.vars[t];if(!n){for(let e of o.values())if(e.tex===t&&!e.cmp)return e.u}let i=t+`_`+(n??`n`);return o.has(i)||o.set(i,{u:i,tex:t,smp:n??null,cmp:!!n&&e.vars[n].t===`sc`,t:r.t}),i}function b(t,n){t.k!==`id`&&c(t,`텍스처 자리에는 이름만 쓸 수 있음`);let r=l(t.n);if(r)return{s:r.s,t:r.t};let i=e.vars[t.n];return i||c(t,`텍스처가 없음: ${t.n}`),{s:y(t.n,n),t:i.t}}let x=(e,t,n)=>{if(L(e.t)){let r=R(t);return r===`b`&&c(n,`bool 자리에 숫자`),z(e.v,r)}return e.t!==t&&c(n,`타입이 다름: ${t} 가 와야 하는데 ${e.t}`),e.s},S=e=>L(e.t)?{t:e.t===`F`?`f`:`i`,s:z(e.v,e.t===`F`?`f`:`i`)}:e,C={"+":(e,t)=>e+t,"-":(e,t)=>e-t,"*":(e,t)=>e*t,"/":(e,t)=>e/t,"%":(e,t)=>e%t,"<<":(e,t)=>e<<t,">>":(e,t)=>e>>t,"&":(e,t)=>e&t,"|":(e,t)=>e|t,"^":(e,t)=>e^t},w={"<":`lessThan`,">":`greaterThan`,"<=":`lessThanEqual`,">=":`greaterThanEqual`,"==":`equal`,"!=":`notEqual`};function T(e){let t=k(e.a),n=k(e.b),r=e.op;if(L(t.t)&&L(n.t)){let e=t.t===`F`||n.t===`F`?`F`:`I`;if(C[r]){let i=C[r](t.v,n.v);return{t:e,v:e===`I`?Math.trunc(i):i}}return{t:`b`,s:`(${z(t.v,`f`)} ${r} ${z(n.v,`f`)})`}}if(r===`<<`||r===`>>`)return{t:S(t).t,s:`(${S(t).s} ${r} ${L(n.t)?z(n.v,`u`):n.s})`};if(L(t.t)&&(t={t:R(n.t),s:x(t,R(n.t),e)}),L(n.t)&&(n={t:R(t.t),s:x(n,R(t.t),e)}),r===`&&`||r===`||`)return(t.t!==`b`||n.t!==`b`)&&c(e,`${r} 는 bool 만 받음`),{t:`b`,s:`(${t.s} ${r} ${n.s})`};if(w[r])return t.t!==n.t&&c(e,`비교 타입이 다름: ${t.t}, ${n.t}`),t.t[0]===`v`?{t:`v`+t.t[1]+`b`,s:`${w[r]}(${t.s}, ${n.s})`}:{t:`b`,s:`(${t.s} ${r} ${n.s})`};if((r===`&`||r===`|`)&&t.t===`b`)return{t:`b`,s:`(${t.s} ${r+r} ${n.s})`};let i;if(t.t===n.t?i=t.t:t.t[0]===`m`&&n.t[0]===`v`&&r===`*`&&n.t[1]===t.t[1]?i=`v`+t.t[2]+`f`:t.t[0]===`v`&&n.t[0]===`m`&&r===`*`&&t.t[1]===n.t[2]?i=`v`+n.t[1]+`f`:t.t[0]===`m`&&n.t[0]===`m`&&r===`*`&&t.t[1]===n.t[2]?i=`m`+n.t[1]+t.t[2]:t.t.length>1&&R(t.t)===n.t?i=t.t:n.t.length>1&&R(n.t)===t.t?i=n.t:c(e,`'${r}' 를 쓸 수 없는 타입: ${t.t}, ${n.t}`),r===`%`&&R(i)===`f`){let e=e=>e.t===i?e.s:`${u(i)}(${e.s})`;return{t:i,s:`fmod_(${e(t)}, ${e(n)})`}}return{t:i,s:`(${t.s} ${r} ${n.s})`}}function E(e){let t=e.ct,n=e.args.map(k);if(t.startsWith(`B:`)){let e=t.slice(2),r=S(n[0]),i=R(r.t),a=R(e);return{t:e,s:`${i===a?``:i===`f`?a===`u`?`floatBitsToUint`:`floatBitsToInt`:a===`f`?i===`u`?`uintBitsToFloat`:`intBitsToFloat`:u(e)}(${r.s})`}}if(t.endsWith(`?`)){let e=n.find(e=>!L(e.t)),r=e?R(e.t):n.some(e=>e.t===`F`)?`f`:`i`;t=t.startsWith(`A:`)?t.slice(0,-1)+(e?e.t:r):t.slice(0,-1)+r}if(!n.length)return{t,s:p(t)};if(t.startsWith(`A:`)){let r=/^A:\d+:(.*)$/.exec(t)[1];return{t,s:`${u(t)}(${n.map(t=>x(t,r,e)).join(`, `)})`}}let r=R(t);return{t,s:`${u(t)}(${n.map(e=>L(e.t)?z(e.v,r===`b`?`i`:r):e.s).join(`, `)})`}}function D(e){let t=e.n,n=e.args;if(t===`textureDimensions`){let t=b(n[0]),r=t.t.split(`:`)[1],i=n[1]?x(k(n[1]),L(k(n[1]).t)?`i`:k(n[1]).t,e):`0`;return r===`3d`?{t:`v3u`,s:`uvec3(textureSize(${t.s}, int(${i})))`}:{t:`v2u`,s:`uvec2(textureSize(${t.s}, int(${i}))${r===`2d_array`?`.xy`:``})`}}if(t===`textureNumLayers`)return{t:`u`,s:`uint(textureSize(${b(n[0]).s}, 0).z)`};let r=(e,t)=>{let n=k(e);return L(n.t)?z(n.v,t):n.t===t?n.s:`${M[t]}(${n.s})`};if(t===`textureLoad`){let e=b(n[0]),[,t,i]=e.t.split(`:`),a=t===`2d_array`,o=k(n[1]),s=t===`3d`?`ivec3`:`ivec2`,c=o.t===(t===`3d`?`v3i`:`v2i`)?o.s:`${s}(${o.s})`,l=a?`texelFetch(${e.s}, ivec3(${c}, ${r(n[2],`i`)}), ${r(n[3],`i`)})`:`texelFetch(${e.s}, ${c}, ${r(n[2],`i`)})`;return e.t[0]===`D`?{t:`f`,s:l+`.r`}:{t:`v4`+i,s:l}}let i=n[1].k===`id`?l(n[1].n)?null:n[1].n:c(e,`샘플러 자리에는 이름만 쓸 수 있음`),a=b(n[0],i),o=a.t.split(`:`)[1],s=/array/.test(o),u=a.t[0]===`D`,d=x(k(n[2]),o===`3d`||o.startsWith(`cube`)?`v3f`:`v2f`,e),f=n.slice(s?4:3),p=s?`vec3(${d}, ${r(n[3],`f`)})`:d,m=e=>u?{t:`f`,s:e+`.r`}:{t:`v4f`,s:e};if(t===`textureSampleCompare`||t===`textureSampleCompareLevel`){let e=r(f[0],`f`),n=t===`textureSampleCompareLevel`&&o!==`cube`;return{t:`f`,s:`${n?`textureGrad`:`texture`}(${a.s}, vec${s||o===`cube`?4:3}(${p}, ${e})${n?`, vec2(0.0), vec2(0.0)`:``})`}}return t===`textureSample`?m(`texture(${a.s}, ${p})`):t===`textureSampleBias`?m(`texture(${a.s}, ${p}, ${r(f[0],`f`)})`):t===`textureSampleLevel`?m(`textureLod(${a.s}, ${p}, ${r(f[0],`f`)})`):t===`textureSampleGrad`?m(`textureGrad(${a.s}, ${p}, ${k(f[0]).s}, ${k(f[1]).s})`):c(e,`WebGL 2 에 없는 텍스처 함수: ${t}`)}function O(t){let n=t.n;if(/^texture[A-Z]/.test(n))return D(t);if(e.structs[n]){let r=e.structs[n];return{t:`S:`+n,s:t.args.length?`${P(n)}(${t.args.map((e,n)=>x(k(e),r[n].t,t)).join(`, `)})`:p(`S:`+n)}}if(e.fns[n]){let r=e.fns[n],i=_(r),a=[];return t.args.length!==r.params.length&&c(t,`${n} 의 인자 수가 다름`),r.params.forEach((e,n)=>{if(!g(e.t)){if(h(e.t)){let e=i[n],r=e?e.global??(l(t.args[e.param].n)?null:t.args[e.param].n):null;a.push(b(t.args[n],r).s)}else if(e.t.startsWith(`P:`)){let e=k(t.args[n]);a.push(e.s)}else a.push(x(k(t.args[n]),e.t,t.args[n]))}}),{t:r.ret??`void`,s:`${P(n)}(${a.join(`, `)})`}}let r=t.args.map(k),i=r.find(e=>!L(e.t));if(ee.has(n)||F[n]){let e=L(r[0].t)?{t:`f`,s:z(r[0].v,`f`)}:r[0];return{t:e.t,s:`${F[n]??n}(${e.s})`}}if(n===`length`){let e=S(r[0]);return{t:`f`,s:e.t===`f`?`abs(${e.s})`:`length(${e.s})`}}if(n===`select`){let e=i&&i!==r[2]?i.t:r[1].t!==`b`&&!L(r[1].t)?r[1].t:r[0].t===`F`||r[1].t===`F`?`f`:L(r[0].t)?`i`:r[0].t,n=x(r[0],e,t),a=x(r[1],e,t);return{t:e,s:r[2].t===`b`?`(${r[2].s} ? ${a} : ${n})`:`${R(e)===`f`?`mix`:`sel_`}(${n}, ${a}, ${r[2].s})`}}if(te.has(n)){let e=(n===`mix`?r.slice(0,2).find(e=>!L(e.t))??i:i)?.t??(r.every(e=>e.t===`I`)&&/^(min|max|clamp)$/.test(n)?`i`:`f`),a=r.map((r,i)=>n===`mix`&&i===2&&!L(r.t)&&r.t===`f`?r.s:x(r,L(r.t)?R(e):e,t));return{t:e,s:`${n===`faceForward`?`faceforward`:n}(${a.join(`, `)})`}}if(n===`saturate`){let e=S(r[0]);return{t:e.t,s:`clamp(${e.s}, 0.0, 1.0)`}}if(n===`fma`)return{t:i.t,s:`(${x(r[0],i.t,t)} * ${x(r[1],i.t,t)} + ${x(r[2],i.t,t)})`};if(n===`dot`)return{t:R(r[0].t),s:`dot(${r[0].s}, ${x(r[1],r[0].t,t)})`};if(n===`distance`)return{t:`f`,s:`distance(${r[0].s}, ${x(r[1],r[0].t,t)})`};if(n===`cross`)return{t:`v3f`,s:`cross(${r[0].s}, ${r[1].s})`};if(n===`refract`)return{t:r[0].t,s:`refract(${r[0].s}, ${r[1].s}, ${x(r[2],`f`,t)})`};if(n===`atan2`){let e=i?.t??`f`;return{t:e,s:`atan(${x(r[0],e,t)}, ${x(r[1],e,t)})`}}return n===`transpose`?{t:`m`+r[0].t[2]+r[0].t[1],s:`transpose(${r[0].s})`}:n===`determinant`?{t:`f`,s:`determinant(${r[0].s})`}:n===`all`||n===`any`?{t:`b`,s:r[0].t===`b`?r[0].s:`${n}(${r[0].s})`}:I[n]?{t:I[n][2],s:`${I[n][0]}(${x(r[0],I[n][1],t)})`}:c(t,`모르는 함수: ${n}`)}function k(t){switch(t.k){case`num`:return L(t.t)?{t:t.t,v:t.v}:{t:t.t,s:z(t.v,t.t)};case`bool`:return{t:`b`,s:String(t.v)};case`par`:return k(t.e);case`id`:{let n=l(t.n);if(n)return n.v===void 0?{t:n.t,s:n.s}:{t:n.t,v:n.v};let r=e.consts[t.n];if(r)return A(r);let i=e.vars[t.n];return i||c(t,`이름이 없음: ${t.n}`),{t:i.t,s:P(t.n)}}case`un`:{let e=k(t.e);return t.op===`&`?e:t.op===`*`?{t:e.t.startsWith(`P:`)?e.t.slice(2):e.t,s:e.s}:t.op===`-`&&L(e.t)?{t:e.t,v:-e.v}:t.op===`!`?e.t===`b`?{t:`b`,s:`(!${e.s})`}:{t:e.t,s:`not(${e.s})`}:{t:e.t,s:`(${t.op}${S(e).s})`}}case`bin`:return T(t);case`mem`:{let n=k(t.e),r=n.t.startsWith(`P:`)?n.t.slice(2):n.t;if(r.startsWith(`S:`)){let i=e.structs[r.slice(2)].find(e=>e.n===t.m);return i||c(t,`${r.slice(2)} 에 ${t.m} 이 없음`),{t:i.t,s:`${n.s}.${P(t.m)}`}}return r[0]!==`v`&&c(t,`.${t.m} 을 쓸 수 없는 타입 ${r}`),{t:t.m.length===1?r[2]:`v`+t.m.length+r[2],s:`${n.s}.${t.m}`}}case`idx`:{let e=k(t.e),n=k(t.i),r=e.t.startsWith(`P:`)?e.t.slice(2):e.t,i=`${e.s}[${L(n.t)?z(n.v,`i`):n.s}]`;return r.startsWith(`A:`)?{t:/^A:\d+:(.*)$/.exec(r)[1],s:i}:{t:r[0]===`m`?`v`+r[2]+`f`:r[2],s:i}}case`ctor`:return E(t);case`call`:return O(t)}return c(t,`모르는 식 ${t.k}`)}function A(e){if(e.r)return e.r;let t=k(e.e);return e.r=L(t.t)&&!e.t?{t:t.t,v:t.v}:{t:e.t??t.t,s:P(e.n)}}let j=(e,t,n={})=>{let r=P(e);return s[s.length-1][e]={t,s:r,...n},r};function N(e){if(e.k===`let`||e.k===`const`){let t=k(e.e);if(e.k===`const`&&L(t.t)&&!e.t)return j(e.n,t.t,{v:t.v}),``;let n=e.t??S(t).t,r=x(L(t.t)?t:{...t,t:t.t.startsWith(`P:`)?t.t.slice(2):t.t},n,e);return`${d(n,j(e.n,n))} = ${r}`}if(e.k===`var`){let t=e.e?k(e.e):null,n=e.t??S(t).t,r=t?x(t,n,e):p(n);return`${d(n,j(e.n,n))} = ${r}`}if(e.k===`inc`)return k(e.l).s+e.op;if(e.k===`expr`)return k(e.e).s??``;if(e.k===`set`){let t=k(e.l),n=t.t.startsWith(`P:`)?t.t.slice(2):t.t,r=k(e.e);return e.op===`=`?`${t.s} = ${x(r,n,e)}`:e.op===`<<=`||e.op===`>>=`?`${t.s} ${e.op} ${L(r.t)?z(r.v,`u`):r.s}`:e.op===`%=`&&R(n)===`f`?`${t.s} = fmod_(${t.s}, ${x(r,n,e)})`:L(r.t)?`${t.s} ${e.op} ${z(r.v,R(n))}`:(r.t!==n&&r.t!==R(n)&&(e.op!==`*=`||r.t[0]!==`m`)&&c(e,`대입 타입이 다름: ${n} ${e.op} ${r.t}`),`${t.s} ${e.op} ${r.s}`)}return c(e,`모르는 문장 ${e.k}`)}let B=(e,t)=>{let n=k(e);return n.t!==`b`&&c(t,`조건이 bool 이 아님: ${n.t}`),n.s};function V(e,t){s.push({});let n=e.b.map(e=>U(e,t+`  `)).join(``);return s.pop(),`{
${n}${t}}`}let H=null;function U(e,t){switch(e.k){case`block`:return`${t}${V(e,t)}
`;case`if`:return`${t}if (${B(e.c,e)}) ${V(e.a,t)}${e.b?` else `+(e.b.k===`if`?U(e.b,t).trimStart():V(e.b,t)+`
`):`
`}`;case`while`:return`${t}while (${B(e.c,e)}) ${V(e.body,t)}
`;case`for`:{s.push({});let n=e.init?N(e.init):``,r=e.c?B(e.c,e):`true`,a=e.step?N(e.step):``,o=`${t}for (${n}; ${i===`fragment`?`(${r}) && uKeep == 0`:r}; ${a}) ${V(e.body,t)}
`;return s.pop(),o}case`switch`:{let n=S(k(e.e));return`${t}switch (${n.s}) {
${e.cases.map(r=>r.vals.map(r=>r?`${t}  case ${x(k(r),n.t,e)}:
`:`${t}  default:
`).join(``)+`${t}  ${V(r.body,t+`  `)} break;
`).join(``)}${t}}
`}case`ret`:return e.e?`${t}return ${x(k(e.e),H,e)};
`:`${t}return;
`;case`discard`:case`break`:case`continue`:return`${t}${e.k};
`}let n=N(e);return n?`${t}${n};
`:``}function re(e){let t=_(e),n=[];s.push({}),H=e.ret,e.params.forEach((e,r)=>{if(g(e.t)){s[s.length-1][e.n]={t:e.t,s:e.n};return}let i=j(e.n,e.t);h(e.t)?n.push(`${f(e.t,t[r]?.cmp)} ${i}`):e.t.startsWith(`P:`)?n.push(`inout `+d(e.t.slice(2),i)):n.push(d(e.t,i))});let r=`${e.ret?u(e.ret):`void`} ${P(e.n)}(${n.join(`, `)}) ${V(e.body,``)}
`;return s.pop(),r}let ie=e.order.filter(e=>e[0]===`struct`&&a.types.has(e[1])).map(e=>e[1]),W=[],G=new Set,K=``;s.push({});for(let[n,i]of e.order)if(a.globals.has(i)){if(n===`const`){let t=e.consts[i],n=A(t);n.s!==void 0&&(K+=`const ${d(n.t,P(i))} = ${x(k(t.e),n.t,t)};
`)}if(n===`var`){let n=e.vars[i];if(n.space===`uniform`){let t=n.t.slice(2);G.add(t),W.push({block:`B_`+i,name:i,size:v(e,n.t).size}),K+=`layout(std140) uniform B_${i} {
${e.structs[t].map(e=>`  ${d(e.t,P(e.n))};
`).join(``)}} ${P(i)};
`}else if(n.space===`private`)K+=`${d(n.t??S(k(n.e)).t,P(i))}${n.e?` = `+x(k(n.e),n.t??S(k(n.e)).t,n):``};
`;else if(n.space!==`handle`)throw new r(`${t}: WebGL 2 에 없는 변수 공간 ${n.space} (${i})`)}}let ae=a.fns.map(t=>re(e.fns[t])).join(``),q=[],J=``,Y=``,X=``,Z=[],oe=(t,n,r)=>{if(t.builtin){let e=t.builtin[0].n;return{vertex_index:`uint(gl_VertexID)`,instance_index:`uint(gl_InstanceID)`,position:`gl_FragCoord`,front_facing:`gl_FrontFacing`}[e]??c(null,`모르는 내장 입력 ${e}`)}let a=e.constInt(t.location[0]);return i===`vertex`?(q.push({loc:a,t:n}),J+=`layout(location = ${a}) in ${u(n)} a${a};
`,`a${a}`):(J+=`${R(n)!==`f`||t.interpolate?.[0]?.n===`flat`?`flat `:``}in ${u(n)} v${a};
`,`v${a}`)};n.params.forEach((t,n)=>{t.t.startsWith(`S:`)?(Y+=`  ${u(t.t)} p${n} = ${u(t.t)}(${e.structs[t.t.slice(2)].map(e=>oe(e.at,e.t)).join(`, `)});
`,Z.push(`p`+n)):Z.push(oe(t.at,t.t))});let se=(t,n,r)=>{if(t.builtin){let e=t.builtin[0].n;e===`position`?X+=`  gl_Position = ${r};
  gl_Position.y *= uFlip;
#ifndef CLIP01
  gl_Position.z = 2.0 * gl_Position.z - gl_Position.w;
#endif
`:e===`frag_depth`&&(X+=`  gl_FragDepth = ${r};
`);return}let a=e.constInt(t.location[0]);i===`vertex`?(J+=`${R(n)!==`f`||t.interpolate?.[0]?.n===`flat`?`flat `:``}out ${u(n)} v${a};
`,X+=`  v${a} = ${r};
`):(J+=`layout(location = ${a}) out ${u(n)} o${a};
`,X+=`  o${a} = ${r};
`)},Q=`${P(t)}(${Z.join(`, `)})`;n.ret?n.ret.startsWith(`S:`)?(Y+=`  ${u(n.ret)} r_ = ${Q};
`,e.structs[n.ret.slice(2)].forEach(e=>se(e.at,e.t,`r_.${P(e.n)}`))):(Y+=`  ${u(n.ret)} r_ = ${Q};
`,se(n.ra,n.ret,`r_`)):Y+=`  ${Q};
`;let $=`#version 300 es
//CLIP//
precision highp float;
precision highp int;
`,ce=new Set([...o.values()].map(e=>f(e.t,e.cmp)).concat(a.fns.flatMap(t=>e.fns[t].params.filter(e=>h(e.t)).map((e,t)=>f(e.t,!1)))));for(let e of new Set([...ce,...[...ce].map(e=>e.replace(`Shadow`,``))]))$+=`precision highp ${e};
`;$+=i===`vertex`?`uniform float uFlip;
`:`uniform int uKeep;
`;for(let e of o.values())$+=`uniform ${f(e.t,e.cmp)} ${e.u};
`;let le=ie.filter(e=>!G.has(e)).map(t=>`struct ${P(t)} {
${e.structs[t].map(e=>`  ${d(e.t,P(e.n))};
`).join(``)}};
`).join(``);return{code:$+J+le+K+ne+ae+`void main() {
${Y}${X}}
`,pairs:[...o.values()],ubos:W,attrs:q}}var V={zero:`ZERO`,one:`ONE`,sa:`SRC_ALPHA`,isa:`ONE_MINUS_SRC_ALPHA`,sc:`SRC_COLOR`},H={alpha:[`sa`,`isa`,`one`,`isa`,`FUNC_ADD`],premul:[`one`,`isa`,`one`,`isa`,`FUNC_ADD`],add:[`one`,`one`,`one`,`one`,`FUNC_ADD`],max:[`one`,`one`,`one`,`one`,`MAX`],mul:[`zero`,`sc`,`zero`,`one`,`FUNC_ADD`]},U={never:`NEVER`,less:`LESS`,equal:`EQUAL`,"less-equal":`LEQUAL`,greater:`GREATER`,"not-equal":`NOTEQUAL`,"greater-equal":`GEQUAL`,always:`ALWAYS`},re=class e extends D{kind=`webgl2`;compute_=!1;static async create(t,n,r={}){let i=t.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1});if(!i)return null;let a=new e(n);a.gl=i,a.canvas=t,a.strict=!!r.strict,a.ext={},a.canvasFmt=`rgba8unorm`;for(let e of[`EXT_color_buffer_float`,`EXT_color_buffer_half_float`,`OES_texture_float_linear`,`EXT_texture_filter_anisotropic`,`EXT_clip_control`,`EXT_disjoint_timer_query_webgl2`,`EXT_float_blend`,`OES_draw_buffers_indexed`,`EXT_texture_compression_bptc`,`KHR_parallel_shader_compile`,`WEBGL_debug_renderer_info`])a.ext[e]=i.getExtension(e);return a.ext.EXT_color_buffer_float?(a.features=new Set,a.ext.OES_texture_float_linear&&a.features.add(`float32-filterable`),a.ext.EXT_texture_compression_bptc&&a.features.add(`texture-compression-bc`),a.limits={maxTextureDimension2D:i.getParameter(i.MAX_TEXTURE_SIZE),maxSampledTexturesPerShaderStage:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS)},a.name=String(i.getParameter(a.ext.WEBGL_debug_renderer_info?.UNMASKED_RENDERER_WEBGL??i.RENDERER)),a.ext.EXT_clip_control&&a.ext.EXT_clip_control.clipControlEXT(a.ext.EXT_clip_control.LOWER_LEFT_EXT,a.ext.EXT_clip_control.ZERO_TO_ONE_EXT),t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),a.lost=!0,r.onLost?.()}),a.vao0=i.createVertexArray(),a.near=a.smp({filter:`nearest`,mip:`nearest`}),a.fbos=new Map,a.queries=[],a.st={},i.disable(i.DITHER),a):null}_f(e){let t=this.gl,n=this.ext.EXT_texture_compression_bptc;return{r8unorm:[t.R8,t.RED,t.UNSIGNED_BYTE],rg8unorm:[t.RG8,t.RG,t.UNSIGNED_BYTE],rgba8unorm:[t.RGBA8,t.RGBA,t.UNSIGNED_BYTE],"rgba8unorm-srgb":[t.SRGB8_ALPHA8,t.RGBA,t.UNSIGNED_BYTE],rgb10a2unorm:[t.RGB10_A2,t.RGBA,t.UNSIGNED_INT_2_10_10_10_REV],rg11b10ufloat:[t.R11F_G11F_B10F,t.RGB,t.UNSIGNED_INT_10F_11F_11F_REV],rgb9e5ufloat:[t.RGB9_E5,t.RGB,t.UNSIGNED_INT_5_9_9_9_REV],r16float:[t.R16F,t.RED,t.HALF_FLOAT],rg16float:[t.RG16F,t.RG,t.HALF_FLOAT],rgba16float:[t.RGBA16F,t.RGBA,t.HALF_FLOAT],r32float:[t.R32F,t.RED,t.FLOAT],rg32float:[t.RG32F,t.RG,t.FLOAT],rgba32float:[t.RGBA32F,t.RGBA,t.FLOAT],depth32float:[t.DEPTH_COMPONENT32F,t.DEPTH_COMPONENT,t.FLOAT],depth24plus:[t.DEPTH_COMPONENT24,t.DEPTH_COMPONENT,t.UNSIGNED_INT],"bc7-rgba-unorm":[n?.COMPRESSED_RGBA_BPTC_UNORM_EXT],"bc7-rgba-unorm-srgb":[n?.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT]}[e]??(()=>{throw Error(`WebGL 2 에 없는 포맷 `+e)})()}tex(e){let t=this.gl,n=new T(this,e),[r]=this._f(n.fmt);return n.samples>1?(n.rb=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,n.rb),t.renderbufferStorageMultisample(t.RENDERBUFFER,n.samples,r,n.w,n.h),n.destroy=()=>t.deleteRenderbuffer(n.rb),this.own(n,n.bytesAll)):(n.target_={"2d":t.TEXTURE_2D,"2d-array":t.TEXTURE_2D_ARRAY,"3d":t.TEXTURE_3D,cube:t.TEXTURE_CUBE_MAP}[n.dim],n.raw=t.createTexture(),this._scratch(n),n.dim===`2d`||n.dim===`cube`?t.texStorage2D(n.target_,n.mips,r,n.w,n.h):t.texStorage3D(n.target_,n.mips,r,n.w,n.h,n.d),n.base=0,n.max=1e3,n.destroy=()=>{t.deleteTexture(n.raw),n.dead=!0;for(let[e,r]of this.fbos)e.includes(`#${n.id}:`)&&(t.deleteFramebuffer(r),this.fbos.delete(e))},this.own(n,n.bytesAll),e.data&&this.write(n,e.data),n)}_scratch(e){let t=this.gl;t.activeTexture(t.TEXTURE15),t.bindTexture(e.target_,e.raw),this.st.u15=null}write(e,t,n={}){let r=this.gl,[i,a,o]=this._f(e.fmt),s=n.mip??0,c=n.w??Math.max(1,e.w>>s),l=n.h??Math.max(1,e.h>>s),u=n.layer??0,d=n.d??(n.layer===void 0?e.dim===`3d`?Math.max(1,e.d>>s):e.d:1);this._scratch(e),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1);let f=t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength);if(C(e.fmt)){e.dim===`2d`?r.compressedTexSubImage2D(r.TEXTURE_2D,s,n.x??0,n.y??0,c,l,i,f):r.compressedTexSubImage3D(e.target_,s,n.x??0,n.y??0,u,c,l,d,i,f);return}let p=o===r.FLOAT?new Float32Array(f.buffer,f.byteOffset,f.byteLength/4):o===r.HALF_FLOAT?new Uint16Array(f.buffer,f.byteOffset,f.byteLength/2):o===r.UNSIGNED_BYTE?f:new Uint32Array(f.buffer,f.byteOffset,f.byteLength/4);if(e.dim===`2d`)r.texSubImage2D(r.TEXTURE_2D,s,n.x??0,n.y??0,c,l,a,o,p);else if(e.dim===`cube`){let e=p.length/d;for(let t=0;t<d;t++)r.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+u+t,s,0,0,c,l,a,o,p.subarray(t*e,(t+1)*e))}else r.texSubImage3D(e.target_,s,n.x??0,n.y??0,u,c,l,d,a,o,p)}image(e,t,n=0){let r=this.gl,[,i,a]=this._f(e.fmt);this._scratch(e),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),e.dim===`2d`?r.texSubImage2D(r.TEXTURE_2D,0,0,0,i,a,t):r.texSubImage3D(e.target_,0,0,0,n,t.width,t.height,1,i,a,t)}smp(e={}){let t=this.gl,n=t.createSampler(),r={repeat:t.REPEAT,clamp:t.CLAMP_TO_EDGE,mirror:t.MIRRORED_REPEAT},[i,a,o]=Array.isArray(e.wrap)?e.wrap:[e.wrap,e.wrap,e.wrap],s=(e.filter??`linear`)===`linear`,c=(e.mip??`linear`)===`linear`,l=(e,r)=>t.samplerParameteri(n,e,r);return l(t.TEXTURE_MAG_FILTER,s?t.LINEAR:t.NEAREST),l(t.TEXTURE_MIN_FILTER,e.compare?s?t.LINEAR:t.NEAREST:s?c?t.LINEAR_MIPMAP_LINEAR:t.LINEAR_MIPMAP_NEAREST:c?t.NEAREST_MIPMAP_LINEAR:t.NEAREST_MIPMAP_NEAREST),l(t.TEXTURE_WRAP_S,r[i??`clamp`]),l(t.TEXTURE_WRAP_T,r[a??`clamp`]),l(t.TEXTURE_WRAP_R,r[o??`clamp`]),e.compare&&(l(t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),l(t.TEXTURE_COMPARE_FUNC,t[U[e.compare]])),e.aniso>1&&s&&this.ext.EXT_texture_filter_anisotropic&&t.samplerParameterf(n,this.ext.EXT_texture_filter_anisotropic.TEXTURE_MAX_ANISOTROPY_EXT,e.aniso),{id:b(),raw:n,kind:`smp`}}buf(e){let t=this.gl,n=Array.isArray(e.kind)?e.kind[0]:e.kind;if(n!==`vertex`&&n!==`index`)throw Error(`WebGL 2 에 없는 버퍼 종류 `+n);let r=t.createBuffer(),i=n===`index`?t.ELEMENT_ARRAY_BUFFER:t.ARRAY_BUFFER;return t.bindVertexArray(null),this.st.vao=null,t.bindBuffer(i,r),t.bufferData(i,e.data??e.size,t.STATIC_DRAW),this.own({id:b(),raw:r,size:e.size??e.data.byteLength,kind:`buf`,target:i,destroy:()=>t.deleteBuffer(r)},e.size??e.data.byteLength)}writeBuf(e,t,n=0){let r=this.gl;r.bindVertexArray(null),this.st.vao=null,r.bindBuffer(e.target,e.raw),r.bufferSubData(e.target,n,t)}_ubo(e){let t=this.gl;return e.raw=t.createBuffer(),t.bindBuffer(t.UNIFORM_BUFFER,e.raw),t.bufferData(t.UNIFORM_BUFFER,e.size,t.DYNAMIC_DRAW),e}render(e){let t=this.gl,n=this.module(e.shader,e.defines),r=e.vs??`vs`,i=e.fs===null?null:e.fs??`fs`,a=e.label??`${e.shader}:${i??r}`,o=n.gl[r]??=B(n.ast,r),s=i?n.gl[i]??=B(n.ast,i):{code:`#version 300 es
precision highp float;
void main() { }
`,pairs:[],ubos:[]},c=this.ext.EXT_clip_control?`#define CLIP01 1`:``,l=(e,n)=>{let r=t.createShader(e);return t.shaderSource(r,n.replace(`//CLIP//`,c)),t.compileShader(r),r},u=l(t.VERTEX_SHADER,o.code),d=l(t.FRAGMENT_SHADER,s.code),f=t.createProgram();t.attachShader(f,u),t.attachShader(f,d),t.linkProgram(f);let p={id:b(),label:a,prog:f,ready:!1,o:e,pairs:[],ubos:[],vaos:new Map,bindings:_(n.ast,i?[r,i]:[r]).map(e=>({name:e.n,t:e.t})),targets:(e.targets??[]).map(e=>typeof e==`string`?{fmt:e}:e)},m=()=>{for(let[e,n]of[[u,o],[d,s]])if(!t.getShaderParameter(e,t.COMPILE_STATUS)){let r=t.getShaderInfoLog(e)??``,i=+(/ERROR: \d+:(\d+)/.exec(r)?.[1]??0);throw Error(`${a} GLSL: ${r.slice(0,600)}
    ${n.code.split(`
`)[i-1]??``}`)}if(!t.getProgramParameter(f,t.LINK_STATUS))throw Error(`${a} 링크: ${t.getProgramInfoLog(f)}`);t.useProgram(f),this.st.prog=f,p.flip=t.getUniformLocation(f,`uFlip`),p.flipV=0;let e=new Map;for(let n of[...o.pairs,...s.pairs])if(!e.has(n.u)){let r=t.getUniformLocation(f,n.u);if(r===null)continue;e.set(n.u,1),t.uniform1i(r,p.pairs.length),p.pairs.push(n)}for(let e of[...o.ubos,...s.ubos])if(!p.ubos.some(t=>t.name===e.name)){let n=t.getUniformBlockIndex(f,e.block);if(n===t.INVALID_INDEX)continue;t.uniformBlockBinding(f,n,p.ubos.length),p.ubos.push(e)}t.deleteShader(u),t.deleteShader(d),p.ready=!0};if(e.sync)return m(),p;let h=this.ext.KHR_parallel_shader_compile;return this.track((async()=>{if(h)for(;!t.isContextLost()&&!t.getProgramParameter(f,h.COMPLETION_STATUS_KHR);)await new Promise(e=>setTimeout(e,4));else await null;m()})()),p}compute(e){throw Error(`WebGL 2 에는 compute 가 없음: `+e.shader)}_fbo(e,t){let n=this.gl,r=e=>e instanceof T?e.view():e,i=e.map(r),a=t?r(t):null,o=i.map(e=>`#${e.tex.id}:${e.mip}.${e.layer}`).join(``)+(a?`|#${a.tex.id}:${a.mip}.${a.layer}`:``),s=this.fbos.get(o);if(s){this._bindFbo(s);return}this.fbos.set(o,s=n.createFramebuffer()),this._bindFbo(s);let c=(e,t)=>{let r=e.tex;r.rb?n.framebufferRenderbuffer(n.FRAMEBUFFER,t,n.RENDERBUFFER,r.rb):r.dim===`2d`?n.framebufferTexture2D(n.FRAMEBUFFER,t,n.TEXTURE_2D,r.raw,e.mip):r.dim===`cube`?n.framebufferTexture2D(n.FRAMEBUFFER,t,n.TEXTURE_CUBE_MAP_POSITIVE_X+e.layer,r.raw,e.mip):n.framebufferTextureLayer(n.FRAMEBUFFER,t,r.raw,e.mip,e.layer)};i.forEach((e,t)=>c(e,n.COLOR_ATTACHMENT0+t)),a&&c(a,n.DEPTH_ATTACHMENT),n.drawBuffers(i.length?i.map((e,t)=>n.COLOR_ATTACHMENT0+t):[n.NONE]);let l=this.strict?n.checkFramebufferStatus(n.FRAMEBUFFER):n.FRAMEBUFFER_COMPLETE;l!==n.FRAMEBUFFER_COMPLETE&&this.fail(`프레임버퍼가 완전하지 않음 0x${l.toString(16)}: ${i.map(e=>e.tex.label+` `+e.tex.fmt)} ${a?.tex.label??``}`)}_bindFbo(e){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,e)}_bindTex(e,t,n){let r=this.gl,i=t instanceof T?t:t.tex,a=t instanceof T?0:t.mip,o=t instanceof T?i.mips-1:t.mip+t.mips-1;if(!(t instanceof T)&&i.d>1&&!t.all&&i.dim!==`3d`)throw Error(`WebGL 2 에서는 배열의 한 층만 읽을 수 없음: `+i.label);r.activeTexture(r.TEXTURE0+e),r.bindTexture(i.target_,i.raw),(i.base!==a||i.max!==o)&&(r.texParameteri(i.target_,r.TEXTURE_BASE_LEVEL,a),r.texParameteri(i.target_,r.TEXTURE_MAX_LEVEL,o),i.base=a,i.max=o),r.bindSampler(e,(n??this.near).raw)}_state(e){let t=this.gl,n=e.o,r=e.targets;this.st.prog!==e.prog&&(t.useProgram(e.prog),this.st.prog=e.prog);let i=this.st.canvas?1:-1;if(e.flip&&e.flipV!==i&&(t.uniform1f(e.flip,i),e.flipV=i),this.st.rp===e.id&&this.st.rpc===this.st.canvas)return;this.st.rp=e.id,this.st.rpc=this.st.canvas,n.depth?(t.enable(t.DEPTH_TEST),t.depthFunc(t[U[n.depth.cmp??`greater-equal`]]),t.depthMask(n.depth.write??!0),n.depth.bias||n.depth.slope?(t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(n.depth.slope??0,n.depth.bias??0)):t.disable(t.POLYGON_OFFSET_FILL)):(t.disable(t.DEPTH_TEST),t.depthMask(!1),t.disable(t.POLYGON_OFFSET_FILL)),t.frontFace(this.st.canvas?t.CCW:t.CW),n.cull&&n.cull!==`none`?(t.enable(t.CULL_FACE),t.cullFace(n.cull===`front`?t.FRONT:t.BACK)):t.disable(t.CULL_FACE);let a=this.ext.OES_draw_buffers_indexed,o=e=>t[V[e]];if(a&&r.length>1)r.forEach((e,n)=>{let r=e.mask??15;if(a.colorMaskiOES(n,!!(r&1),!!(r&2),!!(r&4),!!(r&8)),e.blend){let r=H[e.blend];a.enableiOES(t.BLEND,n),a.blendEquationiOES(n,t[r[4]]),a.blendFuncSeparateiOES(n,o(r[0]),o(r[1]),o(r[2]),o(r[3]))}else a.disableiOES(t.BLEND,n)});else{let e=r[0]??{},n=e.mask??15;if(t.colorMask(!!(n&1),!!(n&2),!!(n&4),!!(n&8)),e.blend){let n=H[e.blend];t.enable(t.BLEND),t.blendEquation(t[n[4]]),t.blendFuncSeparate(o(n[0]),o(n[1]),o(n[2]),o(n[3]))}else t.disable(t.BLEND)}}_vao(e,t){let n=this.gl,r=t.vb??[];if(!r.length&&!t.ib){this.st.vao!==this.vao0&&(n.bindVertexArray(this.vao0),this.st.vao=this.vao0);return}let i=r.map(e=>e.id).join()+`|`+(t.ib?.id??``),a=e.vaos.get(i);a?this.st.vao!==a&&(n.bindVertexArray(a),this.st.vao=a):(e.vaos.set(i,a=n.createVertexArray()),n.bindVertexArray(a),(e.o.vb??[]).forEach((e,t)=>{n.bindBuffer(n.ARRAY_BUFFER,r[t].raw);for(let t of e.attrs){let[,r,i,,a=1]=/^(float|unorm|snorm|uint|sint)(8|16|32)(x(\d))?$/.exec(t.fmt),o={float32:n.FLOAT,float16:n.HALF_FLOAT,unorm8:n.UNSIGNED_BYTE,snorm8:n.BYTE,unorm16:n.UNSIGNED_SHORT,snorm16:n.SHORT,uint8:n.UNSIGNED_BYTE,uint16:n.UNSIGNED_SHORT,uint32:n.UNSIGNED_INT,sint32:n.INT,sint16:n.SHORT}[r+i];n.enableVertexAttribArray(t.loc),/int/.test(r)?n.vertexAttribIPointer(t.loc,+a,o,e.stride,t.off):n.vertexAttribPointer(t.loc,+a,o,/norm/.test(r),e.stride,t.off),e.step===`instance`&&n.vertexAttribDivisor(t.loc,1)}}),t.ib&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.ib.raw),this.st.vao=a)}begin(){this.frame++,this.st={};let e=this.ext.EXT_disjoint_timer_query_webgl2,t=this.gl;if(e){let n=t.getParameter(e.GPU_DISJOINT_EXT);for(this._sum=this._sum??{};this.queries.length&&t.getQueryParameter(this.queries[0].q,t.QUERY_RESULT_AVAILABLE);){let{q:e,label:r,frame:i}=this.queries.shift(),a=t.getQueryParameter(e,t.QUERY_RESULT)/1e6;if(t.deleteQuery(e),n)continue;let o=this._sum[i]??={};o[r]=(o[r]??0)+a}for(let e in this._sum)if(+e<(this.queries[0]?.frame??this.frame)){let t=0;for(let n in this._sum[e])this.time(n,this._sum[e][n]),t+=this._sum[e][n];this.time(`GPU`,t),delete this._sum[e]}}}end(){this.gl.flush()}canvasView(){return{id:`canvas`,canvas:!0}}pass(e,t){let n=this.gl,r=(e.color??[]).map(e=>({v:e.view??e.tex??e,clear:e.clear,resolve:e.resolve})),i=r[0]?.v.canvas,a=e.depth,o=a?a.view??a.tex:null,s,c;if(i)this._bindFbo(null),s=this.canvas.width,c=this.canvas.height;else{this._fbo(r.map(e=>e.v),o);let e=r[0]?.v??o,t=e instanceof T?e:e.tex,n=e instanceof T?0:e.mip;s=Math.max(1,t.w>>n),c=Math.max(1,t.h>>n)}this.st.canvas=!!i,this.st.rp=null,n.viewport(...e.viewport??[0,0,s,c]),(r.some(e=>e.clear)||a?.clear!==void 0)&&(n.colorMask(!0,!0,!0,!0),n.depthMask(!0),r.forEach((e,t)=>{e.clear&&n.clearBufferfv(n.COLOR,t,e.clear)}),a?.clear!==void 0&&n.clearBufferfv(n.DEPTH,0,[a.clear]));let l=this.ext.EXT_disjoint_timer_query_webgl2,u=null;l&&this.queries.length<400&&(u=n.createQuery(),n.beginQuery(l.TIME_ELAPSED_EXT,u)),t({draw:(e,t,r={})=>{if(!e.ready)return;this._state(e),e.ubos.forEach((r,i)=>{let a=this.look(t,r.name,e.label);a.dirty&&=(n.bindBuffer(n.UNIFORM_BUFFER,a.raw),n.bufferSubData(n.UNIFORM_BUFFER,0,a.f),!1),n.bindBufferBase(n.UNIFORM_BUFFER,i,a.raw)}),e.pairs.forEach((n,r)=>this._bindTex(r,this.look(t,n.tex,e.label),n.smp?this.look(t,n.smp,e.label):null)),this._vao(e,r);let i={"triangle-list":n.TRIANGLES,"triangle-strip":n.TRIANGLE_STRIP,"line-list":n.LINES,"point-list":n.POINTS}[e.o.topo??`triangle-list`],a=r.inst??1;if(r.ib){let e=(r.ibFmt??`uint32`)===`uint16`;n.drawElementsInstanced(i,r.n,e?n.UNSIGNED_SHORT:n.UNSIGNED_INT,(r.first??0)*(e?2:4),a)}else n.drawArraysInstanced(i,r.first??0,r.n??3,a)},viewport:(e,t,r,i)=>n.viewport(e,t,r,i)}),u&&(n.endQuery(l.TIME_ELAPSED_EXT),this.queries.push({q:u,label:e.label??`pass`,frame:this.frame})),r.forEach((e,t)=>{e.resolve&&this._resolve(e.v,e.resolve)})}comp(){throw Error(`WebGL 2 에는 compute 가 없음`)}_resolve(e,t){let n=this.gl;this._fbo([e],null);let r=this.fbos.get(`#${(e.tex??e).id}:0.0`);this._fbo([t],null);let i=this.fbos.get(`#${(t.tex??t).id}:0.0`);n.bindFramebuffer(n.READ_FRAMEBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,i);let a=t.tex??t;n.blitFramebuffer(0,0,a.w,a.h,0,0,a.w,a.h,n.COLOR_BUFFER_BIT,n.NEAREST)}copy(e,t){let n=this.gl,r=Math.min(e.w,t.w),i=Math.min(e.h,t.h);if(S(e.fmt)){this._fbo([],e);let a=this.fbos.get(`|#${e.id}:0.0`);this._fbo([],t);let o=this.fbos.get(`|#${t.id}:0.0`);n.depthMask(!0),n.bindFramebuffer(n.READ_FRAMEBUFFER,a),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,o),n.blitFramebuffer(0,0,r,i,0,0,r,i,n.DEPTH_BUFFER_BIT,n.NEAREST),this.st.rp=null}else for(let a=0;a<(e.dim===`2d`?1:e.d);a++)this._fbo([e.dim===`2d`?e:e.view({layer:a})],null),this._scratch(t),t.dim===`2d`?n.copyTexSubImage2D(n.TEXTURE_2D,0,0,0,0,0,r,i):t.dim===`cube`?n.copyTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,0,0,r,i):n.copyTexSubImage3D(t.target_,0,0,0,a,0,0,r,i)}genMips(e){let t=this.gl;this._scratch(e),(e.base!==0||e.max!==e.mips-1)&&(t.texParameteri(e.target_,t.TEXTURE_BASE_LEVEL,0),t.texParameteri(e.target_,t.TEXTURE_MAX_LEVEL,e.mips-1),e.base=0,e.max=e.mips-1),t.generateMipmap(e.target_)}async read(e,t={}){let n=this.gl,r=t.x??0,i=t.y??0,a=t.w??e.w,o=t.h??e.h;this._fbo([e.view({mip:t.mip??0,layer:t.layer??0})],null);let s=/float/.test(e.fmt),c=a*o*4;return{rgba:await this._pull(r,i,a,o,s?n.FLOAT:n.UNSIGNED_BYTE,s?new Float32Array(c):new Uint8Array(c))}}async idle(){let e=this.gl;if(!this._one){let t=e.createTexture(),n=this._one=e.createFramebuffer();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,1,1),this._bindFbo(n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}this._bindFbo(this._one),await this._pull(0,0,1,1,e.UNSIGNED_BYTE,new Uint8Array(4))}async _pull(e,t,n,r,i,a){let o=this.gl,s=o.PIXEL_PACK_BUFFER,c=o.createBuffer();return o.bindBuffer(s,c),o.bufferData(s,a.byteLength,o.STREAM_READ),o.readPixels(e,t,n,r,o.RGBA,i,0),o.bindBuffer(s,null),await this._wait(),o.bindBuffer(s,c),o.getBufferSubData(s,0,a),o.bindBuffer(s,null),o.deleteBuffer(c),a}async _wait(){let e=this.gl,t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);for(e.flush();e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(e=>setTimeout(e,1));e.deleteSync(t)}};async function ie(e,t={}){if(!t.shaders)throw Error(`createGPU 에 shaders 가 없음`);let n=null;if(t.api!==`webgl2`)try{n=await j.create(e,t.shaders,t)}catch(e){console.warn(`WebGPU 를 열지 못함:`,e)}if(!n&&t.api!==`webgpu`&&(n=await re.create(e,t.shaders,t)),!n){let e=t.api===`webgpu`?`webgpu`:`gpu`;throw Object.assign(Error(t.messages?.[e]??{webgpu:`WebGPU 를 쓸 수 없음`,gpu:`WebGPU 도 WebGL 2 도 쓸 수 없음`}[e]),{code:e})}return n}async function W(t,n,r={}){let i=await t.read(n,r);if(i.rgba)return i.rgba instanceof Float32Array?i.rgba:Float32Array.from(i.rgba,e=>e/255);let a={r:1,rg:2,rgba:4}[/^(rgba|rg|r)/.exec(n.fmt)?.[1]??`r`]??1,o=r.w??n.w,s=r.h??n.h,c=new Float32Array(o*s*4),l=/32float/.test(n.fmt)?new Float32Array(i):/16float/.test(n.fmt)?new Uint16Array(i):new Uint8Array(i),u=l instanceof Uint16Array?e:l instanceof Uint8Array?e=>e/255:e=>e;for(let e=0;e<o*s;e++){for(let t=0;t<a;t++)c[e*4+t]=u(l[e*a+t]);a<4&&(c[e*4+3]=1)}return c}var G=(e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e.replace(/^.*\/shaders\//,``).replace(/\.wgsl$/,``),t])))(Object.assign({"../shaders/ice/berg.wgsl":`#include lib/common
#include lib/frame
#include solid/gbuf
#include solid/casc
#include ocean/field
struct BgP{
lo:vec4f,
hi:vec4f,
k:vec4f
}
var<uniform> P:BgP;
var tDispP:texture_2d_array<f32>;
var tIce:texture_2d<f32>;
var sRep:sampler;
struct VI{@location(0)p:vec4f,@location(1)n:vec4f,@location(2)a:vec4f,@location(3)b:vec4f,@location(4)c:vec4f,@location(5)d:vec4f}
struct VO{@builtin(position)pos:vec4f,@location(0)w:vec3f,@location(1)n:vec3f,@location(2)q:vec3f,@location(3)o:vec3f,@location(4)on:vec3f,@location(5)k:vec3f,@location(6)@interpolate(flat)d:vec4f,@location(7)@interpolate(flat)r0:vec3f,@location(8)@interpolate(flat)r1:vec3f,@location(9)@interpolate(flat)r2:vec3f}
fn dispP(x:vec2f,s:f32)-> vec3f{var d = vec3f(0.0);let cn = min(i32(O.p.y),4);for(var c = 0;c < cn;c++){let L = O.len[c].x;let lod = log2(max(s * O.p.x / L,1.0));if(lod < 6.5){d += textureSampleLevel(tDispP,sWave,x / L,c,lod).xyz;}}return d;}
struct Flo{d:vec3f,s:vec2f}
fn flo(c:vec2f,z:f32)-> Flo{var f:Flo;f.d = waveDisp(c,z,4);f.s = vec2f(waveHeight(c + vec2f(z,0.0),z,4)- waveHeight(c - vec2f(z,0.0),z,4),waveHeight(c + vec2f(0.0,z),z,4)- waveHeight(c - vec2f(0.0,z),z,4))/(2.0 * z);return f;}
fn ride(r:vec3f,s:vec2f)-> vec3f{return vec3f(r.x - s.x * r.y,r.y + dot(r.xz,s),r.z - s.y * r.y);}
fn place(i:VI)-> vec3f{let p = mix(P.lo.xyz,P.hi.xyz,i.p.xyz);let r = vec3f(dot(i.a.xyz,p),dot(i.b.xyz,p),dot(i.c.xyz,p));let c = vec3f(i.a.w,i.b.w,i.c.w);if(i.d.y <= 0.0){return c + r;}let f = flo(c.xz,i.d.y);return c + f.d + ride(r,f.s);}
@vertex fn vs(i:VI)-> VO{
let p = mix(P.lo.xyz,P.hi.xyz,i.p.xyz);let r = vec3f(dot(i.a.xyz,p),dot(i.b.xyz,p),dot(i.c.xyz,p));let c = vec3f(i.a.w,i.b.w,i.c.w);let on = octDec(i.n.xy);var o:VO;let is = 1.0 / i.d.w;o.r0 = i.a.xyz * is;o.r1 = i.b.xyz * is;o.r2 = i.c.xyz * is;var n = vec3f(dot(o.r0,on),dot(o.r1,on),dot(o.r2,on));var w = c + r;var w1 = w;
if(i.d.y > 0.0){let f = flo(c.xz,i.d.y);w = c + f.d + ride(r,f.s);w1 = c + dispP(c.xz,i.d.y)+ ride(r,f.s);n = normalize(vec3f(n.x - f.s.x * n.y,n.y + dot(n.xz,f.s),n.z - f.s.y * n.y));}
o.w = w - F.cam.xyz;o.pos = F.viewProj * vec4f(w,1.0);o.n = n;o.on = on;o.o = p * i.d.w;o.k = vec3f(i.n.z,i.n.w,i.p.w * 2.0 - 1.0);o.d = i.d;let q = F.prevViewProjN * vec4f(w1,1.0);o.q = vec3f(q.xy,max(q.w,1e-3));return o;
}
@vertex fn vsS(i:VI)-> @builtin(position)vec4f{return cascPos(place(i)- F.cam.xyz);}
struct Tri{h:f32,g:vec3f,m:f32}
fn tri(q:vec3f,w:vec3f)-> Tri{let a = textureSample(tIce,sRep,q.zy);let b = textureSample(tIce,sRep,q.xz + 0.31);let c = textureSample(tIce,sRep,q.xy + 0.67);var o:Tri;o.h = a.x * w.x + b.x * w.y + c.x * w.z;o.m = a.w * w.x + b.w * w.y + c.w * w.z;o.g = vec3f(0.0,a.z,a.y)* w.x + vec3f(b.y,0.0,b.z)* w.y + vec3f(c.y,c.z,0.0)* w.z;return o;}
fn dike(p:vec3f,n:vec3f,h:f32,w:f32,j:f32,fp:f32)-> f32{let d = dot(p,n)- h + j;let q = vnoise3(p * 0.23 + h);let k = w *(0.70 + 0.55 * q);let s =(1.0 - smoothstep(k * 0.35,k,abs(d)))* smoothstep(-0.55,0.25,q + 0.4 * vnoise3(p * 0.9));return s * mix(1.0,0.72 + 0.28 * vnoise(vec2f(d * 26.0,h)),smoothstep(0.05,0.015,fp));}
@fragment fn fsG(v:VO)-> GOut{
let no = normalize(v.on);let w0 = pow(abs(no),vec3f(5.0));let bw = w0 /(w0.x + w0.y + w0.z);let off = v.d.x * vec3f(13.7,5.1,9.3);let A = tri(v.o / P.lo.w + off,bw);let B = tri(v.o / P.hi.w + off * 1.7,bw);let C = tri(v.o /(P.hi.w * 0.19)+ off * 2.3,bw);let W = v.w + F.cam.xyz;let fp = length(fwidth(v.o));if(W.y < F.prevCam.w){discard;}
let y = W.y + A.m * 0.35;let un = smoothstep(0.10,-0.30,W.y);let wet = smoothstep(1.25,0.20,y);let nw = normalize(v.n);
let sm = max(un,wet);let g = A.g *(mix(0.075,0.20,sm)/ P.lo.w * 7.0)* 0.14 + B.g *(mix(0.055,0.060,sm)* 0.45)+ C.g *(mix(0.020,0.004,sm)* 0.55);var N = normalize(no -(g - no * dot(g,no)));N = normalize(vec3f(dot(v.r0,N),dot(v.r1,N),dot(v.r2,N))+ nw - vec3f(dot(v.r0,no),dot(v.r1,no),dot(v.r2,no)));
let j = vnoise3(v.o * 0.13 + off)* 1.3 + vnoise3(v.o * 0.41)* 0.45;let t = dot(v.o,vec3f(0.085,1.0,0.05))+ j + off.y * 3.0;let l1 = vnoise(vec2f(t * 0.62,3.5));let l2 = vnoise(vec2f(t * 2.3,9.5));let l3 = vnoise(vec2f(t * 8.7,21.5))* smoothstep(0.10,0.03,fp);let band = smoothstep(0.22,0.75,l1 * 0.75 + l2 * 0.42 + l3 * 0.20);
let jd = j * 0.22 + A.m * 0.05;let dk = max(max(dike(v.o,vec3f(0.80,0.42,-0.43),-9.6,0.22,jd,fp),dike(v.o,vec3f(0.80,0.42,-0.43),-8.9,0.09,jd,fp)),max(dike(v.o,vec3f(-0.46,0.84,0.29),21.3,0.30,jd,fp),dike(v.o,vec3f(-0.46,0.84,0.29),20.4,0.12,jd,fp)));
let crust = saturate(0.55 + nw.y * 0.75 + v.k.z * 0.5);let blue = saturate(band * 0.42 * P.k.x + dk * 0.80 * P.k.x +(1.0 - crust)* 0.34 + wet * 0.30 + v.d.z + A.m * 0.16 + B.m * 0.08);
var alb = mix(vec3f(0.835,0.880,0.905),vec3f(0.270,0.560,0.735),blue);alb *= 1.0 + B.m * 0.05 + l3 * 0.025;let dirt = smoothstep(0.62,0.88,vnoise(vec2f(t * 1.7,41.5))+ A.m * 0.35)* P.k.z;alb = mix(alb,vec3f(0.36,0.345,0.32),dirt * 0.42);
var r = mix(0.58,0.20,saturate(max(blue * 0.9,wet)));alb = mix(alb,alb * vec3f(0.74,0.90,0.95),max(wet,un));r = mix(r,0.14,wet * 0.8);
let sn = smoothstep(0.52,0.76,nw.y + A.h * 0.22 + B.h * 0.10 - 0.12 + l2 * 0.03)* smoothstep(1.3,2.6,y)* P.k.y;alb = mix(alb,vec3f(0.920,0.935,0.950),sn);r = mix(r,0.92,sn);N = normalize(mix(N,normalize(nw +(N - nw)* 0.45),sn));
let cav = mix(0.72,1.0,smoothstep(-0.05,0.45,A.h * 0.6 + B.h * 0.4));var o:GOut;o.a = vec4f(alb,v.k.x * mix(cav,1.0,sn));o.n = vec4f(N,calm(N,r));o.m = vec4f(gmotion(v.pos,v.q),0.0,5.0 + clamp(v.k.y * P.k.w * v.d.w / 6.0,0.0,0.98));return o;
}`,"../shaders/ice/bergtex.wgsl":`#include lib/common
#include lib/fullscreen
struct BT{p:vec4f}
var<uniform> P:BT;
fn wr(i:vec2i,n:i32)-> vec2i{return((i % n)+ n)% n;}
fn pn(p:vec2f,n:i32,s:i32)-> f32{
let i = vec2i(floor(p));let f = fract(p);let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);let a = wr(i,n);let b = wr(i + 1,n);let o = vec2i(s * 37,s * 91);
return mix(mix(dot(grad2(a + o),f),dot(grad2(vec2i(b.x,a.y)+ o),f - vec2f(1.0,0.0)),u.x),mix(dot(grad2(vec2i(a.x,b.y)+ o),f - vec2f(0.0,1.0)),dot(grad2(b + o),f - vec2f(1.0,1.0)),u.x),u.y)* 1.414;
}
fn np(q:vec2f,n:i32,s:i32)-> f32{return pn(q * f32(n),n,s);}
fn cup(q:vec2f,n:i32,s:i32)-> f32{let p = q * f32(n);let i = vec2i(floor(p));var m = 9.0;for(var y = -1;y < 2;y++){for(var x = -1;x < 2;x++){let c = i + vec2i(x,y);let h = hash22(wr(c,n)+ vec2i(s * 53,s * 29));let d = vec2f(c)+ 0.12 + h * 0.76 - p;m = min(m,dot(d,d));}}return min(m * 1.5,1.0);}
fn hAt(q0:vec2f)-> f32{let q = q0 + vec2f(np(q0,7,1),np(q0,7,2))* 0.022 + vec2f(np(q0,23,3),np(q0,23,4))* 0.005;return cup(q,8,1)* 0.50 + cup(q,19,2)* 0.24 + cup(q,47,3)* 0.085 + np(q,5,5)* 0.22 + np(q,13,6)* 0.10 + np(q,61,7)* 0.030 + np(q,127,8)* 0.018 + np(q,251,9)* 0.010;}
@fragment fn fs(v:FS)-> @location(0)vec4f{let e = P.p.x;return vec4f(hAt(v.uv),(hAt(v.uv + vec2f(e,0.0))- hAt(v.uv - vec2f(e,0.0)))/(2.0 * e),(hAt(v.uv + vec2f(0.0,e))- hAt(v.uv - vec2f(0.0,e)))/(2.0 * e),np(v.uv,6,11)* 0.5 + np(v.uv,17,12)* 0.35 + np(v.uv,43,13)* 0.25 + np(v.uv,131,14)* 0.18);}`,"../shaders/ice/bergwet.wgsl":`var sWave:sampler;
#include water/causmap
fn wetAt(W:vec3f,n:vec3f,dist:f32,e:f32)-> Wet{
var o:Wet;let d = L.w0.w - W.y;o.d = max(d,0.0);o.w = 0.0;o.c = 1.0;o.l = -1.0;if(d <= 0.0){return o;}let S = F.sun.xyz;let q = W.xz + S.xz *(d /(1.34 * sqrt(1.0 -(1.0 - S.y * S.y)/ 1.7956)));let fp = max(dist * F.up.w * 2.0 * F.size.w,0.001)/ 9.0 * 512.0;
o.c = mix(1.0,causAt(q,d,max(log2(fp),0.0)+ 0.6,9.0),0.85 * smoothstep(0.0,0.2,d)* exp(-d * 0.10)* mix(1.0,0.4,smoothstep(12.0,90.0,dist)));return o;
}`,"../shaders/ice/drift.wgsl":`#include lib/common
#include lib/frame
#include solid/gbuf
#include ice/snow
#include solid/casc
struct DrP{g:vec4f,k:vec4f,o:vec4f}
var<uniform> P:DrP;
var tGA:texture_2d_array<f32>;
var tGN:texture_2d_array<f32>;
var sRep:sampler;
struct VO{@builtin(position)pos:vec4f,@location(0)w:vec3f,@location(1)q:vec3f}
fn spot(vi:u32,ii:u32)-> vec4f{let ring = f32(ii +(vi & 1u));let r = P.g.z *(exp(ring * P.g.w)- 1.0);let a = P.g.x + f32(vi >> 1u)* P.g.y;let x = P.o.xy + vec2f(sin(a),-cos(a))* r;let s = snowAt(x,max((r + P.g.z)* P.g.w * 0.7,r * P.g.y));let k = smoothstep(P.k.w * 0.7,P.k.w,r);return vec4f(x.x,max(snowH(s.c),-0.03)*(1.0 - k)- 0.03 * k,x.y,s.c);}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{let p = spot(vi,ii).xyz;var o:VO;o.w = p - F.cam.xyz;o.pos = F.viewProj * vec4f(p,1.0);let c = F.prevViewProjN * vec4f(p,1.0);o.q = vec3f(c.xy,max(c.w,1e-3));return o;}
@vertex fn vsS(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> @builtin(position)vec4f{return cascPos(spot(vi,ii).xyz - vec3f(0.0,P.o.z,0.0)- F.cam.xyz);}
@fragment fn fs(v:VO)-> GOut{
let W = v.w + F.cam.xyz;let px = dpdx(v.w);let py = dpdy(v.w);let u = W.xz / P.k.y;let gx = px.xz / P.k.y;let gy = py.xz / P.k.y;let t = textureSampleGrad(tGA,sRep,u,i32(P.k.x),gx,gy);let m = textureSampleGrad(tGN,sRep,u,i32(P.k.x),gx,gy);let t2 = textureSampleGrad(tGN,sRep,vec2f(u.y,-u.x)* 0.37 + 0.31,i32(P.k.x),gx * 0.37,gy * 0.37);
let s = snowAt(W.xz,min(length(px.xz),length(py.xz)));if(W.y < -0.002 || s.c +(t.a - 0.5)* 0.09 < 0.0){discard;}
let d = s.s * snowDH(s.c);let k = smoothstep(0.0,0.10,s.c);let nt =(m.xy * 2.0 - 1.0)* 0.42 * k +(t2.xy * 2.0 - 1.0)* 0.40 * k;let n = normalize(vec3f(-d.x + nt.x,1.0,-d.y - nt.y));
var o:GOut;o.a = vec4f(sat3(vec3f(0.890,0.900,0.922)*(0.86 + 0.22 * lum(t.rgb))),m.a);o.n = vec4f(n,calm(n,0.72));o.m = vec4f(gmotion(v.pos,v.q),0.0,4.0);return o;
}`,"../shaders/ice/driftmap.wgsl":`#include lib/common
#include lib/fullscreen
struct DM{p:vec4f}
var<uniform> P:DM;
fn pn(p:vec2f,n:vec2i,s:i32)-> f32{
let i = vec2i(floor(p));let a =((i % n)+ n)% n;let b =(a + 1)% n;let o = vec2i(s * 37,s * 91);return quadG(quadXY(vec2i(a.x,b.x)+ o.x,vec2i(a.y,b.y)+ o.y),fract(p));
}
fn np(q:vec2f,x:i32,y:i32,s:i32)-> f32{return pn(q * vec2f(f32(x),f32(y)),vec2i(x,y),s);}
fn nAt(q0:vec2f)-> f32{
let q = q0 + vec2f(np(q0,5,7,1)* 0.030,np(q0,4,8,2)* 0.016);let r = 1.0 - abs(np(q,31,88,7))* 2.2;
let z = q + vec2f(np(q,23,61,11)* 0.010,np(q,19,47,12)* 0.006);let e = 1.0 - abs(np(z,13,79,13))* 2.4;
return np(q,4,9,3)* 0.60 + np(q,9,24,4)* 0.40 + np(z,21,58,5)* 0.24 + np(z,47,129,6)* 0.13 + np(z,98,263,14)* 0.065 + np(z,201,517,15)* 0.030 + r * 0.050 + e * 0.045;
}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let e = P.p.x;var a = 0.0;var g = vec2f(0.0);
for(var i = 0;i < 5;i++){let o = vec2f(f32(i32(i == 1)- i32(i == 2)),f32(i32(i == 3)- i32(i == 4)));let h = nAt(v.uv + o * e);if(i == 0){a = h;}g += o * h;}
return vec4f(a,g /(2.0 * e),np(v.uv,97,211,9)* 0.6 + np(v.uv,187,401,10)* 0.4);
}`,"../shaders/ice/ground.wgsl":`#define NEAR 1
#define PAINT 1
#define TRI 1
#include solid/ground
fn matMix(p:vec3f,n:vec3f,s:vec4f)-> Mix{
let a = fbm2(p.xz * 0.19,3);let b = fbm2(p.xz * 0.83 + 31.0,3);let c = fbm2(p.xz * 0.013 + 7.0,4);let y = p.y;let up = smoothstep(30.0,140.0,y);
let st = n.y + c * 0.10 + a * 0.05 *(1.0 - up);let rock = smoothstep(0.80,0.64,st + up * 0.015);let cliff = smoothstep(0.72,0.56,n.y + a * 0.04 + c * 0.06);let bare = smoothstep(0.24,0.44,b * 0.7 + a * 0.6 - abs(y - 0.35)* 0.9)*(1.0 - up);let wind = smoothstep(0.30,0.55,c - a * 0.25)* up * smoothstep(0.93,0.80,n.y)* 0.6;
let bed = smoothstep(-0.04,-0.14,y);let r = max(rock,wind);let g = max(bare,bed);var m:Mix;m.a = vec4f((1.0 - r)*(1.0 - g),r * cliff *(1.0 - g),r *(1.0 - cliff)*(1.0 - g),g);m.b = vec4f(0.0);let v = 1.0 + 0.10 * c;m.t = mix(vec3f(v),vec3f(v * 0.86,v * 0.86,v * 0.9),r);return m;
}
fn lift(p:vec3f,sp:f32)-> f32{if(p.y < 0.02 || p.y > 40.0){return 0.0;}let k = smoothstep(0.02,0.6,p.y);return k *(0.16 + 0.10 * gnoise(p.xz / 3.1)+ 0.05 * gnoise(p.xz / vec2f(1.7,0.8)+ 9.0)* smoothstep(0.9,0.3,sp));}
struct Paint{c:vec3f,n:vec3f,m:f32}
fn paint(W:vec3f,nb:vec3f,n:vec3f,c:vec3f,s:vec4f,dist:f32,fp:f32)-> Paint{
var o:Paint;let q = W.xz / 5.2;let i = floor(q);var d1 = 9.0;var id = 0.0;for(var y = -1;y <= 1;y++){for(var x = -1;x <= 1;x++){let g = vec2i(i)+ vec2i(x,y);let h = hash32(g);let r = vec2f(f32(x),f32(y))+ h.xy -(q - i);let d = dot(r,r);if(d < d1){d1 = d;id = h.z;}}}let det = smoothstep(9.0,2.5,fp);let far = fbm2(W.xz * 0.02,3);
let top = 1.0 - saturate(sqrt(d1));let tone = mix(0.55,mix(0.18,1.0,top)* mix(0.65,1.3,id),det)*(1.0 + far * 0.5);let nt = normalize(nb + vec3f(hash12(vec2i(i)+ 71)- 0.5,0.35,hash12(vec2i(i)+ 37)- 0.5)*(0.9 * det));let k = smoothstep(0.30,0.55,s.z +(id - 0.5)* 0.35 * det + far * 0.2)* smoothstep(0.62,0.74,nb.y + 0.06)* mix(0.75,1.0,smoothstep(1500.0,3300.0,dist))* smoothstep(60.0,260.0,dist);
let fr = mix(vec3f(0.018,0.025,0.019)* tone,vec3f(0.62,0.66,0.72),mix(0.13,smoothstep(0.60,1.0,top)* mix(0.10,0.55,id),det));let l = lum(c);o.c = mix(c,fr,k);o.n = normalize(mix(n,nt,k));o.m = select(0.0,4.0,k < 0.5 && l > 0.45 && W.y > 0.0);return o;
}`,"../shaders/ice/inside.wgsl":`const N_I = 1.31;
struct IceP{
g:vec4f,
a:vec4f,
b:vec4f,
m:vec4f,
v:vec4f,
k:vec4f,
c:vec4f,
q:vec4f
}
var<uniform> G:IceP;
var tCrack:texture_2d<f32>;
fn fresI(c0:f32)-> f32{let c = max(c0,1e-4);let g = sqrt(N_I * N_I - 1.0 + c * c);let a =(g - c)/(g + c);let b =(c *(g + c)- 1.0)/(c *(g - c)+ 1.0);return 0.5 * a * a *(1.0 + b * b);}
fn cSize(k:i32)-> f32{return select(select(3.4,0.41,k == 1),1.0,k == 0);}
fn cAt(p:vec2f,k:i32)-> vec2f{if(k == 0){return p;}if(k == 1){return vec2f(0.7986 * p.x - 0.6018 * p.y,0.6018 * p.x + 0.7986 * p.y)/ 0.41 + 3.7;}return vec2f(0.927 * p.x + 0.375 * p.y,0.927 * p.y - 0.375 * p.x)/ 3.4 + 11.3;}
struct Crk{f:f32,g:f32,s:f32,a:f32}
fn crk(p:vec2f,k:i32,l:f32)-> Crk{let t = textureSampleLevel(tCrack,sTile,cAt(p,k)* G.c.x,l);let z = cSize(k);var o:Crk;o.f = t.x * z;o.g = t.y * select(1.0,0.55,k == 2);o.s = t.z * select(1.0,0.62,k == 1);o.a = t.w;return o;}
struct Ins{c:vec3f,t:f32}
fn veil(p:vec2f,d:f32,k:i32,H:f32,T:vec3f,Ts:vec3f,sun:vec3f,amb:vec3f)-> vec4f{
let c = crk(p,k,0.0);if(c.s < 0.01){return vec4f(0.0);}let e = 0.022 * cSize(k);let gx = crk(p + vec2f(e,0.0),k,0.0).f - c.f;let gz = crk(p + vec2f(0.0,e),k,0.0).f - c.f;let gn = vec2f(gx,gz)/ max(length(vec2f(gx,gz)),1e-6);let n = normalize(vec3f(gn.x,max(c.g,0.002),gn.y));
let tp = p - gn *(c.g * d);let n1 = vnoise3(vec3f(tp * 2.1,d * 3.0 + f32(k)* 17.0))* 0.75;let n2 = vnoise3(vec3f(tp * 7.0,d * 10.0 + n1 * 1.7))* 0.7;let n3 = vnoise3(vec3f(tp * 33.0,d * 21.0 + n2))* 0.7;let dm = H * clamp(c.s * 1.25 + n1 * 0.45,0.06,1.0);
let hk = gnoise(tp * 23.0 + n1 * 0.7 + d * 1.3)* 0.6 + gnoise(tp * 67.0 + n2 * 0.9)* 0.45;let bd = smoothstep(-0.55,0.70,n1 * 1.3 + n2 * 0.55 + n3 * 0.16 + hk * 0.36);let fd = 1.0 - smoothstep(dm * 0.55,dm,d);var a = c.s *(0.04 + 0.58 * bd * bd)* fd + exp(-d / 0.016)* 0.50 * c.s;
a = 1.0 - pow(1.0 - saturate(a * G.k.x),1.0 / max(abs(dot(n,T)),0.30));let E = sun *(0.30 + 0.70 * abs(dot(n,Ts)))+ amb *(0.55 + 0.25 * bd);return vec4f(E *(0.90 * INV_PI)* exp(-G.a.xyz *(d * 2.3)),a);
}
fn sheets(o0:Ins,p0:vec2f,h:vec2f,k:i32,H:f32,T:vec3f,Ts:vec3f,sun:vec3f,amb:vec3f)-> Ins{
var o = o0;let hs = length(h);var d = 0.0;var d0 = 0.0;var f0 = 0.0;let N = G.c.y;
for(var i = 0;i < 26;i++){
let p = p0 + h * d;let c = crk(p,k,0.0);let f = c.f - c.g * d;
if(i > 0 && f * f0 < 0.0 && abs(f - f0)<(hs + c.g)*(d - d0)* 1.4 + 0.003){let x = mix(d0,d,f0 /(f0 - f));let v = veil(p0 + h * x,x,k,H,T,Ts,sun,amb);o.c += v.rgb *(v.a * o.t);o.t *= 1.0 - v.a;}
if(d >= H || o.t < 0.03){break;}f0 = f;d0 = d;d = min(d + max(abs(f)/(hs + c.g + 0.02)* 0.92,H / N),H);
}
return o;
}
fn cmul(a:vec2f,b:vec2f)-> vec2f{return vec2f(a.x * b.x - a.y * b.y,a.x * b.y + a.y * b.x);}
fn disc(u:vec2f,R:f32,s:vec2f)-> f32{let l = length(u);let c = u / max(l,1e-5);let c2 = cmul(c,c);let c3 = cmul(c2,c);let c5 = cmul(c3,c2);let a = s * 43.7;let w = 0.095 * dot(c2,vec2f(cos(a.x),sin(a.x)))+ 0.070 * dot(c3,vec2f(cos(a.y),sin(a.y)))+ 0.038 * dot(c5,vec2f(cos(a.x * 3.1),sin(a.y * 2.3)))+ 0.018 * dot(cmul(c5,c2),vec2f(cos(a.y * 5.7),sin(a.x * 4.9)));return R *(1.0 + w)- l;}
fn bubbles(o0:Ins,p0:vec2f,h:vec2f,H:f32,fp:f32,sun:vec3f,amb:vec3f,Ts:vec3f)-> Ins{
var o = o0;let v0 = p0 + h *(H * 0.4)- G.q.xy;let am = G.k.y *(0.20 * smoothstep(0.12,0.55,fbm2(p0 / 19.0 + 8.0,3)+ 0.08)+ G.q.w * exp(-dot(v0,v0)/(G.q.z * G.q.z)));if(am < 0.02){return o;}
for(var i = 0;i < 22;i++){
let g = i & 1;let j = i >> 1u;let cs = select(0.66,0.27,g == 1);let ly = vec2i(j * 57 + g * 311,j * 131);let d = H *(0.04 + 0.92 *(f32(j)+ 0.55 * hash12(ly))/ 11.0);let p = p0 + h * d;let u = p / cs + f32(g)* 7.31;let c = vec2i(floor(u));let r = hash32(c + vec2i(g * 977,13));
let ds = am *(0.75 + 0.8 * gnoise(vec2f(c)* cs * 0.9 + 4.0));if(r.z > ds){continue;}let y = hash32(c * 3 + ly);if(y.z > 0.72){continue;}
let sf =(r.xy - 0.5)* 0.30 +(y.xy - 0.5)* 0.10;let w = u - vec2f(c)- 0.5 - sf;let R = min((0.13 + 0.24 * fract(r.x * 7.7))*(0.40 + 0.75 * y.x),(0.5 - max(abs(sf.x),abs(sf.y)))* 0.80);let e = max(fp,0.0016)/ cs;let th = h *((0.010 + 0.022 * y.y)* select(1.0,0.5,g == 1))/ cs;let s0 = disc(w,R,r.xy + y.xy);let s1 = disc(w + th,R * 0.96,r.xy + y.xy);let c0 = saturate(s0 / e + 0.5);let a1 = saturate(s1 / e + 0.5);let a = max(c0,a1);if(a < 0.004){continue;}
let rim = exp(-max(s0,0.0)* cs / 0.012);let n = normalize(vec3f(w.x *(0.55 / R),1.0,w.y *(0.55 / R)));let tx = 0.86 + 0.14 * gnoise(w * 40.0 / R * 0.3 + r.xy * 31.0);let sd = mix(1.0,0.42 + 0.58 * smoothstep(0.10,1.0,length(w)/ R),smoothstep(0.0,1.5,f32(j)));let E =(sun *(0.20 + 0.80 * max(dot(n,Ts),0.0))+ amb *(0.62 + 0.30 * rim))* sd;let L = E *(INV_PI * tx * mix(0.55,0.88 + 0.16 * rim,c0))* exp(-G.a.xyz *(d * 2.3));let al = a * mix(0.55,0.96,max(rim,1.0 - c0));
o.c += L *(al * o.t);o.t *= 1.0 - al;if(o.t < 0.03){break;}
}
return o;
}
fn specks(o0:Ins,p0:vec2f,h:vec2f,H:f32,fp:f32,E:vec3f)-> Ins{
var o = o0;let fd = 1.0 - smoothstep(0.003,0.012,fp);if(fd <= 0.0){return o;}
for(var i = 0;i < 6;i++){let d = H *(0.03 + 0.15 * f32(i)+ 0.05 * f32(i * i)/ 5.0);let u =(p0 + h * d)/ 0.034 + f32(i)* 3.7;let c = vec2i(floor(u));let r = hash32(c + vec2i(i * 71,i * 29));let ds = 0.10 + 0.55 * smoothstep(0.0,0.5,gnoise(vec2f(c)* 0.021 + f32(i)* 5.0));if(r.z > ds){continue;}let R = 0.0006 + 0.0017 * fract(r.z * 37.0);let l = length(u - vec2f(c)- 0.2 - r.xy * 0.6)* 0.034;let w = max(fp * 0.6,0.0004);let a = saturate((R - l)/ w + 0.5)* min(1.0,R / w)* 0.75 * fd;o.c += E *(INV_PI * a * o.t)* exp(-G.a.xyz *(d * 2.3));o.t *= 1.0 - a;}
return o;
}`,"../shaders/ice/shard.wgsl":`#include lib/common
#include lib/frame
#include sky/atmo_lut
#include lib/aerial
#include lib/smp
#include solid/gbuf
#include solid/casc
#include water/optics
#include ice/snow
const N_I = 1.31;
struct ShP{
o:vec4f,
a:vec4f,
k:vec4f,
m:vec4f,
z:vec4f,
c:array<vec4f,16>
}
var<uniform> P:ShP;
var tShard:texture_2d<f32>;
var tProbe:texture_cube<f32>;
var tIrr:texture_cube<f32>;
var tVis:texture_2d<f32>;
var tCShadow:texture_2d<f32>;
struct VI{@location(0)p:vec4f,@location(1)n:vec4f}
struct VO{@builtin(position)pos:vec4f,@location(0)w:vec3f,@location(1)n:vec3f,@location(2)q:vec3f,@location(3)@interpolate(flat)id:f32}
@vertex fn vs(i:VI)-> VO{let p = i.p.xyz + P.o.xyz;var o:VO;o.w = p - F.cam.xyz;o.pos = F.viewProj * vec4f(p,1.0);o.n = i.n.xyz;o.id = i.p.w;let c = F.prevViewProjN * vec4f(p,1.0);o.q = vec3f(c.xy,max(c.w,1e-3));return o;}
@vertex fn vsS(i:VI)-> @builtin(position)vec4f{return cascPos(i.p.xyz + P.o.xyz - F.cam.xyz);}
@fragment fn fsS(@builtin(position)p:vec4f){let q = vec2i(p.xy);if(hash12(q)> 0.62){discard;}}
@fragment fn fsG(v:VO)-> GOut{if(v.w.y + F.cam.y < F.prevCam.w){discard;}let n = normalize(v.n);var o:GOut;o.a = vec4f(0.20,0.42,0.46,1.0);o.n = vec4f(n,0.4);o.m = vec4f(gmotion(v.pos,v.q),0.0,0.0);return o;}
fn fres(c0:f32,n:f32)-> f32{let c = max(c0,1e-4);let g2 = n * n - 1.0 + c * c;if(g2 <= 0.0){return 1.0;}let g = sqrt(g2);let a =(g - c)/(g + c);let b =(c *(g + c)- 1.0)/(c *(g - c)+ 1.0);return 0.5 * a * a *(1.0 + b * b);}
fn sh(id:i32,r:i32)-> vec4f{return textureLoad(tShard,vec2i(id,r),0);}
struct Lv{t:f32,n:vec3f,g:f32}
fn leave(id:i32,o:vec3f,d:vec3f)-> Lv{
let c = sh(id,0).xyz;let q = o - c;var r:Lv;r.t = 1e9;r.n = d;var t2 = 1e9;var d2 = 0.0;
for(var i = 2;i < 12;i++){let p = sh(id,i);if(p.w > 90.0){break;}let dn = dot(p.xyz,d);if(dn > 1e-4){let t =(p.w - dot(p.xyz,q))/ dn;if(t < r.t){t2 = r.t;d2 = dot(r.n,d);r.t = t;r.n = p.xyz;}else if(t < t2){t2 = t;d2 = dn;}}}
r.t = max(r.t,0.0);r.g = min((t2 - r.t)* d2,1.0);return r;
}
struct Hit{t:f32,id:i32,n:vec3f,l:f32}
fn enter(o:vec3f,d:vec3f,me:i32)-> Hit{
var h:Hit;h.t = 1e9;h.id = -1;h.n = vec3f(0.0,1.0,0.0);h.l = 0.0;let N = i32(P.o.w);
for(var k = 0;k < 16;k++){let s = P.c[k];if(s.w <= 0.0){continue;}let q = s.xyz - o;let b = dot(q,d);let e = dot(q,q)- b * b;if(e > s.w * s.w || b + s.w < 0.0){continue;}
for(var i = k * 12;i < min(k * 12 + 12,N);i++){if(i == me){continue;}let c = sh(i,0);let p = c.xyz - o;let u = dot(p,d);if(dot(p,p)- u * u > c.w * c.w || u + c.w < 0.0 || u - c.w > h.t){continue;}
var tn = -1e9;var tf = 1e9;var nn = vec3f(0.0);for(var j = 2;j < 12;j++){let g = sh(i,j);if(g.w > 90.0){break;}let dn = dot(g.xyz,d);let di = g.w + dot(g.xyz,p);if(abs(dn)< 1e-5){if(di < 0.0){tn = 2e9;break;}continue;}let t = di / dn;if(dn < 0.0){if(t > tn){tn = t;nn = g.xyz;}}else{tf = min(tf,t);}if(tn > tf){break;}}
if(tn < tf && tn > 1e-4 && tn < h.t){h.t = tn;h.id = i;h.n = nn;h.l = tf - tn;}}}
return h;
}
fn wav(p:vec3f,s:f32)-> vec3f{let q = p + s * 37.0;let a = vec3f(0.73,0.31,0.61);let b = vec3f(-0.42,0.79,0.45);let c = vec3f(0.29,-0.55,0.78);let d = vec3f(-0.66,-0.35,0.67);return(a *(cos(dot(q,a)* 11.0 + 2.0 * sin(dot(q,c)* 6.0))* 0.075)+ b *(cos(dot(q,b)* 23.0 + 1.7 * sin(dot(q,d)* 11.0))* 0.048)+ c *(cos(dot(q,c)* 47.0 + s * 9.0)* 0.024)+ d *(cos(dot(q,d)* 83.0 + 1.3 * sin(dot(q,a)* 21.0))* 0.016))* P.k.x;}
fn col_(p:vec3f,n:vec3f,u:vec4f)-> vec3f{let k = abs(dot(n,u.xyz));if(k > 0.6){return vec3f(0.0);}let t = normalize(cross(u.xyz,n));let a = dot(p,t);let h = dot(p,u.xyz);let w = vnoise(vec2f(a * 9.0 + u.w * 40.0,h * 2.3));return t *((cos(a * 61.0 + w * 5.0 + h * 3.0)* 0.050 + cos(a * 143.0 + w * 9.0)* 0.030)* smoothstep(-0.2,0.7,w)* P.k.x);}
struct Li{sun:vec3f,amb:vec3f}
fn skyE(n:vec3f,sun:vec3f,vis:f32)-> vec3f{return textureSampleLevel(tIrr,sLin,n,0.0).rgb * vis + sun *(max(F.sun.y,0.0)* 0.42 *(0.55 - 0.45 * n.y))* vec3f(0.92,0.97,1.05);}
fn floorAt(q:vec2f,d:vec3f,L:Li,fp:f32)-> vec3f{let s = snowAt(q,fp);let cov = smoothstep(-0.05,0.05,s.c);let S = F.sun.xyz;let fr = fres(max(-d.y,0.0),N_I);let ice =(L.sun * S.y * 0.6 + L.amb)*(INV_PI * vec3f(0.010,0.040,0.050))*(1.0 - fr)+ textureSampleLevel(tProbe,sLin,vec3f(d.x,max(-d.y,0.02),d.z),1.0).rgb * fr;let sl = s.s * snowDH(s.c);return mix(ice,snowLit(dot(normalize(vec3f(-sl.x,1.0,-sl.y)),S),L.sun,L.amb),cov);}
fn env(p:vec3f,d:vec3f,L:Li,lod:f32)-> vec3f{if(d.y < -0.004){let t = max(p.y,0.0)/ -d.y;if(t < 160.0){return floorAt(p.xz + d.xz * t + P.o.xz,d,L,0.02 + t * 0.004);}}let mu = dot(d,F.sun.xyz);return textureSampleLevel(tProbe,sLin,vec3f(d.x,max(d.y,0.0),d.z),lod).rgb + L.sun * min(exp((mu - 1.0)/ 0.0011)* 145.0,60.0);}
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
@fragment fn fs(v:VO)-> Out{
let W = v.w + F.cam.xyz;let px = dpdx(v.w);let py = dpdy(v.w);let uv0 = v.pos.xy * F.size.zw;if(W.y < F.prevCam.w){discard;}
let dist = length(v.w);let V = -v.w / dist;let id = i32(v.id + 0.5);let X = W - P.o.xyz;let e = ign(v.pos.xy,F.time.z);let fp = max(min(length(px),length(py)),0.0005);let S = F.sun.xyz;let s0 = sh(id,0);let s1 = sh(id,1);let n0 = normalize(v.n);let ab = P.a.xyz;
let vs = textureSampleLevel(tVis,sLin,(W.xz - P.m.xy)* P.m.zw + 0.5,0.0);let cs = textureSampleLevel(tCShadow,sLin,v.w.xz / 24000.0 + 0.5,0.0).r * vs.b;var L:Li;L.sun = F.sunE.xyz * cs;L.amb = skyE(vec3f(0.0,1.0,0.0),L.sun,vs.r);let sun0 = L.sun;
let hs = enter(X + n0 * 0.004,S,id);if(hs.id >= 0){L.sun *= exp(-(ab + P.a.w * 0.6)* hs.l)* 0.55;}
var ed = 9.0;var ne = n0;for(var i = 2;i < 12;i++){let p = sh(id,i);if(p.w > 90.0){break;}let c = dot(p.xyz,n0);if(c > 0.9995){continue;}let h =(p.w - dot(p.xyz,X - s0.xyz))/ sqrt(max(1.0 - c * c,1e-4));if(h < ed){ed = h;ne = p.xyz;}}
let z1 = vnoise3(X * 9.0 + s1.w * 31.0);let z2 = vnoise3(X * 37.0);let z3 = vnoise3(X * 140.0)* smoothstep(0.006,0.002,fp);let b = 0.006 + 0.016 * fract(s1.w * 17.3)+ 0.010 * max(z1,0.0);let r = saturate((ed + z2 * 0.003)/ b);var N = normalize(mix(normalize(n0 + ne),n0,smoothstep(0.0,1.0,r)));let chip = smoothstep(1.0,0.25,r + z2 * 0.35 + z3 * 0.2);
N = normalize(N + wav(X,s1.w)+ col_(X,n0,s1)+ vec3f(z2,z3,-z2)*(0.05 * chip));let nv0 = dot(N,V);if(nv0 < 0.03){N = normalize(N + V *(0.03 - nv0));}let nv = max(dot(N,V),0.03);let F0 = fres(nv,N_I);
let Rv = reflect(-V,N);let H1 = normalize(V + S);let nh = saturate(dot(N,H1));let a2 = 0.0030 + 0.03 * chip;let dg = nh * nh *(a2 - 1.0)+ 1.0;let spec = L.sun *(a2 * INV_PI /(dg * dg)* 0.25 / max(nv,0.1)* fres(max(dot(V,H1),0.0),N_I)* smoothstep(0.0,0.1,dot(N,S)));var C = env(X,Rv,L,0.5)* F0 + min(spec,vec3f(400.0));
let ct = sqrt(1.0 -(1.0 - S.y * S.y)/(N_I * N_I));let Ts = normalize(vec3f(S.x / N_I,max(ct,0.35),S.z / N_I)* 0.5 + S * 0.5);let glow =(L.sun * 0.10 + L.amb * 0.30)* INV_PI * vec3f(0.10,0.46,0.52);var thr = vec3f(1.0 - F0);var o = X - n0 * 1e-4;var d = refract(-V,N,1.0 / N_I);if(dot(d,n0)> -0.02){d = normalize(d - n0 *(dot(d,n0)+ 0.05));}var k = id;var done = false;let st = ab + vec3f(P.a.w);
for(var i = 0;i < i32(P.z.x);i++){
let lv = leave(k,o,d);let sk = sh(k,1);let ck = sh(k,0).xyz;let t = min(lv.t,6.0);let md = o + d *(t *(0.15 + 0.7 * e));let ts = leave(k,md,Ts).t;let Es = L.sun * exp(-st * ts)* 0.85;let mu = dot(Ts,d);let tr = exp(-st * t);
let cl = 0.55 + 0.9 * smoothstep(-0.3,0.6,vnoise3(md * 4.2 + sk.w * 53.0));C += thr *(vec3f(P.a.w * cl)/ st)*(vec3f(1.0)- tr)*(Es *(hg(mu,0.62)* 0.75 + 0.075)+ L.amb * 0.060);
for(var j = 0;j < 3;j++){let h = hash33(vec3i(k * 7 + j,j * 31,5));let qn = normalize(h * 2.0 - 1.0 + sk.xyz * select(0.0,1.6,j == 2));let dn = dot(qn,d);let tj =(dot(qn,ck - o)+(fract(h.x * 91.7)- 0.5)* 0.45 * sh(k,0).w)/ select(dn,1e-4,abs(dn)< 1e-4);if(tj < 0.002 || tj > t){continue;}let p = o + d * tj;let m = vnoise3(p * 6.0 + h * 40.0)+ 0.5 * vnoise3(p * 23.0)+ 0.25 * vnoise3(p * 90.0);let al = saturate(smoothstep(0.05,0.85,m)* P.k.w * 0.62 / max(abs(dn),0.35));if(al < 0.01){continue;}let ta = exp(-ab * tj);C += thr * ta * al *(Es *(0.25 + 0.75 * abs(dot(qn,Ts)))+ L.amb * 0.45)*(INV_PI * 0.85);thr *= 1.0 - al;}
thr *= tr;let x = o + d * t;let ew = smoothstep(0.013,0.002,lv.g + vnoise3(x * 45.0)* 0.004)* 0.55;C += thr * ew *(Es + L.amb * 0.6)*(INV_PI * 0.80);thr *= 1.0 - ew;if(max(thr.g,thr.b)< 0.012){done = true;break;}
var n = normalize(lv.n + wav(x,sk.w)+ col_(x,lv.n,sk));if(dot(n,d)< 0.02){n = lv.n;}let fr = fres(dot(n,d),1.0 / N_I);
if(fr > 0.985){d = reflect(d,n);let g = dot(d,lv.n);if(g > -0.02){d = normalize(d - lv.n *(g + 0.04));}o = x - lv.n * 2e-4;continue;}
let dx = refract(d,-n,N_I);C += thr * fr * glow;thr *= 1.0 - fr;let xo = x + lv.n * 1.5e-3;let h = enter(xo,dx,k);let tp = select(1e9,max(xo.y,0.0)/ max(-dx.y,1e-4),dx.y < -1e-4);
if(h.id < 0 || tp < h.t){C += thr * env(xo,dx,L,1.0);done = true;break;}
let xh = xo + dx * h.t;var nh2 = normalize(h.n + wav(xh,sh(h.id,1).w));if(dot(nh2,dx)> -0.02){nh2 = h.n;}let f2 = fres(-dot(nh2,dx),N_I);C += thr * f2 * glow;thr *= 1.0 - f2;d = refract(dx,nh2,1.0 / N_I);if(dot(d,h.n)> -0.02){d = normalize(d - h.n *(dot(d,h.n)+ 0.05));}o = xh - h.n * 1e-4;k = h.id;
}
if(!done){C += thr * glow * 1.4;}
let up = N.y;let fz = smoothstep(0.25,0.95,vnoise3(X * 2.1 + s1.w * 11.0)+ 0.35 * vnoise3(X * 9.0)+ 0.3 * z2 + 0.45 * z3)* P.k.y;let wh = snowLit(max(dot(N,S),0.0),L.sun,skyE(N,sun0,vs.r))* 0.75 + C * 0.55 + L.sun *(INV_PI * 0.16 * saturate(-dot(N,S)));C = mix(C,wh,saturate(max(chip * 0.70,fz * 0.42)*(0.75 + 0.45 * z3)));
let z4 = vnoise3(X * 21.0 + 3.0);let ns = normalize(N * 0.6 + vec3f(0.0,0.6,0.0)+ vec3f(z1 + z4 * 0.8,0.0,z2 - z4 * 0.6)* 0.075 + vec3f(z3,0.0,-z3)* 0.05);let sc = smoothstep(0.80,0.90,up + z1 * 0.07 + z2 * 0.05 + z3 * 0.04 + smoothstep(0.05,0.0,ed)* -0.06)* P.k.z;let lo = smoothstep(0.16,-0.02,W.y + z1 * 0.08 + z2 * 0.03)* P.k.z;C = mix(C,snowLit(dot(ns,S),L.sun,skyE(ns,sun0,vs.r))*(0.92 + 0.10 * z3),max(sc,lo * 0.9));
let ae = aerial(uv0,dist,-V);var ot:Out;ot.c = vec4f(min(C * ae.t + ae.s,vec3f(20000.0)),1.0);ot.m = vec4f(gmotion(v.pos,v.q),0.10,1.0);return ot;
}`,"../shaders/ice/snow.wgsl":`struct SnowP{
a:vec4f,
b:vec4f,
s:array<vec4f,4>
}
var<uniform> SN:SnowP;
var tDrift:texture_2d<f32>;
var sTile:sampler;
struct SnowS{c:f32,s:vec2f,d:f32}
fn snowAt(p:vec2f,fp:f32)-> SnowS{
let w = SN.a.xy;let u = vec2f(dot(p,w),dot(p,vec2f(-w.y,w.x)))* SN.a.z;let l = log2(max(fp * SN.a.z * f32(textureDimensions(tDrift).x),1.0));let k = smoothstep(-0.18,0.18,gnoise(p /(SN.b.y * 0.52)+ 17.0));let t = textureSampleLevel(tDrift,sTile,u,l)* vec4f(1.0 - k)+ textureSampleLevel(tDrift,sTile,u * 0.43 + 0.37,max(l - 1.2,0.0))* vec4f(k,k * 0.43,k * 0.43,k);var c = t.x + SN.b.x + fbm2(p / SN.b.y + 3.3,3)* SN.b.z;
for(var i = 0;i < 4;i++){let q = SN.s[i];if(q.w != 0.0){c += q.w * exp(-dot(p - q.xy,p - q.xy)/(q.z * q.z));}}
var o:SnowS;o.c = c;o.s =(w * t.y + vec2f(-w.y,w.x)* t.z)* SN.a.z;o.d = t.w;return o;
}
fn snowLit(nl:f32,sun:vec3f,amb:vec3f)-> vec3f{return(sun * max((vec3f(nl)+ vec3f(0.13,0.17,0.23))/ vec3f(1.13,1.17,1.23),vec3f(0.0))+ amb)*(vec3f(0.890,0.900,0.922)* 0.31830988618);}
fn snowH(c:f32)-> f32{return select(c * 0.05,SN.a.w *(1.0 - exp(-SN.b.w * c)),c > 0.0);}
fn snowDH(c:f32)-> f32{return select(0.05,SN.a.w * SN.b.w * exp(-SN.b.w * c),c > 0.0);}`,"../shaders/ice/surface.wgsl":`#include lib/common
#include lib/frame
#include sky/atmo_lut
#include lib/aerial
#include lib/smp
#include water/mirror
#include water/optics
#include solid/shadow
#include ice/snow
#include ice/inside
var tScene:texture_2d<f32>;
var tLin:texture_2d<f32>;
var tCShadow:texture_2d<f32>;
var tVis:texture_2d<f32>;
var tIrr:texture_cube<f32>;
struct VO{@builtin(position)pos:vec4f,@location(0)w:vec3f}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{let ring = f32(ii +(vi & 1u));let r = G.g.z *(exp(ring * G.g.w)- 1.0);let a = G.g.x + f32(vi >> 1u)* G.g.y;let x = F.cam.xz + vec2f(sin(a),-cos(a))* r;var o:VO;o.w = vec3f(x.x,0.0,x.y)- F.cam.xyz;o.pos = F.viewProj * vec4f(o.w + F.cam.xyz,1.0);return o;}
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
fn proj(p:vec3f)-> vec3f{let c = F.viewProj * vec4f(p + F.cam.xyz,1.0);return vec3f(c.xy / max(c.w,1e-4)* vec2f(0.5,-0.5)+ 0.5,c.w);}
fn at(uv:vec2f,z:f32)-> vec3f{let n =(uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);return(F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w))* z;}
fn lin(uv:vec2f)-> f32{return textureLoad(tLin,vec2i(clamp(uv,vec2f(0.0),vec2f(0.99999))* F.size.xy),0).r;}
fn gn2(p:vec2f)-> vec2f{let e = 0.05;let a = gnoise(p);return vec2f(gnoise(p + vec2f(e,0.0))- a,gnoise(p + vec2f(0.0,e))- a)/ e;}
@fragment fn fs(v:VO)-> Out{
let W = v.w + F.cam.xyz;let p = W.xz;let gx = dpdx(p);let gy = dpdy(p);let dist = length(v.w);let V = -v.w / dist;let S = F.sun.xyz;let uv0 = v.pos.xy * F.size.zw;let e = ign(v.pos.xy,F.time.z);let fmin = min(length(gx),length(gy));let fmaj = max(length(gx),length(gy));let fp = max(fmin,fmaj * 0.35);
let vs = textureSampleLevel(tVis,sLin,(p - G.m.xy)* G.m.zw + 0.5,0.0);let cs = textureSampleLevel(tCShadow,sLin,v.w.xz / 24000.0 + 0.5,0.0).r * vs.b;let sh = shadowAt(v.w,vec3f(0.0,1.0,0.0),e)* cs;let sun = F.sunE.xyz * sh;let amb = textureSampleLevel(tIrr,sLin,vec3f(0.0,1.0,0.0),0.0).rgb * vs.r;let sn = snowAt(p,fp);
let k0 = G.k.z *(1.0 - smoothstep(0.4,1.6,fp));let k1 = G.k.z *(1.0 - smoothstep(0.06,0.25,fp));let k2 = G.k.z *(1.0 - smoothstep(0.012,0.05,fp));var s = vec2f(0.0);let am = vec4f(0.0011 * G.k.z,0.0015 * k0,0.0010 * k1,0.0006 * k2);for(var j = 0;j < 4;j++){let b = vec4<bool>(j == 0,j == 1,j == 2,j == 3);let a = dot(am,select(vec4f(0.0),vec4f(1.0),b));if(a <= 0.0){continue;}s += gn2(p / dot(vec4f(8.3,2.3,0.52,0.095),select(vec4f(0.0),vec4f(1.0),b))+ dot(vec4f(1.0,3.0,0.0,9.0),select(vec4f(0.0),vec4f(1.0),b)))* a;}let N = normalize(vec3f(-s.x,1.0,-s.y));let nv = max(dot(N,V),0.006);
let wd = SN.a.xy;let pw = vec2f(dot(p,wd),dot(p,vec2f(-wd.y,wd.x)));let f1 = 1.0 - smoothstep(0.03,0.12,fp);let f2 = 1.0 - smoothstep(0.008,0.035,fp);let bw = gnoise(pw * vec2f(0.31,0.63))* 0.9;let nz = gnoise(pw * vec2f(0.9,2.3)+ bw)* 0.13 + gnoise(pw * vec2f(3.6,8.7)+ bw * 2.0)* 0.11 * f1 + gnoise(pw * vec2f(13.0,29.0)+ bw * 5.0)* 0.09 * f2;
let du = smoothstep(-0.30,0.06,sn.c + nz);let grain = vnoise(p * 310.0)*(1.0 - smoothstep(0.0012,0.005,fp));let dust = saturate(du * du * du *(1.0 + 0.55 * grain)* G.k.w);let cov = smoothstep(-0.015,0.03,sn.c + sn.d * 0.03);
let T = refract(-V,N,1.0 / N_I);let ty = max(-T.y,0.1);let h = T.xz / ty;let ct = sqrt(1.0 -(1.0 - S.y * S.y)/(N_I * N_I));let Ts = vec3f(S.x / N_I,ct,S.z / N_I);let sunIn = sun *(max(S.y,0.0)*(1.0 - fresI(S.y))/ ct);let bz = lin(uv0);let bed0 = at(uv0,bz);let dep = max(v.w.y - bed0.y,0.0);let H = min(G.a.w,max(dep,0.01));var I:Ins;I.c = vec3f(0.0);I.t = 1.0;let near = 1.0 - smoothstep(24.0,40.0,dist);
if(cov < 0.98){
I = specks(I,p,h,H,fp,sunIn * 0.6 + amb * 0.8);I = bubbles(I,p,h,H,fp,sunIn,amb,Ts);
for(var j = 0;j < 3;j++){let k = select(1 - j,2,j == 2);if(k < 2 && near <= 0.0){continue;}I = sheets(I,p,h,k,H,T,Ts,sunIn,amb);}
}
let z0 = dot(v.w,F.fwd.xyz);var len = min(dep,60.0)/ ty;var q = uv0;var ok = false;
for(var i = 0;i < 3;i++){let r = proj(v.w + T * len);if(any(r.xy < vec2f(0.001))|| any(r.xy > vec2f(0.999))){break;}let zs = lin(r.xy);if(zs < z0 - 0.02 || zs > 9e5){break;}q = r.xy;let g = at(q,zs);len = clamp((v.w.y - g.y)/ ty,0.004,90.0);ok = true;}
if(!ok){q = uv0;len = clamp(dep / ty,0.004,90.0);}
let c = G.a.xyz + G.b.xyz * 0.35;let Tr = exp(-c * len);let bed = textureSampleLevel(tScene,sLin,q,saturate(len * 0.12)* 2.0).rgb;let mu = dot(T,-Ts);let src =(sunIn *(phaseW(-mu)* 0.9 + 0.060)+ amb * 0.095)* G.b.xyz / c * 0.9;let deep = bed * Tr + src *(vec3f(1.0)- Tr);
let mk = smoothstep(0.02,0.62,fbm2(p / 13.0 + 5.0,4)+ 0.10)* G.c.z;let ml =(sunIn * 0.55 + amb * 0.75)*(INV_PI * 0.85)* vec3f(0.80,0.93,1.0);let bk = mix(deep,ml,mk * 0.20);let body = I.c + bk * I.t;
let white = snowLit(S.y,sun,amb);var ln = 0.0;for(var k = 0;k < 3;k++){let z = cSize(k);let lf = log2(max(fp / z * 80.0,1.0));let c0 = crk(p,k,0.0);let w =(0.0007 + 0.0042 * c0.s * c0.s)* sqrt(z)* select(1.0,2.6,k == 2);let r = abs(c0.f);let n0 = 0.55 + 0.45 * smoothstep(-0.3,0.4,gnoise(p *(14.0 / sqrt(z))+ f32(k)* 7.0));let a0 = saturate((w + fp * 0.5 - r)/ max(fp,0.0006))* min(1.0,2.0 * w / fp)* n0 * smoothstep(0.02,0.2,c0.s);let c1 = crk(p,k,lf);let a1 = c1.a * min(1.0,2.0 *(0.0007 + 0.0042 * 0.45)* sqrt(z)* select(1.0,2.6,k == 2)/(0.026 * z))* 0.9;ln = max(ln,mix(a0,a1,smoothstep(0.25,0.9,fp /(0.0125 * z)* 0.5)));}ln = saturate(ln * G.k.x * 0.9);
let ro = G.k.z * 0.0000016 + 0.0024 * dust * dust + 1.2e-5 * smoothstep(0.02,0.3,fp);let sg = sqrt(ro);let mist = F.sunE.xyz * mix(cs,1.0,0.75)* G.v.z *(hg(dot(vec3f(-V.x,0.0,-V.z),S),G.v.w)* 0.72 + 0.28 * hg(dot(vec3f(-V.x,0.0,-V.z),S),-0.15))+ F.amb.rgb * INV_PI;let ppr = M.size.y /(2.0 * M.up.w);let Vh = normalize(vec3f(V.x,0.0,V.z));let lod = clamp(log2(max(sg * 1.6 * ppr * max(nv,0.06),0.25)),0.0,G.b.w);var R = vec3f(0.0);var ws = 0.0;var fr = 0.0;
for(var i = 0;i < 4;i++){let t =(f32(i)+ e)/ 4.0 * 4.0 - 2.0;let g = exp(-0.5 * t * t);let n = normalize(N + Vh *(t * sg));let n1 = dot(n,V);if(n1 < 0.004){continue;}let r0 = reflect(-V,n);let r = normalize(vec3f(r0.x,max(r0.y,0.001),r0.z));let f = fresI(n1);let w = g * n1;R += refl(W,r,lod,mist,G.v.xy)*(w * f);fr += w * f;ws += w;}
if(ws < 1e-4){let r0 = reflect(-V,N);R = refl(W,normalize(vec3f(r0.x,max(r0.y,0.001),r0.z)),lod,mist,G.v.xy);fr = 1.0;ws = 1.0;}R /= ws;fr /= ws;
var f:Facets;f.m = s;let vg = ro + 2.6e-5;f.v = vec3f(vg,vg,0.0);let gl = sunGlitter(V,S,f,max(V.y - dot(V.xz,s),0.0)+ sqrt(vg)* 0.3 + 0.004);let spec = sun * min(gl.L,900.0);
let up = max(1.0 - 0.75 * dust,0.0);var col = body *(1.0 - fr)+(R + spec)* up;col = mix(col,white,ln *(1.0 - fr * 0.6));col = mix(col,white,dust * 0.80);
if(cov > 0.0){let d = sn.s * snowDH(sn.c);let n = normalize(vec3f(-d.x,1.0,-d.y));col = mix(col,snowLit(dot(n,S),sun,amb),cov);}
let thin = smoothstep(0.0,0.010,dep);let ae = aerial(uv0,dist,-V);let mvp = F.prevViewProjN * vec4f(W,1.0);let fin = mix(bed,col,max(thin,cov));var o:Out;o.c = vec4f(min(fin * ae.t + ae.s,vec3f(20000.0)),1.0);o.m = vec4f(uv0 - F.jitter.xy -(mvp.xy / max(mvp.w,1e-3)* vec2f(0.5,-0.5)+ 0.5),0.15,1.0);return o;
}`,"../shaders/ice/under.wgsl":`#include lib/common
#include lib/frame
#include lib/fullscreen
#include water/optics
#include solid/shadow
var sWave:sampler;
#include water/causmap
#include water/motes
struct UnB{
a:vec4f,
b:vec4f,
c:vec4f
}
var<uniform> U:UnB;
var tScene:texture_2d<f32>;
var tLin:texture_2d<f32>;
fn lit(p:vec3f)-> f32{
let l = vec2f(dot(p,H.r.xyz),dot(p,H.u.xyz));let w = dot(p,H.d.xyz);
for(var i = 0;i < 4;i++){let q =(l - H.c[i].xy)/ H.c[i].z;let z =(w - H.z[i].x)* H.z[i].y;if(max(abs(q.x),abs(q.y))< 0.97 && z > 0.004){return textureSampleCompareLevel(tSh,sCmp,q * vec2f(0.5,-0.5)+ 0.5,i,z + H.c[i].w * H.z[i].y);}}
return 1.0;
}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let px = vec2i(v.pos.xy);let c0 = textureLoad(tScene,px,0).rgb;let n =(v.uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);let r = F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w);let kl = length(r);let R = r / kl;let dist = min(textureLoad(tLin,px,0).r * kl,U.b.w);let e = ign(v.pos.xy,F.time.z);let S = F.sun.xyz;let ct = sqrt(1.0 -(1.0 - S.y * S.y)/(N_W * N_W));let S2 = vec3f(S.x / N_W,ct,S.z / N_W);
let mu = dot(R,S2);let ph =(phaseW(mu)+ hg(mu,0.90)* 1.4)* U.c.y;let sun = F.sunE.xyz * 0.95;let amb = F.amb.rgb * INV_PI;let ab = U.a.xyz;let bs = U.b.xyz;let ex = ab + bs * 0.35;let K = ab + bs * 0.12;var L = vec3f(0.0);var T = vec3f(1.0);var t0 = 0.0;let N = U.a.w;
for(var i = 0.0;i < N;i += 1.0){
let t1 = dist * pow((i + 1.0)/ N,1.6);let t = mix(t0,t1,e);let dt = t1 - t0;t0 = t1;let q = R * t;let h = U.c.w -(q.y + F.cam.y);if(h <= 0.0){continue;}
let up = h / ct;let sf = q + S2 * up;let sh = lit(sf)* lit(q);let ca0 = causAt(q.xz + F.cam.xz + S2.xz * up,h,1.4 + t * 0.04,9.0);let ca = mix(1.0,ca0 * mix(1.0,ca0,0.7),U.c.x * smoothstep(0.02,0.4,h)* exp(-t * 0.02));
let Ls = sun * exp(-K * up)*(sh * ca);let La = amb * exp(-K *(h * 1.25))* 0.55;let a = exp(-ex * dt);L += T *(bs *(Ls *(ph + 0.012)+ La)/ ex)*(vec3f(1.0)- a);T *= a;if(T.z < 0.01){break;}
}
var col = c0 * T + L;let hc = max(U.c.w - F.cam.y,0.0);if(U.c.z > 0.0){col +=(sun * exp(-K * hc * 1.2)*(hg(mu,0.75)+ 0.05)+ amb * 0.6)*(motes(R,dist,2.0 * F.up.w * F.size.w)* U.c.z);}
return vec4f(min(max(col,vec3f(0.0)),vec3f(20000.0)),1.0);
}`,"../shaders/ice/wet.wgsl":`#include ice/snow
fn wetAt(W:vec3f,n:vec3f,dist:f32,e:f32)-> Wet{
var o:Wet;o.d = max(-W.y,0.0);o.w = select(0.0,1.0,W.y < 0.0);o.c = 1.0;o.l = -1.0;if(W.y >= 0.0){return o;}
let S = F.sun.xyz;let st = S.xz *(o.d /(1.31 * sqrt(1.0 -(1.0 - S.y * S.y)/ 1.7161)));let c = snowAt(W.xz + st,0.05 + o.d * 0.25).c;o.c = mix(0.88,0.14,smoothstep(-0.10,0.08 + o.d * 0.08,c));return o;
}`,"../shaders/lake/ground.wgsl":`#define NEAR 1
#define PAINT 1
#define TRI 1
#include solid/ground
fn matMix(p:vec3f,n:vec3f,s:vec4f)-> Mix{
let a = fbm2(p.xz * 0.19,3);let b = fbm2(p.xz * 0.83 + 31.0,3);let c = fbm2(p.xz * 0.013 + 7.0,4);let y = p.y;let shore = 1.0 - smoothstep(0.34,0.62,y + a * 0.18 + b * 0.10);let coarse = smoothstep(-0.05,0.30,a + b * 0.5 - smoothstep(-0.6,-3.0,y)* -0.5 - 0.10);
let up = smoothstep(50.0,160.0,y);let rock = max(smoothstep(0.86,0.70,n.y + c * 0.10),up * smoothstep(620.0,1050.0,y + c * 260.0)* 0.85);let cliff = smoothstep(0.80,0.62,n.y + a * 0.04 + c * 0.06);let snow = smoothstep(0.32,0.55,s.w + c * 0.16 + a * 0.05)* smoothstep(0.55,0.72,n.y);let moss = smoothstep(-0.12,0.25,b * 0.6 - a * 0.5 + 0.05);
let l = 1.0 - shore;let g = l *(1.0 - rock);let k = 1.0 - snow;var m:Mix;m.a = vec4f(shore *(1.0 - coarse),shore * coarse,g *(1.0 - moss)*(1.0 - up),g * moss *(1.0 - up))* k;m.b = vec4f(l * rock * cliff * k,l * rock *(1.0 - cliff)* k,g * up * k,snow);let v = 1.0 + 0.15 * a + 0.22 * c;m.t = vec3f(v)* mix(vec3f(1.0),vec3f(1.0 + 0.25 * b),rock);return m;
}
fn lift(p:vec3f,sp:f32)-> f32{return 0.0;}
struct Paint{c:vec3f,n:vec3f,m:f32}
fn paint(W:vec3f,nb:vec3f,n:vec3f,c:vec3f,s:vec4f,dist:f32,fp:f32)-> Paint{
var o:Paint;let q = W.xz / 5.2;let i = floor(q);var d1 = 9.0;var id = 0.0;for(var y = -1;y <= 1;y++){for(var x = -1;x <= 1;x++){let g = vec2i(i)+ vec2i(x,y);let h = hash32(g);let r = vec2f(f32(x),f32(y))+ h.xy -(q - i);let d = dot(r,r);if(d < d1){d1 = d;id = h.z;}}}let det = smoothstep(9.0,2.5,fp);let far = fbm2(W.xz * 0.02,3);
let top = 1.0 - saturate(sqrt(d1));let tone = mix(0.55,mix(0.18,1.0,top)* mix(0.65,1.3,id),det)*(1.0 + far * 0.5);let nt = normalize(nb + vec3f(hash12(vec2i(i)+ 71)- 0.5,0.35,hash12(vec2i(i)+ 37)- 0.5)*(0.9 * det));let k = smoothstep(0.30,0.55,s.z +(id - 0.5)* 0.35 * det + far * 0.2)* smoothstep(0.62,0.74,nb.y + 0.06)* mix(0.75,1.0,smoothstep(1500.0,3300.0,dist))* smoothstep(60.0,260.0,dist);o.c = mix(c,vec3f(0.024,0.034,0.018)* tone,k);o.n = normalize(mix(n,nt,k));o.m = 0.0;return o;
}`,"../shaders/lake/local.wgsl":`#include lib/common
#include lib/fullscreen
struct LP{a:vec4f,b:vec4f}
var<uniform> P:LP;
var tH:texture_2d<f32>;
var tMap:texture_2d<f32>;
var sLin:sampler;
fn big(p:vec2f)-> f32{let n = vec2f(textureDimensions(tH));let q =((p - P.b.xy)/ P.b.z + 0.5)* n - 0.5;let i = floor(q);let f = q - i;let u = f * f *(3.0 - 2.0 * f);let b = vec2i(i);let m = vec2i(n)- 1;let A = textureLoad(tH,clamp(b,vec2i(0),m),0).r;let B = textureLoad(tH,clamp(b + vec2i(1,0),vec2i(0),m),0).r;let C = textureLoad(tH,clamp(b + vec2i(0,1),vec2i(0),m),0).r;let D = textureLoad(tH,clamp(b + vec2i(1,1),vec2i(0),m),0).r;return mix(mix(A,B,u.x),mix(C,D,u.x),u.y);}
fn shoreD(p:vec2f)-> f32{let s = textureSampleLevel(tMap,sLin,(p - P.b.xy)/ P.b.z + 0.5,0.0).x;return s + gnoise(p / 23.0)* 3.2 + gnoise(p / 9.0 + 5.0)* 1.7 + gnoise(p / 3.7 + 9.0)* 0.55 + gnoise(p / 1.4)* 0.14;}
fn hAt(p:vec2f)-> f32{
let s = shoreD(p);let H = big(p);let n = gnoise(p / 6.0 + 40.0)* 0.6 + gnoise(p / 2.2 + 70.0)* 0.28 + gnoise(p / 0.9 + 11.0)* 0.12;let d = max(-s,0.0);let e = max(s,0.0);
let bed = -(0.085 * d + 0.0042 * d * d);let wet = mix(bed + n * 0.10 * smoothstep(0.5,4.0,d),min(H,bed),smoothstep(18.0,60.0,d));
let beach = 0.075 * min(e,5.0)+ 0.42 * smoothstep(3.2 + n,6.4 + n,e)+ 0.045 * max(e - 5.0,0.0)+ n * 0.16 * smoothstep(1.0,7.0,e);let land = mix(beach,max(H,beach * 0.6)+ n * 0.35,smoothstep(9.0,40.0,e));return select(wet,land,s > 0.0);
}
fn crag(p:vec2f)-> f32{let w = p + vec2f(gnoise(p / 60.0),gnoise(p / 60.0 + 9.0))* 22.0;return -abs(gnoise(w / 74.0))* 34.0 - abs(gnoise(w / 31.0 + 3.0))* 15.0 + gnoise(w / 13.0)* 4.5;}
@fragment fn fsH(v:FS)-> @location(0)vec4f{return vec4f(hAt((v.uv - 0.5)* P.a.z + P.a.xy),0.0,0.0,1.0);}
@fragment fn fsN(v:FS)-> @location(0)vec4f{let i = vec2i(v.pos.xy);let n = vec2i(textureDimensions(tH));let m = n - 1;let e = 2.0 * P.a.z / f32(n.x);let x = textureLoad(tH,clamp(i + vec2i(1,0),vec2i(0),m),0).r - textureLoad(tH,clamp(i - vec2i(1,0),vec2i(0),m),0).r;let z = textureLoad(tH,clamp(i + vec2i(0,1),vec2i(0),m),0).r - textureLoad(tH,clamp(i - vec2i(0,1),vec2i(0),m),0).r;let p =(v.uv - 0.5)* P.a.z + P.a.xy;let c = textureSampleLevel(tMap,sLin,(p - P.b.xy)/ P.b.z + 0.5,0.0);var s = vec2f(x,z)/ e;
if(P.a.w < 0.5){let st = smoothstep(0.45,1.1,length(s));if(st > 0.0){let g = 3.0;let r0 = crag(p);s += vec2f(crag(p + vec2f(g,0.0))- r0,crag(p + vec2f(0.0,g))- r0)/ g * st;}}return vec4f(s,c.y,c.z);}`,"../shaders/lake/surface.wgsl":`#include lib/common
#include lib/frame
#include sky/atmo_lut
#include lib/aerial
#include lib/smp
#include water/mirror
#include water/optics
#include solid/shadow
#include lake/wave
struct LS{
g:vec4f,
a:vec4f,
b:vec4f,
m:vec4f,
v:vec4f
}
var<uniform> G:LS;
var tScene:texture_2d<f32>;
var tLin:texture_2d<f32>;
var tCShadow:texture_2d<f32>;
var tVis:texture_2d<f32>;
struct VO{@builtin(position)pos:vec4f,@location(0)w:vec3f}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{let ring = f32(ii +(vi & 1u));let r = G.g.z *(exp(ring * G.g.w)- 1.0);let a = G.g.x + f32(vi >> 1u)* G.g.y;let x = F.cam.xz + vec2f(sin(a),-cos(a))* r;var o:VO;o.w = vec3f(x.x,G.a.w + lap(x),x.y)- F.cam.xyz;o.pos = F.viewProj * vec4f(o.w + F.cam.xyz,1.0);return o;}
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
fn proj(p:vec3f)-> vec3f{let c = F.viewProj * vec4f(p + F.cam.xyz,1.0);return vec3f(c.xy / max(c.w,1e-4)* vec2f(0.5,-0.5)+ 0.5,c.w);}
fn at(uv:vec2f,z:f32)-> vec3f{let n =(uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);return(F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w))* z;}
fn lin(uv:vec2f)-> f32{return textureLoad(tLin,vec2i(clamp(uv,vec2f(0.0),vec2f(0.99999))* F.size.xy),0).r;}
@fragment fn fs(v:VO)-> Out{
let W = v.w + F.cam.xyz;let p = W.xz;let gx = dpdx(p);let gy = dpdy(p);let dist = length(v.w);let V = -v.w / dist;let S = F.sun.xyz;let uv0 = v.pos.xy * F.size.zw;let e = ign(v.pos.xy,F.time.z);let fmin = min(length(gx),length(gy));let fmaj = max(length(gx),length(gy));
let wv = lakeWave(p,max(fmin,fmaj * 0.35));let s = wv.s;let va = wv.v + 1.5e-6;var N = normalize(vec3f(-s.x,1.0,-s.y));let nv0 = dot(N,V);if(nv0 < 0.015){N = normalize(N + V *(0.015 - nv0));}let nv = max(dot(N,V),0.012);
let bz = lin(uv0);let bed0 = at(uv0,bz);let dep = max(v.w.y - bed0.y,0.0);let vs = textureSampleLevel(tVis,sLin,(p - G.m.xy)* G.m.zw + 0.5,0.0);let cs = textureSampleLevel(tCShadow,sLin,v.w.xz / 24000.0 + 0.5,0.0).r * vs.b;let sh = shadowAt(v.w,vec3f(0.0,1.0,0.0),e)* cs;let sun = F.sunE.xyz * sh;let amb = F.amb.rgb * vs.r;
let T = refract(-V,N,1.0 / N_W);let z0 = dot(v.w,F.fwd.xyz);let ty = max(-T.y,0.1);var len = min(dep,60.0)/ ty;var q = uv0;var ok = false;
for(var i = 0;i < 3;i++){let r = proj(v.w + T * len);if(any(r.xy < vec2f(0.001))|| any(r.xy > vec2f(0.999))){break;}let zs = lin(r.xy);if(zs < z0 - 0.02 || zs > 9e5){break;}q = r.xy;let g = at(q,zs);len = clamp((v.w.y - g.y)/ ty,0.004,90.0);ok = true;}
if(!ok){q = uv0;len = clamp(dep / ty,0.004,90.0);}
let c = G.a.xyz + G.b.xyz * 0.35;let Tr = exp(-c * len);let bed = textureSampleLevel(tScene,sLin,q,saturate(len * 0.12)* 2.0).rgb;let mu = dot(T,S);let src =(sun *(phaseW(mu)* 0.9 + 0.045)+ amb * 0.30)* G.b.xyz / c * 0.9;let body = bed * Tr + src *(vec3f(1.0)- Tr);
let mist = F.sunE.xyz * mix(cs,1.0,0.75)* G.v.z *(hg(dot(vec3f(-V.x,0.0,-V.z),S),G.v.w)* 0.72 + 0.28 * hg(dot(vec3f(-V.x,0.0,-V.z),S),-0.15))+ F.amb.rgb * INV_PI;let sg = sqrt(va);let ppr = M.size.y /(2.0 * M.up.w);let Vh = normalize(vec3f(V.x,0.0,V.z));let lod = clamp(log2(max(sg * 1.6 * ppr * max(nv,0.06),0.25)),0.0,G.b.w);var R = vec3f(0.0);var wsum = 0.0;var fr = 0.0;
for(var i = 0;i < 6;i++){let k =(f32(i)+ e)/ 6.0 * 4.4 - 2.2;let g = exp(-0.5 * k * k);var n = normalize(N + Vh *(k * sg));let nv1 = dot(n,V);if(nv1 < 0.006){continue;}let r0 = reflect(-V,n);let r = normalize(vec3f(r0.x,max(r0.y,0.001),r0.z));let f = fresnelW(nv1);let w = g * nv1;R += refl(W,r,lod,mist,G.v.xy)*(w * f);fr += w * f;wsum += w;}
if(wsum < 1e-4){let r0 = reflect(-V,N);R = refl(W,normalize(vec3f(r0.x,max(r0.y,0.001),r0.z)),lod,mist,G.v.xy);fr = 1.0;wsum = 1.0;}R /= wsum;fr /= wsum;
var f:Facets;f.m = s;let vg = va + 4e-5;f.v = vec3f(vg,vg,0.0);let area = max(V.y - dot(V.xz,s),0.0)+ sqrt(vg)* 0.3 + 0.004;let gt = sunGlitter(V,S,f,area);let gl = glints(gt.L,gt.F,p,gx,gy,5e-5,F.time.x);let spec = sun * min(gl.L,600.0);let kd = sun.g / max(F.sunE.g,1e-3);let thin = smoothstep(0.0,0.012,dep);
let col = mix(bed,body *(1.0 - fr)+ R + spec,thin);let ae = aerial(uv0,dist,-V);let mvp = F.prevViewProjN * vec4f(W,1.0);var o:Out;o.c = vec4f(min(col * ae.t + ae.s,vec3f(20000.0)),1.0 + gl.p * kd * thin * ae.t.g);o.m = vec4f(uv0 - F.jitter.xy -(mvp.xy / max(mvp.w,1e-3)* vec2f(0.5,-0.5)+ 0.5),0.25,1.0);return o;
}`,"../shaders/lake/vis.wgsl":`#include lib/common
#include lib/fullscreen
struct VP{s:vec4f,m:vec4f}
var<uniform> P:VP;
var tH:texture_2d<f32>;
var tMap:texture_2d<f32>;
var tA:texture_2d<f32>;
var sLin:sampler;
fn H(q:vec2f)-> f32{let n = vec2f(textureDimensions(tH));let p = q * n - 0.5;let i = floor(p);let f = p - i;let b = vec2i(i);let m = vec2i(n)- 1;return mix(mix(textureLoad(tH,clamp(b,vec2i(0),m),0).r,textureLoad(tH,clamp(b + vec2i(1,0),vec2i(0),m),0).r,f.x),mix(textureLoad(tH,clamp(b + vec2i(0,1),vec2i(0),m),0).r,textureLoad(tH,clamp(b + vec2i(1,1),vec2i(0),m),0).r,f.x),f.y);}
@fragment fn fsA(v:FS)-> @location(0)vec4f{
let h0 = H(v.uv);var s = 0.0;for(var k = 0;k < 16;k++){let a =(f32(k)+ 0.5)/ 16.0 * TAU;let d = vec2f(cos(a),sin(a));var m = 0.0;var t = 9.0;for(var i = 0;i < 18;i++){m = max(m,(H(v.uv + d * t / P.m.x)- h0)/ t);t *= 1.42;}s += 1.0 /(1.0 + m * m);}
let f = textureSampleLevel(tMap,sLin,v.uv,0.0);let near = textureSampleLevel(tMap,sLin,v.uv,0.0).x;let c = f.y * smoothstep(3.0,22.0,near);return vec4f(s / 16.0 * mix(1.0,0.30,c),h0,1.0,mix(0.8,15.0,c));
}
@fragment fn fsS(v:FS)-> @location(0)vec4f{
let a = textureLoad(tA,vec2i(v.pos.xy),0);let l = length(P.s.xz);let d = P.s.xz / max(l,1e-4);let tn = P.s.y / max(l,1e-4);var m = -1.0;var t = 12.0;let h0 = a.y + P.m.y;for(var i = 0;i < 110;i++){m = max(m,(H(v.uv + d * t / P.m.x)- h0)/ t - tn);t = t * 1.045 + 5.0;if(t > 9000.0){break;}}
return vec4f(a.xy,smoothstep(0.012,-0.012,m),a.w);
}`,"../shaders/lake/wave.wgsl":`struct Wv{a:vec4f,b:vec4f,d:array<vec4f,12>}
var<uniform> Q:Wv;
var tRip:texture_2d<f32>;
var sWave:sampler;
fn gust(p:vec2f)-> f32{let t = Q.a.z;let q = p / Q.a.y;let w = fbm2(q * vec2f(0.55,1.0)+ vec2f(t * 0.004,t * 0.011),4);let f = fbm2(q * 4.1 - vec2f(t * 0.03,0.0),2);return mix(Q.a.w,1.0,smoothstep(0.02,0.34,w + f * 0.18));}
fn ring(p:vec2f)-> vec2f{
var s = vec2f(0.0);for(var i = 0;i < 12;i++){let d = Q.d[i];let t = Q.a.z - d.z;if(d.w <= 0.0 || t <= 0.02 || t > 24.0){continue;}let v = p - d.xy;let r = max(length(v),0.02);let k = 9.81 * t * t /(4.0 * r * r);let a = 0.055;let ka = k * a;if(ka > 3.2){continue;}let e = ka * ka * exp(-ka * ka)* exp(-t / 7.0)/ sqrt(1.0 + r / a);let kk = min(k,90.0);s += v / r *(d.w * 1.2 * e * kk * a * sin(k * r));}return s;
}
struct Lw{s:vec2f,v:f32}
fn lakeWave(p:vec2f,fp:f32)-> Lw{
let t = Q.a.z;let g = gust(p)* Q.a.x;let W = F.wind.xy;var o:Lw;var s = vec2f(0.0);var v = 0.0;let l0 = log2(max(fp * 512.0,1e-5));
let A = textureSampleLevel(tRip,sWave,(p - W * t * 0.20)/ 1.9,l0 - log2(1.9));let B = textureSampleLevel(tRip,sWave,(vec2f(p.x * 0.8 - p.y * 0.6,p.x * 0.6 + p.y * 0.8)- W.yx * t * 0.31)/ 5.3 + 0.37,l0 - log2(5.3));let C = textureSampleLevel(tRip,sWave,(vec2f(p.x * 0.6 + p.y * 0.8,p.y * 0.6 - p.x * 0.8)- W * t * 0.52)/ 17.0 + 0.71,l0 - log2(17.0));
let ka = 0.018 * g;let kb = 0.020 * g;let kc = 0.016 * g;s = A.xy * ka + vec2f(B.x * 0.8 + B.y * 0.6,B.y * 0.8 - B.x * 0.6)* kb + vec2f(C.x * 0.6 - C.y * 0.8,C.y * 0.6 + C.x * 0.8)* kc;v = max(A.w - dot(A.xy,A.xy),0.0)* ka * ka + max(B.w - dot(B.xy,B.xy),0.0)* kb * kb + max(C.w - dot(C.xy,C.xy),0.0)* kc * kc;o.s = s + ring(p);o.v = v * 0.5;return o;
}
fn lap(p:vec2f)-> f32{let t = Q.a.z;return(sin(t * 1.35 + p.y * 0.8 + p.x * 0.3)* 0.55 + sin(t * 2.1 - p.y * 1.7 + 1.0)* 0.3 + sin(t * 0.7 + p.y * 0.23))* Q.b.x;}`,"../shaders/lake/wet.wgsl":`#include lake/wave
fn wetAt(W:vec3f,n:vec3f,dist:f32,e:f32)-> Wet{
var o:Wet;o.d = 0.0;o.w = 0.0;o.c = 1.0;o.l = -1.0;let lv = lap(W.xz);let d = lv - W.y;if(d < -0.4){return o;}let nz = vnoise(W.xz * 7.0 + W.y * 5.0)* 0.5 + vnoise(W.xz * 26.0)* 0.25;let up = Q.b.x * 2.0 + 0.022 + 0.018 * nz;o.w = 1.0 - smoothstep(up * 0.3,up,-d);if(d <= 0.0){return o;}
o.d = d;let S = F.sun.xyz;let st = S.xz *(d /(1.34 * sqrt(1.0 -(1.0 - S.y * S.y)/ 1.7956)));let q = W.xz + st;let h = 0.013;let fp = max(dist * F.up.w * 2.0 * F.size.w,0.003);let a = lakeWave(q,fp).s;let bx = lakeWave(q + vec2f(h,0.0),fp).s;let bz = lakeWave(q + vec2f(0.0,h),fp).s;let k = min(d,1.6)* 0.254;let xx =(bx.x - a.x)/ h;let zz =(bz.y - a.y)/ h;let xz = 0.5 *((bx.y - a.y)+(bz.x - a.x))/ h;
let J =(1.0 + k * xx)*(1.0 + k * zz)- k * k * xz * xz;let I = min(1.0 / sqrt(J * J + 0.03 + d * d * 0.03),5.0);o.c = mix(I * 0.90,1.0,saturate(d * 0.12 + max(log2(fp / 0.006),0.0)* 0.3));return o;
}`,"../shaders/lib/aerial.wgsl":`var tAerR:texture_2d<f32>;
var tAerM:texture_2d<f32>;
struct Aer{s:vec3f,t:vec3f}
fn aerial(uv:vec2f,dist:f32,d:vec3f)-> Aer{
let w = sqrt(max(dist * 0.001,0.0)/ 128.0)* 32.0 - 1.0;let k = clamp(floor(w),0.0,30.0);let f = clamp(w - k,0.0,1.0);let u = clamp(uv,vec2f(0.0),vec2f(1.0))*(31.0 / 32.0)+ 0.5 / 32.0;
let a = vec2f((k + u.x)/ 32.0,u.y);let b = a + vec2f(1.0 / 32.0,0.0);var r = mix(textureSampleLevel(tAerR,sLin,a,0.0),textureSampleLevel(tAerR,sLin,b,0.0),f);var m = mix(textureSampleLevel(tAerM,sLin,a,0.0).rgb,textureSampleLevel(tAerM,sLin,b,0.0).rgb,f);
if(w < 0.0){let q = saturate((w + 1.0)*(w + 1.0));r = vec4f(r.rgb * q,mix(1.0,r.a,q));m *= q;}
var o:Aer;o.s = r.rgb + m * phaseM(dot(d,A.sun.xyz),A.mieE.w);let e = A.ray.xyz + A.mieE.xyz;o.t = pow(vec3f(max(r.a,1e-4)),e / dot(e,vec3f(0.3333)));
return o;
}`,"../shaders/lib/common.wgsl":`const PI = 3.14159265359;
const TAU = 6.28318530718;
const INV_PI = 0.31830988618;
fn sq(x:f32)-> f32{return x * x;}
fn pow5(x:f32)-> f32{let y = x * x;return y * y * x;}
fn lum(c:vec3f)-> f32{return dot(c,vec3f(0.2126,0.7152,0.0722));}
fn remap(x:f32,a:f32,b:f32,c:f32,d:f32)-> f32{return c +(d - c)* saturate((x - a)/(b - a));}
fn sat3(v:vec3f)-> vec3f{return clamp(v,vec3f(0.0),vec3f(1.0));}
fn pcg(v:u32)-> u32{let s = v * 747796405u + 2891336453u;let w =((s >>((s >> 28u)+ 4u))^ s)* 277803737u;return(w >> 22u)^ w;}
fn hash2u(p:vec2i)-> u32{return pcg(bitcast<u32>(p.x)+ pcg(bitcast<u32>(p.y)));}
fn hash3u(p:vec3i)-> u32{return pcg(bitcast<u32>(p.x)+ pcg(bitcast<u32>(p.y)+ pcg(bitcast<u32>(p.z))));}
fn u2f(h:u32)-> f32{return f32(h >> 8u)* 5.9604644775390625e-8;}
fn hash12(p:vec2i)-> f32{return u2f(hash2u(p));}
fn hash22(p:vec2i)-> vec2f{let h = hash2u(p);return vec2f(u2f(h),u2f(pcg(h)));}
fn hash32(p:vec2i)-> vec3f{let h = hash2u(p);let g = pcg(h);return vec3f(u2f(h),u2f(g),u2f(pcg(g)));}
fn hash13(p:vec3i)-> f32{return u2f(hash3u(p));}
fn hash33(p:vec3i)-> vec3f{let h = hash3u(p);let g = pcg(h);return vec3f(u2f(h),u2f(g),u2f(pcg(g)));}
fn pcg4(v:vec4u)-> vec4u{let s = v * 747796405u + 2891336453u;let w =((s >>((s >> vec4u(28u))+ 4u))^ s)* 277803737u;return(w >> vec4u(22u))^ w;}
fn u2f4(h:vec4u)-> vec4f{return vec4f(h >> vec4u(8u))* 5.9604644775390625e-8;}
fn quadXY(x:vec2i,y:vec2i)-> vec4f{let h = pcg4(vec4u(bitcast<vec2u>(y),0u,0u));return u2f4(pcg4(vec4u(bitcast<vec2u>(x),bitcast<vec2u>(x))+ vec4u(h.x,h.x,h.y,h.y)));}
fn quad4(i:vec2i)-> vec4f{return quadXY(vec2i(i.x,i.x + 1),vec2i(i.y,i.y + 1));}
fn quadG(h:vec4f,f:vec2f)-> f32{let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);let a = h * TAU;let d = cos(a)* vec4f(f.x,f.x - 1.0,f.x,f.x - 1.0)+ sin(a)* vec4f(f.y,f.y,f.y - 1.0,f.y - 1.0);return mix(mix(d.x,d.y,u.x),mix(d.z,d.w,u.x),u.y)* 1.414;}
fn ign(p:vec2f,frame:f32)-> f32{
let q = p + 5.588238 *(frame % 64.0);
return fract(52.9829189 * fract(dot(q,vec2f(0.06711056,0.00583715))));
}
fn vnoise(p:vec2f)-> f32{
let i = vec2i(floor(p));let f = fract(p);let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);
let h = quad4(i);return mix(mix(h.x,h.y,u.x),mix(h.z,h.w,u.x),u.y)* 2.0 - 1.0;
}
fn vnoise3(p:vec3f)-> f32{
let i = vec3i(floor(p));let f = fract(p);let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);
let x = vec4u(vec2u(bitcast<u32>(i.x)),vec2u(bitcast<u32>(i.x)))+ vec4u(0u,1u,0u,1u);let y = bitcast<u32>(i.y);let z = bitcast<u32>(i.z);let hz = pcg4(vec4u(z,z + 1u,0u,0u));let hy = pcg4(vec4u(y,y + 1u,y,y + 1u)+ vec4u(hz.x,hz.x,hz.y,hz.y));
let h = mix(u2f4(pcg4(x + vec4u(hy.x,hy.x,hy.y,hy.y))),u2f4(pcg4(x + vec4u(hy.z,hy.z,hy.w,hy.w))),u.z);return mix(mix(h.x,h.y,u.x),mix(h.z,h.w,u.x),u.y)* 2.0 - 1.0;
}
fn grad2(i:vec2i)-> vec2f{let a = hash12(i)* TAU;return vec2f(cos(a),sin(a));}
fn gnoise(p:vec2f)-> f32{
return quadG(quad4(vec2i(floor(p))),fract(p));
}
fn fbm2(p0:vec2f,oct:i32)-> f32{
var p = p0;var a = 0.5;var s = 0.0;
for(var i = 0;i < oct;i++){s += a * gnoise(p);p = vec2f(1.616 * p.x - 1.212 * p.y,1.212 * p.x + 1.616 * p.y)+ 17.17;a *= 0.5;}
return s;
}
fn basis(n:vec3f)-> mat3x3f{
let s = select(-1.0,1.0,n.z >= 0.0);let a = -1.0 /(s + n.z);let b = n.x * n.y * a;
return mat3x3f(vec3f(1.0 + s * n.x * n.x * a,s * b,-s * n.x),vec3f(b,s + n.y * n.y * a,-n.y),n);
}
fn octEnc(n:vec3f)-> vec2f{
let p = n.xz /(abs(n.x)+ abs(n.y)+ abs(n.z));
let w =(vec2f(1.0)- abs(p.yx))* select(vec2f(-1.0),vec2f(1.0),p >= vec2f(0.0));
return select(w,p,vec2<bool>(n.y >= 0.0,n.y >= 0.0))* 0.5 + 0.5;
}
fn octDec(e:vec2f)-> vec3f{
let f = e * 2.0 - 1.0;var n = vec3f(f.x,1.0 - abs(f.x)- abs(f.y),f.y);let t = max(-n.y,0.0);
n.x += select(t,-t,n.x >= 0.0);n.z += select(t,-t,n.z >= 0.0);
return normalize(n);
}`,"../shaders/lib/cube.wgsl":`fn cubeDir(face:i32,uv:vec2f)-> vec3f{
let u = uv.x * 2.0 - 1.0;let v = uv.y * 2.0 - 1.0;var d = vec3f(1.0,-v,-u);
if(face == 1){d = vec3f(-1.0,-v,u);}else if(face == 2){d = vec3f(u,1.0,v);}else if(face == 3){d = vec3f(u,-1.0,-v);}else if(face == 4){d = vec3f(u,-v,1.0);}else if(face == 5){d = vec3f(-u,-v,-1.0);}
return normalize(d);
}`,"../shaders/lib/frame.wgsl":`struct Frame{
view:mat4x4f,
proj:mat4x4f,
viewProj:mat4x4f,
invViewProj:mat4x4f,
viewProjN:mat4x4f,
prevViewProjN:mat4x4f,
cam:vec4f,
prevCam:vec4f,
right:vec4f,
up:vec4f,
fwd:vec4f,
sun:vec4f,
sunE:vec4f,
size:vec4f,
jitter:vec4f,
time:vec4f,
wind:vec4f,
amb:vec4f,
}
var<uniform> F:Frame;
fn camRay(uv:vec2f)-> vec3f{
let n = uv * vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);
return normalize(F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w));
}
fn worldAt(uv:vec2f,d:f32)-> vec3f{
let n =(uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);
let z = F.cam.w / max(d,1e-9);
return F.cam.xyz +(F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w))* z;
}`,"../shaders/lib/fullscreen.wgsl":`struct FS{@builtin(position)pos:vec4f,@location(0)uv:vec2f}
@vertex fn vs(@builtin(vertex_index)i:u32)-> FS{
let p = vec2f(f32((i << 1u)& 2u),f32(i & 2u));
var o:FS;
o.pos = vec4f(p.x * 2.0 - 1.0,1.0 - p.y * 2.0,0.0,1.0);
o.uv = p;
return o;
}`,"../shaders/lib/lindepth.wgsl":`#include lib/frame
#include lib/fullscreen
var tDepth:texture_depth_2d;
@fragment fn fs(v:FS)-> @location(0)vec4f{let d = textureLoad(tDepth,vec2i(v.pos.xy),0);return vec4f(select(F.cam.w / max(d,1e-9),1e6,d <= 0.0),0.0,0.0,1.0);}`,"../shaders/lib/smp.wgsl":`var sLin:sampler;`,"../shaders/mip.wgsl":`#include lib/fullscreen
var tSrc:texture_2d<f32>;
#include lib/smp
@fragment fn fs(v:FS)-> @location(0)vec4f{return textureSampleLevel(tSrc,sLin,v.uv,0.0);}`,"../shaders/ocean/field.wgsl":`#include ocean/sea
var tDisp:texture_2d_array<f32>;
var sWave:sampler;
fn waveDisp(x:vec2f,s:f32,n:i32)-> vec3f{
var d = vec3f(0.0);let cn = min(i32(O.p.y),n);
for(var c = 0;c < cn;c++){let L = O.len[c].x;let lod = log2(max(s * O.p.x / L,1.0));if(lod < 6.5){d += textureSampleLevel(tDisp,sWave,x / L,c,lod).xyz;}}
return d;
}
fn waveHeight(x:vec2f,s:f32,n:i32)-> f32{return waveDisp(x,s,n).y;}`,"../shaders/ocean/foam.wgsl":`#include ocean/sea
#include lib/fullscreen
var tSlope:texture_2d_array<f32>;
var tMom:texture_2d_array<f32>;
var sWave:sampler;
var tPrev:texture_2d_array<f32>;
struct FoamP{c:vec4f,d:vec4f,e:vec4f,f:vec4f}
var<uniform> M:FoamP;
fn wrapIdx(i:vec2f,c:vec2f,n:f32)-> vec2f{return i + n * round((c - i)/ n);}
fn jac(x:vec2f,s:f32)-> f32{
var a = 0.0;var b = 0.0;var c = 0.0;let cn = min(i32(O.p.y),4);
for(var i = 0;i < cn;i++){let L = O.len[i].x;let lod = log2(max(s * O.p.x / L,1.0));if(lod < 6.0){let q = textureSampleLevel(tSlope,sWave,x / L,i,lod);a += q.z;b += q.w;c += textureSampleLevel(tMom,sWave,x / L,i,lod).w;}}
return(1.0 + a)*(1.0 + b)- c * c;
}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let n = M.d.y;let px = floor(v.pos.xy);let w = wrapIdx(px,M.c.xy,n);let old = all(abs(w - M.c.zw + 0.5)<= vec2f(n * 0.5));let q = vec2i(px);let l = i32(M.d.z);
let rnd = hash22(q + vec2i(i32(M.f.w)* 73,i32(M.f.w)* 151))- 0.5;let wide = M.d.x > 2.0;let x =(w + 0.5 + select(vec2f(0.0),rnd,wide))* M.d.x + M.f.xy;
var p = vec4f(0.0);if(old && M.f.z < 0.5){p = textureLoad(tPrev,q,l,0);}
let dt = M.d.w;let J = jac(x,max(min(M.d.x,0.8)* 0.7,0.42));let s = max(M.e.x - J,0.0)* M.e.y;
if(old && !wide){let ni = i32(n);let a = textureLoad(tPrev,(q + vec2i(1,0))% ni,l,0)+ textureLoad(tPrev,(q + vec2i(ni - 1,0))% ni,l,0)+ textureLoad(tPrev,(q + vec2i(0,1))% ni,l,0)+ textureLoad(tPrev,(q + vec2i(0,ni - 1))% ni,l,0);p = mix(p,a * 0.25,saturate(dt * vec4f(1.1,0.10,0.6,0.2)));}
let act = min(p.r * exp(-dt * M.e.z)+ s * dt * 3.2,2.5);let res = min(p.g * exp(-dt * M.e.w *(0.7 + 0.5 * p.g))+ s * dt,2.2);let air = min(p.b * exp(-dt * 0.22)+ s * dt * 1.4,3.0);
return vec4f(act,res,air,mix(p.a,saturate(act * 2.0),saturate(dt * 1.5)));
}`,"../shaders/ocean/foamtex.wgsl":`#include lib/common
#include lib/fullscreen
struct TileP{p:vec4f}
var<uniform> P:TileP;
fn wrp(i:vec2i,n:i32)-> vec2i{return((i % n)+ vec2i(n))% n;}
fn tg(p:vec2f,n:i32,sd:i32)-> f32{
let i = vec2i(floor(p));let f = fract(p);let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);let o = vec2i(sd * 131,sd * 57);
let a = dot(grad2(wrp(i,n)+ o),f);let b = dot(grad2(wrp(i + vec2i(1,0),n)+ o),f - vec2f(1.0,0.0));let c = dot(grad2(wrp(i + vec2i(0,1),n)+ o),f - vec2f(0.0,1.0));let d = dot(grad2(wrp(i + vec2i(1,1),n)+ o),f - vec2f(1.0,1.0));
return mix(mix(a,b,u.x),mix(c,d,u.x),u.y)* 1.414;
}
fn tfbm(uv:vec2f,n0:i32,oct:i32,sd:i32,gain:f32)-> f32{var n = n0;var a = 1.0;var s = 0.0;var w = 0.0;for(var i = 0;i < oct;i++){s += a * tg(uv * f32(n),n,sd + i);w += a * a;a *= gain;n *= 2;}return s / sqrt(w);}
struct Cell{f1:f32,f2:f32,id:f32}
fn cells(uv:vec2f,n:i32,sd:i32,jit:f32)-> Cell{
let p = uv * f32(n);let i = vec2i(floor(p));let f = fract(p);var o:Cell;o.f1 = 9.0;o.f2 = 9.0;o.id = 0.0;
for(var y = -2;y <= 2;y++){for(var x = -2;x <= 2;x++){let g = vec2i(x,y);let h = hash32(wrp(i + g,n)+ vec2i(sd * 91,sd * 37));let r = vec2f(g)+ 0.5 +(h.xy - 0.5)* jit - f;let d = length(r)- h.z * 0.28;if(d < o.f1){o.f2 = o.f1;o.f1 = d;o.id = h.z;}else if(d < o.f2){o.f2 = d;}}}
return o;
}
fn aniso(uv:vec2f,nx:i32,ny:i32,sd:i32)-> f32{
let p = uv * vec2f(f32(nx),f32(ny));let i = vec2i(floor(p));let f = fract(p);let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);let m = vec2i(nx,ny);let o = vec2i(sd * 131,sd * 57);let e = vec2i(1,0);
let a = dot(grad2(((i % m)+ m)% m + o),f);let b = dot(grad2((((i + e.xy)% m)+ m)% m + o),f - vec2f(1.0,0.0));let c = dot(grad2((((i + e.yx)% m)+ m)% m + o),f - vec2f(0.0,1.0));let d = dot(grad2((((i + 1)% m)+ m)% m + o),f - vec2f(1.0,1.0));
return mix(mix(a,b,u.x),mix(c,d,u.x),u.y)* 2.6;
}
fn cdf(x:f32)-> f32{return 0.5 + 0.5 * tanh(x * 0.85 + 0.12 * x * x * x);}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let uv = v.uv;let w1 = vec2f(tfbm(uv,4,4,11,0.55),tfbm(uv,4,4,23,0.55));let w2 = vec2f(tfbm(uv,16,3,31,0.6),tfbm(uv,16,3,43,0.6));
let q = uv + w1 * 0.030 + w2 * 0.0065;let r1 = 1.0 - abs(tfbm(q,6,6,3,0.62))* 1.5;let r2 = tfbm(q,5,7,7,0.64);let mott = cdf(r2 * 0.95 +(r1 - 0.4)* 0.65);
let u1 = uv + w1 * 0.022 + w2 * 0.009;let u2 = uv + w1 * 0.018 + w2 * 0.007;let c1 = cells(u1,9,1,0.95);let c2 = cells(u2,23,2,0.95);let c3 = cells(uv + w2 * 0.004,61,3,0.95);
let sz = smoothstep(-0.5,0.7,tfbm(uv,5,3,61,0.5));let e1 =(c1.f2 - c1.f1)* 1.05;let e2 =(c2.f2 - c2.f1)* 0.95 + 0.10 * sz;let e3 =(c3.f2 - c3.f1)* 0.85 + 0.16 + 0.22 *(1.0 - sz);
let net = saturate(min(e1,min(e2,e3))+ tfbm(uv,48,3,71,0.7)* 0.055 + 0.03);
let sv = vec2f(uv.x + w1.x * 0.10,uv.y + w1.y * 0.045 + w2.y * 0.010);let streak = cdf(aniso(sv,3,14,81)* 0.75 + aniso(sv,6,37,83)* 0.55 + aniso(sv,11,80,85)* 0.30);
let b1 = cells(uv + w2 * 0.006,14,5,0.9);let b2 = cells(uv + w2 * 0.004,34,6,0.9);let b3 = cells(uv,88,7,0.9);let h = sqrt(saturate((b1.f2 - b1.f1)* 1.6))* 0.5 + sqrt(saturate((b2.f2 - b2.f1)* 1.6))* 0.31 + sqrt(saturate((b3.f2 - b3.f1)* 1.6))* 0.19;
return vec4f(mott,net,streak,h);
}`,"../shaders/ocean/init.wgsl":`#include ocean/sea
#include lib/fullscreen
fn gauss(i:vec2i,c:i32)-> vec2f{let h = hash33(vec3i(i,c * 97 + i32(O.p.z)));let r = sqrt(-2.0 * log(max(1.0 - h.x,1e-7)));return r * vec2f(cos(TAU * h.y),sin(TAU * h.y));}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let n = i32(O.p.x);let q = vec2i(v.pos.xy);let c = q.y / n;let i = vec2i(q.x,q.y % n);let j =(vec2i(n)- i)% n;let dk = TAU / O.len[c].x;let k = vec2f(freq(i,n))* dk;
if(i.x == n / 2 || i.y == n / 2){return vec4f(0.0);}
let a = gauss(i,c)* sqrt(seaPsi(k,c)* dk * dk * 0.25);let b = gauss(j,c)* sqrt(seaPsi(-k,c)* dk * dk * 0.25);
return vec4f(a,b.x,-b.y);
}`,"../shaders/ocean/probe.wgsl":`#include ocean/field
#include lib/fullscreen
struct Probe{p:array<vec4f,16>}
var<uniform> Q:Probe;
@fragment fn fs(v:FS)-> @location(0)vec4f{
let q = Q.p[i32(v.pos.x)];var x = q.xy;for(var i = 0;i < 8;i++){let d = waveDisp(x,q.z,4);x +=(q.xy - x - d.xz)* 0.8;}
if(v.pos.y > 1.0){return vec4f(x - q.xy,0.0,1.0);}
let h = waveHeight(x,q.z,4);let e = max(q.z,0.05);return vec4f(h,waveHeight(x + vec2f(e,0.0),q.z,4)- h,waveHeight(x + vec2f(0.0,e),q.z,4)- h,1.0)* vec4f(1.0,1.0 / e,1.0 / e,1.0);
}`,"../shaders/ocean/sea.wgsl":`#include lib/common
struct Sea{
len:array<vec4f,5>,
wind:vec4f,
swell:vec4f,
swell2:vec4f,
p:vec4f,
t:vec4f,
foam:vec4f,
foam2:vec4f
}
var<uniform> O:Sea;
const GRAV = 9.81;
const KM = 370.0;
fn omega(k:f32)-> f32{
let w = sqrt(GRAV * k *(1.0 +(k / KM)*(k / KM))* tanh(min(k * O.wind.w,20.0)));
let q = TAU / O.t.z;return max(round(w / q),1.0)* q;
}
fn cel(k:f32)-> f32{return sqrt(GRAV / k *(1.0 +(k / KM)*(k / KM)));}
fn angDiff(a:f32,b:f32)-> f32{let d = a - b;return atan2(sin(d),cos(d));}
fn windSea(kv:vec2f)-> f32{
let k = length(kv);let U = max(O.wind.x,0.5);let Om = O.wind.z;let kp = GRAV /(U * U)* Om * Om;let cp = sqrt(GRAV / kp);let c = cel(k);let cm = 0.23;
let z0 = 3.7e-5 * U * U / GRAV * pow(U / cp,0.9);let us = 0.41 * U / log(10.0 / z0);let ap = 0.006 * sqrt(Om);let am = 0.01 * max(select(1.0 + 3.0 * log(us / cm),1.0 + log(us / cm),us < cm),0.02);
let r = sqrt(k / kp);let gm = select(1.7 + 6.0 * log(Om),1.7,Om < 1.0);let sg = 0.08 *(1.0 + 4.0 /(Om * Om * Om));let G = exp(-(r - 1.0)*(r - 1.0)/(2.0 * sg * sg));
let Lp = exp(-1.25 * sq(kp / k));let Jp = pow(gm,G);let Fp = Lp * Jp * exp(-Om / sqrt(10.0)*(r - 1.0));let Bl = 0.5 * ap * cp / c * Fp;let Bh = 0.5 * am * cm / c * Lp * Jp * exp(-0.25 * sq(k / KM - 1.0));
let q = k / kp;let sp = max(select(9.77 * pow(sqrt(q),-2.33 - 1.45 *(U / cp - 1.17)),6.97 * pow(sqrt(q),4.06),q < 1.0),0.9);let s = mix(sp,1.15,smoothstep(2.0,60.0,q));let d = angDiff(atan2(kv.y,kv.x),O.wind.y);
let nrm = sqrt(s + 0.32)/(2.0 * sqrt(PI))* 1.02;let D = nrm * pow(max(cos(d * 0.5),0.0),2.0 * s);
return(Bl + Bh)/(k * k * k * k)* D;
}
fn swellSea(kv:vec2f,w:vec4f)-> f32{
if(w.x <= 0.0){return 0.0;}
let k = length(kv);let om = sqrt(GRAV * k * tanh(min(k * O.wind.w,20.0)));let op = TAU / w.y;let sg = select(0.09,0.07,om <= op);let r = exp(-sq(om - op)/(2.0 * sg * sg * op * op));let g = 6.0;
let m0 = w.x * w.x / 16.0;let q = op / om;let S = m0 / op * 5.0 * pow(q,5.0)* exp(-1.25 * pow(q,4.0))* pow(g,r)*(1.0 - 0.287 * log(g));let dw = 0.5 * GRAV / om;
let s = max(w.w,1.0);let d = angDiff(atan2(kv.y,kv.x),w.z);return S * dw / k * sqrt(s)/(2.0 * sqrt(PI))* pow(max(cos(d * 0.5),0.0),2.0 * s);
}
fn seaPsi(kv:vec2f,c:i32)-> f32{
let k = length(kv);let b = O.len[c];if(k < 1e-6 || k < b.y || k >= b.z){return 0.0;}
return(windSea(kv)+ swellSea(kv,O.swell)+ swellSea(kv,O.swell2))* b.w;
}
fn freq(i:vec2i,n:i32)-> vec2i{return select(i,i - vec2i(n),i >= vec2i(n / 2));}
struct Pack{a:vec4f,b:vec4f}
fn evolve(h0:vec4f,kv:vec2f)-> Pack{
var o:Pack;o.a = vec4f(0.0);o.b = vec4f(0.0);let k = length(kv);if(k < 1e-6){return o;}
let ph = omega(k)* O.t.x;let c = cos(ph);let s = sin(ph);
let h = vec2f(h0.x * c + h0.y * s,h0.y * c - h0.x * s)+ vec2f(h0.z * c - h0.w * s,h0.w * c + h0.z * s);
let ih = vec2f(-h.y,h.x);let u = kv / k;let dx = ih * u.x;let dz = ih * u.y;let dxz = -h *(kv.x * u.y);let hx = ih * kv.x;let hz = ih * kv.y;let dxx = -h *(kv.x * u.x);let dzz = -h *(kv.y * u.y);
let j = vec2f(-1.0,1.0);o.a = vec4f(dx + h.yx * j,dz + dxz.yx * j);o.b = vec4f(hx + hz.yx * j,dxx + dzz.yx * j);
return o;
}
struct Fld{disp:vec4f,slope:vec4f,mom:vec4f}
fn unpackField(a:vec4f,b:vec4f)-> Fld{
let L = O.p.w;var o:Fld;o.disp = vec4f(a.x * L,a.y,a.z * L,(b.z + b.w)* L);o.slope = vec4f(b.x,b.y,b.z * L,b.w * L);o.mom = vec4f(b.x * b.x,b.y * b.y,b.x * b.y,a.w * L);
return o;
}`,"../shaders/ocean/sim.wgsl":`#include ocean/sea
var tH0:texture_2d<f32>;
var<storage,read_write> bufA:array<vec4f>;
var<storage,read_write> bufB:array<vec4f>;
@compute @workgroup_size(8,8)fn spectrum(@builtin(global_invocation_id)id:vec3u){
let n = i32(O.p.x);let i = vec2i(id.xy);let c = i32(id.z);let dk = TAU / O.len[c].x;let r = evolve(textureLoad(tH0,vec2i(i.x,i.y + c * n),0),vec2f(freq(i,n))* dk);
let at =(id.z * u32(n)+ id.y)* u32(n)+ id.x;bufA[at] = r.a;bufB[at] = r.b;
}
var<workgroup> wa:array<vec4f,FFT_N>;
var<workgroup> wb:array<vec4f,FFT_N>;
fn cm2(a:vec4f,w:vec2f)-> vec4f{return vec4f(a.x * w.x - a.y * w.y,a.x * w.y + a.y * w.x,a.z * w.x - a.w * w.y,a.z * w.y + a.w * w.x);}
fn cell(line:u32,i:u32,c:u32)-> u32{return(c * FFT_NU + select(line,i,FFT_COL == 1))* FFT_NU + select(i,line,FFT_COL == 1);}
@compute @workgroup_size(FFT_HALF)fn fft(@builtin(local_invocation_index)li:u32,@builtin(workgroup_id)wg:vec3u){
for(var e = 0u;e < 2u;e++){let i = li * 2u + e;let r = reverseBits(i)>>(32u - FFT_LOGU);let at = cell(wg.x,i,wg.y);wa[r] = bufA[at];wb[r] = bufB[at];}
workgroupBarrier();
for(var s = 0u;s < FFT_LOGU;s++){
let m = 1u << s;let j = li &(m - 1u);let p =((li - j)<< 1u)+ j;let q = p + m;let an = PI * f32(j)/ f32(m);let w = vec2f(cos(an),sin(an));
let a0 = wa[p];let a1 = cm2(wa[q],w);wa[p] = a0 + a1;wa[q] = a0 - a1;let b0 = wb[p];let b1 = cm2(wb[q],w);wb[p] = b0 + b1;wb[q] = b0 - b1;workgroupBarrier();
}
for(var e = 0u;e < 2u;e++){let i = li * 2u + e;let at = cell(wg.x,i,wg.y);bufA[at] = wa[i];bufB[at] = wb[i];}
}
var oDisp:texture_storage_2d_array<rgba16float,write>;
var oSlope:texture_storage_2d_array<rgba16float,write>;
var oMom:texture_storage_2d_array<rgba16float,write>;
@compute @workgroup_size(8,8)fn assemble(@builtin(global_invocation_id)id:vec3u){
let n = u32(O.p.x);let at =(id.z * n + id.y)* n + id.x;let f = unpackField(bufA[at],bufB[at]);textureStore(oDisp,id.xy,id.z,f.disp);textureStore(oSlope,id.xy,id.z,f.slope);textureStore(oMom,id.xy,id.z,f.mom);
}
var iDisp:texture_2d_array<f32>;
var iSlope:texture_2d_array<f32>;
var iMom:texture_2d_array<f32>;
@compute @workgroup_size(8,8)fn mips(@builtin(global_invocation_id)id:vec3u){
let p = vec2i(id.xy)* 2;let c = i32(id.z);if(any(id.xy >= textureDimensions(oDisp))){return;}
let a = vec2i(1,0);let b = vec2i(0,1);let d = vec2i(1,1);
textureStore(oDisp,id.xy,id.z,0.25 *(textureLoad(iDisp,p,c,0)+ textureLoad(iDisp,p + a,c,0)+ textureLoad(iDisp,p + b,c,0)+ textureLoad(iDisp,p + d,c,0)));
textureStore(oSlope,id.xy,id.z,0.25 *(textureLoad(iSlope,p,c,0)+ textureLoad(iSlope,p + a,c,0)+ textureLoad(iSlope,p + b,c,0)+ textureLoad(iSlope,p + d,c,0)));
textureStore(oMom,id.xy,id.z,0.25 *(textureLoad(iMom,p,c,0)+ textureLoad(iMom,p + a,c,0)+ textureLoad(iMom,p + b,c,0)+ textureLoad(iMom,p + d,c,0)));
}`,"../shaders/ocean/simgl.wgsl":`#include ocean/sea
#include lib/fullscreen
struct Two{@location(0)a:vec4f,@location(1)b:vec4f}
var tH0:texture_2d<f32>;
@fragment fn fsSpectrum(v:FS)-> Two{
let n = i32(O.p.x);let q = vec2i(v.pos.xy);let c = q.y / n;let i = vec2i(q.x,q.y % n);let dk = TAU / O.len[c].x;let r = evolve(textureLoad(tH0,q,0),vec2f(freq(i,n))* dk);
var o:Two;o.a = r.a;o.b = r.b;return o;
}
struct Step{p:vec4f}
var<uniform> S:Step;
var tA:texture_2d<f32>;
var tB:texture_2d<f32>;
fn cm2(a:vec4f,w:vec2f)-> vec4f{return vec4f(a.x * w.x - a.y * w.y,a.x * w.y + a.y * w.x,a.z * w.x - a.w * w.y,a.z * w.y + a.w * w.x);}
@fragment fn fsFFT(v:FS)-> Two{
let n = i32(O.p.x);let q = vec2i(v.pos.xy);let c =(q.y / n)* n;let i = vec2i(q.x,q.y % n);let m = i32(S.p.x);let col = S.p.y > 0.5;let x = select(i.x,i.y,col);
let j = x % m;let k = x /(m * 2);let r = x %(m * 2);let j2 = r % m;let e = k * m + j2;let f = e + n / 2;let an = PI * f32(r)/ f32(m);let w = vec2f(cos(an),sin(an));
let pe = select(vec2i(e,q.y),vec2i(q.x,c + e),col);let pf = select(vec2i(f,q.y),vec2i(q.x,c + f),col);
var o:Two;o.a = textureLoad(tA,pe,0)+ cm2(textureLoad(tA,pf,0),w);o.b = textureLoad(tB,pe,0)+ cm2(textureLoad(tB,pf,0),w);return o;
}
struct Three{@location(0)d:vec4f,@location(1)s:vec4f,@location(2)m:vec4f}
@fragment fn fsAssemble(v:FS)-> Three{
let q = vec2i(v.pos.xy)+ vec2i(0,i32(S.p.z)* i32(O.p.x));let f = unpackField(textureLoad(tA,q,0),textureLoad(tB,q,0));var o:Three;o.d = f.disp;o.s = f.slope;o.m = f.mom;return o;
}`,"../shaders/ocean/spray_sim.wgsl":`#include ocean/field
#include lib/fullscreen
#include spray/state
var<uniform> P:SprayP;
var tA:texture_2d<f32>;
var tB:texture_2d<f32>;
var tFoam:texture_2d_array<f32>;
var tSlope:texture_2d_array<f32>;
var tDispP:texture_2d_array<f32>;
struct FT{f:vec4f}
var<uniform> T:FT;
struct Out{@location(0)a:vec4f,@location(1)b:vec4f}
fn dispP(x:vec2f,s:f32)-> vec3f{var d = vec3f(0.0);for(var c = 0;c < 3;c++){let L = O.len[c].x;let lod = log2(max(s * O.p.x / L,1.0));d += textureSampleLevel(tDispP,sWave,x / L,c,lod).xyz;}return d;}
@fragment fn fs(v:FS)-> Out{
let px = vec2i(v.pos.xy);var o:Out;o.a = textureLoad(tA,px,0);o.b = textureLoad(tB,px,0);let dt = P.g.z;let fr = i32(P.g.w);
if(P.w.w > 0.5){o.a = vec4f(0.0,0.0,0.0,-1.0);o.b = vec4f(0.0);return o;}
if(dt <= 0.0){o.a = vec4f(o.a.xyz - P.m.xyz,o.a.w);return o;}
let h1 = hash33(vec3i(px,fr));let h2 = hash33(vec3i(px.yx + 911,fr * 3 + 1));let h3 = hash33(vec3i(px + 377,fr * 7 + 5));
if(o.a.w > 0.0){
let kind = floor(o.b.w);let rd = fract(o.b.w);var vel = o.b.xyz;let wind = vec3f(P.w.x,0.0,P.w.y);
let k = select(select(3.6,1.7,kind < 1.5),0.32 + rd * 0.5,kind < 0.5);let gv = select(select(-0.35,-2.4,kind < 1.5),-9.81,kind < 0.5);let tb =(h1 - 0.5)* vec3f(1.0,0.7,1.0)* select(1.6,0.4,kind < 0.5)* sqrt(dt)* 3.0;
vel +=(wind * select(1.0,0.85,kind < 0.5)- vel)* vec3f(1.0,0.75,1.0)*(1.0 - exp(-k * dt))+ vec3f(0.0,gv * dt,0.0)+ tb;o.a = vec4f(o.a.xyz + vel * dt - P.m.xyz,o.a.w - dt);o.b = vec4f(vel,o.b.w);return o;
}
let r = P.r.x * pow(P.r.y / P.r.x,h1.x);let a = P.r.w +(h1.y - 0.5)* P.r.z;let x = P.l.zw + vec2f(sin(a),-cos(a))* r;let q = x - P.l.xy;let l = select(1,0,r < T.f.x * T.f.w * 0.4);let z = select(T.f.y,T.f.x,l == 0)* T.f.w;
let f = textureSampleLevel(tFoam,sWave,q / z,l,select(0.0,1.0,l == 0));let act = f.r;
o.a = vec4f(0.0,0.0,0.0,-1.0);o.b = vec4f(0.0);let p0 = saturate((act - 0.55)* 1.3)* P.m.w * saturate(r / 14.0);if(h2.x > p0){return o;}
let d = waveDisp(x,0.5,4);let e = dispP(x,0.5);let d3 = waveDisp(x,0.5,3);let vo = clamp((d3 - e)/ max(dt,1e-3),vec3f(-14.0),vec3f(14.0));
let kind = select(select(2.0,1.0,h2.y > P.s.y),0.0,h2.y > P.s.y +(1.0 - P.s.y)* 0.35);let up = P.s.x *(0.25 + 1.0 * pow(h2.z,2.6))* select(select(0.35,0.65,kind < 1.5),1.0,kind < 0.5);let wd = normalize(P.w.xy + vec2f(1e-4,0.0));
let vel = vo * 0.9 + vec3f((h3.x - 0.5)* up * 0.9,up,(h3.y - 0.5)* up * 0.9)+ vec3f(wd.x,0.0,wd.y)*(length(P.w.xy)* 0.22 + up * 0.35);
let life = select(select(2.6,1.5,kind < 1.5),1.1,kind < 0.5)*(0.5 + 0.9 * h3.z);o.a = vec4f(x.x + d.x - P.l.z,P.w.z + d.y + 0.05,x.y + d.z - P.l.w,life);o.b = vec4f(vel,kind + min(h3.x * 0.98 + 0.01,0.99));return o;
}`,"../shaders/ocean/surface.wgsl":`#include lib/frame
#include sky/atmo_lut
#include lib/aerial
#include ocean/field
#include water/optics
#include ocean/wavefs
#include water/foamlook
var tFoam:texture_2d_array<f32>;
var tEnv:texture_cube<f32>;
var tIrr:texture_cube<f32>;
var tCShadow:texture_2d<f32>;
var tDispP:texture_2d_array<f32>;
var tProbe:texture_2d<f32>;
struct Surf{
g:vec4f,
o:vec4f,
a:vec4f,
b:vec4f,
up:vec4f,
f0:vec4f,
f1:vec4f,
c:vec4f,
e:vec4f,
k:vec4f
}
var<uniform> G:Surf;
#if SOLID
#include water/mirror
#include solid/shadow
var tScene:texture_2d<f32>;
var tLin:texture_2d<f32>;
fn proj(p:vec3f)-> vec3f{let c = F.viewProj * vec4f(p + F.cam.xyz,1.0);return vec3f(c.xy / max(c.w,1e-4)* vec2f(0.5,-0.5)+ 0.5,c.w);}
fn at(uv:vec2f,z:f32)-> vec3f{let n =(uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);return(F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w))* z;}
fn lin(uv:vec2f)-> f32{return textureLoad(tLin,vec2i(clamp(uv,vec2f(0.0),vec2f(0.99999))* F.size.xy),0).r;}
fn reflB(W:vec3f,R:vec3f,lod:f32)-> vec4f{
var t = 80.0;var uv = vec2f(0.0);for(var i = 0;i < 3;i++){let c = M.viewProj * vec4f(W + R * t,1.0);if(c.w < 1e-2){return vec4f(0.0);}uv = c.xy / c.w * vec2f(0.5,-0.5)+ 0.5;let z = textureLoad(tReflZ,vec2i(clamp(uv,vec2f(0.0),vec2f(0.9999))* M.size.xy),0).r;if(z > 9e5){break;}let n =(uv - M.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);let q = M.cam.xyz +(M.fwd.xyz + M.right.xyz *(n.x * M.right.w)+ M.up.xyz *(n.y * M.up.w))* z;t = clamp(length(q - W),0.3,9000.0);}
let b = min(uv,1.0 - uv);let k = smoothstep(0.0,0.02,min(b.x,b.y));if(k <= 0.0){return vec4f(0.0);}let s = textureSampleLevel(tRefl,sLin,uv,lod);return vec4f(s.rgb,smoothstep(0.02,0.75,s.a)* k);
}
#endif
struct VO{@builtin(position)pos:vec4f,@location(0)x0:vec2f,@location(1)p:vec3f,@location(2)q:vec4f}
fn prevDisp(x:vec2f,s:f32)-> vec3f{var d = vec3f(0.0);let cn = min(i32(O.p.y),4);for(var c = 0;c < cn;c++){let L = O.len[c].x;let lod = log2(max(s * O.p.x / L,1.0));if(lod < 6.5){d += textureSampleLevel(tDispP,sWave,x / L,c,lod).xyz;}}return d;}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{
let ring = f32(ii +(vi & 1u));let seg = f32(vi >> 1u);let r = G.g.z *(exp(ring * G.g.w)- 1.0);let th = G.g.x + seg * G.g.y;let dir = vec2f(sin(th),-cos(th));
let sp = max((r + G.g.z)* G.g.w,r * G.g.y);let x = G.o.xy + textureLoad(tProbe,vec2i(0,1),0).xy + dir * r;let d = waveDisp(x,sp * 1.15,4);let drop = r * r /(2.0 * 6371000.0);
let w = vec3f(x.x + d.x,G.o.z + d.y - drop,x.y + d.z);var o:VO;o.pos = F.viewProj * vec4f(w,1.0);o.x0 = x;o.p = w - F.cam.xyz;let e = prevDisp(x,sp * 1.15);let pc = F.prevViewProjN * vec4f(x.x + e.x,G.o.z + e.y - drop,x.y + e.z,1.0);o.q = vec4f(pc.xy,max(pc.w,1e-3),d.y);return o;
}
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
struct Sky{L:vec3f,F:f32,area:f32}
fn skyFacets(V:vec3f,f:Facets,low:vec3f,P:vec3f)-> Sky{
let hl = max(length(V.xz),1e-4);let e1 = V.xz / hl;let e2 = vec2f(-e1.y,e1.x);let v11 = max(e1.x * e1.x * f.v.x + 2.0 * e1.x * e1.y * f.v.z + e1.y * e1.y * f.v.y,1e-7);let v22 = max(e2.x * e2.x * f.v.x + 2.0 * e2.x * e2.y * f.v.z + e2.y * e2.y * f.v.y,1e-7);let v12 = e1.x * e2.x * f.v.x +(e1.x * e2.y + e1.y * e2.x)* f.v.z + e1.y * e2.y * f.v.y;
let s1 = sqrt(v11);let rg = v12 / v11;let s2 = sqrt(max(v22 - v12 * rg,1e-7));var X = array<f32,5>(-2.8570,-1.3556,0.0,1.3556,2.8570);var W = array<f32,5>(0.01126,0.22208,0.53333,0.22208,0.01126);
let lodE = max(log2(G.c.w * 0.6366 *(s1 * 1.7 + 0.0016)),0.0);var L = vec3f(0.0);var fs = 0.0;var w = 0.0;
#if SOLID
let lodM = clamp(log2(max(s1 * 1.5 * M.size.y /(2.0 * M.up.w)* max(V.y,0.04),0.25)),0.0,4.5);
#endif
for(var i = 0;i < 5;i++){let d1 = X[i] * s1;for(var j = 0;j < 2;j++){
let d2 = d1 * rg +(f32(j)* 2.0 - 1.0)* s2;let s = f.m + e1 * d1 + e2 * d2;let vn = V.y - dot(V.xz,s);if(vn <= 0.0){continue;}
let il = inverseSqrt(1.0 + dot(s,s));let n = vec3f(-s.x,1.0,-s.y)* il;let c = vn * il;let Fr = fresnelW(c);var R = 2.0 * c * n - V;let ww = W[i] * vn;
let bl = smoothstep(0.02 + s1,-0.02 - s1,R.y);let up = vec3f(R.x,max(abs(R.y),0.012),R.z);let F2 = fresnelW(clamp(abs(R.y)+ s1 * 0.8,0.02,1.0));var env = textureSampleLevel(tEnv,sLin,normalize(up),lodE).rgb;
#if SOLID
let mr = reflB(P + F.cam.xyz,normalize(up),lodM);env = mix(env,mr.rgb,mr.a);
#endif
L +=(env * mix(1.0,F2,bl)+ low *((1.0 - F2)* bl))*(Fr * ww);fs += Fr * ww;w += ww;
}}
var o:Sky;let iw = 1.0 / max(w,1e-5);o.L = L * iw;o.F = fs * iw;o.area = max(w * 0.5,1e-4);return o;
}
fn foamMap(x:vec2f,dx:vec2f,dy:vec2f)-> Foam{
let q = x - G.f1.xy;let rel = abs(x - G.c.xy);let m = max(rel.x,rel.y);var s = vec4f(0.0);let n = G.f0.w;let e0 = G.f0.x * n * 0.5;let e1 = G.f0.y * n * 0.5;let e2 = G.f0.z * n * 0.5;
let w0 = 1.0 - smoothstep(e0 * 0.72,e0 * 0.94,m);let w1 =(1.0 - w0)*(1.0 - smoothstep(e1 * 0.72,e1 * 0.94,m));let w2 = 1.0 - w0 - w1;
if(w0 > 0.0){let z = G.f0.x * n;s += textureSampleGrad(tFoam,sWave,q / z,0,dx / z,dy / z)* w0;}if(w1 > 0.0){let z = G.f0.y * n;s += textureSampleGrad(tFoam,sWave,q / z,1,dx / z,dy / z)* w1;}
if(w2 > 0.0){let z = G.f0.z * n;let far = 1.0 - smoothstep(e2 * 0.7,e2 * 0.95,m);s += mix(vec4f(G.f1.w * 0.6,G.f1.w,G.f1.w,0.4),textureSampleGrad(tFoam,sWave,q / z,2,dx / z,dy / z),far)* w2;}
var o:Foam;o.a = s.x;o.r = s.y;o.air = s.z;o.age = saturate(1.0 - s.w * 1.6);return o;
}
fn bodyLight(x0:vec2f,hP:f32,T:vec3f,S:vec3f,sun:vec3f,amb:vec3f,dist:f32,air:f32)-> vec3f{
let a = G.a.xyz + vec3f(0.03,0.012,0.02)* air;let bs = G.b.xyz + vec3f(0.30,0.34,0.33)* air;let c = a + bs * 0.35;let mu = dot(T,S);let ph = phaseW(mu);let sv = max(S.y,0.08);let bb = bs * G.b.w;let R = 0.33 * bb /(a + bb);
let Ed = sun * S.y * 0.96 + amb * PI * 0.93;var L = Ed *(R * INV_PI + G.up.xyz);
if(dist > 420.0){return L + sun * bs * 0.0;}
var s0 = 0.0;var E1 = vec3f(0.0);let n = 5;var tot = vec3f(0.0);let k = 1.0 - smoothstep(180.0,420.0,dist);
for(var i = 0;i < n;i++){
let s1 = 0.35 *(exp((f32(i)+ 1.0)* 0.72)- 1.0);let sm =(s0 + s1)* 0.5;let q = T * sm;let h = waveHeight(x0 + q.xz,0.4 + dist * 0.004,3)- hP - q.y;
var t = max(h,0.02)/ sv;let h2 = waveHeight(x0 + q.xz + S.xz * t,0.4 + dist * 0.004,3)- hP - q.y - S.y * t;t = max(t + h2 /(sv + 0.35),0.03);
tot += sun * exp(-c *(sm + t))*(s1 - s0);s0 = s1;
}
let kd = c *(1.0 + max(-T.y,0.05)/ sv);let flat = sun *(vec3f(1.0)- exp(-kd * s0))/ kd;let gain = max(tot - flat * 0.75,vec3f(0.0));return L + bs * ph *(gain * k + flat * 0.22);
}
@fragment fn fs(v:VO,@builtin(front_facing)ff:bool)-> Out{
let dist = length(v.p);if(v.p.z + F.cam.z > G.k.x){discard;}let V = -v.p / dist;let dx = dpdx(v.x0);let dy = dpdy(v.x0);let S = F.sun.xyz;var o:Out;let uvs = v.pos.xy * F.size.zw;
let pc = v.q.xy / v.q.z * vec2f(0.5,-0.5)+ 0.5;let mv = uvs - F.jitter.xy - pc;
let gp = v.x0 - F.wind.xy * F.time.x * F.wind.z * 0.35;let gn = fbm2(gp / 210.0,3)* 0.75 + fbm2(gp / vec2f(1200.0,900.0),2)* 0.75;let gust = clamp(1.0 + G.e.z * gn * 1.7,0.35,1.75);
let w = waveAt(v.x0,dx,dy,gust);var f:Facets;f.m = w.s;f.v = w.v + vec3f(1.0,1.0,0.0)*(G.a.w * 0.5 * gust * gust);
let cs = textureSampleLevel(tCShadow,sLin,(v.p.xz + F.cam.xz - C_mid())/(2.0 * G.o.w)+ 0.5,0.0).r;var sunL = F.sunE.xyz * cs;let sunU = sunL;
#if SOLID
let amb = F.amb.rgb * INV_PI * mix(0.7,1.0,cs);let shb = shadowAt(v.p,vec3f(0.0,1.0,0.0),ign(v.pos.xy,F.time.z));sunL *= shb;
#else
let amb = textureSampleLevel(tIrr,sLin,vec3f(0.0,1.0,0.0),0.0).rgb * INV_PI * mix(0.7,1.0,cs);
#endif
if(G.e.x > 0.5){return fromBelow(v,V,f,w,sunL,amb,mv,dist);}
let hv = V.xz / max(length(V.xz),1e-4);let lim = V.y / max(length(V.xz),1e-4)* 0.96 + 0.01;let al = dot(f.m,hv);if(al > lim && dist > 0.4){f.m -= hv *(al - lim);}
let N = normalize(vec3f(-f.m.x,1.0,-f.m.y));let low = G.up.xyz *(sunL * S.y + amb * PI)* 1.6;
let sk = skyFacets(V,f,low,v.p);var sf = f;let cap = 0.5 *(0.003 + 0.00512 * O.wind.x)+ 0.004;let am = areaOf(V,f);let sg = sunGlitter(V,S,sf,am);let gl = glints(sg.L,sg.F,v.x0,dx,dy,G.e.y * mix(1.6,1.0,smoothstep(6.0,60.0,dist)),F.time.x);let spec = sunL * gl.L;var spark = gl.p * cs;
let Tr = refract(-V,N,1.0 / N_W);let q = v.x0 - G.f1.xy;let pt = pattern(q,dx,dy,G.f1.z);let sk0 = max(1.0,0.42 / max(pt.fp,1e-4));let fm = foamMap(v.x0 + ragged(pt),dx * sk0,dy * sk0);let crest = saturate(0.55 + 0.45 * v.q.w / max(G.e.w * 0.35,0.05));
#if SOLID
var body = bodyLight(v.x0,v.q.w,Tr,S,mix(sunU,sunL,0.75),amb,dist,fm.air * 0.55 * smoothstep(0.02,0.6,fm.air));{let z0 = dot(v.p,F.fwd.xyz);let ty = max(-Tr.y,0.06);let bz = lin(uvs);var q = uvs;var len = 1e4;if(bz < 9e5 && bz > z0){len = clamp((v.p.y - at(uvs,bz).y)/ ty,0.0,200.0);}var ls = min(len,12.0);
for(var i = 0;i < 4;i++){let r = proj(v.p + Tr * ls);if(any(r.xy < vec2f(0.001))|| any(r.xy > vec2f(0.999))){break;}let zs = lin(r.xy);if(zs > 9e5){if(i == 3){len = 1e4;}ls *= 0.55;continue;}if(zs < z0 - 0.05){break;}q = r.xy;ls = clamp((v.p.y - at(q,zs).y)/ ty,0.01,200.0);len = ls;}
if(len < 200.0){let k = exp(-(G.a.xyz + G.b.xyz * 0.35)* len);body = body *(vec3f(1.0)- k)+ textureSampleLevel(tScene,sLin,q,saturate(len * 0.05)* 3.0).rgb * k;}}
body *= 1.0 - sk.F;var col = body + sk.L + spec;
#else
let body = bodyLight(v.x0,v.q.w,Tr,S,sunL,amb,dist,fm.air * 0.55 * smoothstep(0.02,0.6,fm.air))*(1.0 - sk.F);var col = body + sk.L + spec;
#endif
var fo = fm;let k = mix(0.62,1.32,crest)* G.up.w;fo.r *= k;fo.a *= mix(0.55,1.3,crest)* G.up.w;var l = lace(pt,fo,G.c.z);if(dist < 90.0){let wide = foamMap(v.x0 + ragged(pt)* 1.6,vec2f(2.2,0.0),vec2f(0.0,2.2));l = fringe(pt,l,wide.a * mix(0.55,1.3,crest)* G.up.w * smoothstep(90.0,45.0,dist));}
if(l.cov > 0.002){
let e = 0.010 + pt.fp * 0.8;let h0 = billow(pt);let bump = vec2f(billow(pattern(q + vec2f(e,0.0),dx,dy,G.f1.z))- h0,billow(pattern(q + vec2f(0.0,e),dx,dy,G.f1.z))- h0)/ e * mix(0.25,1.0,l.thick);
let nf = normalize(vec3f(-f.m.x - bump.x,1.0,-f.m.y - bump.y));let wrap = mix(0.40,0.14,l.thick);let nl = saturate((dot(nf,S)+ wrap)/(1.0 + wrap));let back = pow(saturate(dot(-V,S)),3.0)* 0.55 *(1.0 - l.thick * 0.6);let ao = mix(1.0,mix(0.34,1.06,smoothstep(0.34,0.68,l.h)),l.thick);
let alb = mix(vec3f(0.56,0.65,0.67),vec3f(0.80,0.83,0.84),saturate(l.thick * 1.2))* mix(0.60,1.10,smoothstep(0.24,0.72,l.tone));let Lf = alb * INV_PI *(sunL *(nl + back)* mix(1.0,ao,0.6)+ amb * PI *(0.60 + 0.40 * nf.y)* ao);let keep = 1.0 - l.cov * mix(0.60,0.97,saturate(l.thick * 1.6));
col = col * keep + Lf * l.cov * mix(0.55,1.0,saturate(l.thick * 1.6));spark *= 1.0 - l.cov;
}
let ae = aerial(uvs,dist,-V);col = col * ae.t + ae.s;
o.c = vec4f(min(col,vec3f(12000.0)),1.0 + spark * ae.t.g);o.m = vec4f(mv,mix(mix(1.9,0.6,smoothstep(6.0,70.0,dist)),0.2,smoothstep(50.0,300.0,dist)),1.0);return o;
}
fn C_mid()-> vec2f{return G.o.xy;}
fn fromBelow(v:VO,V:vec3f,f:Facets,w:Wave,sunL:vec3f,amb:vec3f,mv:vec2f,dist:f32)-> Out{
let N = -normalize(vec3f(-f.m.x,1.0,-f.m.y));let c = max(dot(N,V),0.02);let Fr = fresnelUp(c);let S = F.sun.xyz;var L = vec3f(0.0);let D = -V;let T = refract(D,N,N_W);
let a = G.a.xyz;let bs = G.b.xyz;let ex = a + bs * 0.35;
if(Fr < 0.999){let sg = sqrt(max(f.v.x + f.v.y,1e-5));let lod = max(log2(G.c.w * 0.6366 *(sg * 0.8 + 0.002)),0.0);L = textureSampleLevel(tEnv,sLin,normalize(vec3f(T.x,max(T.y,0.01),T.z)),lod).rgb;let r = 0.004 + sg * 0.42;let dl = length(T - S);L += sunL * exp(-0.5 * dl * dl /(r * r))/(TAU * r * r);L *=(1.0 - Fr);}
let R = reflect(D,N);let up = saturate(0.5 + 0.5 * R.y);let Ed = sunL * S.y + amb * PI;let bb = bs * G.b.w;let refl = Ed *(0.33 * bb /(a + bb)* INV_PI + G.up.xyz)* 1.4 * mix(0.35,1.0,up);L += refl * Fr;
let pt = pattern(v.x0 - G.f1.xy,dpdx(v.x0),dpdy(v.x0),G.f1.z);let fm = foamMap(v.x0 + ragged(pt),dpdx(v.x0)* 4.0,dpdy(v.x0)* 4.0);let l = lace(pt,fm,G.c.z);L = mix(L,Ed * 0.055 * vec3f(0.8,0.95,1.0),l.cov * 0.8);
var o:Out;o.c = vec4f(L,1.0);o.m = vec4f(mv,0.5,1.0);return o;
}`,"../shaders/ocean/wavefs.wgsl":`var tSlope:texture_2d_array<f32>;
var tMom:texture_2d_array<f32>;
struct Wave{s:vec2f,v:vec3f,J:f32,small:f32}
fn waveAt(x:vec2f,dx:vec2f,dy:vec2f,gust:f32)-> Wave{
var hs = vec2f(0.0);var dd = vec3f(0.0);var v = vec3f(0.0);let n = i32(O.p.y);var sm = 0.0;
for(var c = 0;c < n;c++){
let L = O.len[c].x;let uv = x / L;let s = textureSampleGrad(tSlope,sWave,uv,c,dx / L,dy / L);let m = textureSampleGrad(tMom,sWave,uv,c,dx / L,dy / L);let k = select(1.0,gust,c >= n - 2);
let q = vec3f(max(m.xy - s.xy * s.xy,vec2f(0.0)),m.z - s.x * s.y);hs += s.xy * k;dd += vec3f(s.zw,m.w)* k;v += q *(k * k);if(c >= n - 2){sm += q.x + q.y;}
}
let ax = max(1.0 + dd.x,0.28);let az = max(1.0 + dd.y,0.28);let J = max(ax * az - dd.z * dd.z,0.1);var o:Wave;o.s = vec2f(hs.x * az - hs.y * dd.z,hs.y * ax - hs.x * dd.z)/ J;o.J =(1.0 + dd.x)*(1.0 + dd.y)- dd.z * dd.z;
o.v = v * vec3f(1.0 /(ax * ax),1.0 /(az * az),1.0 /(ax * az));o.small = sm;return o;
}`,"../shaders/post/bloom.wgsl":`#include lib/common
#include lib/fullscreen
struct BP{p:vec4f}
var<uniform> B:BP;
var tSrc:texture_2d<f32>;
#include lib/smp
fn s(uv:vec2f)-> vec3f{return textureSampleLevel(tSrc,sLin,uv,0.0).rgb;}
fn k(c:vec3f)-> f32{return 1.0 /(1.0 + lum(c)* B.p.w * 0.25);}
@fragment fn fsDown(v:FS)-> @location(0)vec4f{
let t = B.p.xy;let u = v.uv;let a = s(u + t * vec2f(-1.0,-1.0));let b = s(u + t * vec2f(1.0,-1.0));let c = s(u + t * vec2f(-1.0,1.0));let d = s(u + t * vec2f(1.0,1.0));let e = s(u);
let n = s(u + t * vec2f(0.0,-2.0));let w = s(u + t * vec2f(-2.0,0.0));let ea = s(u + t * vec2f(2.0,0.0));let so = s(u + t * vec2f(0.0,2.0));let nw = s(u + t * vec2f(-2.0,-2.0));let ne = s(u + t * vec2f(2.0,-2.0));let sw = s(u + t * vec2f(-2.0,2.0));let se = s(u + t * vec2f(2.0,2.0));
if(B.p.z > 0.5){
let g0 =(a + b + c + d)* 0.25;let g1 =(nw + n + w + e)* 0.25;let g2 =(n + ne + e + ea)* 0.25;let g3 =(w + e + sw + so)* 0.25;let g4 =(e + ea + so + se)* 0.25;
let k0 = k(g0)* 0.5;let k1 = k(g1)* 0.125;let k2 = k(g2)* 0.125;let k3 = k(g3)* 0.125;let k4 = k(g4)* 0.125;return vec4f(min((g0 * k0 + g1 * k1 + g2 * k2 + g3 * k3 + g4 * k4)/(k0 + k1 + k2 + k3 + k4),vec3f(4000.0)),1.0);
}
return vec4f((a + b + c + d)* 0.125 + e * 0.125 +(n + w + ea + so)* 0.0625 +(nw + ne + sw + se)* 0.03125,1.0);
}
@fragment fn fsUp(v:FS)-> @location(0)vec4f{
let t = B.p.xy;let u = v.uv;var c = s(u)* 4.0;c +=(s(u + vec2f(t.x,0.0))+ s(u - vec2f(t.x,0.0))+ s(u + vec2f(0.0,t.y))+ s(u - vec2f(0.0,t.y)))* 2.0;c += s(u + t)+ s(u - t)+ s(u + vec2f(t.x,-t.y))+ s(u + vec2f(-t.x,t.y));
return vec4f(c / 16.0,B.p.w);
}
@fragment fn fsLum(v:FS)-> @location(0)vec4f{
var a = 0.0;for(var y = 0;y < 4;y++){for(var x = 0;x < 4;x++){let c = s(v.uv +(vec2f(f32(x),f32(y))- 1.5)* 0.25 * B.p.xy);a += log2(max(lum(c),1e-5));}}
return vec4f(a / 16.0,0.0,0.0,1.0);
}`,"../shaders/post/final.wgsl":`#include lib/common
#include lib/fullscreen
struct PP{a:vec4f,b:vec4f,c:vec4f,size:vec4f}
var<uniform> P:PP;
var tCol:texture_2d<f32>;
var tBloom:texture_2d<f32>;
#include lib/smp
fn agxCurve(x:vec3f)-> vec3f{let a = x * x;let b = a * a;return 15.5 * b * a - 40.14 * b * x + 31.96 * b - 6.868 * a * x + 0.4298 * a + 0.1191 * x - 0.00232;}
fn agx(c0:vec3f)-> vec3f{
let m = mat3x3f(vec3f(0.842479062253094,0.0423282422610123,0.0423756549057051),vec3f(0.0784335999999992,0.878468636469772,0.0784336),vec3f(0.0792237451477643,0.0791661274605434,0.879142973793104));
var c = m * max(c0,vec3f(0.0));c = clamp((log2(max(c,vec3f(1e-10)))+ 12.47393)/ 16.5,vec3f(0.0),vec3f(1.0));return agxCurve(c);
}
fn agxOut(c:vec3f)-> vec3f{
let m = mat3x3f(vec3f(1.19687900512017,-0.0528968517574562,-0.0529716355144438),vec3f(-0.0980208811401368,1.15190312990417,-0.0980434501171241),vec3f(-0.0990297440797205,-0.0989611768448433,1.15107367264116));
return m * c;
}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let t = P.size.zw;let uv = v.uv;let e = textureSampleLevel(tCol,sLin,uv,0.0).rgb;var c = e;
if(P.b.z > 0.0){
let k = P.a.x;let n = textureSampleLevel(tCol,sLin,uv - vec2f(0.0,t.y),0.0).rgb;let s = textureSampleLevel(tCol,sLin,uv + vec2f(0.0,t.y),0.0).rgb;let w = textureSampleLevel(tCol,sLin,uv - vec2f(t.x,0.0),0.0).rgb;let a = textureSampleLevel(tCol,sLin,uv + vec2f(t.x,0.0),0.0).rgb;
let E1 = e /(1.0 + e * k);let N = n /(1.0 + n * k);let S = s /(1.0 + s * k);let W = w /(1.0 + w * k);let R = a /(1.0 + a * k);let mn = min(E1,min(min(N,S),min(W,R)))* k;let mxv = max(E1,max(max(N,S),max(W,R)))* k;
let amp = sqrt(sat3(min(mn,vec3f(1.0)- mxv)/ max(mxv,vec3f(1e-4))));let q = -amp * P.b.z * 0.2;let r = sat3(((N + S + W + R)* q + E1)/(vec3f(1.0)+ 4.0 * q)* k)/ k;c = r / max(vec3f(1.0)- r * k,vec3f(1e-3));
}
c = mix(c,textureSampleLevel(tBloom,sLin,uv,0.0).rgb,P.a.y);let q =(uv - 0.5)* vec2f(P.size.x / P.size.y,1.0);let vg = 1.0 / sq(1.0 + dot(q,q)* P.a.z);c *= P.a.x * vg * P.c.xyz;
var g = agx(c);let l = lum(g);g = pow(max(g,vec3f(0.0)),vec3f(P.b.x));let l2 = lum(g);g = max(vec3f(l2)+(g - l2)* P.b.y,vec3f(0.0));g = max(agxOut(g),vec3f(0.0));
let gr =(hash12(vec2i(v.pos.xy)+ vec2i(i32(P.b.w * 60.0)* 17,i32(P.b.w * 60.0)* 31))+ hash12(vec2i(v.pos.xy)+ vec2i(i32(P.b.w * 60.0)* 13 + 911,7))- 1.0);g += gr * P.a.w *(0.35 + 0.65 *(1.0 - l))+ gr / 510.0;
return vec4f(sat3(g),1.0);
}`,"../shaders/post/taa.wgsl":`#include lib/common
#include lib/frame
#include lib/fullscreen
var tCol:texture_2d<f32>;
var tMot:texture_2d<f32>;
var tHist:texture_2d<f32>;
#include lib/smp
struct TP{p:vec4f}
var<uniform> T:TP;
fn toY(c:vec3f)-> vec3f{return vec3f(dot(c,vec3f(0.25,0.5,0.25)),dot(c,vec3f(0.5,0.0,-0.5)),dot(c,vec3f(-0.25,0.5,-0.25)));}
fn fromY(c:vec3f)-> vec3f{let t = c.x - c.z;return vec3f(t + c.y,c.x + c.z,t - c.y);}
fn comp(c:vec3f)-> vec3f{return c /(1.0 + max(c.r,max(c.g,c.b))* F.sunE.w);}
fn unc(c:vec3f)-> vec3f{return c / max(1.0 - max(c.r,max(c.g,c.b))* F.sunE.w,1e-4);}
fn history(uv:vec2f)-> vec3f{
let p = uv * F.size.xy;let c = floor(p - 0.5)+ 0.5;let f = p - c;let w0 = f *(-0.5 + f *(1.0 - 0.5 * f));let w1 = 1.0 + f * f *(-2.5 + 1.5 * f);let w2 = f *(0.5 + f *(2.0 - 1.5 * f));let w3 = f * f *(-0.5 + 0.5 * f);
let w12 = w1 + w2;let a =(c - 1.0)* F.size.zw;let b =(c + w2 / w12)* F.size.zw;let d =(c + 2.0)* F.size.zw;
var s = textureSampleLevel(tHist,sLin,vec2f(b.x,b.y),0.0).rgb *(w12.x * w12.y);var w = w12.x * w12.y;
s += textureSampleLevel(tHist,sLin,vec2f(b.x,a.y),0.0).rgb *(w12.x * w0.y);w += w12.x * w0.y;
s += textureSampleLevel(tHist,sLin,vec2f(a.x,b.y),0.0).rgb *(w0.x * w12.y);w += w0.x * w12.y;
s += textureSampleLevel(tHist,sLin,vec2f(d.x,b.y),0.0).rgb *(w3.x * w12.y);w += w3.x * w12.y;
s += textureSampleLevel(tHist,sLin,vec2f(b.x,d.y),0.0).rgb *(w12.x * w3.y);w += w12.x * w3.y;
return max(s / w,vec3f(0.0));
}
fn resolve(v:FS,g:vec3f)-> vec3f{
let px = vec2i(v.pos.xy);let mx = vec2i(F.size.xy)- 1;let cur = textureLoad(tCol,px,0).rgb;
if(T.p.x > 0.5){return cur;}
if(T.p.y > 0.5){let h = textureLoad(tHist,px,0).rgb;return mix(h,min(cur + g,vec3f(2000.0)),1.0 /(T.p.y + 1.0));}
var mv = textureLoad(tMot,px,0).xyz;var best = dot(mv.xy,mv.xy);var re = mv.z;
var m1 = vec3f(0.0);var m2 = vec3f(0.0);var f = vec3f(0.0);var fw = 0.0;let jp = clamp(F.jitter.xy * F.size.xy,vec2f(-0.5),vec2f(0.5));
for(var y = -1;y <= 1;y++){for(var x = -1;x <= 1;x++){
let q = clamp(px + vec2i(x,y),vec2i(0),mx);let c = toY(comp(textureLoad(tCol,q,0).rgb));m1 += c;m2 += c * c;let o = vec2f(f32(x),f32(y))- jp;let w = exp(-2.29 * dot(o,o));f += c * w;fw += w;
let m = textureLoad(tMot,q,0).xyz;let l = dot(m.xy,m.xy);if(l > best){best = l;mv = vec3f(m.xy,mv.z);}re = max(re,m.z);
}}
m1 /= 9.0;let sd = sqrt(max(m2 / 9.0 - m1 * m1,vec3f(0.0)));f /= fw;let uv = v.uv - mv.xy;
if(any(uv < vec2f(0.0))|| any(uv > vec2f(1.0))){return unc(fromY(f));}
var h = toY(comp(history(uv)));let r1 = saturate(re);let r2 = saturate(re - 1.0);let k = mix(mix(1.35,0.95,r1),0.8,r2);let q =(h - m1)/ max(sd * k,vec3f(1e-5));let l = max(abs(q.x),max(abs(q.y),abs(q.z)));if(l > 1.0){h = m1 +(h - m1)/ l;}
let sp = length(mv.xy * F.size.xy);let a = clamp(mix(0.055,0.16,r1)+ r2 * 0.36 + sp * 0.004,0.0,mix(0.3,0.55,r2));
return unc(max(fromY(mix(h,f,a)),vec3f(0.0)));
}
fn sparks(px:vec2i)-> vec3f{
let mx = vec2i(F.size.xy)- 1;let ex = F.sunE.g * F.sunE.w;var s = 0.0;
for(var y = -1;y <= 1;y++){for(var x = -1;x <= 1;x++){let a = textureLoad(tCol,clamp(px + vec2i(x,y),vec2i(0),mx),0).a - 1.0;if(a > 0.0){let d = abs(x)+ abs(y);let u = a * ex;let e = select(3.0 * pow(u / 3.0,0.35),u,u < 3.0);s += e * select(select(0.004,0.024,d == 1),1.0,d == 0);}}}
return F.sunE.rgb / max(ex,1e-6)* s;
}
struct Out{@location(0)h:vec4f,@location(1)d:vec4f}
@fragment fn fs(v:FS)-> Out{var o:Out;let g = sparks(vec2i(v.pos.xy));let c = resolve(v,g);o.h = vec4f(c,1.0);o.d = vec4f(c + g * select(1.0,0.0,T.p.y > 0.5),1.0);return o;}`,"../shaders/river/bed.wgsl":`#include lib/common
#include river/shape
#include lib/fullscreen
var tHgt:texture_2d<f32>;
struct BedP{p:vec4f}
var<uniform> P:BedP;
@fragment fn fsH(v:FS)-> @location(0)vec4f{return vec4f(valley((v.uv - 0.5)* P.p.xy),0.0,0.0,1.0);}
@fragment fn fsN(v:FS)-> @location(0)vec4f{
let n = vec2i(textureDimensions(tHgt));let i = vec2i(v.pos.xy);let d = P.p.xy / vec2f(n);let p =(v.uv - 0.5)* P.p.xy;let xa = textureLoad(tHgt,vec2i(max(i.x - 1,0),i.y),0).r;let xb = textureLoad(tHgt,vec2i(min(i.x + 1,n.x - 1),i.y),0).r;let za = textureLoad(tHgt,vec2i(i.x,(i.y + n.y - 1)% n.y),0).r;let zb = textureLoad(tHgt,vec2i(i.x,(i.y + 1)% n.y),0).r;
let x = abs(p.x - midX(p.y));let w = halfW(p.y);return vec4f((xb - xa)/(2.0 * d.x),(zb - za)/(2.0 * d.y)- DROP / LZ,x - w,x / w);
}`,"../shaders/river/bedsim.wgsl":`#include lib/fullscreen
var tHgt:texture_2d<f32>;
var tTop:texture_2d<f32>;
struct BS{p:vec4f}
var<uniform> P:BS;
fn ld(i:vec2i)-> f32{let n = vec2i(textureDimensions(tHgt));return textureLoad(tHgt,vec2i(clamp(i.x,0,n.x - 1),((i.y % n.y)+ n.y)% n.y),0).r;}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let p =(v.uv - 0.5)* P.p.xy;let q =(p / vec2f(P.p.z,P.p.y)+ 0.5)* vec2f(textureDimensions(tHgt))- 0.5;let i = vec2i(floor(q));let f = fract(q);let h = mix(mix(ld(i),ld(i + vec2i(1,0)),f.x),mix(ld(i + vec2i(0,1)),ld(i + vec2i(1,1)),f.x),f.y);let t = textureLoad(tTop,vec2i(v.pos.xy),0).r;
return vec4f(max(h,select(-1e3,t + p.y * P.p.w,t > -900.0)),h,0.0,1.0);
}`,"../shaders/river/flow.wgsl":`var tB:texture_2d<f32>;
var tLv:texture_2d<f32>;
var tFlow:texture_2d<f32>;
var tRip:texture_2d<f32>;
var sWZ:sampler;
var sWave:sampler;
fn simUV(p:vec2f)-> vec2f{return p / simW()+ 0.5;}
fn rippleAmp(sp:f32,turb:f32)-> f32{return 0.16 + 0.72 * smoothstep(0.1,1.6,sp)+ 1.0 * saturate(turb);}
#include water/rewind
fn rippleAt(p:vec2f,U:vec2f,t:f32,lod:f32)-> vec4f{
let dr = vec2f(t * 0.045,-t * 0.031);var o = vec4f(0.0);
for(var k = 0;k < 2;k++){let r = rewind(t,0.9,k);let q =(p - U *(r.z * 0.85))/ 1.6 + r.xy;let s =(textureSampleLevel(tRip,sWave,q + dr,lod)+ textureSampleLevel(tRip,sWave,q.yx * 0.43 - dr * 0.7,lod - 1.2).yxzw)* 0.6;o += vec4f(s.xyz * r.w,s.w * r.w * r.w);}
return o;
}`,"../shaders/river/ground.wgsl":`#define WRAPZ 1
#include solid/ground
fn matMix(p:vec3f,n:vec3f,s:vec4f)-> Mix{
let e = s.z;let a = fbm2(p.xz * 0.23,3);let b = fbm2(p.xz * 0.9 + 31.0,3);let c = fbm2(p.xz * 0.071 + 7.0,2);let edge = e + a * 1.3 + b * 0.5;let out = smoothstep(0.7,1.9,edge);let grav = 1.0 - out;let big = smoothstep(-0.10,0.30,a + b * 0.6 + smoothstep(-1.6,0.6,edge)* 0.25);
let steep = smoothstep(0.80,0.66,n.y);let green = smoothstep(-0.25,0.15,c + b * 0.45 + 0.10)* smoothstep(0.9,2.2,edge)*(1.0 - smoothstep(14.0,40.0,e)* 0.5);let leaf = smoothstep(-0.05,0.35,a * 0.8 - c * 0.6 + 0.10);
var m:Mix;m.a = vec4f(grav *(1.0 - big),grav * big,out *(1.0 - steep)*(1.0 - green)*(1.0 - leaf * 0.65),out *(1.0 - steep)*(1.0 - green)* leaf * 0.65);m.b = vec4f(out * steep,out *(1.0 - steep)* green,0.0,0.0);
let v = 1.0 + 0.16 * a + 0.12 * c;m.t = vec3f(v,v,v)* mix(vec3f(1.0),vec3f(0.86,0.90,0.78),out * smoothstep(-0.3,0.3,a));return m;
}`,"../shaders/river/shape.wgsl":`const LZ = 102.4;
const DROP = 2.9;
fn midX(z:f32)-> f32{let a = z * TAU / LZ;return 5.4 * sin(a)+ 2.1 * sin(2.0 * a + 1.3)+ 0.6 * sin(3.0 * a + 0.4);}
fn halfW(z:f32)-> f32{let a = z * TAU / LZ;return 5.6 + 1.2 * sin(2.0 * a + 2.6)+ 0.6 * sin(5.0 * a + 1.0);}
fn hashP(i:vec2i,pz:i32,s:i32)-> vec2f{let a = hash12(vec2i(i.x + s * 977,((i.y % pz)+ pz)% pz))* TAU;return vec2f(cos(a),sin(a));}
fn pn(p:vec2f,l:f32,s:i32)-> f32{
let pz = i32(round(LZ / l));let q = vec2f(p.x,p.y)*(f32(pz)/ LZ);let i = vec2i(floor(q));let f = fract(q);let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);
let a = dot(hashP(i,pz,s),f);let b = dot(hashP(i + vec2i(1,0),pz,s),f - vec2f(1.0,0.0));let c = dot(hashP(i + vec2i(0,1),pz,s),f - vec2f(0.0,1.0));let d = dot(hashP(i + vec2i(1,1),pz,s),f - vec2f(1.0,1.0));return mix(mix(a,b,u.x),mix(c,d,u.x),u.y)* 1.414;
}
fn stair(z:f32)-> f32{
var zk = vec4f(14.0,38.0,63.0,89.0);var dk = vec4f(0.80,0.62,0.88,0.60);let q = z - floor(z / LZ)* LZ;var h = q * DROP / LZ;for(var i = 0;i < 4;i++){h -= dk[i] * smoothstep(-1.7,1.7,q - zk[i]);}return h;
}
fn pool(z:f32)-> f32{var zk = vec4f(14.0,38.0,63.0,89.0);let q = z - floor(z / LZ)* LZ;var h = 0.0;for(var i = 0;i < 4;i++){let t =(q - zk[i] - 4.2)/ 3.4;h += exp(-t * t);}return h;}
fn valley(p:vec2f)-> f32{
let wob = pn(p,12.8,3)* 1.5 + pn(p,5.12,4)* 0.6;let c = midX(p.y);let w = halfW(p.y)+ wob * 0.7;let x = p.x - c;let d = abs(x)/ w;let bed = d * d * 0.24 + sin(p.y * TAU / LZ * 3.0 + 0.7)* 0.18 * clamp(x / w,-1.0,1.0);
let bank = 1.05 * smoothstep(0.84,1.42,d)+ 0.30 * smoothstep(1.4,2.2,d);let e = max(abs(x)- w * 1.35,0.0);let hill = 0.07 * e + 46.0 *(1.0 - exp(-e * e / 5200.0))*(0.85 + 0.35 * pn(p,51.2,9));let out = smoothstep(0.9,1.6,d);let far = smoothstep(8.0,30.0,e);
let ns =(pn(p,3.2,5)* 0.12 + pn(p,1.6,6)* 0.05)*(1.0 - out * 0.4)+(pn(p,6.4,7)* 0.32 + pn(p,2.56,8)* 0.13)* out +(pn(p,25.6,10)* 3.4 + pn(p,12.8,11)* 1.3)* far;
return stair(p.y)+ bed + bank + hill + ns - pool(p.y)* 0.42 * exp(-d * d * 2.2);
}`,"../shaders/river/sim.wgsl":`#include lib/common
#include lib/fullscreen
struct RP{
a:vec4f,
b:vec4f,
c:vec4f,
d:vec4f
}
var<uniform> R:RP;
var tS:texture_2d<f32>;
var tBed:texture_2d<f32>;
var tB:texture_2d<f32>;
var tLv:texture_2d<f32>;
var tSurf:texture_2d<f32>;
var tM:texture_2d<f32>;
var tD:texture_2d<f32>;
var sWZ:sampler;
const GR = 9.81;
fn cl(i:vec2i)-> vec2i{let n = vec2i(textureDimensions(tBed));return vec2i(clamp(i.x,0,n.x - 1),((i.y % n.y)+ n.y)% n.y);}
fn St(i:vec2i)-> vec4f{return textureLoad(tS,cl(i),0);}
fn Bd(i:vec2i)-> f32{return textureLoad(tBed,cl(i),0).r;}
fn face(ha:f32,ba:f32,hb:f32,bb:f32,u:f32)-> f32{return max(select(hb + bb,ha + ba,u >= 0.0)- max(ba,bb),0.0);}
@fragment fn fsInit(v:FS)-> @location(0)vec4f{let b = Bd(vec2i(v.pos.xy));let lv = textureLoad(tSurf,vec2i(0,i32(v.pos.y)),0).r;return vec4f(max(lv + R.c.z - b,0.0),0.0,select(0.0,0.9,lv + R.c.z > b),0.0);}
@fragment fn fsV(v:FS)-> @location(0)vec4f{
let i = vec2i(v.pos.xy);let n = vec2i(textureDimensions(tBed));let c = St(i);let r = St(i + vec2i(1,0));let l = St(i - vec2i(1,0));let t = St(i + vec2i(0,1));let b = St(i - vec2i(0,1));let rb = St(i + vec2i(1,-1));let lt = St(i + vec2i(-1,1));let bc = Bd(i);let br = Bd(i + vec2i(1,0));let bt = Bd(i + vec2i(0,1));let dx = R.a.x;let dt = R.a.y;
let wu = 0.25 *(c.z + r.z + b.z + rb.z);let uw = 0.25 *(c.y + l.y + t.y + lt.y);let up = 0.62;
let ux = mix((r.y - l.y)* 0.5,select(r.y - c.y,c.y - l.y,c.y > 0.0),up);let uz = mix((t.y - b.y)* 0.5,select(t.y - c.y,c.y - b.y,wu > 0.0),up);let wx = mix((r.z - l.z)* 0.5,select(r.z - c.z,c.z - l.z,uw > 0.0),up);let wz = mix((t.z - b.z)* 0.5,select(t.z - c.z,c.z - b.z,c.z > 0.0),up);
var u = c.y - dt / dx *(c.y * ux + wu * uz);var w = c.z - dt / dx *(uw * wx + c.z * wz);
u -= dt * GR *(r.x + br - c.x - bc)/ dx;w -= dt *(GR *(t.x + bt - c.x - bc)/ dx - R.a.z);
let sp = length(vec2f(uw,wu));let p =(vec2f(i)+ 0.5)* dx;let q = vec2f(p.x,p.y - R.b.x * 0.7);let pz = R.c.y;let k = R.b.y * sp * sp;
let e = 0.35;let n0 = gn(q,0.8,pz);let nx = gn(q + vec2f(e,0.0),0.8,pz);let nz = gn(q + vec2f(0.0,e),0.8,pz);u += dt * k *(nz - n0);w -= dt * k *(nx - n0);
let hu = face(c.x,bc,r.x,br,u);let hw = face(c.x,bc,t.x,bt,w);let fu = R.a.w * length(vec2f(u,wu))/ pow(max(hu,0.02),1.333);let fw = R.a.w * length(vec2f(uw,w))/ pow(max(hw,0.02),1.333);u /= 1.0 + dt * fu;w /= 1.0 + dt * fw;
if(hu < 0.002 || i.x == n.x - 1){u = 0.0;}if(hw < 0.002){w = 0.0;}let lim = 0.45 * dx / dt;return vec4f(c.x,clamp(u,-lim,lim),clamp(w,-lim,lim),0.0);
}
fn gn(p:vec2f,l:f32,pz:f32)-> f32{let n = round(pz / l);let q = p *(n / pz);let i = vec2i(floor(q));let f = fract(q);let u = f * f *(3.0 - 2.0 * f);let m = i32(n);let y0 =((i.y % m)+ m)% m;let y1 =(y0 + 1)% m;return mix(mix(hash12(vec2i(i.x,y0)),hash12(vec2i(i.x + 1,y0)),u.x),mix(hash12(vec2i(i.x,y1)),hash12(vec2i(i.x + 1,y1)),u.x),u.y);}
fn flux(a:vec4f,ba:f32,b:vec4f,bb:f32,u:f32)-> f32{let q = u * face(a.x,ba,b.x,bb,u)* R.a.y / R.a.x;return clamp(q,-0.24 * b.x,0.24 * a.x);}
@fragment fn fsH(v:FS)-> @location(0)vec4f{
let i = vec2i(v.pos.xy);let c = St(i);let r = St(i + vec2i(1,0));let l = St(i - vec2i(1,0));let t = St(i + vec2i(0,1));let b = St(i - vec2i(0,1));let bc = Bd(i);
var h = c.x - flux(c,bc,r,Bd(i + vec2i(1,0)),c.y)+ flux(l,Bd(i - vec2i(1,0)),c,bc,l.y)- flux(c,bc,t,Bd(i + vec2i(0,1)),c.z)+ flux(b,Bd(i - vec2i(0,1)),c,bc,b.z);if(h > 0.05){h += R.b.z * R.a.y;}return vec4f(max(h,0.0),c.y,c.z,0.0);
}
@fragment fn fsM(v:FS)-> @location(0)vec4f{let i = vec2i(v.pos.xy);return mix(textureLoad(tM,i,0),textureLoad(tS,i,0),R.d.x);}
@fragment fn fsD(v:FS)-> @location(0)vec4f{let i = vec2i(v.pos.xy);let s = textureLoad(tS,i,0);let m = textureLoad(tM,i,0);let w = step(0.01,min(s.x,m.x));return vec4f((m.yz - s.yz)* w,0.0,0.0);}
@fragment fn fsN(v:FS)-> @location(0)vec4f{let s = textureLoad(tS,vec2i(v.pos.xy),0);let d = textureSampleLevel(tD,sWZ,v.uv,R.d.z).xy;return vec4f(s.x,s.yz + d * R.d.y * step(0.01,s.x),s.w);}
@fragment fn fsT(v:FS)-> @location(0)vec4f{
let i = vec2i(v.pos.xy);let c = St(i);let l = St(i - vec2i(1,0));let b = St(i - vec2i(0,1));let dx = R.a.x;let dt = R.b.w;let U = vec2f(c.y + l.y,c.z + b.z)* 0.5;let q = v.uv - U * dt / R.c.xy;let o = textureSampleLevel(tB,sWZ,q,0.0);
let e = 1.5 / vec2f(textureDimensions(tB));let bl =(textureSampleLevel(tB,sWZ,q + vec2f(e.x,0.0),0.0)+ textureSampleLevel(tB,sWZ,q - vec2f(e.x,0.0),0.0)+ textureSampleLevel(tB,sWZ,q + vec2f(0.0,e.y),0.0)+ textureSampleLevel(tB,sWZ,q - vec2f(0.0,e.y),0.0))* 0.25;
let bc = Bd(i);let r = St(i + vec2i(1,0));let t = St(i + vec2i(0,1));let dv =(c.y - l.y + c.z - b.z)/ dx;let sx =(r.x + Bd(i + vec2i(1,0))- l.x - Bd(i - vec2i(1,0)))/(2.0 * dx);let sz =(t.x + Bd(i + vec2i(0,1))- b.x - Bd(i - vec2i(0,1)))/(2.0 * dx)- R.c.w;let sp = length(U);let down = max(-dot(vec2f(sx,sz),U)/ max(sp,0.05),0.0);
let wet = smoothstep(0.012,0.05,c.x);let gs = dx / 0.05;let hit = smoothstep(3.2,11.0,-dv * pow(gs,0.7))* smoothstep(0.7,1.9,sp);let fall = smoothstep(0.34,1.20,down * pow(gs,0.15))* smoothstep(1.3,2.6,sp);let src =(hit * 0.9 + fall * 0.45)* wet;
let tb = mix(o.y,bl.y,0.25);let turb = clamp(tb * exp(-dt / 1.3)+ src * 5.0 * dt,0.0,1.5);let f0 = mix(o.x,bl.x,0.05 + 0.10 * saturate(turb));let life = mix(2.4,0.62,smoothstep(0.08,0.6,f0));let foam = min(f0 * exp(-dt / life)+ src * 5.5 * dt,min(0.22 + 11.0 * c.x,1.8))* mix(0.9,1.0,wet);let air = clamp(mix(o.w,bl.w,0.3)* exp(-dt / 0.9)+ src * 4.5 * dt,0.0,1.5);return vec4f(foam,turb,c.x,air);
}
@fragment fn fsL(v:FS)-> @location(0)vec4f{let i = vec2i(v.pos.xy);let h = St(i).x;let w = smoothstep(0.01,0.03,h);let b = textureLoad(tB,i,0);return vec4f((h + Bd(i))* w,w,b.y * w,b.x * w);}
fn lvl(i:vec2i,uv:vec2f)-> vec2f{let h = St(i).x;if(h > 0.02){return vec2f(h + Bd(i),1.0);}for(var m = 1;m < 8;m++){let s = textureSampleLevel(tLv,sWZ,uv,f32(m));if(s.g > 0.02){return vec2f(s.r / s.g,0.35);}}return vec2f(Bd(i)- 0.5,0.0);}
@fragment fn fsS(v:FS)-> @location(0)vec4f{let i = vec2i(v.pos.xy);let e = 1.0 / vec2f(textureDimensions(tBed));var s = 0.0;var w = 0.0;for(var y = -1;y <= 1;y++){for(var x = -1;x <= 1;x++){let o = vec2i(x,y);let q = lvl(i + o,v.uv + vec2f(o)* e);let k =(2.0 - abs(f32(x)))*(2.0 - abs(f32(y)))* max(q.y,0.001);s += q.x * k;w += k;}}return vec4f(s / w,0.0,0.0,1.0);}
@fragment fn fsF(v:FS)-> @location(0)vec4f{let i = vec2i(v.pos.xy);let c = St(i);let l = St(i - vec2i(1,0));let b = St(i - vec2i(0,1));let S0 = textureLoad(tSurf,cl(i - vec2i(1,0)),0).r;let S1 = textureLoad(tSurf,cl(i + vec2i(1,0)),0).r;let S2 = textureLoad(tSurf,cl(i - vec2i(0,1)),0).r;let S3 = textureLoad(tSurf,cl(i + vec2i(0,1)),0).r;return vec4f((S1 - S0)/(2.0 * R.a.x),(S3 - S2)/(2.0 * R.a.x)- R.c.w,(c.y + l.y)* 0.5,(c.z + b.z)* 0.5);}`,"../shaders/river/surface.wgsl":`#include lib/frame
#include sky/atmo_lut
#include lib/aerial
#include water/optics
#include solid/shadow
struct RS{
g:vec4f,
o:vec4f,
a:vec4f,
b:vec4f,
s:vec4f,
m:vec4f
}
var<uniform> G:RS;
fn simW()-> vec2f{return G.s.xy;}
#include river/flow
var tSurf:texture_2d<f32>;
var tFoamTex:texture_2d<f32>;
var tScene:texture_2d<f32>;
var tLin:texture_2d<f32>;
var tIrr:texture_cube<f32>;
var tEnv:texture_cube<f32>;
var tCShadow:texture_2d<f32>;
var tVis:texture_2d<f32>;
struct VO{@builtin(position)pos:vec4f,@location(0)w:vec3f}
fn sf(i:vec2i,n:vec2i)-> f32{return textureLoad(tSurf,vec2i(clamp(i.x,0,n.x - 1),((i.y % n.y)+ n.y)% n.y),0).r;}
fn surfY(p:vec2f)-> f32{
let n = vec2i(textureDimensions(tSurf));let q = simUV(p)* vec2f(n)- 0.5;let i = floor(q);let f = q - i;let g = 1.0 - f;let f2 = f * f;let f3 = f2 * f;let b = vec2i(i);var wx = vec4f(g.x * g.x * g.x,3.0 * f3.x - 6.0 * f2.x + 4.0,-3.0 * f3.x + 3.0 * f2.x + 3.0 * f.x + 1.0,f3.x)/ 6.0;var wy = vec4f(g.y * g.y * g.y,3.0 * f3.y - 6.0 * f2.y + 4.0,-3.0 * f3.y + 3.0 * f2.y + 3.0 * f.y + 1.0,f3.y)/ 6.0;var s = 0.0;
for(var y = 0;y < 4;y++){for(var x = 0;x < 4;x++){s += sf(b + vec2i(x - 1,y - 1),n)* wx[x] * wy[y];}}return s - p.y * G.o.z;
}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{
let ring = f32(ii +(vi & 1u));let r = G.g.z *(exp(ring * G.g.w)- 1.0);let a = G.g.x + f32(vi >> 1u)* G.g.y;let x = G.o.xy + vec2f(sin(a),-cos(a))* r;var y = surfY(x);let tb = textureSampleLevel(tB,sWZ,simUV(x),0.0);let fl = textureSampleLevel(tFlow,sWZ,simUV(x),0.0);
let sp = max((r + G.g.z)* G.g.w,r * G.g.y);let rp = rippleAt(x,fl.zw,F.time.x,max(log2(sp / 0.0032),0.0));let wv = smoothstep(0.02,0.15,tb.z);y += rp.z * rippleAmp(length(fl.zw),tb.y)* G.o.w * wv;
if(tb.y > 0.03){let Uv = textureSampleLevel(tFlow,sWZ,simUV(x),3.4).zw;let l = max(log2(sp * 1024.0 / 1.9),4.7);var a = 0.0;for(var k = 0;k < 2;k++){let r = rewind(F.time.x,0.8,k);a +=(textureSampleLevel(tFoamTex,sWave,(x - Uv * r.z)/ 1.9 + r.xy,l).a - 0.4)* r.w;}y += a * 0.16 * saturate(tb.y * 1.5)* wv;}var o:VO;o.w = vec3f(x.x,y,x.y)- F.cam.xyz;o.pos = F.viewProj * vec4f(o.w + F.cam.xyz,1.0);return o;
}
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
fn proj(p:vec3f)-> vec3f{let c = F.viewProjN * vec4f(p + F.cam.xyz,1.0);return vec3f(c.xy / max(c.w,1e-4)* vec2f(0.5,-0.5)+ 0.5 + F.jitter.xy,c.w);}
fn at(uv:vec2f,z:f32)-> vec3f{let n =(uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);return(F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w))* z;}
fn lin(uv:vec2f)-> f32{return textureLoad(tLin,vec2i(clamp(uv,vec2f(0.0),vec2f(0.99999))* F.size.xy),0).r;}
fn ssr(P:vec3f,R:vec3f,e:f32,lod:f32)-> vec4f{
let z0 = dot(P,F.fwd.xyz);var tp = 0.0;var t =(0.03 + z0 * 0.006)*(1.0 + e * 0.3);
for(var i = 0;i < 30;i++){
let q = proj(P + R * t);if(q.z < 0.05 || any(q.xy < vec2f(0.0))|| any(q.xy > vec2f(1.0))){break;}let d = q.z - lin(q.xy);
if(d > 0.0 && d <(t - tp)* 1.6 + 0.12){
var a = tp;var b = t;for(var k = 0;k < 5;k++){let m = 0.5 *(a + b);let u = proj(P + R * m);if(u.z > lin(u.xy)){b = m;}else{a = m;}}let u = proj(P + R * b);let ed = min(min(u.x,1.0 - u.x),min(u.y,1.0 - u.y));return vec4f(textureSampleLevel(tScene,sLin,u.xy,lod).rgb,smoothstep(0.0,0.07,ed));
}
tp = t;t *= 1.26;
}
return vec4f(0.0);
}
fn around(R:vec3f,lod:f32,up:vec3f,sun:vec3f)-> vec3f{
let h = max(length(R.xz),1e-3);let ax = abs(R.x)/ h;let az = atan2(R.x,R.z);let jag = fbm2(vec2f(az * 9.0,3.0),4)* 0.16;let hz = mix(0.24,0.80,smoothstep(0.05,0.75,ax))+ jag;let k = smoothstep(hz + 0.03,hz - 0.06,R.y);let sky = textureSampleLevel(tEnv,sLin,normalize(vec3f(R.x,max(R.y,0.03),R.z)),lod).rgb;
let tex = 0.65 + 0.8 * saturate(fbm2(vec2f(az * 26.0,R.y * 22.0),3)+ 0.4);let lit = saturate(dot(normalize(vec2f(R.x,R.z)),-normalize(F.sun.xz + vec2f(1e-4)))* 0.5 + 0.5)* smoothstep(0.1,0.7,R.y / max(hz,0.05));let wood =(up * vec3f(0.030,0.043,0.020)+ sun * INV_PI * vec3f(0.050,0.068,0.022)* lit)* tex;return mix(sky,wood,k);
}
struct Fo{cov:f32,h:f32,tone:f32}
fn foamTap(q:vec2f,gx:vec2f,gy:vec2f)-> vec4f{return textureSampleGrad(tFoamTex,sWave,q,gx,gy);}
fn foamAt(p:vec2f,U:vec2f,t:f32,f:f32,turb:f32,gx:vec2f,gy:vec2f)-> Fo{
var o:Fo;o.cov = 0.0;o.h = 0.0;o.tone = 0.0;if(f < 0.008){return o;}
let us = length(U);let ws = smoothstep(1.0,2.1,us)* smoothstep(0.5,0.9,U.y / max(us,0.01));let Us = textureSampleLevel(tFlow,sWZ,simUV(p),5.2).zw * vec2f(0.4,1.5);let n = vec2f(0.62,3.6);let j = vec2f(0.21,1.7);
let m = textureSampleLevel(tFoamTex,sWave,vec2f(0.5),12.0);var L = m;var M = m;var big = m;var S = m;
for(var k = 0;k < 2;k++){
let r = rewind(t,0.8,k);let q = p - U * r.z;L +=(foamTap(q / 1.9 + r.xy,gx / 1.9,gy / 1.9)- m)* r.w;M +=(foamTap(q.yx / 0.67 + r.xy,gx.yx / 0.67,gy.yx / 0.67)- m)* r.w;big +=(foamTap(q / 5.3 + r.yx,gx / 5.3,gy / 5.3)- m)* r.w;
if(ws > 0.0){let d = p - Us * r.z;S +=(foamTap(d / n + r.xy,gx / n,gy / n)* 0.62 + foamTap(d / j + r.yx,gx / j,gy / j)* 0.38 - m)* r.w;}
}
let E1 = foamTap(p / 0.23 + vec2f(t * 0.11,-t * 0.07),gx / 0.23,gy / 0.23);let fp = max(length(gx),length(gy));var tone = L.r * 0.42 + M.r * 0.38 + E1.r * 0.20;var net = L.g * 0.42 + M.g * 0.40 + E1.g * 0.18;var hh = L.a * 0.5 + M.a * 0.35 + E1.a * 0.15;
tone = mix(tone,S.r * 0.72 + tone * 0.28,ws);net = mix(net,S.g * 0.6 + net * 0.4,ws);hh = mix(hh,S.a * 0.75 + hh * 0.25,ws);
let torn = smoothstep(0.12,0.85,big.g * 0.55 + big.r * 0.55)*(1.0 - 0.75 * smoothstep(0.5,1.4,f));let F1 =(1.0 - exp(-1.5 * f * mix(1.35,0.22,torn)))*(1.0 - 0.24 * ws);let solid = smoothstep(-0.09,0.13,F1 * 1.22 - 0.16 - 0.80 * smoothstep(0.22,0.78,tone)- 0.12 * net)* smoothstep(0.03,0.2,F1);let lace = smoothstep(-0.10,0.10,F1 * 1.10 -(0.86 * net + 0.30 * tone - 0.10))* 0.70 * smoothstep(0.02,0.16,F1);let far = smoothstep(0.02,0.25,fp);o.cov = mix(max(solid,lace),smoothstep(0.10,0.95,F1 * 1.25 - 0.42 * tone)* 0.85,far);o.h = hh;o.tone = tone;return o;
}
@fragment fn fs(v:VO)-> Out{
let W = v.w + F.cam.xyz;let p = W.xz;let uv = simUV(p);let gx = dpdx(p);let gy = dpdy(p);let tb = textureSampleGrad(tB,sWZ,uv,gx / simW(),gy / simW());let dep = tb.z;if(dep < 0.007 || abs(p.x)> simW().x * 0.49){discard;}
let dist = length(v.w);let V = -v.w / dist;let e = ign(v.pos.xy,F.time.z);let S = F.sun.xyz;let fl = textureSampleGrad(tFlow,sWZ,uv,gx / simW(),gy / simW());let U = fl.zw;let sp = length(U);let t = F.time.x;
let lod = log2(max(sqrt(max(length(gx),1e-6)* max(length(gy),1e-6))* 0.75 / 0.0032,0.0001));let am = rippleAmp(sp,tb.y)* G.o.w * smoothstep(0.006,0.07,dep);let rp = rippleAt(p,textureSampleLevel(tFlow,sWZ,uv,2.0).zw,t,max(lod,0.0));var s = clamp(fl.xy,vec2f(-1.6),vec2f(1.6))+ rp.xy * am;let va = max(rp.w * am * am - dot(rp.xy,rp.xy)* am * am,0.0)* 0.5 + 0.0004 + 0.02 * saturate(tb.y - 0.25);
let Uc = textureSampleLevel(tFlow,sWZ,uv,3.4).zw;let fo = foamAt(p,Uc,t,tb.x * G.a.w,tb.y,gx,gy);let fh = vec2f(dpdx(fo.h),dpdy(fo.h));
var N = normalize(vec3f(-s.x,1.0,-s.y));let nv0 = dot(N,V);if(nv0 < 0.03){N = normalize(N + V *(0.03 - nv0));}let nv = max(dot(N,V),0.03);
let vs = textureSampleLevel(tVis,sWave,(p - G.m.xy)* G.m.zw + 0.5,0.0);let up = textureSampleLevel(tIrr,sLin,vec3f(0.0,1.0,0.0),0.0).rgb * INV_PI;let amb = up * vs.r;let cs = textureSampleLevel(tCShadow,sLin,v.w.xz / 24000.0 + 0.5,0.0).r;let sh = shadowAt(v.w,vec3f(0.0,1.0,0.0),e)* cs;let sun = F.sunE.xyz * sh;
let T = refract(-V,N,1.0 / N_W);let z0 = dot(v.w,F.fwd.xyz);let ty = max(-T.y,0.12);var len = dep / ty;var q = vec2f(0.0);let uv0 = v.pos.xy * F.size.zw;var ok = false;
for(var i = 0;i < 3;i++){let r = proj(v.w + T * len);q = r.xy;if(any(q < vec2f(0.001))|| any(q > vec2f(0.999))){break;}let zs = lin(q);if(zs < z0 - 0.02){break;}let g = at(q,zs);len = clamp((v.w.y - g.y)/ ty,0.01,12.0);ok = true;}
if(!ok || lin(q)< z0 - 0.02){q = uv0;len = clamp((v.w.y - at(q,lin(q)).y)/ ty,0.01,12.0);}
let air = saturate(tb.w);let bs = G.b.xyz + vec3f(1.5,1.7,1.7)* air * air;let c = G.a.xyz + bs * 0.35;let bed = textureSampleLevel(tScene,sLin,q,saturate(air * 1.5 + len * 0.25)).rgb;let Tr = exp(-c * len);let mu = dot(T,S);let src =(sun *(0.95 * S.y * 0.6 + phaseW(mu))+ amb * PI * 0.6)* bs / c * 0.16;let body = bed * Tr + src *(vec3f(1.0)- Tr);
let R0 = reflect(-V,N);let R = normalize(vec3f(R0.x,max(R0.y,0.015),R0.z));let el = max(log2(G.s.w * 0.6366 *(sqrt(va)* 2.0 + 0.0016)),0.0);let hit = ssr(v.w,R,e,min(el * 0.6,4.0));let env = around(R,el,up,F.sunE.xyz * cs);let refl = mix(env,hit.rgb,hit.w);let Fr = fresnelW(mix(nv,max(nv,sqrt(va)* 0.8),0.7));
var f:Facets;f.m = s;f.v = vec3f(va,va,0.0);let area = max(V.y - dot(V.xz,s),0.0)+ sqrt(va)* 0.2 + 0.02;let g = sunGlitter(V,S,f,area);let gl = glints(g.L,g.F,p,gx,gy,4e-5,F.time.x);let spec = sun * min(gl.L,400.0);
let thin = smoothstep(0.004,0.03,dep);var col = mix(bed,body *(1.0 - Fr)+ refl * Fr + spec,thin);
let px = dpdx(v.w);let py = dpdy(v.w);let det = 1.0 / max(dot(cross(px,py),cross(px,py)),1e-14);let nn = cross(px,py);let gh =(cross(py,nn)* fh.x + cross(nn,px)* fh.y)* det * 0.11 * smoothstep(0.03,0.004,length(gx));let Nf = normalize(vec3f(-fl.x * 0.7,1.0,-fl.y * 0.7)- vec3f(gh.x,0.0,gh.z));let wrap = saturate((dot(Nf,S)+ 0.35)/ 1.35);let white = vec3f(0.86,0.88,0.89)* mix(0.55,1.0,smoothstep(0.15,0.75,fo.tone));let fc = white *(sun * wrap * INV_PI * 0.95 + amb * mix(0.42,1.05,smoothstep(0.1,0.8,fo.h)));let cov = saturate(fo.cov)* smoothstep(0.004,0.02,dep)* mix(0.62,1.0,smoothstep(0.02,0.10,dep));col = mix(col,fc,cov * 0.94);
let ae = aerial(uv0,dist,-V);let mvp = F.prevViewProjN * vec4f(W - vec3f(U.x,0.0,U.y)*(F.time.y *(0.35 + 0.65 * cov)),1.0);var o:Out;o.c = vec4f(min(col * ae.t + ae.s,vec3f(20000.0)),1.0 + gl.p * sun.g / max(F.sunE.g,1e-3)*(1.0 - cov)* ae.t.g);o.m = vec4f(uv0 - F.jitter.xy -(mvp.xy / max(mvp.w,1e-3)* vec2f(0.5,-0.5)+ 0.5),mix(0.75,0.45,cov),1.0);return o;
}`,"../shaders/river/wet.wgsl":`#include river/flow
fn wetAt(W:vec3f,n:vec3f,dist:f32,e:f32)-> Wet{
var o:Wet;o.d = 0.0;o.w = 0.0;o.c = 1.0;o.l = -1.0;if(abs(W.x)> L.m2.x * 0.5){return o;}
let uv = simUV(W.xz);var lv = 0.0;var sp = 0.0;var fo = 0.0;var ok = false;
for(var m = 0;m < 6;m += 1){let s = textureSampleLevel(tLv,sWZ,uv,f32(m));if(s.g > 0.06){lv = s.r / s.g;sp = s.b / s.g;fo = s.a / s.g;ok = true;break;}}if(!ok){return o;}
let y = W.y + W.z * L.v.x;let d = lv - y;let nz = vnoise(W.xz * 9.0 + W.y * 5.0)* 0.5 + vnoise(W.xz * 31.0 + W.y * 17.0)* 0.25;let up = 0.035 + 0.30 * saturate(sp * 1.4)+ 0.03 * nz;o.w = 1.0 - smoothstep(up * 0.35,up,-d);if(d <= 0.0){return o;}
o.d = d;let S = F.sun.xyz;let st = S.xz *(d /(1.34 * sqrt(1.0 -(1.0 - S.y * S.y)/ 1.7956)));let q = W.xz + st;let fl = textureSampleLevel(tFlow,sWZ,simUV(q),0.0);let am = rippleAmp(length(fl.zw),sp);let h = 0.011;let lod = max(log2(max(dist * F.up.w * 2.0 * F.size.w,0.003)/ 0.0032),0.0);
let a = rippleAt(q,fl.zw,F.time.x,lod).xy * am;let bx = rippleAt(q + vec2f(h,0.0),fl.zw,F.time.x,lod).xy * am;let bz = rippleAt(q + vec2f(0.0,h),fl.zw,F.time.x,lod).xy * am;let k = min(d,0.9)* 0.254;let xx =(bx.x - a.x)/ h;let zz =(bz.y - a.y)/ h;let xz = 0.5 *((bx.y - a.y)+(bz.x - a.x))/ h;
let J =(1.0 + k * xx)*(1.0 + k * zz)- k * k * xz * xz;let soft = 0.05 + d * d * 0.05;let I = min(1.0 / sqrt(J * J + soft),4.5);o.c = mix(I * 0.86,1.0,saturate(fo * 1.2 + d * 0.35 + lod * 0.22));o.c *= 1.0 - 0.65 * saturate(fo * 0.9);return o;
}`,"../shaders/sky/air.wgsl":`#include lib/common
#include lib/frame
#include sky/atmo_lut
#include sky/sample
#include lib/aerial
#include lib/fullscreen
struct AirP{p:vec4f}
var<uniform> P:AirP;
var tLin:texture_2d<f32>;
var tCShadow:texture_2d<f32>;
var tCloud:texture_2d<f32>;
var tCloudD:texture_2d<f32>;
@fragment fn fs(v:FS)-> @location(0)vec4f{
let d = camRay(v.uv - F.jitter.xy);let z = textureLoad(tLin,vec2i(v.pos.xy),0).r;let sky = z > 9e5;let dist = select(z / max(dot(d,F.fwd.xyz),0.05),1e6,sky)* 0.001;let y0 = max(F.cam.y,0.0)* 0.001;var o = vec4f(0.0);let cl = textureSampleLevel(tCloud,sLin,v.uv,0.0);let cd = textureSampleLevel(tCloudD,sLin,v.uv,0.0).r;
if(y0 > P.p.z && !sky && cd < dist && cl.a < 0.999){let ae = aerial(v.uv,cd * 1000.0,d);o = vec4f(cl.rgb * ae.t + ae.s *(1.0 - cl.a),1.0 - cl.a);}
if(P.p.x > 0.0){
let S = F.sun.xyz;let sy = max(S.y,0.035);let ph = vec3f(phaseR(dot(d,S)));let pm = phaseM(dot(d,S),A.mieE.w);var t1 = min(dist,26.0);if(d.y > 1e-4){t1 = min(t1,max(P.p.w - y0,0.0)/ d.y);}let n = i32(P.p.y);let e = ign(v.pos.xy,F.time.z);var a = 0.0;var od = vec3f(0.0);var L = vec3f(0.0);
for(var i = 0;i < n;i++){
let f =(f32(i)+ 1.0)/ f32(n);let b = t1 * f * f;let dt = b - a;let t = mix(a,b,e);a = b;let h = max(y0 + d.y * t,0.0);let m = medium(h);let q =(d.xz * t - S.xz *(h / sy))/ 24.0 + 0.5;let c = abs(q * 2.0 - 1.0);
let w = smoothstep(1.0,0.75,max(c.x,c.y))*(1.0 - smoothstep(P.p.z,P.p.w,h));let g = 1.0 - textureSampleLevel(tCShadow,sLin,q,0.0).r;let hid = mix(1.0,cl.a,smoothstep(cd * 0.92,cd * 1.04,t));L +=(m.r * ph + m.m * pm)* transmit(h,S.y)* exp(-(od + m.e * dt * e))*(g * w * hid * dt);od += m.e * dt;
}
let has = aerial(v.uv,mix(cd,min(t1,26.0),cl.a)* 1000.0,d).s;o = vec4f(o.rgb - min(L *(A.ground.w * P.p.x),has * 0.92)*(1.0 - o.a),o.a);
}
return o;
}`,"../shaders/sky/atmo.wgsl":`#include lib/common
const RG = 6360.0;
const RT = 6460.0;
struct Atmo{
ray:vec4f,
mie:vec4f,
mieE:vec4f,
ozo:vec4f,
ground:vec4f,
sun:vec4f,
}
var<uniform> A:Atmo;
struct Med{r:vec3f,m:vec3f,e:vec3f}
fn medium(h:f32)-> Med{
let dr = exp(-max(h,0.0)/ A.ray.w);let dm = exp(-max(h,0.0)/ A.mie.w);let dz = max(0.0,1.0 - abs(h - 25.0)/ 15.0);
var o:Med;
o.r = A.ray.xyz * dr;o.m = A.mie.xyz * dm;o.e = o.r + A.mieE.xyz * dm + A.ozo.xyz * dz;
return o;
}
fn hitSphere(p:vec3f,d:vec3f,r:f32)-> f32{
let b = dot(p,d);let c = dot(p,p)- r * r;let q = b * b - c;
if(q < 0.0){return -1.0;}
let s = sqrt(q);
if(-b - s > 0.0){return -b - s;}
return select(-1.0,-b + s,-b + s > 0.0);
}
fn phaseR(mu:f32)-> f32{return 0.0596831 *(1.0 + mu * mu);}
fn phaseHG(mu:f32,g:f32)-> f32{let d = 1.0 + g * g - 2.0 * g * mu;return 0.0795775 *(1.0 - g * g)/(d * sqrt(max(d,1e-6)));}
fn phaseM(mu:f32,g:f32)-> f32{return phaseHG(mu,g)* 0.86 + phaseHG(mu,0.965)* 0.10 + 0.0795775 * 0.04;}
fn transUV(r:f32,mu:f32)-> vec2f{
let H = sqrt(RT * RT - RG * RG);let rho = sqrt(max(r * r - RG * RG,0.0));let q = r * r *(mu * mu - 1.0)+ RT * RT;
let d = max(0.0,-r * mu + sqrt(max(q,0.0)));let a = RT - r;let b = rho + H;
return vec2f((d - a)/(b - a),rho / H)* vec2f(255.0 / 256.0,63.0 / 64.0)+ vec2f(0.5 / 256.0,0.5 / 64.0);
}`,"../shaders/sky/atmo_lut.wgsl":`#include sky/atmo
var tTrans:texture_2d<f32>;
var tMS:texture_2d<f32>;
#include lib/smp
fn transmit(h:f32,mu:f32)-> vec3f{
let r = RG + max(h,0.0);let hz = -sqrt(max(0.0,1.0 -(RG / r)*(RG / r)));
return textureSampleLevel(tTrans,sLin,transUV(r,mu),0.0).rgb * smoothstep(-0.0047,0.0047,mu - hz);
}
fn multi(h:f32,muS:f32)-> vec3f{
let uv = vec2f(muS * 0.5 + 0.5,saturate(h /(RT - RG)));
return textureSampleLevel(tMS,sLin,uv *(31.0 / 32.0)+ 0.5 / 32.0,0.0).rgb;
}
struct Sca{r:vec3f,m:vec3f,t:vec3f}
fn integrate(p:vec3f,d:vec3f,sun:vec3f,tMax:f32,n:i32,jit:f32)-> Sca{
var o:Sca;o.r = vec3f(0.0);o.m = vec3f(0.0);o.t = vec3f(1.0);
let pr = phaseR(dot(d,sun));var t0 = 0.0;
for(var i = 0;i < n;i++){
let f =(f32(i)+ 1.0)/ f32(n);let t1 = tMax * f * f;let dt = t1 - t0;let q = p + d * mix(t0,t1,jit);t0 = t1;
let r = length(q);let h = r - RG;let m = medium(h);let muS = dot(q,sun)/ r;
let T = transmit(h,muS);let ms = multi(h,muS);let st = exp(-m.e * dt);let ie =(vec3f(1.0)- st)/ max(m.e,vec3f(1e-7));
o.r += o.t * ie *(m.r *(T * pr + ms)+ m.m * ms);o.m += o.t * ie * m.m * T;o.t *= st;
}
return o;
}`,"../shaders/sky/cloud_noise.wgsl":`#include lib/common
#include lib/fullscreen
struct Slice{p:vec4f}
var<uniform> S:Slice;
fn wrap3(i:vec3i,n:i32)-> vec3i{return((i % n)+ n)% n;}
fn worley(p:vec3f,n:i32,seed:i32)-> f32{
let q = p * f32(n);let i = vec3i(floor(q));let f = fract(q);var d = 1.0;
for(var z = -1;z <= 1;z++){for(var y = -1;y <= 1;y++){for(var x = -1;x <= 1;x++){
let c = vec3i(x,y,z);let r = vec3f(c)+ hash33(wrap3(i + c,n)+ vec3i(seed,0,0))- f;d = min(d,dot(r,r));
}}}
return 1.0 - sqrt(d);
}
fn grad3(i:vec3i)-> vec3f{let h = hash33(i)* 2.0 - 1.0;return normalize(h + vec3f(1e-4));}
fn perlin(p:vec3f,n:i32,seed:i32)-> f32{
let q = p * f32(n);let i = vec3i(floor(q));let f = fract(q);let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);var s = 0.0;
for(var z = 0;z <= 1;z++){for(var y = 0;y <= 1;y++){for(var x = 0;x <= 1;x++){
let c = vec3i(x,y,z);let w = mix(vec3f(1.0)- u,u,vec3f(c));
s += w.x * w.y * w.z * dot(grad3(wrap3(i + c,n)+ vec3i(seed,0,0)),f - vec3f(c));
}}}
return s;
}
fn worleyF(p:vec3f,n:i32,s:i32)-> f32{return worley(p,n,s)* 0.625 + worley(p,n * 2,s + 7)* 0.25 + worley(p,n * 4,s + 13)* 0.125;}
fn perlinF(p:vec3f,n:i32,oct:i32,s:i32)-> f32{var a = 1.0;var v = 0.0;var t = 0.0;var k = n;for(var i = 0;i < oct;i++){v += perlin(p,k,s + i * 31)* a;t += a;a *= 0.55;k *= 2;}return v / t;}
@fragment fn fsBase(v:FS)-> @location(0)vec4f{
let p = vec3f(v.uv,S.p.x);
let pf = saturate(perlinF(p,4,6,100)* 1.35 * 0.5 + 0.5);let w0 = worleyF(p,4,0);
let pw = remap(pf,0.0,1.0,w0,1.0);let low = worleyF(p,6,50)* 0.625 + worleyF(p,12,60)* 0.25 + worleyF(p,22,70)* 0.125;
return vec4f(saturate((pw -(low - 1.0))/(2.0 - low)* 1.0),0.0,0.0,1.0);
}
@fragment fn fsDetail(v:FS)-> @location(0)vec4f{
let p = vec3f(v.uv,S.p.x);
return vec4f(worleyF(p,3,200)* 0.55 + worleyF(p,7,210)* 0.3 + worleyF(p,15,220)* 0.15,0.0,0.0,1.0);
}
@fragment fn fsWeather(v:FS)-> @location(0)vec4f{
let p = vec3f(v.uv,0.37);
let big = perlinF(p,3,5,300);let cell = worleyF(p,9,310);let cell2 = worleyF(p,17,320);
let cov = saturate(0.5 + big * 0.85 +(cell - 0.55)* 0.75 +(cell2 - 0.55)* 0.35);
let hgt = saturate(0.5 + perlinF(p,5,4,330)* 1.1 +(cell - 0.5)* 0.5);
let w = vec2f(perlinF(vec3f(p.xy,0.11),3,4,340),perlinF(vec3f(p.xy,0.71),3,4,350))* 0.16;let q = p.xy + w;
let f1 = perlinF(vec3f(q.x,q.y,0.2),4,3,360);let fib = perlinF(vec3f(q.x + q.y * 2.0 + w.y,q.y * 7.0 - q.x * 1.0,0.5),3,6,370);let fine = perlinF(vec3f(q.x * 2.0 + q.y,q.y * 17.0 + q.x,0.6),4,5,380);
let ci = saturate((f1 + 0.12)* 2.4)* saturate(0.42 + fib * 1.5 + fine * 0.55);
return vec4f(cov,hgt,ci * ci,saturate(0.5 + perlinF(p,2,3,390)));
}`,"../shaders/sky/cloud_shadow.wgsl":`#include sky/clouds
#include lib/fullscreen
@fragment fn fs(v:FS)-> @location(0)vec4f{
let xz = C.d.xy +(v.uv * 2.0 - 1.0)* C.d.z;let sy = max(A.sun.y,0.035);let sd = normalize(vec3f(A.sun.x,sy,A.sun.z));var od = 0.0;let N = 28;let t0 = C.a.x / sd.y;let dt = C.a.y / sd.y / f32(N);
for(var i = 0;i < N;i++){od += cloudShape(vec3f(xz.x,0.0,xz.y)+ sd *(t0 +(f32(i)+ 0.5)* dt),1.0).x * dt;}
let r = abs(v.uv * 2.0 - 1.0);return vec4f(mix(exp(-od * C.a.w * 0.22),1.0 - 0.82 * saturate(C.e.x),smoothstep(0.80,0.985,max(r.x,r.y))),0.0,0.0,1.0);
}`,"../shaders/sky/cloud_temporal.wgsl":`#include lib/common
#include lib/frame
#include lib/fullscreen
var tNew:texture_2d<f32>;
var tDist:texture_2d<f32>;
var tHist:texture_2d<f32>;
#include lib/smp
struct TP{p:vec4f}
var<uniform> T:TP;
@fragment fn fs(v:FS)-> @location(0)vec4f{
let f = i32(F.time.z)% 4;let off = vec2i(((f + 1)/ 2)% 2,f / 2);let px = vec2i(v.pos.xy);let hp = px / 2;let mx = vec2i(textureDimensions(tNew))- 1;
let dist = textureLoad(tDist,min(hp,mx),0).r;let w = F.cam.xyz + camRay(v.uv)*(dist * 1000.0);let c = F.prevViewProjN * vec4f(w,1.0);let uv = c.xy / c.w * vec2f(0.5,-0.5)+ 0.5;
var lo = vec4f(1e9);var hi = vec4f(-1e9);var m1 = vec4f(0.0);var m2 = vec4f(0.0);
for(var y = -1;y <= 1;y++){for(var x = -1;x <= 1;x++){let s = textureLoad(tNew,clamp(hp + vec2i(x,y),vec2i(0),mx),0);lo = min(lo,s);hi = max(hi,s);m1 += s;m2 += s * s;}}
m1 = m1 / 9.0;let sd = sqrt(max(m2 / 9.0 - m1 * m1,vec4f(0.0)));
let half = textureSampleLevel(tNew,sLin,(v.pos.xy - vec2f(off)+ 0.0)* 0.5 / vec2f(textureDimensions(tNew)),0.0);
if(T.p.x > 0.5 || any(uv < vec2f(0.0))|| any(uv > vec2f(1.0))|| c.w <= 0.0){return half;}
var h = textureSampleLevel(tHist,sLin,uv,0.0);h = clamp(h,max(lo,m1 - sd * 1.6)- 0.004,min(hi,m1 + sd * 1.6)+ 0.004);
let mine = all(px % 2 == off);if(mine){return mix(h,textureLoad(tNew,min(hp,mx),0),0.35);}
return h;
}`,"../shaders/sky/cloud_view.wgsl":`#include lib/frame
#include sky/clouds
#include lib/fullscreen
struct Out{@location(0)c:vec4f,@location(1)d:vec4f}
@fragment fn fs(v:FS)-> Out{
let f = i32(F.time.z)% 4;let off = vec2f(f32(((f + 1)/ 2)% 2),f32(f / 2));let full = floor(v.pos.xy)* 2.0 + off + 0.5;
let d = camRay(full * F.size.zw);let o = vec3f(F.cam.x,max(F.cam.y,0.0),F.cam.z)* 0.001;let j = ign(v.pos.xy,F.time.z);
var h = cloudMarch(o,d,j,CLOUD_STEPS);let ci = cirrus(o,d);h.L += ci.rgb * h.T;h.T *= 1.0 - ci.a;
if(ci.a > 0.0 && h.dist >= 40.0){h.dist = 60.0;}
var r:Out;r.c = vec4f(min(h.L,vec3f(400.0)),h.T);r.d = vec4f(h.dist,0.0,0.0,1.0);
return r;
}`,"../shaders/sky/clouds.wgsl":`#include sky/atmo_lut
struct CloudP{
a:vec4f,
b:vec4f,
c:vec4f,
d:vec4f,
amb:vec4f,
e:vec4f
}
var<uniform> C:CloudP;
var tBase:texture_3d<f32>;
var tDetail:texture_3d<f32>;
var tWeather:texture_2d<f32>;
var sRep:sampler;
fn altitude(p:vec3f)-> f32{return p.y + dot(p.xz - A_cam(),p.xz - A_cam())/(2.0 * RG);}
fn A_cam()-> vec2f{return C.d.xy;}
fn weather(xz:vec2f,lod:f32)-> vec4f{return textureSampleLevel(tWeather,sRep,(xz + C.b.xy)/ 62.0,lod);}
fn cn(x:f32)-> f32{return saturate((x - 0.705)/ 0.215);}
fn dn(x:f32)-> f32{return saturate((x - 0.30)/ 0.33);}
fn cloudShape(p:vec3f,lod:f32)-> vec2f{
let h =(altitude(p)- C.a.x)/ C.a.y;
if(h <= 0.0 || h >= 1.0){return vec2f(0.0,h);}
let w = weather(p.xz,lod * 0.5);let cov = smoothstep(C.a.z - 0.06,C.a.z + 0.15,w.r);
if(cov <= 0.01){return vec2f(0.0,h);}
let top = mix(0.20,1.0,saturate((w.g - 0.5)* 1.6 + C.b.w))* mix(0.45,1.0,cov);let prof = smoothstep(0.0,0.05,h)*(1.0 - smoothstep(0.25 * top,top,h));
if(prof <= 0.0){return vec2f(0.0,h);}
let q0 = vec3f(p.x + C.b.x,p.y * 1.1 - C.c.w * 0.0006,p.z + C.b.y);let wv = vec2f(textureSampleLevel(tDetail,sRep,q0 / 2.3,lod).r,textureSampleLevel(tDetail,sRep,q0.zxy / 2.9 + 0.43,lod).r)- 0.46;let q = q0 + vec3f(wv.x,(wv.x + wv.y)* 0.45,wv.y)* 0.75;let n0 = cn(textureSampleLevel(tBase,sRep,q / 6.7,lod).r);let n1 = cn(textureSampleLevel(tBase,sRep,q.zxy / 1.95 + 0.37,lod + 0.7).r);
let c = cov * 0.86;let d =(n0 * 0.68 + n1 * 0.32 + 0.10)* prof;return vec2f(saturate((d -(1.0 - c))/ c * 1.5),h);
}
fn cloudErode(p:vec3f,s:vec2f,lod:f32)-> f32{
if(s.x <= 0.0){return 0.0;}
let q = vec3f(p.x + C.b.x * 1.3,p.y - C.c.w * 0.0016,p.z + C.b.y * 1.3);
let n1 = dn(textureSampleLevel(tDetail,sRep,q / 1.35,lod).r);let n2 = dn(textureSampleLevel(tDetail,sRep,q.zxy / 0.41 + n1 * 0.10,lod).r);
let n = n1 * 0.62 + n2 * 0.38;let e = mix(n * 0.9,1.0 - n,saturate(s.y * 8.0 - 0.1))* C.b.z;
return saturate((s.x - e *(1.25 - s.x * 0.8))/ max(1.0 - e,0.2)* 1.8);
}
fn cloudDensity(p:vec3f,lod:f32)-> f32{let s = cloudShape(p,lod);return cloudErode(p,s,lod)*(0.35 + 0.65 * smoothstep(0.0,0.5,s.y));}
const THRIFTY = CLOUD_LIGHT == 3;
fn sunDepth(p:vec3f,lod:f32,jit:f32)-> f32{
var t = 0.0;var dt = 0.035;var od = 0.0;
for(var i = 0;i < CLOUD_LIGHT;i++){
if(THRIFTY && i == 2){dt = 1.1 - t;od += cloudShape(p + A.sun.xyz *(t + dt * mix(0.08,0.86,jit)),lod + 1.0).x * 0.8 * dt;break;}
let q = p + A.sun.xyz *(t + dt * 0.5);let s = cloudShape(q,lod + f32(i)* 0.4);
if(i < 3){od += cloudErode(q,s,lod)* dt;}else{od += s.x * 0.8 * dt;}
t += dt;dt *= 1.75;
}
return od * C.a.w;
}
fn cloudPhase(mu:f32,k:f32)-> f32{return mix(phaseHG(mu,-0.22 * k),phaseHG(mu,0.80 * k),0.72)+ phaseHG(mu,0.97 * k)* 0.05 * k;}
struct CloudHit{L:vec3f,T:f32,dist:f32}
fn cloudMarch(o:vec3f,d:vec3f,jit:f32,maxSteps:i32)-> CloudHit{
var r:CloudHit;r.L = vec3f(0.0);r.T = 1.0;r.dist = 40.0;
let e = vec3f(0.0,RG + o.y,0.0);let lo = RG + C.a.x;let hi = RG + C.a.x + C.a.y;let g = hitSphere(e,d,RG);
var t0 = 0.0;var t1 = 0.0;let R = RG + o.y;
if(R < lo){if(g > 0.0 && d.y < 0.0){return r;}t0 = hitSphere(e,d,lo);t1 = hitSphere(e,d,hi);}
else if(R > hi){t0 = hitSphere(e,d,hi);if(t0 < 0.0){return r;}let b = hitSphere(e,d,lo);t1 = select(t0 + 40.0,b,b > 0.0);}
else{let b = hitSphere(e,d,lo);let u = hitSphere(e,d,hi);t1 = select(u,b,b > 0.0);}
t1 = min(t1,C.c.z);if(t0 >= t1){return r;}
let mu = dot(d,A.sun.xyz);var t = t0;var inside = false;var miss = 0;var wsum = 0.0;var dsum = 0.0;var od = 0.0;
let sunT = transmit(C.a.x + C.a.y * 0.5,A.sun.y)* A.ground.w;
let step0 = select(0.022,0.034,THRIFTY);let stepT = select(0.0055,0.0085,THRIFTY);var fine = max(step0,t0 * stepT);t += fine * 4.0 * jit;
for(var i = 0;i < maxSteps;i++){
if(t > t1 || r.T < 0.004){break;}
fine = max(step0,t * stepT);let lod = clamp(log2(t * 0.055),0.0,4.0);let p = o + d * t;let s = cloudShape(p,lod);
if(s.x > 0.0){
if(!inside){inside = true;miss = 0;t = max(t0,t - fine * 3.0 *(0.5 + 0.5 * jit));continue;}
let den = cloudErode(p,s,lod)*(0.35 + 0.65 * smoothstep(0.0,0.5,s.y));
if(den > 0.001){
let sg = den * C.a.w;let ts = sunDepth(p,lod,fract(jit * 5.0 + f32(i)* 0.618));let st = exp(-sg * fine);od += sg * fine;
var S = vec3f(0.0);var a = 1.0;var b = 1.0;var k = 1.0;let thin = 1.0 - exp(-od * 1.1 - den * 1.6);
for(var j = 0;j < 5;j++){S += sunT *(b * cloudPhase(mu,k)* exp(-ts * a))* select(thin,1.0,j == 0);a *= 0.42;b *= 0.66;k *= 0.5;}
S += sunT *(0.0795775 * 1.55 * thin /(1.0 + 0.115 * ts));
let up = mix(0.38,1.0,pow(saturate(s.y * 1.25),0.7));let ts2 = min(ts,30.0);
S += C.amb.xyz *(up * C.d.w * mix(0.62,1.0,exp(-ts2 * 0.10))* 0.62)+ sunT * max(A.sun.y,0.0)* C.amb.w *(1.0 - s.y)* 0.12;
r.L += S *(r.T *(1.0 - st));let w = r.T *(1.0 - st);wsum += w;dsum += w * t;r.T *= st;
}
miss = 0;t += fine;
}else if(inside){miss += 1;t += fine;if(miss > 5){inside = false;}}else{t += fine * 4.0;}
}
if(wsum > 0.0){r.dist = dsum / wsum;}
if(r.T < 0.01){r.T = 0.0;}
return r;
}
fn cirrus(o:vec3f,d:vec3f)-> vec4f{
if(C.c.x <= 0.0 || d.y < 0.004){return vec4f(0.0);}
let e = vec3f(0.0,RG + o.y,0.0);let t = hitSphere(e,d,RG + C.c.y);if(t <= 0.0 || t > 220.0){return vec4f(0.0);}
let p = o.xz + d.xz * t + C.b.xy * 0.4;let lod = clamp(log2(t * 0.02)+ 0.6,0.0,5.0);
let a = textureSampleLevel(tWeather,sRep,p / 47.0,lod).b;let b = textureSampleLevel(tWeather,sRep,p.yx / 23.0 + 0.31,lod + 0.5).b;let m = textureSampleLevel(tWeather,sRep,p / 150.0 + 0.7,1.0).a;
let den =(a * 0.75 + a * b * 1.1 + b * 0.12)* smoothstep(0.75 - C.c.x * 0.6,1.0 - C.c.x * 0.45,m + 0.12)* C.c.x;let od = den * 0.55 / max(d.y + 0.12,0.12);
let mu = dot(d,A.sun.xyz);let ph = phaseHG(mu,0.88)* 0.35 + phaseHG(mu,0.55)* 0.4 + 0.0795775 * 0.6;
let al = 1.0 - exp(-od);let L = transmit(C.c.y,A.sun.y)* A.ground.w * ph * 1.35 + C.amb.xyz * 0.55 * C.d.w;
return vec4f(L * al,al * 0.85)* smoothstep(220.0,90.0,t);
}`,"../shaders/sky/composite.wgsl":`#include lib/frame
#include sky/atmo_lut
#include sky/sample
#include lib/aerial
#include lib/fullscreen
var tCloud:texture_2d<f32>;
var tCloudD:texture_2d<f32>;
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
fn sunDisc(d:vec3f)-> vec3f{
let c = dot(d,F.sun.xyz);let r0 = acos(clamp(F.sun.w,-1.0,1.0));let r = acos(clamp(c,-1.0,1.0));let px = F.up.w * 2.0 * F.size.w;let m = smoothstep(r0 + px,r0 - px,r);
if(m <= 0.0){return vec3f(0.0);}
let mu = sqrt(max(0.0,1.0 - sq(min(r / r0,1.0))));let limb = vec3f(1.0)- vec3f(0.42,0.52,0.62)*(1.0 - mu);
return transmit(A.sun.w,d.y)* A.ground.w / 6.8e-5 * limb * m;
}
@fragment fn fs(v:FS)-> Out{
let uv = v.uv - F.jitter.xy;let d = camRay(uv);let pc = F.prevViewProjN * vec4f(d,0.0);var L = skyColor(normalize(vec3f(d.x,max(d.y,-0.02),d.z)));let cl = textureSampleLevel(tCloud,sLin,v.uv,0.0);let dist = textureSampleLevel(tCloudD,sLin,v.uv,0.0).r;
L += min(sunDisc(d),vec3f(30000.0));let ae = aerial(v.uv,dist * 1000.0,d);
L = L * cl.a + cl.rgb * ae.t + ae.s *(1.0 - cl.a);
var o:Out;o.c = vec4f(L,1.0);o.m = vec4f(uv -(pc.xy / max(pc.w,1e-6)* vec2f(0.5,-0.5)+ 0.5),0.0,1.0);
return o;
}`,"../shaders/sky/env.wgsl":`#include lib/cube
#include sky/clouds
#include sky/sample
#include lib/fullscreen
struct EnvP{p:vec4f,low:vec4f}
var<uniform> E:EnvP;
@fragment fn fs(v:FS)-> @location(0)vec4f{
let d0 = cubeDir(i32(E.p.x),v.uv);let below = d0.y < 0.0;let d = normalize(vec3f(d0.x,max(abs(d0.y),0.0008),d0.z));let o = vec3f(C.d.x,0.002,C.d.y);
let sky = skyColor(d);var h = cloudMarch(o,d,ign(v.pos.xy,E.p.y),CLOUD_STEPS);let ci = cirrus(o,d);h.L += ci.rgb * h.T;h.T *= 1.0 - ci.a;
let far = exp(-h.dist / 58.0);var L = sky * h.T + mix(sky *(1.0 - h.T),h.L,far);
if(below){let up = transmit(0.0,A.sun.y)* A.ground.w * max(A.sun.y,0.0)+ C.amb.xyz * PI;let fr = 0.02 + 0.98 * pow5(1.0 - d.y);L = L * fr * E.low.w + up * INV_PI * E.low.xyz *(1.0 - fr * E.low.w);}
return vec4f(min(L,vec3f(600.0)),1.0);
}`,"../shaders/sky/env_filter.wgsl":`#include lib/common
#include lib/cube
#include lib/fullscreen
struct EnvP{p:vec4f,low:vec4f}
var<uniform> E:EnvP;
var tCube:texture_cube<f32>;
#include lib/smp
fn ham(i:u32,n:f32)-> vec2f{var b =(i << 16u)|(i >> 16u);b =((b & 0x55555555u)<< 1u)|((b & 0xAAAAAAAAu)>> 1u);b =((b & 0x33333333u)<< 2u)|((b & 0xCCCCCCCCu)>> 2u);b =((b & 0x0F0F0F0Fu)<< 4u)|((b & 0xF0F0F0F0u)>> 4u);b =((b & 0x00FF00FFu)<< 8u)|((b & 0xFF00FF00u)>> 8u);return vec2f((f32(i)+ 0.5)/ n,f32(b)* 2.3283064365386963e-10);}
@fragment fn fsSpec(v:FS)-> @location(0)vec4f{
let n = cubeDir(i32(E.p.x),v.uv);let B = basis(n);let a = E.p.y * E.p.y;var s = vec3f(0.0);var w = 0.0;
for(var i = 0u;i < 64u;i++){
let x = ham(i,64.0);let c = sqrt((1.0 - x.y)/(1.0 +(a * a - 1.0)* x.y));let sn = sqrt(max(0.0,1.0 - c * c));let h = B * vec3f(cos(TAU * x.x)* sn,sin(TAU * x.x)* sn,c);let l = 2.0 * dot(n,h)* h - n;let nl = dot(n,l);
if(nl > 0.0){let nh = c;let D = a * a /(PI * sq(nh * nh *(a * a - 1.0)+ 1.0));let pdf = D * 0.25 + 1e-4;let om = 1.0 /(64.0 * pdf);let op = 4.0 * PI /(6.0 * E.p.z * E.p.z);s += textureSampleLevel(tCube,sLin,l,max(0.5 * log2(om / op)+ 0.8,0.0)).rgb * nl;w += nl;}
}
return vec4f(s / max(w,1e-4),1.0);
}
@fragment fn fsIrr(v:FS)-> @location(0)vec4f{
let n = cubeDir(i32(E.p.x),v.uv);let B = basis(n);var s = vec3f(0.0);let lod = max(log2(E.p.z / 24.0),0.0);
for(var i = 0u;i < 192u;i++){let x = ham(i,192.0);let r = sqrt(x.y);let l = B * vec3f(cos(TAU * x.x)* r,sin(TAU * x.x)* r,sqrt(max(0.0,1.0 - x.y)));s += textureSampleLevel(tCube,sLin,l,lod).rgb;}
return vec4f(s * PI / 192.0,1.0);
}`,"../shaders/sky/envsky.wgsl":`#include lib/frame
#include lib/fullscreen
var tEnv:texture_cube<f32>;
var tLin:texture_2d<f32>;
var sLin:sampler;
@fragment fn fs(v:FS)-> @location(0)vec4f{if(textureLoad(tLin,vec2i(v.pos.xy),0).r < 9e5){discard;}let d = camRay(v.uv - F.jitter.xy);return vec4f(textureSampleLevel(tEnv,sLin,normalize(vec3f(d.x,max(d.y,0.002),d.z)),0.0).rgb,0.0);}`,"../shaders/sky/lut_aerial.wgsl":`#include sky/atmo_lut
#include lib/frame
#include lib/fullscreen
struct Out{@location(0)r:vec4f,@location(1)m:vec4f}
@fragment fn fs(v:FS)-> Out{
let x = v.uv.x * 32.0;let sl = floor(x);let uv =(vec2f(fract(x),v.uv.y)- 0.5 / 32.0)*(32.0 / 31.0);let d = camRay(uv);let w =(sl + 1.0)/ 32.0;
let p = vec3f(0.0,RG + max(A.sun.w,0.002),0.0);var t = w * w * 128.0;let g = hitSphere(p,d,RG);if(g > 0.0){t = min(t,g * 1.3 + 1.0);}
let q = integrate(p,d,A.sun.xyz,t,8 + i32(sl * 0.6),0.5);
var o:Out;o.r = vec4f(q.r * A.ground.w,dot(q.t,vec3f(0.3333)));o.m = vec4f(q.m * A.ground.w,1.0);
return o;
}`,"../shaders/sky/lut_ms.wgsl":`#include sky/atmo
#include lib/fullscreen
var tTrans:texture_2d<f32>;
#include lib/smp
@fragment fn fs(v:FS)-> @location(0)vec4f{
let uv =(v.uv - 0.5 / 32.0)*(32.0 / 31.0);let muS = clamp(uv.x * 2.0 - 1.0,-1.0,1.0);let h = clamp(uv.y,0.0,1.0)*(RT - RG)+ 0.01;
let sun = vec3f(sqrt(1.0 - muS * muS),muS,0.0);let p = vec3f(0.0,RG + h,0.0);var L = vec3f(0.0);var f = vec3f(0.0);
for(var i = 0;i < 64;i++){
let k = f32(i)+ 0.5;let ph = k * 2.39996323;let y = 1.0 - k / 32.0;let s = sqrt(max(0.0,1.0 - y * y));let d = vec3f(cos(ph)* s,y,sin(ph)* s);
let g = hitSphere(p,d,RG);let top = hitSphere(p,d,RT);let tm = select(top,g,g > 0.0);let N = 24;let dt = tm / f32(N);var T = vec3f(1.0);
for(var j = 0;j < N;j++){
let q = p + d *((f32(j)+ 0.5)* dt);let r = length(q);let m = medium(r - RG);let st = exp(-m.e * dt);let ie =(vec3f(1.0)- st)/ max(m.e,vec3f(1e-7));let mu = dot(q,sun)/ r;
let hz = -sqrt(max(0.0,1.0 -(RG / r)*(RG / r)));let Ts = textureSampleLevel(tTrans,sLin,transUV(r,mu),0.0).rgb * smoothstep(-0.0047,0.0047,mu - hz);let sc = m.r + m.m;
L += T * ie * sc * Ts * 0.0795775;f += T * ie * sc;T *= st;
}
if(g > 0.0){let q = normalize(p + d * g);let mu = dot(q,sun);if(mu > 0.0){L += T * textureSampleLevel(tTrans,sLin,transUV(RG,mu),0.0).rgb * mu * A.ground.xyz * INV_PI;}}
}
L *= 1.0 / 64.0;f *= 1.0 / 64.0;
return vec4f(L /(vec3f(1.0)- f),1.0);
}`,"../shaders/sky/lut_trans.wgsl":`#include sky/atmo
#include lib/fullscreen
@fragment fn fs(v:FS)-> @location(0)vec4f{
let uv =(v.uv - vec2f(0.5 / 256.0,0.5 / 64.0))* vec2f(256.0 / 255.0,64.0 / 63.0);
let H = sqrt(RT * RT - RG * RG);let rho = H * uv.y;let r = sqrt(rho * rho + RG * RG);let a = RT - r;let b = rho + H;let d = a + uv.x *(b - a);
let mu = clamp(select((H * H - rho * rho - d * d)/(2.0 * r * d),1.0,d < 1e-4),-1.0,1.0);
let p = vec3f(0.0,r,0.0);let dir = vec3f(sqrt(1.0 - mu * mu),mu,0.0);let N = 60;let dt = d / f32(N);var od = vec3f(0.0);
for(var i = 0;i < N;i++){od += medium(length(p + dir *((f32(i)+ 0.5)* dt))- RG).e * dt;}
return vec4f(exp(-od),1.0);
}`,"../shaders/sky/lut_view.wgsl":`#include sky/atmo_lut
#include sky/skyview
#include lib/fullscreen
struct Out{@location(0)r:vec4f,@location(1)m:vec4f}
@fragment fn fs(v:FS)-> Out{
let h = max(A.sun.w,0.001);let vd = viewDir(h,v.uv);let s = sqrt(max(0.0,1.0 - vd.mu * vd.mu));let sy = A.sun.y;let ss = sqrt(max(0.0,1.0 - sy * sy));
let d = vec3f(s * vd.cosL,vd.mu,s * sqrt(max(0.0,1.0 - vd.cosL * vd.cosL)));let sun = vec3f(ss,sy,0.0);let p = vec3f(0.0,RG + h,0.0);
let g = hitSphere(p,d,RG);let top = hitSphere(p,d,RT);let q = integrate(p,d,sun,select(top,g,g > 0.0),48,0.5);
var o:Out;o.r = vec4f(q.r * A.ground.w,1.0);o.m = vec4f(q.m * A.ground.w,1.0);
return o;
}`,"../shaders/sky/sample.wgsl":`#include sky/skyview
var tSkyR:texture_2d<f32>;
var tSkyM:texture_2d<f32>;
#include lib/smp
fn skyColor(d:vec3f)-> vec3f{
let sl = length(A.sun.xz);let dl = length(d.xz);let c = select(dot(d.xz,A.sun.xz)/ max(sl * dl,1e-6),1.0,sl * dl < 1e-6);
let uv = viewUV(max(A.sun.w,0.001),d.y,c);let q = clamp(uv,vec2f(0.5 / 256.0,0.5 / 160.0),vec2f(1.0 - 0.5 / 256.0,1.0 - 0.5 / 160.0));
return textureSampleLevel(tSkyR,sLin,q,0.0).rgb + textureSampleLevel(tSkyM,sLin,q,0.0).rgb * phaseM(dot(d,A.sun.xyz),A.mieE.w);
}`,"../shaders/sky/skyview.wgsl":`#include sky/atmo
fn viewUV(h:f32,y:f32,cosL:f32)-> vec2f{
let r = RG + h;let vh = sqrt(max(r * r - RG * RG,0.0));let beta = acos(vh / r);let zh = PI - beta;let za = acos(clamp(y,-1.0,1.0));var v:f32;
if(za < zh){v =(1.0 - sqrt(max(0.0,1.0 - za / zh)))* 0.5;}else{v = 0.5 + 0.5 * sqrt(saturate((za - zh)/ beta));}
return vec2f(sqrt(saturate(0.5 - 0.5 * cosL)),v);
}
struct ViewDir{mu:f32,cosL:f32}
fn viewDir(h:f32,uv:vec2f)-> ViewDir{
let r = RG + h;let vh = sqrt(max(r * r - RG * RG,0.0));let beta = acos(vh / r);let zh = PI - beta;var o:ViewDir;
if(uv.y < 0.5){let c = 1.0 - 2.0 * uv.y;o.mu = cos(zh *(1.0 - c * c));}else{let c = uv.y * 2.0 - 1.0;o.mu = cos(zh + beta * c * c);}
o.cosL = 1.0 - 2.0 * uv.x * uv.x;
return o;
}`,"../shaders/solid/ao.wgsl":`#include lib/common
#include lib/frame
#include lib/fullscreen
var tLin:texture_2d<f32>;
var tG1:texture_2d<f32>;
struct AoP{p:vec4f}
var<uniform> Q:AoP;
fn vp(uv:vec2f,z:f32)-> vec3f{let n =(uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);return vec3f(n.x * F.right.w * z,n.y * F.up.w * z,z);}
fn hor(px:vec2f,o:vec2f,P:vec3f,V:vec3f,low:f32,R:f32)-> f32{let q = clamp(floor(px + o),vec2f(0.0),F.size.xy - 1.0);let z = textureLoad(tLin,vec2i(q),0).r;let D = vp((q + 0.5)* F.size.zw,z)- P;let l = max(length(D),1e-5);return mix(low,dot(D,V)/ l,saturate((1.0 - l / R)* 2.2));}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let px = floor(v.pos.xy);let z = textureLoad(tLin,vec2i(px),0).r;if(z > 3000.0){return vec4f(1.0);}
let P = vp(v.uv,z)* 0.9995;let w = textureLoad(tG1,vec2i(px),0).xyz;let N = vec3f(dot(w,F.right.xyz),dot(w,F.up.xyz),dot(w,F.fwd.xyz));let V = normalize(-P);
let R = Q.p.x *(1.0 + z * 0.02);let rp = min(R /(z * F.up.w * 2.0)* F.size.y,F.size.y * 0.3);if(rp < 1.5){return vec4f(1.0);}
let e = ign(px,F.time.z);let g = fract(e * 13.37 + 0.618034 *(F.time.z % 32.0));let ns = i32(Q.p.y);let st = i32(Q.p.z);var vis = 0.0;
for(var s = 0;s < ns;s++){
let a =(f32(s)+ e)* PI / Q.p.y;let om = vec2f(cos(a),sin(a));let d = vec3f(om.x,-om.y,0.0);let od = d - V * dot(d,V);let ax = normalize(cross(d,V));let pn = N - ax * dot(N,ax);let ln = max(length(pn),1e-4);let cn = clamp(dot(pn,V)/ ln,-1.0,1.0);let n = select(-1.0,1.0,dot(od,pn)>= 0.0)* acos(cn);
let l0 = cos(n + PI * 0.5);let l1 = cos(n - PI * 0.5);var h0 = l0;var h1 = l1;
for(var j = 0;j < st;j++){let t =(f32(j)+ g)/ Q.p.z;let o = om * max(t * t * rp,f32(j)+ 1.0);h0 = max(h0,hor(px,o,P,V,l0,R));h1 = max(h1,hor(px,-o,P,V,l1,R));}
let a0 = -acos(clamp(h1,-1.0,1.0));let a1 = acos(clamp(h0,-1.0,1.0));vis += ln *((cn + 2.0 * a0 * sin(n)- cos(2.0 * a0 - n))+(cn + 2.0 * a1 * sin(n)- cos(2.0 * a1 - n)))* 0.25;
}
return vec4f(saturate(vis / Q.p.y),0.0,0.0,1.0);
}`,"../shaders/solid/casc.wgsl":`struct Casc{r:vec4f,u:vec4f,d:vec4f,c:vec4f}
var<uniform> S:Casc;
fn cascPos(p:vec3f)-> vec4f{return vec4f((dot(p,S.r.xyz)- S.c.x)/ S.c.z,(dot(p,S.u.xyz)- S.c.y)/ S.c.z,min((dot(p,S.d.xyz)- S.r.w)* S.u.w,0.99999),1.0);}`,"../shaders/solid/gbuf.wgsl":`struct GOut{@location(0)a:vec4f,@location(1)n:vec4f,@location(2)m:vec4f}
fn gmotion(pos:vec4f,q:vec3f)-> vec2f{return pos.xy * F.size.zw - F.jitter.xy -(q.xy / q.z * vec2f(0.5,-0.5)+ 0.5);}
fn calm(n:vec3f,r:f32)-> f32{let x = dpdx(n);let y = dpdy(n);let k = min(0.25 *(dot(x,x)+ dot(y,y)),0.18);return sqrt(sqrt(saturate(r * r * r * r + k)));}
fn bump(N:vec3f,px:vec3f,py:vec3f,ux:vec2f,uy:vec2f,t:vec2f)-> vec3f{
let a = cross(py,N);let b = cross(N,px);let s = select(-1.0,1.0,dot(cross(px,py),N)> 0.0);let T =(a * ux.x + b * uy.x)* s;let B =(a * ux.y + b * uy.y)* s;let k = inverseSqrt(max(max(dot(T,T),dot(B,B)),1e-20));
return normalize((T * t.x - B * t.y)* k + N * sqrt(max(1.0 - dot(t,t),0.02)));
}`,"../shaders/solid/ground.wgsl":`#include lib/common
#include lib/frame
#include solid/gbuf
#include solid/casc
struct Ter{
g:vec4f,
o:vec4f,
k:vec4f,
n:vec4f,
s:array<vec4f,2>,
m:array<vec4f,8>
}
var<uniform> T:Ter;
var tHgt:texture_2d<f32>;
var tNrm:texture_2d<f32>;
var tGA:texture_2d_array<f32>;
var tGN:texture_2d_array<f32>;
var sRep:sampler;
#if NEAR
var tHgtN:texture_2d<f32>;
var tNrmN:texture_2d<f32>;
fn nearW(p:vec2f)-> f32{let q = abs(p - T.n.xy)*(T.n.w * 2.0);return 1.0 - smoothstep(0.80,0.97,max(q.x,q.y));}
fn hgtN(p:vec2f)-> f32{
let n = vec2i(textureDimensions(tHgtN));let q =(p - T.n.xy)/ T.n.z + vec2f(n)* 0.5 - 0.5;let i = floor(q);let f = q - i;let g = 1.0 - f;let f2 = f * f;let f3 = f2 * f;let b = vec2i(i);
var wx = vec4f(g.x * g.x * g.x,3.0 * f3.x - 6.0 * f2.x + 4.0,-3.0 * f3.x + 3.0 * f2.x + 3.0 * f.x + 1.0,f3.x)/ 6.0;var wy = vec4f(g.y * g.y * g.y,3.0 * f3.y - 6.0 * f2.y + 4.0,-3.0 * f3.y + 3.0 * f2.y + 3.0 * f.y + 1.0,f3.y)/ 6.0;var s = 0.0;
for(var y = 0;y < 4;y++){for(var x = 0;x < 4;x++){s += textureLoad(tHgtN,clamp(b + vec2i(x - 1,y - 1),vec2i(0),n - 1),0).r * wx[x] * wy[y];}}return s;
}
#endif
struct Mix{a:vec4f,b:vec4f,t:vec3f}
fn hsize()-> vec2i{return vec2i(textureDimensions(tHgt));}
fn hwrap(i:vec2i,n:vec2i)-> vec2i{
#if WRAPX
return vec2i(((i.x % n.x)+ n.x)% n.x,clamp(i.y,0,n.y - 1));
#elif WRAPZ
return vec2i(clamp(i.x,0,n.x - 1),((i.y % n.y)+ n.y)% n.y);
#else
return clamp(i,vec2i(0),n - 1);
#endif
}
fn hgt(p:vec2f)-> f32{
#if NEAR
let nw = nearW(p);if(nw > 0.999){return hgtN(p);}if(nw > 0.0){return mix(hgtF(p),hgtN(p),nw);}
#endif
return hgtF(p);
}
fn hgtF(p:vec2f)-> f32{
let n = hsize();let q =(p - T.k.xy)/ T.o.z + vec2f(n)* 0.5 - 0.5;let i = floor(q);let f = q - i;let g = 1.0 - f;let f2 = f * f;let f3 = f2 * f;let b = vec2i(i);
var wx = vec4f(g.x * g.x * g.x,3.0 * f3.x - 6.0 * f2.x + 4.0,-3.0 * f3.x + 3.0 * f2.x + 3.0 * f.x + 1.0,f3.x)/ 6.0;var wy = vec4f(g.y * g.y * g.y,3.0 * f3.y - 6.0 * f2.y + 4.0,-3.0 * f3.y + 3.0 * f2.y + 3.0 * f.y + 1.0,f3.y)/ 6.0;var s = 0.0;
for(var y = 0;y < 4;y++){for(var x = 0;x < 4;x++){s += textureLoad(tHgt,hwrap(b + vec2i(x - 1,y - 1),n),0).r * wx[x] * wy[y];}}
return s - p.y * T.o.w;
}
fn slopes(p:vec2f,gx:vec2f,gy:vec2f)-> vec4f{
let ms = T.o.z * vec2f(hsize());var s = textureSampleGrad(tNrm,sRep,mapUV(p),gx / ms,gy / ms);
#if NEAR
let nw = nearW(p);if(nw > 0.0){s = mix(s,textureSampleGrad(tNrmN,sRep,(p - T.n.xy)* T.n.w + 0.5,gx * T.n.w,gy * T.n.w),nw);}
#endif
return s;
}
fn mapUV(p:vec2f)-> vec2f{return(p - T.k.xy)/(T.o.z * vec2f(hsize()))+ 0.5;}
fn wt(m:Mix,i:i32)-> f32{if(i < 4){return m.a[i];}return m.b[i - 4];}
struct Tap{a:vec2f,b:vec2f,w:f32}
fn taps(i:i32,u:vec2f)-> Tap{let k =(vnoise(u * 0.41 + f32(i)* 7.13)* 0.5 + 0.5)* 7.0;let j = i32(floor(k));var t:Tap;t.a = u + hash22(vec2i(j,i * 31 + 5));t.b = u + hash22(vec2i(j + 1,i * 31 + 5));t.w = smoothstep(0.28,0.72,fract(k));return t;}
fn layH(i:i32,p:vec2f,sp:f32)-> f32{let u = p / T.m[i].x;let t = taps(i,u);let l = max(log2(sp / T.m[i].x * T.k.w),0.0);return mix(textureSampleLevel(tGA,sRep,t.a,i,l).a,textureSampleLevel(tGA,sRep,t.b,i,l).a,t.w);}
struct Lay{a:vec4f,n:vec4f}
fn layG(i:i32,p:vec2f,gx0:vec2f,gy0:vec2f)-> Lay{
let s = 1.0 / T.m[i].x;let t = taps(i,p * s);let gx = gx0 * s;let gy = gy0 * s;var o:Lay;o.a = vec4f(0.0);o.n = vec4f(0.0);
if(t.w < 0.999){o.a += textureSampleGrad(tGA,sRep,t.a,i,gx,gy)*(1.0 - t.w);o.n += textureSampleGrad(tGN,sRep,t.a,i,gx,gy)*(1.0 - t.w);}
if(t.w > 0.001){o.a += textureSampleGrad(tGA,sRep,t.b,i,gx,gy)* t.w;o.n += textureSampleGrad(tGN,sRep,t.b,i,gx,gy)* t.w;}
return o;
}
struct TO{@builtin(position)pos:vec4f,@location(0)w:vec3f,@location(1)q:vec3f}
fn rise(p:vec3f,sp:f32)-> f32{
let s = slopes(p.xz,vec2f(sp * 0.5,0.0),vec2f(0.0,sp * 0.5));let m = matMix(p,normalize(vec3f(-s.x,1.0,-s.y)),s);var h = 0.0;var w = 0.0;
for(var i = 0;i < NLAY;i++){let k = wt(m,i);if(k > 0.004){let a = layH(i,p.xz,sp);let e = k * exp2(a * 5.0);h += e *(a - 0.5)* T.m[i].y;w += e;}}
return h / max(w,1e-4);
}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> TO{
let ring = f32(ii +(vi & 1u));let r = T.g.z *(exp(ring * T.g.w)- 1.0);let a = T.g.x + f32(vi >> 1u)* T.g.y;let x = T.o.xy + vec2f(sin(a),-cos(a))* r;let sp = max((r + T.g.z)* T.g.w * 0.7,r * T.g.y);var p = vec3f(x.x,hgt(x),x.y);
if(r < 160.0){p.y += rise(p,sp);}
#if PAINT
p.y += lift(p,sp);
#endif
var o:TO;o.w = p - F.cam.xyz;o.pos = F.viewProj * vec4f(p,1.0);let c = F.prevViewProjN * vec4f(p,1.0);o.q = vec3f(c.xy,max(c.w,1e-3));return o;
}
@fragment fn fs(v:TO)-> GOut{
let W = v.w + F.cam.xyz;let px = dpdx(v.w);let py = dpdy(v.w);let s = slopes(W.xz,px.xz,py.xz);if(W.y < F.prevCam.w){discard;}let nb = normalize(vec3f(-s.x,1.0,-s.y));let m = matMix(W,nb,s);
var A = vec3f(0.0);var ao = 0.0;var ro = 0.0;var d = vec3f(0.0);var w = 0.0;
#if TRI
let e = ign(v.pos.xy,F.time.z);let an = pow(abs(nb),vec3f(3.0));let ss = an.x + an.y + an.z;let sx = an.x / ss;let sz = an.z / ss;let pick = select(select(0,2,e > 1.0 - sz),1,e < sx);var tp = W.xz;var tx = px.xz;var ty = py.xz;if(pick == 1){tp = vec2f(W.z,-W.y);tx = vec2f(px.z,-px.y);ty = vec2f(py.z,-py.y);}else if(pick == 2){tp = vec2f(W.x,-W.y);tx = vec2f(px.x,-px.y);ty = vec2f(py.x,-py.y);}
#else
let tp = W.xz;let tx = px.xz;let ty = py.xz;
#endif
for(var i = 0;i < NLAY;i++){let k = wt(m,i);if(k > 0.004){
let l = layG(i,tp,tx,ty);let q = k * exp2(l.a.a * 5.0);let t = l.n.xy * 2.0 - 1.0;A += mix(vec3f(lum(l.a.rgb)),l.a.rgb,T.s[i / 4][i & 3])*(q * T.m[i].w);ao += l.n.a * q;ro += l.n.b * T.m[i].z * q;w += q;
#if TRI
if(pick == 1){d += vec3f(0.0,t.y,t.x)* q;}else if(pick == 2){d += vec3f(t.x,t.y,0.0)* q;}else{d += vec3f(t.x,0.0,-t.y)* q;}
#else
d += vec3f(t.x,0.0,-t.y)* q;
#endif
}}
let iw = 1.0 / max(w,1e-4);var n = normalize(nb + d * iw);var c = A * iw * m.t;
#if PAINT
let pt = paint(W,nb,n,c,s,length(v.w),max(length(px.xz),length(py.xz)));c = pt.c;n = pt.n;let code = pt.m;
#else
let code = 0.0;
#endif
var o:GOut;o.a = vec4f(sat3(c),ao * iw);o.n = vec4f(n,calm(n,clamp(ro * iw,0.05,1.0)));o.m = vec4f(gmotion(v.pos,v.q),0.0,code);return o;
}
@vertex fn vsS(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> @builtin(position)vec4f{
let ring = f32(ii +(vi & 1u));let r = T.g.z *(exp(ring * T.g.w)- 1.0);let a = T.g.x + f32(vi >> 1u)* T.g.y;let x = T.o.xy + vec2f(sin(a),-cos(a))* r;return cascPos(vec3f(x.x,hgt(x)- T.k.z,x.y)- F.cam.xyz);
}`,"../shaders/solid/impbake.wgsl":`#include lib/fullscreen
var tG0:texture_2d<f32>;
var tG1:texture_2d<f32>;
var tDepth:texture_depth_2d;
struct IB{p:vec4f}
var<uniform> P:IB;
struct Out{@location(0)a:vec4f,@location(1)n:vec4f}
@fragment fn fs(v:FS)-> Out{
let i = vec2i(v.pos.xy);let c = textureLoad(tG0,i,0);let cell = vec2i(P.p.xy);let o0 =(i / cell)* cell;let o1 = o0 + cell - 1;var o:Out;o.a = vec4f(0.0);o.n = vec4f(0.0);if(c.a <= 0.0){return o;}
let d = textureLoad(tDepth,i,0);var s = 0.0;var w = 0.0;for(var k = 0;k < 32;k++){let a = f32(k)* 2.39996;let r = sqrt((f32(k)+ 0.5)/ 32.0)* P.p.w;let q = clamp(i + vec2i(vec2f(cos(a),sin(a))* r),o0,o1);let e = textureLoad(tDepth,q,0);if(e > 0.0){s += clamp((e - d)* P.p.z,0.0,2.2);}w += 1.0;}
let ao = exp(-s / w * 1.5);let n = normalize(textureLoad(tG1,i,0).xyz);o.a = vec4f(c.rgb,1.0);o.n = vec4f(n * 0.5 + 0.5,ao);return o;
}`,"../shaders/solid/impostor.wgsl":`#include lib/common
#include lib/frame
#include solid/gbuf
struct Imp{a:vec4f,c:vec4f,t:array<vec4f,8>,o:vec4f}
var<uniform> P:Imp;
var tIA:texture_2d<f32>;
var tIN:texture_2d<f32>;
var sLin:sampler;
struct VI{@location(0)p:vec4f,@location(1)k:vec4f}
struct VO{@builtin(position)pos:vec4f,@location(0)uv:vec2f,@location(1)w:vec3f,@location(2)k:vec4f,@location(3)f:vec4f,@location(4)q:vec3f}
@vertex fn vs(i:VI,@builtin(vertex_index)vi:u32)-> VO{
var o:VO;let c = i.p.xyz + P.o.xyz - F.cam.xyz;let eye = vec3f(c.x,i.p.y + P.o.y - abs(F.cam.y - F.wind.w)- F.wind.w,c.z);let d = length(eye);let h = max(length(c.xz),0.01);let T = P.t[i32(i.k.y)];let u = vec2f(f32(vi & 1u),f32(vi >> 1u));if(d < P.a.x || d > P.a.z){o.pos = vec4f(2.0,2.0,-1.0,1.0);return o;}
let r = vec3f(-c.z,0.0,c.x)/ h;let w = c + r *((u.x * 2.0 - 1.0)* T.x * i.p.w)+ vec3f(0.0,(u.y *(1.0 + T.z)- T.z)* T.y * i.p.w,0.0);o.w = w;o.pos = F.viewProj * vec4f(w + F.cam.xyz,1.0);o.uv = vec2f(u.x,1.0 - u.y);let a = fract((atan2(-c.x,-c.z)- i.k.x)/ TAU + 1.0)* 8.0;o.f = vec4f(a,i.k.y,smoothstep(P.a.x,P.a.y,d),i.k.x);o.k = i.k;let e = F.prevViewProjN * vec4f(w + F.cam.xyz,1.0);o.q = vec3f(e.xy,max(e.w,1e-3));return o;
}
@fragment fn fs(v:VO)-> GOut{
let e = ign(v.pos.xy,F.time.z);if(v.w.y + F.cam.y < F.prevCam.w || e > v.f.z){discard;}let j = floor(v.f.x + fract(e * 3.7));let col = j - floor(j / 8.0)* 8.0;let cs = vec2f(1.0 / 8.0,1.0 / P.a.w);let uv =(vec2f(col,floor(v.f.y + 0.5))+ clamp(v.uv,vec2f(0.004),vec2f(0.996)))* cs;let gx = dpdx(v.uv)* cs;let gy = dpdy(v.uv)* cs;
let a = textureSampleGrad(tIA,sLin,uv,gx,gy);if(a.a < 0.22 + 0.40 * fract(e * 7.77)){discard;}let m = textureSampleGrad(tIN,sLin,uv,gx,gy)/ a.a;var n = m.xyz * 2.0 - 1.0;let c = cos(v.f.w);let s = sin(v.f.w);n = vec3f(n.x * c + n.z * s,n.y,-n.x * s + n.z * c);let V = -normalize(v.w);let ax = normalize(vec3f(V.x,0.35,V.z)+ normalize(vec3f(-V.z,0.0,V.x))*((v.uv.x * 2.0 - 1.0)* -1.1));n = normalize(n * 0.55 + ax * 0.55);
var o:GOut;let gw = 1.0 - smoothstep(0.13,0.42,lum(a.rgb)/ a.a)* P.o.w;let g = mix(vec3f(lum(a.rgb)),a.rgb,P.c.w)/ a.a * mix(vec3f(0.80,0.82,0.86),P.c.rgb,gw)* mix(1.0,v.k.z,gw)* vec3f(1.0 + v.k.w * 0.30 * gw,1.0 + v.k.w * 0.07 * gw,1.0 - v.k.w * 0.28 * gw);o.a = vec4f(sat3(g),saturate(m.a)* mix(0.45,1.0,smoothstep(1.02,0.35,v.uv.y)));o.n = vec4f(n,0.85);o.m = vec4f(gmotion(v.pos,v.q),0.0,1.4);return o;
}`,"../shaders/solid/light.wgsl":`#include lib/frame
#include sky/atmo_lut
#include lib/aerial
#include sky/sample
#include solid/shadow
#include lib/fullscreen
var tG0:texture_2d<f32>;
var tG1:texture_2d<f32>;
var tMot:texture_2d<f32>;
var tLin:texture_2d<f32>;
var tAO:texture_2d<f32>;
var tIrr:texture_cube<f32>;
var tSpec:texture_cube<f32>;
var tCShadow:texture_2d<f32>;
struct LightP{
a:vec4f,
b:vec4f,
w0:vec4f,
w1:vec4f,
m:vec4f,
m2:vec4f,
v:vec4f
}
var<uniform> L:LightP;
struct Wet{d:f32,w:f32,c:f32,l:f32}
#if VIS
var tVis:texture_2d<f32>;
var sVis:sampler;
#endif
#if WATER == 1
fn simW()-> vec2f{return L.m2.xy;}
#include river/wet
#elif WATER == 2
#include lake/wet
#elif WATER == 3
#include surf/wet
#elif WATER == 5
#include ice/bergwet
#elif WATER == 4
#include ice/wet
fn glint(W:vec3f,n:vec3f,V:vec3f,S:vec3f,fp:f32)-> f32{
let h = normalize(V + S);let l = log2(max(fp * 0.9,0.0008));let k = floor(l);let f = l - k;var s = 0.0;
for(var j = 0;j < 2;j++){let c = exp2(k + f32(j));let i = vec3i(floor(W / c));let r = hash33(i + vec3i(i32(k)+ j)* 977)* 2.0 - 1.0;s += select(1.0 - f,f,j == 1)* smoothstep(0.9982,0.9999,dot(normalize(n * 0.75 + r),h));}
return s;
}
#endif
fn dggx(nh:f32,a:f32)-> f32{let a2 = a * a;let d = nh * nh *(a2 - 1.0)+ 1.0;return a2 * INV_PI / max(d * d,1e-7);}
fn vsmith(nl:f32,nv:f32,a:f32)-> f32{return 0.5 / max(mix(2.0 * nl * nv,nl + nv,a),1e-4);}
fn dfg(r:f32,nv:f32)-> vec2f{let c = vec4f(-1.0,-0.0275,-0.572,0.022)* r + vec4f(1.0,0.0425,1.04,-0.04);let a = min(c.x * c.x,exp2(-9.28 * nv))* c.x + c.y;return vec2f(-1.04,1.04)* a + c.zw;}
fn contact(p:vec3f,n:vec3f,z:f32,e:f32)-> f32{
let len = clamp(z * L.a.x,0.02,0.6);let o = p + n *(z * 0.0012 + 0.001);let st = 9.0;
for(var i = 0.0;i < st;i += 1.0){
let t =(i + e)/ st;let q = o + F.sun.xyz *(len * t * t + 0.0005);let c = F.viewProjN * vec4f(q + F.cam.xyz,1.0);if(c.w < 0.02){break;}let uv = c.xy / c.w * vec2f(0.5,-0.5)+ 0.5 + F.jitter.xy;if(any(uv < vec2f(0.0))|| any(uv > vec2f(1.0))){break;}
let d = c.w - textureLoad(tLin,vec2i(uv * F.size.xy),0).r;if(d > z * 0.0016 + 0.0006 && d < len * 0.35 + z * 0.012){return smoothstep(0.6,1.0,t);}
}
return 1.0;
}
fn blurAO(px:vec2i,z:f32)-> f32{var s = 0.0;var w = 0.0;let mx = vec2i(F.size.xy)- 1;for(var y = -2;y <= 1;y++){for(var x = -2;x <= 1;x++){let q = clamp(px + vec2i(x,y),vec2i(0),mx);let k = exp(-abs(textureLoad(tLin,q,0).r - z)/(z * 0.012 + 0.004))+ 1e-4;s += textureLoad(tAO,q,0).r * k;w += k;}}return s / w;}
@fragment fn fs(v:FS)-> @location(0)vec4f{
let px = vec2i(v.pos.xy);let z = textureLoad(tLin,px,0).r;if(z > 9e5){discard;}
let g0 = textureLoad(tG0,px,0);let g1 = textureLoad(tG1,px,0);let code = textureLoad(tMot,px,0).w;let q =(v.uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);let p =(F.fwd.xyz + F.right.xyz *(q.x * F.right.w)+ F.up.xyz *(q.y * F.up.w))* z;let W = p + F.cam.xyz;let dist = length(p);let V = -p / dist;let n = normalize(g1.xyz);var alb = g0.rgb;var r = g1.w;let S = F.sun.xyz;let e = ign(v.pos.xy,F.time.z);
let nl = dot(n,S);let nv = max(dot(n,V),1e-3);var ao = min(blurAO(px,z),g0.a);var sky = 1.0;var far = 1.0;
#if VIS
let vs = textureSampleLevel(tVis,sVis,(W.xz - L.m.xy)* L.m.zw + 0.5,0.0);sky = mix(vs.r,1.0,smoothstep(0.0,1.0,(W.y - vs.g + W.z * L.v.x)/ max(vs.a,0.5)));far = mix(1.0,vs.b,L.v.y);
#endif
var tS = vec3f(1.0);var tA = vec3f(1.0);var f0 = 0.04;
#if WATER
let wt = wetAt(W,n,dist,e);let k = 1.0 - wt.w;let por = saturate((1.0 - r)* -1.2 + 1.35);alb = mix(alb,alb * mix(vec3f(0.62),alb * 0.55 + 0.30,0.6),wt.w * por);r = mix(r,clamp(r * 0.42,0.12,0.6),wt.w * smoothstep(-0.02,0.0,-wt.d));
if(wt.d > 0.0){let c = L.w0.xyz + L.w1.xyz * 0.25;let mt = sqrt(1.0 -(1.0 - S.y * S.y)/ 1.7956);tS = exp(-c * select(wt.l,wt.d / mt,wt.l < 0.0))* 0.96 * wt.c;tA = exp(-(L.w0.xyz + L.w1.xyz * 0.2)* 1.2 * wt.d)* 0.95;f0 = 0.003;r = max(r,0.35);}
#endif
let cs = textureSampleLevel(tCShadow,sLin,p.xz / 24000.0 + 0.5,0.0).r * far;var sh = 0.0;let thin = code > 0.5 && code < 1.5;let snow = code > 3.5;
if((nl > select(0.0,-0.25,snow)|| thin)&& S.y > -0.02 && cs > 0.001){sh = shadowAt(p,select(n,S,thin),e);if(sh > 0.0 && z < 60.0){sh *= contact(p,n,z,fract(e * 5.31));}}
let sun = F.sunE.xyz * cs * tS * sh;let a = max(r * r,0.0016);let h = normalize(V + S);let nh = saturate(dot(n,h));let fr = f0 +(1.0 - f0)* pow5(1.0 - saturate(dot(V,h)));let l = max(nl,0.0);
var col = sun * l *(alb * INV_PI *(1.0 - fr)+ vec3f(dggx(nh,a)* vsmith(l,nv,a)* fr));
#if WATER == 4
if(snow){let w = max((vec3f(nl)+ vec3f(0.13,0.17,0.23))/ vec3f(1.13,1.17,1.23),vec3f(0.0));let fw = 1.0 + 0.30 * pow5(saturate(dot(-V,S)));col = sun *(alb * INV_PI * w * fw);col += sun *(glint(W,n,V,S,dist * F.up.w * 2.0 * F.size.w)* 3.2 * step(0.02,nl));}
#endif
#if WATER == 5
let berg = code > 4.9;if(berg){let w = max((vec3f(nl)+ vec3f(0.05,0.10,0.15))/ vec3f(1.05,1.10,1.15),vec3f(0.0));let th = max((code - 5.0)* 6.0,0.12);col = sun *(alb * INV_PI * w *(1.0 - fr)+ vec3f(dggx(nh,a)* vsmith(l,nv,a)* fr));col += F.sunE.xyz * cs * tS * INV_PI * exp(-vec3f(1.90,0.71,0.49)* th)*(0.40 * saturate(0.30 - nl * 0.70))* alb;}
#endif
let am = 2.0404 * alb - 0.3324;let bm = -4.7951 * alb + 0.6417;let cm = 2.7552 * alb + 0.6903;var aoc = max(vec3f(ao),((ao * am + bm)* ao + cm)* ao);let nb = normalize(mix(n,vec3f(0.0,1.0,0.0),(1.0 - sky)* 0.55));
#if WATER == 5
if(berg){aoc *= pow(vec3f(max(ao,0.02)),vec3f(0.55,0.24,0.12));}
#endif
let irr = textureSampleLevel(tIrr,sLin,nb,0.0).rgb * INV_PI * mix(1.0,sky,saturate(0.5 + n.y * 0.5 + 0.3));let bounce = L.b.rgb * F.sunE.xyz * cs * INV_PI * max(S.y,0.0)* saturate(0.55 - 0.45 * n.y)* L.a.w * mix(0.12,1.0,sky);let ambE =(irr + bounce)* L.a.y * tA;
col += alb * ambE * aoc;
let R = reflect(-V,n);let ab = dfg(r,nv);let so = saturate(pow(nv + ao,exp2(-16.0 * r - 1.0))- 1.0 + ao)* sky;col += textureSampleLevel(tSpec,sLin,R,r * 5.0).rgb *(f0 * ab.x + ab.y)* so * L.b.w * tA;
if(thin){let at = alb * mix(vec3f(1.15,1.25,0.55),vec3f(0.35),smoothstep(0.10,0.30,alb.b));let fw = pow(saturate(dot(-V,S)),5.0);let cr = select(1.0,0.30,code > 1.2);col += at * INV_PI * sun *((saturate(-nl * 0.8 + 0.2)* 0.75 + fw * 1.1)* cr);col += at * textureSampleLevel(tIrr,sLin,-nb,0.0).rgb *(INV_PI * 0.30 * sky)* aoc * tA;}
if(L.v.z > 0.5){return vec4f(select(vec3f(sh,cs,ao),select(select(alb,n * 0.5 + 0.5,L.v.z > 2.5),vec3f(sky,r,aoc.g),L.v.z > 3.5),L.v.z > 1.5)* 0.2,1.0);}
let ae = aerial(v.uv,dist * L.a.z,-V);return vec4f(min(col * ae.t + ae.s,vec3f(20000.0)),1.0);
}`,"../shaders/solid/mesh.wgsl":`#include lib/common
#include lib/frame
#include solid/gbuf
#include solid/casc
struct Mesh{
mn:vec4f,
ex:vec4f,
k:vec4f,
c:vec4f,
s:vec4f
}
var<uniform> M:Mesh;
var tA:texture_2d<f32>;
var tN:texture_2d<f32>;
var sRep:sampler;
struct VI{@location(0)p:vec4f,@location(1)n:vec4f,@location(2)uv:vec2f,@location(3)a:vec4f,@location(4)b:vec4f,@location(5)c:vec4f,@location(6)v:vec4f}
struct VO{@builtin(position)pos:vec4f,@location(0)uv:vec2f,@location(1)w:vec3f,@location(2)n:vec3f,@location(3)q:vec3f,@location(4)v:vec4f}
fn sway(w:vec3f,k:f32,ph:f32,t:f32)-> vec3f{
let g = min(F.wind.z * 0.1,1.8);let a = t * 1.25 + ph * TAU;let gust = 0.55 + 0.45 * sin(t * 0.41 - dot(w.xz,F.wind.xy)* 0.07 + ph);let b = k * k * gust *(0.55 + 0.45 * sin(a));
let f = vec3f(sin(t * 4.9 + w.x * 2.7 + ph * 9.0),0.8 * sin(t * 4.1 + w.z * 3.1 + ph * 5.0),cos(t * 4.4 + w.y * 2.9));return(vec3f(F.wind.x,-0.12,F.wind.y)* b + f *(0.10 * k * gust))*(g * M.mn.w);
}
fn place(i:VI,t:f32)-> vec3f{
let l = M.mn.xyz + i.p.xyz * M.ex.xyz;let o = vec3f(i.a.w,i.b.w,i.c.w);var w = vec3f(dot(i.a.xyz,l),dot(i.b.xyz,l),dot(i.c.xyz,l));
if(M.mn.w > 0.0){w += sway(w + o,i.p.w,i.v.z,t);}
return w +(o - F.cam.xyz);
}
@vertex fn vs(i:VI)-> VO{
var o:VO;let w = place(i,F.time.x);o.w = w;o.pos = F.viewProj * vec4f(w + F.cam.xyz,1.0);o.uv = i.uv;o.n = vec3f(dot(i.a.xyz,i.n.xyz),dot(i.b.xyz,i.n.xyz),dot(i.c.xyz,i.n.xyz));o.v = i.v;var p = w;if(M.mn.w > 0.0){p = place(i,F.time.w);}
let c = F.prevViewProjN * vec4f(p + F.cam.xyz,1.0);o.q = vec3f(c.xy,max(c.w,1e-3));return o;
}
fn cover(a:f32,ux:vec2f,uy:vec2f)-> f32{let l = 0.5 * log2(max(max(dot(ux,ux),dot(uy,uy))* M.ex.w * M.ex.w,1e-8));return a *(1.0 + clamp(l,0.0,7.0)* 0.26);}
@fragment fn fs(v:VO)-> GOut{
if(v.w.y + F.cam.y < F.prevCam.w){discard;}
let px = dpdx(v.w);let py = dpdy(v.w);let ux = dpdx(v.uv);let uy = dpdy(v.uv);var t = textureSampleGrad(tA,sRep,v.uv,ux,uy);let e = ign(v.pos.xy,F.time.z);
#if CUT
if(v.v.w > 0.0 && e > v.v.w){discard;}
if(v.v.w < 0.0 && e <= 1.0 + v.v.w){discard;}
if(cover(t.a,ux,uy)< 0.34 + 0.32 * fract(e * 7.77)){discard;}
t.a = 1.0;
#endif
let m = textureSampleGrad(tN,sRep,v.uv,ux,uy);var N = normalize(v.n);let V = -normalize(v.w);
#if TWO
var g = cross(px,py);g *= select(-1.0,1.0,dot(g,V)> 0.0);if(dot(N,g)< 0.0){N = -N;}
#endif
var n = bump(N,px,py,ux,uy,m.xy * 2.0 - 1.0);let b = dot(n,V);if(b < 0.02){n = normalize(n + V *(0.02 - b));}
var c = t.rgb * M.c.rgb;c = mix(vec3f(lum(c)),c,M.c.w);c *= v.v.x;c *= mix(vec3f(1.0),vec3f(1.0 + v.v.y * 0.55,1.0 + v.v.y * 0.12,1.0 - v.v.y * 0.5),M.k.w);
var ro = clamp(m.b * M.k.x,0.08,1.0);var code = M.k.y;
if(M.s.x > 0.0){let W = v.w + F.cam.xyz;let z = vnoise3(W * M.s.y)* 0.20 + vnoise3(W * M.s.y * 4.3)* 0.10;let k = smoothstep(M.s.z - 0.10,M.s.z + 0.14,mix(n.y,N.y,0.6)+ z)* M.s.x;c = mix(c,vec3f(0.86,0.88,0.92),k);n = normalize(mix(n,N + vec3f(0.0,0.4,0.0),k * 0.8));ro = mix(ro,0.8,k);if(M.k.y < 0.5 && k > 0.6){code = 4.0;}}
var o:GOut;o.a = vec4f(sat3(c),mix(1.0,t.a,M.k.z));o.n = vec4f(n,calm(n,ro));o.m = vec4f(gmotion(v.pos,v.q),select(0.0,0.35,M.k.y > 0.5),code);return o;
}
struct SO{@builtin(position)pos:vec4f,@location(0)uv:vec2f,@location(1)v:f32}
@vertex fn vsS(i:VI)-> SO{var o:SO;o.pos = cascPos(place(i,F.time.x));o.uv = i.uv;o.v = i.v.w;return o;}
@fragment fn fsS(v:SO){let ux = dpdx(v.uv);let uy = dpdy(v.uv);if(cover(textureSampleGrad(tA,sRep,v.uv,ux,uy).a,ux,uy)< 0.5){discard;}}`,"../shaders/solid/probe.wgsl":`#include lib/cube
#include lib/fullscreen
struct PrP{f:vec4f,r:vec4f,u:vec4f}
var<uniform> P:PrP;
var tCol:texture_2d<f32>;
var sLin:sampler;
@fragment fn fs(v:FS)-> @location(0)vec4f{let d = cubeDir(i32(P.f.w),v.uv);let z = max(dot(d,P.f.xyz),1e-3);let q = vec2f(dot(d,P.r.xyz),dot(d,P.u.xyz))/(z * P.r.w);return vec4f(min(textureSampleLevel(tCol,sLin,q * vec2f(0.5,-0.5)+ 0.5,0.0).rgb,vec3f(400.0)),1.0);}`,"../shaders/solid/shadow.wgsl":`struct Shad{r:vec4f,u:vec4f,d:vec4f,c:array<vec4f,4>,z:array<vec4f,4>,k:vec4f}
var<uniform> H:Shad;
var tSh:texture_depth_2d_array;
var sCmp:sampler_comparison;
var sNear:sampler;
fn vogel(i:f32,n:f32,r:f32)-> vec2f{let a = i * 2.399963 + r;let q = sqrt((i + 0.5)/ n);return vec2f(cos(a),sin(a))* q;}
fn shadowAt(p:vec3f,n:vec3f,e:f32)-> f32{
let nl = dot(n,H.d.xyz);let l0 = vec2f(dot(p,H.r.xyz),dot(p,H.u.xyz));var c = -1;var k = vec2f(0.0);
for(var i = 0;i < 4;i++){let q =(l0 - H.c[i].xy)/ H.c[i].z;let m = max(abs(q.x),abs(q.y));let zi =(dot(p,H.d.xyz)- H.z[i].x)* H.z[i].y;if(m < 0.985 - 0.09 * e && zi > 0.004){c = i;k = q;break;}}
if(c < 0){return 1.0;}
let tx = H.c[c].w;let po = p + n *(tx * 1.6 * sqrt(saturate(1.0 - nl * nl))+ tx * 0.35);let q =(vec2f(dot(po,H.r.xyz),dot(po,H.u.xyz))- H.c[c].xy)/ H.c[c].z;let uv = q * vec2f(0.5,-0.5)+ 0.5;let z =(dot(po,H.d.xyz)- H.z[c].x)* H.z[c].y;let zz = z + tx * 0.8 * H.z[c].y;
let rot = e * TAU;let sr = min(H.k.x * 3.5,24.0 * tx)/(2.0 * H.c[c].z);var bs = 0.0;var bn = 0.0;
for(var i = 0;i < 8;i++){let d = textureSampleLevel(tSh,sNear,uv + vogel(f32(i),8.0,rot)* max(sr,H.k.y * 1.5),c,0);if(d > zz){bs += d;bn += 1.0;}}
if(bn < 0.5){return 1.0;}
let dist = max((bs / bn - z)/ H.z[c].y,0.0);let w = clamp(dist * H.k.x,tx * 0.75,tx * 26.0);let rr = w /(2.0 * H.c[c].z);let nb = H.k.z;var s = 0.0;let zb = z + w * 0.35 * sqrt(saturate(1.0 - nl * nl))/ max(nl,0.25)* H.z[c].y;
for(var i = 0.0;i < nb;i += 1.0){s += textureSampleCompareLevel(tSh,sCmp,uv + vogel(i,nb,rot)* rr,c,zb);}
return s / nb;
}`,"../shaders/solid/top.wgsl":`struct TopP{a:vec4f,mn:vec4f,ex:vec4f}
var<uniform> P:TopP;
struct VI{@location(0)p:vec4f,@location(1)n:vec4f,@location(2)uv:vec2f,@location(3)a:vec4f,@location(4)b:vec4f,@location(5)c:vec4f,@location(6)v:vec4f}
struct VO{@builtin(position)pos:vec4f,@location(0)h:f32}
@vertex fn vs(i:VI)-> VO{let l = vec4f(P.mn.xyz + i.p.xyz * P.ex.xyz,1.0);let w = vec3f(dot(i.a,l),dot(i.b,l),dot(i.c,l));var o:VO;o.pos = vec4f((w.x - P.a.x)* P.a.z,-(w.z - P.a.y)* P.a.w,0.5 + w.y * 0.002,1.0);o.h = w.y;return o;}
@fragment fn fs(v:VO)-> @location(0)vec4f{return vec4f(v.h,0.0,0.0,1.0);}`,"../shaders/solid/vol.wgsl":`#include lib/common
#include lib/frame
#include solid/shadow
#include lib/fullscreen
struct Vol{
a:vec4f,
b:vec4f,
c:vec4f,
d:vec4f
}
var<uniform> O:Vol;
var tDepth:texture_depth_2d;
var tVol:texture_2d<f32>;
var tCShadow:texture_2d<f32>;
var sLin:sampler;
fn zAt(px:vec2i)-> f32{let n = vec2i(F.size.xy)- 1;return F.cam.w / max(textureLoad(tDepth,clamp(px,vec2i(0),n),0),1e-6);}
fn lit(p:vec3f)-> f32{
let l = vec2f(dot(p,H.r.xyz),dot(p,H.u.xyz));let w = dot(p,H.d.xyz);
for(var i = 0;i < 4;i++){let q =(l - H.c[i].xy)/ H.c[i].z;let z =(w - H.z[i].x)* H.z[i].y;if(max(abs(q.x),abs(q.y))< 0.97 && z > 0.004){return textureSampleCompareLevel(tSh,sCmp,q * vec2f(0.5,-0.5)+ 0.5,i,z + H.c[i].w * H.z[i].y);}}
return 1.0;
}
fn hgp(mu:f32,g:f32)-> f32{let d = 1.0 + g * g - 2.0 * g * mu;return 0.0795775 *(1.0 - g * g)/(d * sqrt(max(d,1e-6)));}
fn dens(p:vec3f)-> f32{
let h = max(p.y + p.z * O.d.y - O.a.z,0.0);var s = O.a.x * exp(-h * O.a.y);if(O.b.z > 0.0){let q = p - vec3f(F.wind.x,0.05,F.wind.y)*(F.time.x * 0.35);let r = q * vec3f(O.b.y,O.b.y * 1.8,O.b.y);let n = vnoise3(r)* 0.6 + vnoise3(r * 2.3 + 9.0)* 0.4;s *= clamp(1.0 + n * O.b.z * 2.2,0.0,4.0);}return s + O.b.x;
}
@fragment fn fsMarch(v:FS)-> @location(0)vec4f{
let px = vec2i(v.pos.xy)* 2;let uv =(vec2f(px)+ 0.5)* F.size.zw;let z = zAt(px);let q =(uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);let r0 = F.fwd.xyz + F.right.xyz *(q.x * F.right.w)+ F.up.xyz *(q.y * F.up.w);let k = length(r0);let R = r0 / k;let tm = min(z * k,O.a.w);let N = O.d.x;let e = ign(v.pos.xy,F.time.z);
let mu = dot(R,F.sun.xyz);let ph = hgp(mu,O.b.w)* 0.72 + hgp(mu,-0.15)* 0.28;var cs = 1.0;if(O.d.w > 0.5){cs = textureSampleLevel(tCShadow,sLin,R.xz * min(tm,40.0)/ 24000.0 + 0.5,0.0).r;}let Ls = F.sunE.xyz *(ph * O.c.w * cs);let La = F.amb.xyz * INV_PI * O.c.xyz;var S = vec3f(0.0);var T = 1.0;var t0 = 0.0;
for(var i = 0.0;i < N;i += 1.0){let t1 = tm * pow((i + 1.0)/ N,O.d.z);let t = mix(t0,t1,e);let dt = t1 - t0;t0 = t1;let p = R * t;let s = dens(p + F.cam.xyz);if(s < 1e-6){continue;}let a = 1.0 - exp(-s * dt);S +=(Ls * lit(p)+ La)*(a * T);T *= 1.0 - a;if(T < 0.01){break;}}
return vec4f(S,1.0 - T);
}
@fragment fn fsUp(v:FS)-> @location(0)vec4f{
let px = vec2i(v.pos.xy);let z = zAt(px);let n = vec2i(textureDimensions(tVol))- 1;let q =(vec2f(px)- 0.0)* 0.5;let b = vec2i(floor(q));let f = fract(q);var s = vec4f(0.0);var w = 0.0;
for(var y = 0;y < 2;y++){for(var x = 0;x < 2;x++){let i = clamp(b + vec2i(x,y),vec2i(0),n);let g = select(1.0 - f,f,vec2<bool>(x == 1,y == 1));let zi = zAt(i * 2);let k =(g.x * g.y + 0.01)/(1.0 + abs(min(zi,O.a.w)- min(z,O.a.w))/(z * 0.02 + 0.02));s += textureLoad(tVol,i,0)* k;w += k;}}
return s / max(w,1e-5);
}`,"../shaders/spray/draw.wgsl":`#include lib/common
#include lib/frame
#include sky/atmo_lut
#include sky/sample
#include lib/aerial
#include spray/state
var<uniform> P:SprayP;
#if SURF
#include surf/wave
fn shade(p:vec3f)-> vec3f{let W = p + F.cam.xyz;let k = cutNear(W.x,W.z,B.t.x);if(abs(W.z - k.zc)> B.s.y * 2.5){return vec3f(1.0);}let s = k.row - B.r.x + 1.0;return exp(-(B.a.xyz + B.c.xyz * 0.35 + vec3f(1.4)* smoothstep(0.0,6.0,s))* slab(k,W,F.sun.xyz,0.5))* 0.9 + 0.1;}
#else
fn shade(p:vec3f)-> vec3f{return vec3f(1.0);}
#endif
var tA:texture_2d<f32>;
var tB:texture_2d<f32>;
var tLin:texture_2d<f32>;
var tIrr:texture_cube<f32>;
var tCShadow:texture_2d<f32>;
var tFoamTex:texture_2d<f32>;
var tScene:texture_2d<f32>;
var tEnv:texture_cube<f32>;
var sRep:sampler;
struct VO{@builtin(position)pos:vec4f,@location(0)uv:vec2f,@location(1)p:vec3f,@location(2)k:vec4f,@location(3)L:vec3f,@location(4)S:vec3f}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{
var o:VO;let W = i32(P.g.x);let px = vec2i(i32(ii)% W,i32(ii)/ W);let a = textureLoad(tA,px,0);let b = textureLoad(tB,px,0);let c = vec2f(f32(vi & 1u),f32(vi >> 1u))* 2.0 - 1.0;o.uv = c;o.pos = vec4f(0.0,0.0,0.0,-1.0);
let dist = length(a.xyz);let kind = floor(b.w);let rd = fract(b.w);if(a.w <= 0.0 || dist < 0.35 || dot(a.xyz,F.fwd.xyz)< 0.05){return o;}
let h = hash32(vec2i(px)+ 77);let mx = select(select(select(1.4,3.6,kind < 2.5),2.1,kind < 1.5),1.55,kind < 0.5);let age = saturate(1.0 - a.w / mx);var size:f32;var alpha:f32;var len = 0.0;
if(kind < 0.5){size =(0.0022 + 0.016 * pow(h.x,5.0))* P.s.z * P.k.y;len = min(length(b.xyz)* P.k.x,0.30);alpha = 0.95 * mix(1.0,2.0 * size /(2.0 * size + len),0.75);}
else if(kind < 1.5){size =(0.07 + 0.30 * h.x * h.x)* P.s.z *(0.55 + 1.6 * age);alpha = 0.30 * P.k.w * smoothstep(0.0,0.08,age)*(1.0 - age)*(1.0 - age * 0.4);len = min(length(b.xyz)* 0.030,1.1)*(0.4 + 0.6 * h.y);}
else if(kind > 2.5){size =(0.09 + 0.34 * h.x * h.x)* P.s.z *(0.6 + 0.9 * age);alpha = 0.62 * smoothstep(0.0,0.05,age)*(1.0 - age * age);len = min(length(b.xyz)* 0.05,0.8)*(0.3 + 0.7 * h.y);}
else{size =(0.35 + 0.95 * h.x)* P.s.z *(0.5 + 1.9 * age);alpha = 0.060 * P.k.w * smoothstep(0.0,0.10,age)*(1.0 - age)*(1.0 - age)* smoothstep(3.0,26.0,dist);len = min(length(b.xyz)* 0.10,3.2)*(0.4 + 0.6 * h.y);}
let pix = F.up.w * 2.0 * F.size.w * dist;let s1 = max(size,pix * 0.62);alpha *= min(1.0,(size / s1)*(size / s1)* 1.6);alpha *= smoothstep(0.5,5.0,dist / max(size * 2.0,0.4));if(kind > 0.5){alpha *= smoothstep(P.k.z * select(1.0,0.5,kind > 2.5),P.k.z * 4.5,dist);}
let V = a.xyz / dist;var X = F.right.xyz;var Y = F.up.xyz;let vs = b.xyz - V * dot(b.xyz,V);let vl = length(vs);
if(vl > 0.4){Y = vs / vl;X = normalize(cross(Y,V));}else{let t = rd * TAU + age *(rd - 0.5)* 2.5;let u = X * cos(t)+ Y * sin(t);Y = Y * cos(t)- X * sin(t);X = u;}
let w = a.xyz + X *(c.x * s1)+ Y *(c.y *(s1 + len * 0.5));o.pos = F.viewProj * vec4f(w + F.cam.xyz,1.0);o.p = w;o.k = vec4f(kind,rd,alpha,size);
let cs = textureSampleLevel(tCShadow,sLin,(a.xz)/ 24000.0 + 0.5,0.0).r;let mu = dot(V,F.sun.xyz);let g = select(select(select(0.45,0.72,kind < 2.5),0.62,kind < 1.5),0.80,kind < 0.5);
let ph = phaseHG(mu,g)* 0.68 + phaseHG(mu,-0.25)* 0.12 + 0.0795775 * 0.62;o.S = F.sunE.xyz * shade(a.xyz)* cs * ph * 2.1;o.L = textureSampleLevel(tIrr,sLin,vec3f(0.0,1.0,0.0),0.0).rgb * INV_PI * 0.80 + textureSampleLevel(tIrr,sLin,normalize(vec3f(V.x,0.15,V.z)),0.0).rgb * INV_PI * 0.15;return o;
}
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
@fragment fn fs(v:VO)-> Out{
let r2 = dot(v.uv,v.uv);var tone = 1.0;var al = v.k.z;let kind = v.k.x;let dist = length(v.p);
if(kind < 0.5){al *= smoothstep(1.0,0.25,r2);}
else{
let q = v.uv * vec2f(0.105,0.075)+ vec2f(v.k.y * 7.13,v.k.y * 3.71);let n = textureSampleLevel(tFoamTex,sRep,q,0.0).r * 0.46 + textureSampleLevel(tFoamTex,sRep,q.yx * 2.3 + 0.31,0.0).b * 0.24 + textureSampleLevel(tFoamTex,sRep,q * 3.9 + 0.67,0.0).r * 0.30;
let e = 1.0 - sqrt(r2);if(kind > 2.5){
let n2 = textureSampleLevel(tFoamTex,sRep,q * 7.7 + 0.13,0.0).r;let s = e * 1.9 - n * 1.5 - n2 * 0.55;let g = v.uv * 5.5 + 16.0;let h = hash32(vec2i(floor(g))+ vec2i(i32(v.k.y * 8191.0),31));let pw = 5.5 * F.up.w * 2.0 * dist * F.size.w / v.k.w;let dr = 0.12 + 0.30 * h.z * h.z;let dd = length(fract(g)- 0.5 -(h.xy - 0.5)* 0.5);
let drop = smoothstep(dr + pw * 0.6,dr - pw * 0.6 - 0.04,dd)* step(fract(h.x * 7.3 + h.y * 3.1),saturate(0.80 + s * 1.2));al *= max(smoothstep(0.12,0.62,s),drop * smoothstep(-0.75,-0.05,s));tone =(0.74 + 0.55 * n)*(0.92 + 0.16 * dot(v.uv,vec2f(dot(F.right.xyz,F.sun.xyz),F.sun.y)));}else{al *= saturate((e * 1.25 - n * 0.98)* 2.6 + 0.08)* smoothstep(1.0,0.6,r2);}
}
let z = dot(v.p,F.fwd.xyz);let sd = textureLoad(tLin,vec2i(v.pos.xy),0).r;let soft = select(v.k.w * 0.7 + 0.02,0.01,kind < 0.5);al *= saturate((sd - z)/ soft);
#if SURF
if(kind > 0.5 && kind < 2.5){al *= mix(0.28,1.0,smoothstep(0.4,4.0,sd - z));}
#endif
if(al < 0.002){discard;}
let uv = v.pos.xy * F.size.zw;let ae = aerial(uv,dist,v.p / dist);var L =(v.S + v.L)*(P.s.w * tone);
if(kind < 0.5){
let r = sqrt(min(r2,0.98));let px = v.k.w /(F.up.w * 2.0 * dist)* F.size.y;let big = smoothstep(1.2,4.0,px);let V = v.p / dist;let sx = v.uv / max(r,1e-3);let de = 2.0 *(asin(r)- asin(r / 1.33));let side = F.right.xyz * sx.x + F.up.xyz * sx.y;let D = normalize(V * cos(de)- side * sin(de));
let su = clamp(uv - vec2f(sx.x,-sx.y)* vec2f(de * 0.42 / F.right.w,de * 0.42 / F.up.w),vec2f(0.004),vec2f(0.996));let bg = textureSampleLevel(tScene,sLin,su,mix(5.5,3.5,big)).rgb;let N = normalize(side * r - V * sqrt(1.0 - r * r));let R = reflect(V,N);let fr = 0.02 + 0.98 * pow5(1.0 - sqrt(1.0 - r * r));
let en = textureSampleLevel(tEnv,sLin,vec3f(R.x,max(R.y,0.03),R.z),4.0).rgb;let dl = length(D - F.sun.xyz);let h = normalize(F.sun.xyz - V);let sp = pow(saturate(dot(N,h)),420.0)* 9.0;L = mix(bg * 0.75 + v.S * 0.55 + v.L * 0.10,bg *(1.0 - fr)* mix(1.0,0.55,smoothstep(0.75,1.0,r))+ en * fr + F.sunE.xyz *(exp(-dl * dl / 0.012)* 1.3 + sp * 0.12),big)* P.s.w;
}var o:Out;o.c = vec4f((L * ae.t + ae.s)* al,al);o.m = vec4f(0.0,0.0,saturate(al * 3.0),0.0);return o;
}`,"../shaders/spray/state.wgsl":`struct SprayP{
g:vec4f,
m:vec4f,
w:vec4f,
r:vec4f,
s:vec4f,
l:vec4f,
k:vec4f
}`,"../shaders/surf/bore.wgsl":`var tBore:texture_2d<f32>;
struct Bore{z:f32,v:f32,e:f32,s:f32,h:f32,p:f32,l:f32,d:f32}
fn lobe(u:f32,n:i32,t:f32)-> f32{let i = floor(t);let f = t - i;let k = i32(i)& 1023;return mix(wob1(u,n,700 + k),wob1(u,n,701 + k),f * f *(3.0 - 2.0 * f));}
fn boreLen(b:vec4f)-> f32{return 1.9 * b.x + 0.08;}
fn boreLag(b:vec4f)-> f32{return 0.667 * boreLen(b)*(1.0 - smoothstep(0.0,0.9,b.y));}
fn boreAt(x:f32,t:f32)-> Bore{
let n = i32(textureDimensions(tBore).x);let W = B.s.z * B.t.y;let u = x / W;let q =(u + 0.5)* f32(n)- 0.5;let i = i32(floor(q));var f = q - floor(q);let i0 =((i % n)+ n)% n;let i1 =(i0 + 1)% n;let a0 = textureLoad(tBore,vec2i(i0,0),0);let a1 = textureLoad(tBore,vec2i(i1,0),0);let b0 = textureLoad(tBore,vec2i(i0,1),0);let b1 = textureLoad(tBore,vec2i(i1,1),0);
var o:Bore;var g = 1.0;if(max(a0.w,a1.w)> 0.0){g = 1.0 + 0.26 * lobe(u,83,t * 0.4)+ 0.13 * lobe(u,211,t * 0.7);}let z0 = a0.x - boreLag(b0)* g;let z1 = a1.x - boreLag(b1)* g;o.d =(z1 - z0)* f32(n)/ W;if(abs(a1.x - a0.x)> 0.8){f = step(0.5,f);o.d = 0.0;}
let a = mix(a0,a1,f);let b = mix(b0,b1,f);o.z = mix(z0,z1,f);o.v = a.y;o.e = a.z;o.s = a.w;o.h = b.x;o.p = b.y;o.l = boreLen(b)* g;return o;
}
fn boreTop(k:Bore,s:f32,base:f32,back:f32)-> vec2f{
if(s <= 0.0){let w = smoothstep(0.35,1.3,-s);return vec2f(mix(k.e,back,w),0.0);}let q = s / k.l;if(q >= 1.0){return vec2f(base,0.0);}let H = max(k.e - base,0.0);return vec2f(base + H *(1.0 - q * q),-2.0 * H * q / k.l);
}
fn boreOn(k:Bore,s:f32,cell:f32)-> f32{return smoothstep(0.0,0.5,k.s)* smoothstep(-1.5,-1.1,s)*(1.0 - smoothstep(k.l + 1.5 * cell,k.l + 2.5 * cell,s));}
fn boreFlow(k:Bore,s:f32,on:f32,V:vec2f,A:vec2f,r:f32)-> vec2f{
if(s >= k.l){return mix(V,A,on);}let u = mix(V,mix(vec2f(A.x,k.v -(k.v - A.y)* r),V,smoothstep(0.0,1.2,-s)),on);
return mix(u,vec2f(0.0,k.v *(1.0 + 0.30 * min(k.l,1.0)* smoothstep(0.0,0.7,s / k.l))),smoothstep(0.0,0.5,k.s)* smoothstep(0.05,0.40,k.p)* smoothstep(-2.2,-0.3,s));
}
fn boreWhite(k:Bore,s:f32,rise:f32,dep:f32)-> vec2f{
let b = min(s,0.0);let q = saturate(s / k.l)* 0.85;let g = smoothstep(0.0,0.15,k.p)* smoothstep(q - 0.10,q + 0.12,k.p)* smoothstep(0.0,0.5,k.s)* smoothstep(0.0,0.14,rise)* smoothstep(0.0,0.10,dep);
return g * vec2f(0.95 * smoothstep(-2.8,-1.8,b)+ 0.75 * exp(b / 0.6),min(1.7 * exp(b / 0.75),1.3));
}`,"../shaders/surf/ground.wgsl":`#define TRI 1
#define PAINT 1
#include solid/ground
var sLin:sampler;
#include surf/wave
fn matMix(p:vec3f,n:vec3f,s:vec4f)-> Mix{
let a = fbm2(p.xz * 0.11,3);let b = fbm2(p.xz * 0.61 + 31.0,3);let c = fbm2(p.xz * 0.018 + 7.0,3);let y = p.y;let rock = smoothstep(0.80,0.66,n.y + a * 0.06);let sea = smoothstep(-0.55,-1.0,y + a * 0.2);let dry = smoothstep(1.25,1.75,y + a * 0.25);let gr = smoothstep(4.2,6.2,y + c * 4.0 + b * 0.8)*(1.0 - rock);let peb = smoothstep(0.30,0.52,b * 0.8 + a * 0.8)* smoothstep(1.0,1.7,y)*(1.0 - gr)* 0.85;
let k =(1.0 - rock)*(1.0 - gr);var m:Mix;m.a = vec4f(k *(1.0 - sea)*(1.0 - dry),k *(dry *(1.0 - peb)+ sea),k * peb * dry,rock);m.b = vec4f(gr,0.0,0.0,0.0);m.t = mix(vec3f(1.0 + 0.10 * a + 0.12 * c),vec3f(0.60,0.74,0.40)*(1.0 + 0.3 * a),gr);m.t = mix(m.t,vec3f(1.10,1.12,1.14)*(1.0 + 0.10 * a + 0.10 * b),sea);return m;
}
fn rutAmp(p:vec2f)-> f32{return 0.034 * smoothstep(-0.55,0.35,gnoise(p * vec2f(0.045,0.07)+ 3.0)+ 0.25);}
fn rut(p:vec2f)-> f32{
let w = 1.30 * gnoise(p * vec2f(0.13,0.21))+ 0.34 * gnoise(p * vec2f(0.45,0.80)+ 4.0)+ 0.07 * gnoise(p * vec2f(1.7,2.3)+ 9.0);let a =(p.y + w)* 13.4;let j = 0.5 + 0.5 * gnoise(p * vec2f(0.31,0.9)+ 21.0);return exp(1.5 *(cos(a)- 1.0))*(0.65 + 0.35 * j)+ 0.22 * exp(1.2 *(cos(a * 1.93 + 5.0 * j)- 1.0))+ 0.10 * gnoise(p * 5.0);
}
fn seaK(y:f32)-> f32{return smoothstep(-0.75,-1.05,y);}
fn lift(p:vec3f,sp:f32)-> f32{let k = seaK(p.y)* smoothstep(0.22,0.07,sp);if(k <= 0.0){return 0.0;}return rut(p.xz)* rutAmp(p.xz)* k *(1.0 - 0.8 * reefAt(p.xz));}
struct Paint{c:vec3f,n:vec3f,m:f32}
fn paint(W:vec3f,nb:vec3f,n:vec3f,c:vec3f,s:vec4f,dist:f32,fp:f32)-> Paint{
var o:Paint;o.c = c;o.n = n;o.m = 0.0;let sk = seaK(W.y);if(sk <= 0.0){return o;}let k = reefAt(W.xz)* sk;let ru = sk *(1.0 - k)* smoothstep(0.30,0.06,fp);
if(ru > 0.002){let h = 0.012;let r0 = rut(W.xz);let am = rutAmp(W.xz);let g = vec2f(rut(W.xz + vec2f(h,0.0))- r0,rut(W.xz + vec2f(0.0,h))- r0)*(am / h * ru);o.n = normalize(o.n + vec3f(-g.x,0.0,-g.y));o.c *= mix(1.0,0.80 + 0.30 * r0,ru * am * 29.0);}
if(k > 0.0){let h = 0.10;let q = W.xz * 1.7;let g = vec2f(gnoise(q + vec2f(h,0.0))- gnoise(q - vec2f(h,0.0)),gnoise(q + vec2f(0.0,h))- gnoise(q - vec2f(0.0,h)))/(2.0 * h)* smoothstep(1.2,0.3,fp * 1.7);let q2 = W.xz * 9.0;let g2 = vec2f(gnoise(q2 + vec2f(h,0.0))- gnoise(q2 - vec2f(h,0.0)),gnoise(q2 + vec2f(0.0,h))- gnoise(q2 - vec2f(0.0,h)))/(2.0 * h)* smoothstep(0.12,0.03,fp);o.c = mix(o.c,coral(W.xz)*(0.85 + 0.5 * gnoise(q2)* smoothstep(0.12,0.03,fp)),k);o.n = normalize(mix(o.n,normalize(nb + vec3f(-g.x,0.0,-g.y)* 0.8 + vec3f(-g2.x,0.0,-g2.y)* 0.45),k));}
return o;
}`,"../shaders/surf/spray_sim.wgsl":`#include lib/common
#include lib/fullscreen
#include spray/state
#include surf/wave
#include surf/swashmap
var sLin:sampler;
var<uniform> P:SprayP;
var tA:texture_2d<f32>;
var tB:texture_2d<f32>;
struct Out{@location(0)a:vec4f,@location(1)b:vec4f}
struct Spot{p:vec3f,v:vec3f}
fn spotAt(x:f32,tau:f32,j:i32)-> Spot{let r = i32(rowOf(tau)+ 0.5);let zc = zcAt(tau);let amp = ampOf(zc);let a = textureLoad(tWave,vec2i(j,r),0);let v = textureLoad(tWave,vec2i(j,r + i32(B.r.y)),0);var o:Spot;o.p = vec3f(x,a.y * B.s.x * amp,zc + a.x * B.s.y);o.v = vec3f(0.0,v.y * amp,v.x)*(B.s.x / B.s.w);return o;}
@fragment fn fs(v:FS)-> Out{
let px = vec2i(v.pos.xy);var o:Out;o.a = textureLoad(tA,px,0);o.b = textureLoad(tB,px,0);let dt = P.g.z;let fr = i32(P.g.w);let cam = vec3f(P.l.z,-P.w.z,P.l.w);
if(P.w.w > 0.5){o.a = vec4f(0.0,0.0,0.0,-1.0);o.b = vec4f(0.0);return o;}if(dt <= 0.0){o.a = vec4f(o.a.xyz - P.m.xyz,o.a.w);return o;}
let h1 = hash33(vec3i(px,fr));let h2 = hash33(vec3i(px.yx + 911,fr * 3 + 1));let h3 = hash33(vec3i(px + 377,fr * 7 + 5));
if(o.a.w > 0.0){
let kind = floor(o.b.w);let rd = fract(o.b.w);var vel = o.b.xyz;let wind = vec3f(P.w.x,0.0,P.w.y);let k = select(select(select(0.7,3.2,kind < 2.5),1.5,kind < 1.5),0.22 + rd * 0.4,kind < 0.5);let gv = select(select(select(-9.0,-0.5,kind < 2.5),-4.2,kind < 1.5),-9.81,kind < 0.5);let tb =(h1 - 0.5)* vec3f(1.0,0.7,1.0)* select(1.6,0.3,kind < 0.5)* sqrt(dt)* 3.0;
vel +=(wind * select(1.0,0.7,kind < 0.5)- vel)* vec3f(1.0,0.75,1.0)*(1.0 - exp(-k * dt))+ vec3f(0.0,gv * dt,0.0)+ tb;o.a = vec4f(o.a.xyz + vel * dt - P.m.xyz,o.a.w - dt);o.b = vec4f(vel,o.b.w);let W = o.a.xyz + cam;if((kind < 0.5 || kind > 2.5)&& W.y < 0.05){o.a.w = -1.0;}return o;
}
o.a = vec4f(0.0,0.0,0.0,-1.0);o.b = vec4f(0.0);if(h3.z > P.m.w * 0.35){return o;}
let kb = smoothstep(-45.0,-14.0,cam.z)* 0.42 * step(0.0,B.m.z);
if(h1.x < kb){
let x = cam.x +(h2.x - 0.5)* abs(h2.x - 0.5)* 150.0;let z = B.m.x + B.m.y * h2.y;let sw = textureSampleLevel(tSw,sWX,swUV(vec2f(x,z)),0.0);if(sw.y < 0.85 || sw.w < 0.10 || h2.z > 0.25 + sw.y * 0.6){return o;}let g = min(sw.w,0.6)/ 0.6;let r = h3.x;let big = hash32(vec2i(px)+ 77).x;let kind = select(1.0,0.0,r > 0.22 || big > 0.5);
let vel = vec3f((h3.y - 0.5)* 2.2,(0.5 + 2.6 * h1.y * h1.y)* sqrt(g),(0.6 + 2.6 * h1.z)* g);o.a = vec4f(vec3f(x,bedY(z)+ sw.w * 1.05,z)- cam,0.35 + 0.55 * h3.y);o.b = vec4f(vel,kind + min(h3.y * 0.98 + 0.01,0.99));return o;
}
let t = B.t.x;let sel =(h1.x - kb)/(1.0 - kb);var s:f32;var st = 0.0;if(sel < 0.40){s = mix(-0.04,1.5,h1.y * h1.y);}else if(sel < 0.66){s = mix(-1.35,0.0,sqrt(h1.y));st = 1.0;}else{s = 0.25 + 9.0 * h1.y * h1.y;st = 2.0;}
let tau = B.q.x + s;let i = baseWave(cam.x +(h2.y - 0.5)* P.r.y * 0.5,t);var x = B.s.z *(t - i * B.t.y - s * B.s.w);x += B.s.z * B.s.w * wob(x);x +=(h2.x - 0.5)* 0.9;let dx = abs(x - cam.x);if(dx > P.r.y){return o;}
let tip = i32(B.e.w);var j = tip;if(st > 1.5){j = tip - 2 - i32(h2.z * 34.0);}else if(st > 0.5){j = tip - i32(h2.z * h2.z * 26.0);}let q = spotAt(x,tauOf(x,i,t),j);let zc = q.p.z;let wd = normalize(P.w.xy + vec2f(1e-4,0.0));var pos = q.p;var vel = q.v;var kind = 0.0;var life = 1.0;let r = h3.x;let cl = 0.55 + 0.45 * vnoise(vec2f(x * 0.8,t * 2.1));
if(st < 0.5){
let g = exp(-s * 1.1)* cl;let u = P.s.x *(0.25 + 1.0 * pow(h2.y,1.7))* g;let a =(h2.z - 0.42)* 2.3;vel = vec3f((h3.y - 0.5)* u * 0.9,u * cos(a)+ 0.6,4.6 * g + u * sin(a));pos += vec3f(0.0,0.15 + r * 0.25,0.25 * h3.y);kind = select(select(select(2.0,1.0,r > 0.03),3.0,r > 0.16),0.0,r > 0.44);life = 1.5;
}else if(st < 1.5){
vel = q.v * mix(0.75,1.02,h3.y)+(h1 - 0.5)* vec3f(1.6,1.4,1.6)+ vec3f(wd.x,0.0,wd.y)* length(P.w.xy)* 0.30 * h2.x + vec3f(0.0,0.8 * h2.y,0.0);pos +=(h2 - 0.5)* 0.10;kind = select(select(2.0,1.0,r > 0.03),0.0,r > 0.15);life = 1.2;if(h1.z > 0.30 + 0.9 * cl * smoothstep(-1.35,-0.4,s)){return o;}
}else{
let g = exp(-(s - 0.25)* 0.28);vel = vec3f((h3.y - 0.5)* 1.8,(0.8 + 3.4 * h2.y * h2.y)* g,3.4 * g + 1.2 * h2.x)+ vec3f(wd.x,0.0,wd.y)* 0.8;pos += vec3f(0.0,0.25 + 0.35 * r,0.0);kind = select(select(select(2.0,1.0,r > 0.05),3.0,r > 0.22),0.0,r > 0.66);life = 1.5;if(h1.z > g * cl * 1.2){return o;}
}
o.a = vec4f(pos - cam,life *(0.45 + 0.8 * h2.x)* select(select(1.0,1.7,kind > 1.5),0.62,kind > 2.5));o.b = vec4f(vel,kind + min(h3.y * 0.98 + 0.01,0.99));return o;
}`,"../shaders/surf/surface.wgsl":`#include lib/frame
#include sky/atmo_lut
#include lib/aerial
#include ocean/field
#include water/optics
#include ocean/wavefs
#include water/foamlook
#include solid/shadow
#include surf/wave
#include surf/white
#include water/causmap
var tEnv:texture_cube<f32>;
var tIrr:texture_cube<f32>;
var tCShadow:texture_2d<f32>;
var tScene:texture_2d<f32>;
var tLin:texture_2d<f32>;
struct VO{
@builtin(position)pos:vec4f,
@location(0)w:vec3f,
@location(1)n:vec3f,
@location(2)q:vec4f,
@location(3)k:vec4f,
@location(4)pc:vec3f,
@location(5)z:vec4f
}
struct Node{p:vec4f,d:vec2f}
fn labOf(p:vec4f,zc:f32,zl:f32,zh:f32)-> vec2f{let d = p.x * B.s.y;let sm = select(d / min(zl - zc,-1.0),d / max(zh - zc,1.0),d > 0.0);let far = max(smoothstep(2.2,6.0,abs(p.x)),max(smoothstep(0.55,0.97,sm),smoothstep(B.h.x - 13.0,B.h.x - 2.0,zc + d)));return vec2f(mix(p.z,p.x,far),far);}
fn nodeAt(c:Cub,j:i32)-> Node{
let a = textureLoad(tWave,vec2i(j,c.i.x),0);let b = textureLoad(tWave,vec2i(j,c.i.y),0);let e = textureLoad(tWave,vec2i(j,c.i.z),0);let f = textureLoad(tWave,vec2i(j,c.i.w),0);
var o:Node;o.p = a * c.w.x + b * c.w.y + e * c.w.z + f * c.w.w;o.d = a.xy * c.d.x + b.xy * c.d.y + e.xy * c.d.z + f.xy * c.d.w;return o;
}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{
let ns = i32(B.g.w);let si = i32(ii)% ns;let wk = i32(ii)/ ns;let side = f32(vi & 1u);let j = i32(vi >> 1u);let M = i32(B.e.z);let tip = i32(B.e.w);let t = B.t.x;
let xs = F.cam.x + B.g.x * sinh(B.g.y + f32(si)* B.g.z);let x = F.cam.x + B.g.x * sinh(B.g.y +(f32(si)+ side)* B.g.z);let i = baseWave(xs,t)+ f32(wk)- 1.0;let sp = max(abs(B.g.x * cosh(B.g.y + f32(si)* B.g.z)* B.g.z),0.02);
let tau = tauOf(x,i,t);let rf = refOf(tau);let zc = zOf(rf.x);let amp = ampOf(zc);let c = cubic(rowOf(tau));let a = nodeAt(c,max(j - 1,0));let b = nodeAt(c,min(j + 1,M - 1));let n = nodeAt(c,j);let T = B.t.y / B.s.w;
let s = tau - B.q.x;let outer = j <= tip;let tp = nodeAt(c,tip).p;let shut = smoothstep(0.1,0.6,s);let u = mix(n.p.x,select(max(n.p.x,tp.x),min(n.p.x,tp.x),outer),shut);let X = tp.x - u;
let zp = zcAt(tau + T);let zn = zcAt(tau - T);let zh = min(0.5 *(zc + zp),B.h.x);let zl = max(0.5 *(zc + zn),B.c.w);let L = B.s.x;let z0 = zc + u * B.s.y;let z = clamp(z0,zl,zh);let cl = select(0.0,1.0,abs(z - z0)> 1e-4);
var y = n.p.y * L * amp * smoothstep(zl,zl + 6.0,z)*(1.0 - cl);if(cl > 0.5 && z0 > z && zh > B.h.x - 0.01){y = secAt(z - zc,rowOf(tau),amp).top;}let e = 0.6;let tx =(tauOf(x + e,i,t)- tauOf(x - e,i,t))/(2.0 * e);let dr = select(B.r.w,B.r.z,tau <= B.q.x);let mv = select(0.0,1.0,tau > 0.0 && rowOf(tau)< B.r.y - 1.0);
let dj = vec3f(0.0,(b.p.y - a.p.y)* L * amp,max(abs(b.p.x - a.p.x),1e-5)* sign(b.p.x - a.p.x + 1e-7)* B.s.y);let dx = vec3f(1.0,n.d.y / dr * mv * L * amp * tx,(rf.y + n.d.x / dr * mv)* B.s.y * tx);
var N = normalize(cross(dj,dx));if(cl > 0.5 || !(dot(N,N)> 0.5)){N = vec3f(0.0,1.0,0.0);}
let jn = shut *(1.0 - smoothstep(0.05,0.25,abs(X)))*(1.0 - cl);
if(jn > 0.0){let r = rowOf(tau);let dz = z - zc;let h = 0.2;let g =(secAt(dz + h,r,amp).top - secAt(dz - h,r,amp).top)/(2.0 * h);y = mix(y,secAt(dz,r,amp).top * smoothstep(zl,zl + 6.0,z),jn);N = normalize(mix(N,normalize(vec3f(g * rf.y * B.s.y * tx,1.0,-g)),jn));}
let lf = labOf(n.p,zc,zl,zh);let lab = lf.x;let zlab = select(zc + lab * B.s.y,z,cl > 0.5);let str = clamp(length(dj)/ max(abs(b.p.z - a.p.z)* B.s.y,1e-3),0.3,6.0);
let flute = smoothstep(-2.4,-0.4,s)*(1.0 - smoothstep(18.0,select(84.0,40.0,outer),abs(f32(j - tip))))*(1.0 - cl);
let dF = length(vec2f(x - F.cam.x,z - F.cam.z));let hz = mix(1.0,B.h.z,smoothstep(B.c.w,B.c.w + 30.0,z))*(1.0 - 0.8 * flute)* smoothstep(B.h.x,B.h.x - 4.0,z)* select(1.0,mix(0.10,1.0,smoothstep(0.2,7.0,dF)),B.m.w > 0.0);let d = waveDisp(vec2f(x,zlab),max(sp,0.12)* 1.2,5)* hz / max(str,1.0);
let T1 = normalize(vec3f(1.0,0.0,0.0)- N * N.x);let T2 = cross(T1,N);var p = vec3f(x,y,z)+(N * d.y + T1 * d.x + T2 *(d.z *(1.0 - cl)))*(1.0 - jn);
var wh = 0.0;
if(outer){wh = smoothstep(-0.10,0.22,s)*(1.0 - smoothstep(mix(0.42,1.0,smoothstep(0.0,1.6,s)),mix(1.0,1.9,smoothstep(0.0,1.6,s)),X));}else{wh = smoothstep(-0.02,0.15,s)*(1.0 - smoothstep(0.06,mix(0.55,0.32,smoothstep(0.0,2.0,s)),-X));}wh *= 1.0 - cl;
let lip = smoothstep(-0.95,-0.25,s)*(1.0 - smoothstep(0.02,0.20,abs(X)))* smoothstep(0.08,0.0,length(n.p.xy - tp.xy)- 0.10)*(1.0 - step(0.0,s))* select(0.45,1.0,outer);
if(wh > 0.004){
let am = B.h.y * wh * amp *(smoothstep(-0.05,0.55,s)* mix(1.0,0.42,smoothstep(2.0,9.0,s)))*(1.0 - smoothstep(60.0,220.0,dF)* 0.4)* smoothstep(B.h.x,B.h.x - 1.6,z);let sl = X * B.s.y;let q = puffQ(x,sl,t);let h = puff(q);let h1 = 0.12;let hx = puff(puffQ(x + h1,sl,t));let hs = puff(puffQ(x,sl - h1,t));let D = normalize(N + vec3f(0.0,0.35,0.25));
p += D *((h - 0.25)* am);let k = am * clamp(0.5 / max(sp,0.05),0.25,1.0);N = normalize(N -(T1 *((hx - h)/ h1)+ T2 *((hs - h)/ h1))* k);
}
if(lip > 0.01){let r = vnoise(vec2f(x * 2.3,t * 0.7))* 0.6 + vnoise(vec2f(x * 7.1,t * 1.7))* 0.4;p += vec3f(0.0,-0.35,0.9)*(r * 0.16 * lip);}
let v2 = textureLoad(tWave,vec2i(j,c.i.y + i32(B.r.y)),0);
let lg =(labOf(b.p,zc,zl,zh).x - labOf(a.p,zc,zl,zh).x)/ max(abs(b.p.x - a.p.x),1e-4)* sign(b.p.x - a.p.x + 1e-7);let wz = clamp(rf.y * B.s.y / B.s.w *(1.0 - 1.0 / max(lg,0.25)),-8.0,8.0);let vel = vec3f(0.0,v2.y * amp *(L / B.s.w),mix(v2.x *(L / B.s.w),wz,smoothstep(0.0,0.12,lf.y)))*(1.0 - cl);let ms = mix(zlab,z,select(0.0,smoothstep(0.0,0.5,s),outer));
var o:VO;o.w = p - F.cam.xyz;o.pos = F.viewProj * vec4f(p,1.0);o.n = N;o.q = vec4f(x,zlab,n.p.w * L,mix(v2.z,1.0,cl));o.k = vec4f(wh,tau,str,lip);let pp = F.prevViewProjN * vec4f(p - vel * F.time.y,1.0);o.pc = vec3f(pp.xy,max(pp.w,1e-3));o.z = vec4f(zc,select(1.0,0.0,outer),ms,flute);return o;
}
fn lin(q:vec2f)-> f32{return textureLoad(tLin,vec2i(clamp(q,vec2f(0.0),vec2f(0.99999))* F.size.xy),0).r;}
struct Light{sun:vec3f,amb:vec3f}
fn bedLight(k:Cut,q:vec3f,l:Light,e:f32)-> vec3f{
let c = secOf(k,q);let up = select(c.top - q.y,c.low - q.y + c.top - c.und,hollow(c));let m = B.a.xyz + B.c.xyz * 0.3;
let dc = max(up,0.02);let lo = max(log2(max(length(q - F.cam.xyz)* F.up.w * 2.0 * F.size.w,0.001)/ B.k.y * 512.0),0.0);let ca = mix(1.0,causAt(q.xz + B.l.xz / B.l.y * dc,dc,lo + 0.5,B.k.y),B.l.w * exp(-dc * 0.05));let rf = reefAt(q.xz);let rp = 1.0 +(1.0 - rf)* 0.16 * sin(q.z * 21.0 + 3.0 * gnoise(q.xz * 0.9)+ 1.5 * gnoise(q.xz * 2.7))* smoothstep(3.0,1.0,lo)+ 0.14 * gnoise(q.xz * 0.7);
return mix(vec3f(0.44,0.39,0.31),coral(q.xz),rf)*(INV_PI * rp)*(l.sun *(F.sun.y * 0.95 * ca)* exp(-m * slab(k,q,B.l.xyz,e))+ l.amb * PI * 0.9 * exp(-m *(max(up,0.02)* 1.25)));
}
fn deepLight(k:Cut,q:vec3f,D:vec3f,l:Light,Sc:vec3f,e:f32)-> vec3f{let len =(q.y - bedY(q.z))/ max(-D.y,0.12);let g = q + D * len;let a = exp(-(B.a.xyz + B.c.xyz * 0.35)* len);return bedLight(k,vec3f(g.x,bedY(g.z)+ 0.02,g.z),l,e)* a + Sc * 0.5 *(vec3f(1.0)- a);}
struct Way{L:vec3f,T:vec3f,S:vec3f,hit:f32,len:f32,q:vec3f}
fn through(k:Cut,P:vec3f,T:vec3f,l:Light,air:f32)-> Way{
let bs = B.c.xyz + vec3f(0.55,0.62,0.62)* air;let c = B.a.xyz + bs * 0.35;let S2 = B.l.xyz;let mu = dot(T,S2);let ph = phaseW(mu)+ hg(mu,0.90)* 1.6;let Ed = l.sun *(F.sun.y * 0.95)+ l.amb * PI * 0.93;let sh = S2.z / max(S2.y,0.2);
var o:Way;o.L = vec3f(0.0);o.T = vec3f(1.0);o.S = vec3f(0.0);o.hit = 0.0;o.len = 0.0;o.q = P;var s0 = 0.0;var ds = 0.10;
for(var i = 0;i < 14;i++){
let s1 = s0 + ds;let q = P + T * s1;let e = secOf(k,q);let by = bedY(q.z);let inside = q.y < e.low ||(hollow(e)&& q.y > e.und && q.y < e.top);var st = ds;var end = 0.0;
if(q.y < by){let yp = P.y + T.y * s0 - by;st = ds * saturate(yp / max(yp -(q.y - by),1e-4));end = 1.0;}
else if(!inside && s1 > 0.16){let q0 = P + T * s0;let e0 = secOf(k,q0);let g0 = max(e0.top - q0.y,0.01);let g1 = max(q.y - e.top,0.0);st = select(ds * 0.5,ds * saturate(g0 / max(g0 + g1,1e-3)),q.y > e.top);end = select(2.0,3.0,hollow(e)&& q.y < e.und);}
let m = P + T *(s0 + st * 0.5);let cav = hollow(e)&& m.y < e.low;let h0 = max(select(e.top - m.y,(e.top - e.und)+(e.low - m.y),cav),0.0);
let e1 = secOf(k,m + vec3f(0.0,0.0,sh * h0 * 0.6));let h1 = max(e1.top - m.y,0.0);let lw = mix(h0,min(h0,h1),0.7)/ max(S2.y,0.3);
let Ls = l.sun * 0.95 * exp(-c * lw);let dep = max(max(e.top,e.low)- by,0.2);let Lb = Ed * exp(-c *(dep * 1.15))* 0.115;let La = l.amb * exp(-c *(h0 * 1.2))* 0.5;let src = bs *(Ls * ph +(La + Lb)* 0.55);let a = exp(-c * st);
o.S = src / c;o.L += o.T * o.S *(vec3f(1.0)- a);o.T *= a;o.len = s0 + st;o.q = P + T * o.len;if(end > 0.5){o.hit = end;break;}s0 = s1;ds *= 1.42;if(o.T.y < 0.02){break;}
}
return o;
}
fn blocked(k:Cut,P:vec3f,R:vec3f,gr:f32)-> f32{
var s = 0.35;var b = 0.0;
for(var i = 0;i < 12;i++){let q = P + R * s;let e = secOf(k,q);let w = 0.05 + s * 0.05;let d = max(e.low - q.y,min(e.top - q.y,q.y - e.und)* select(0.0,1.0,hollow(e)));b = max(b,smoothstep(-w,w,d));if(b > 0.99 || q.y > B.s.x * 0.9){break;}s *= gr;}return b;
}
struct Sky{L:vec3f,F:f32,area:f32}
fn skyLocal(V:vec3f,T1:vec3f,N:vec3f,T2:vec3f,f:Facets,wall:vec3f,blk:f32)-> Sky{
let Vl = vec3f(dot(V,T1),max(dot(V,N),0.02),dot(V,T2));let hl = max(length(Vl.xz),1e-4);let e1 = Vl.xz / hl;let e2 = vec2f(-e1.y,e1.x);let v11 = max(e1.x * e1.x * f.v.x + 2.0 * e1.x * e1.y * f.v.z + e1.y * e1.y * f.v.y,1e-7);let v22 = max(e2.x * e2.x * f.v.x + 2.0 * e2.x * e2.y * f.v.z + e2.y * e2.y * f.v.y,1e-7);let v12 = e1.x * e2.x * f.v.x +(e1.x * e2.y + e1.y * e2.x)* f.v.z + e1.y * e2.y * f.v.y;
let s1 = sqrt(v11);let rg = v12 / v11;let s2 = sqrt(max(v22 - v12 * rg,1e-7));var X = array<f32,3>(-1.7320508,0.0,1.7320508);var Wt = array<f32,3>(0.1666667,0.6666667,0.1666667);let lod = max(log2(B.k.x * 0.6366 *(s1 * 1.9 + 0.0016)),0.0);var L = vec3f(0.0);var fs = 0.0;var w = 0.0;
for(var i = 0;i < 3;i++){let d1 = X[i] * s1;for(var j = 0;j < 2;j++){
let d2 = d1 * rg +(f32(j)* 2.0 - 1.0)* s2;let s = f.m + e1 * d1 + e2 * d2;let vn = Vl.y - dot(Vl.xz,s);if(vn <= 0.0){continue;}let il = inverseSqrt(1.0 + dot(s,s));let nl = vec3f(-s.x,1.0,-s.y)* il;let n = T1 * nl.x + N * nl.y + T2 * nl.z;let c = vn * il;let Fr = fresnelW(c);let R = 2.0 * c * n - V;let ww = Wt[i] * vn;
let dn = smoothstep(0.03 + s1,-0.03 - s1,R.y);let up = normalize(vec3f(R.x,max(abs(R.y),0.012),R.z));let env = textureSampleLevel(tEnv,sLin,up,lod).rgb;let F2 = fresnelW(clamp(abs(R.y)+ s1 * 0.8,0.02,1.0));let sky = mix(env,env * F2 + wall *(1.0 - F2),dn);L += mix(sky,wall,blk)*(Fr * ww);fs += Fr * ww;w += ww;
}}
var o:Sky;let iw = 1.0 / max(w,1e-5);o.L = L * iw;o.F = fs * iw;o.area = max(w * 0.5,1e-4);return o;
}
fn fluteAt(q:vec2f,fp:f32)-> vec2f{
var s = 0.0;var v = 0.0;var A = array<f32,4>(0.036,0.0155,0.0058,0.0019);var K = array<f32,4>(0.85,2.5,7.1,19.0);
for(var i = 0;i < 4;i++){let k = K[i];let p = vec2f(q.x * k,q.y *(0.09 + 0.045 * k)+ f32(i)* 7.7);let h = 0.12;let g =(gnoise(p + vec2f(h,0.0))- gnoise(p - vec2f(h,0.0)))* k * A[i] /(2.0 * h);let u = smoothstep(0.9,0.25,fp * k);s += g * u;v += sq(k * A[i] * 0.9)*(1.0 - u * u);}return vec2f(s,v);
}
fn fromUnder(V:vec3f,W:vec3f,N:vec3f,va:f32,k:Cut,l:Light,Sc:vec3f,la:Lace,wh:f32,e:f32)-> vec3f{
var n = -N;let b = dot(n,V);if(b < 0.02){n = normalize(n + V *(0.02 - b));}let c = dot(n,V);let Fr = fresnelUp(c);let R = reflect(-V,n);let dn = normalize(vec3f(R.x,min(R.y,-0.06),R.z));let Lr = deepLight(k,W - N * 0.03,dn,l,Sc,e);var Lt = vec3f(0.0);
if(Fr < 0.999){let T = refract(-V,n,N_W);let el = max(log2(B.k.x * 0.6366 *(sqrt(va)* 1.2 + 0.0016)),0.0);let dl = length(T - F.sun.xyz);let s2 = 0.00006 + va * 0.35;Lt =(textureSampleLevel(tEnv,sLin,vec3f(T.x,max(T.y,0.015),T.z),el).rgb + l.sun * min(exp(-0.5 * dl * dl / s2)/(TAU * s2),900.0))* 1.5;}
let L = Lt *(1.0 - Fr)+ Lr * Fr;let Lf = vec3f(0.72,0.80,0.82)* INV_PI *(l.sun * mix(0.42,0.20,la.thick)+ l.amb * PI * 0.45)* mix(0.7,1.15,la.tone);return mix(L,Lf,saturate(la.cov * mix(0.55,0.95,la.thick)+ wh * 0.3));
}
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
@fragment fn fs(v:VO)-> Out{
let W = v.w + F.cam.xyz;let dist = length(v.w);let V = -v.w / dist;let S = F.sun.xyz;let e = ign(v.pos.xy,F.time.z);let uv0 = v.pos.xy * F.size.zw;let tau = v.k.y;let s = tau - B.q.x;let amp = ampOf(v.z.x);let wh = v.k.x;let str = max(v.k.z,1.0);let k = cutOf(W.x,tau,v.z.x,amp);
let gN = cross(dpdx(v.w),dpdy(v.w));let un = B.v.x < 0.35 && dot(gN,v.n)* dot(gN,V)< 0.0;var N0 = normalize(v.n);let bn = dot(N0,V);if(bn < 0.03 && !un){N0 = normalize(N0 + V *(0.03 - bn));}let T1 = normalize(vec3f(1.0,0.0,0.0)- N0 * N0.x);let T2 = cross(T1,N0);let q = v.q.xy;let dx = dpdx(q);let dy = dpdy(q);let fp = max(length(dx),length(dy));
let gp = q - F.wind.xy * F.time.x * F.wind.z * 0.3;let gust = clamp(1.0 + 0.65 * fbm2(gp / 38.0,3),0.45,1.6);let w = waveAt(q,dx,dy,gust);let rk = B.h.z *(1.0 - 0.45 * v.z.w);let fl = fluteAt(q,fp)* vec2f(v.z.w,v.z.w * v.z.w);
var f:Facets;f.m = vec2f(w.s.x * rk + fl.x,w.s.y * rk / str);f.v = w.v * vec3f(1.0,1.0 /(str * str),1.0 / str)*(rk * rk)+ vec3f(0.0007 + fl.y,0.0007,0.0);
let Vl = vec3f(dot(V,T1),dot(V,N0),dot(V,T2));let hv = Vl.xz / max(length(Vl.xz),1e-4);let lim = max(Vl.y,0.02)/ max(length(Vl.xz),1e-4)* 0.96 + 0.01;let al = dot(f.m,hv);if(al > lim && !un){f.m -= hv *(al - lim);}let N = normalize(T1 * -f.m.x + N0 - T2 * f.m.y);
let cs = textureSampleLevel(tCShadow,sLin,v.w.xz / 24000.0 + 0.5,0.0).r;var l:Light;l.sun = F.sunE.xyz * cs;l.amb = textureSampleLevel(tIrr,sLin,vec3f(0.0,1.0,0.0),0.0).rgb * INV_PI;
let qi = vec2f(W.x,(W.z - v.z.x)* 0.8 - W.y * 1.1 - F.time.x * 5.0);let ix = dpdx(qi);let iy = dpdy(qi);let inn = v.z.y > 0.5 && W.z - v.z.x < B.k.z + 0.4 + 2.4 * e;let qf = select(q,qi,inn);let fx = select(dx,ix,inn);let fy = select(dy,iy,inn);
let pt = pattern(qf,fx,fy,1.35);let rz = ragged(pt).x * 1.3;let near = abs(W.z - k.zc)< B.s.y * 2.6;let age = ageAt(tau,v.z.z + rz);let zq = v.z.z + fbm2(q / 6.5,3)* 5.0;let brk = smoothstep(B.k.w - 2.5,B.k.w + 1.5,zq);let old = smoothstep(B.k.w - 62.0,B.k.w - 8.0,v.z.z + fbm2(q / 15.0,2)* 16.0)*(1.0 - brk);
if(dist < B.m.w){discard;}
let pw = max(0.62 + 0.55 * fbm2(q / 7.5 + 3.0,3)+ 0.35 * fbm2(q / 26.0,2),0.05);
if(un){
var fu:Foam;fu.a =(wh * 2.3 + brk *(1.3 * exp(-age / 0.8)+ 0.9 * exp(-age / 2.8)))* B.h.w;fu.r =(brk * foamOf(age)+ old * 0.30)* pw * B.h.w;fu.air = 0.0;fu.age = 0.0;let lu = lace(pt,fu,0.0);let Sc = B.c.xyz /(B.a.xyz + B.c.xyz * 0.35)*(l.sun * 0.03 + l.amb * 0.3);
var ou:Out;ou.c = vec4f(min(fromUnder(V,W,N,max(f.v.x,f.v.y),k,l,Sc,lu,wh,e),vec3f(15000.0)),1.0);let mu = v.pc.xy / v.pc.z * vec2f(0.5,-0.5)+ 0.5;ou.m = vec4f(uv0 - F.jitter.xy - mu,0.5,3.0);return ou;
}
let air = brk * 0.20 * exp(-age / 2.6)+ wh * 0.8;let Tr = refract(-V,N,1.0 / N_W);let way = through(k,W,Tr,l,air);var body = way.L;
let cx = B.a.xyz + B.c.xyz * 0.35;var bq = way.q;var ba = vec3f(1.0);let D = normalize(vec3f(Tr.x,-abs(Tr.y)- 0.28,Tr.z));var Lb = vec3f(0.0);
if(way.hit > 1.5){let len =(bq.y - bedY(bq.z))/ max(-D.y,0.12);bq += D * len;bq.y = bedY(bq.z)+ 0.02;ba = exp(-cx * len);}if(way.hit > 0.5){Lb = bedLight(k,bq,l,e);}
if(way.hit > 1.5){
let h = 0.16;let zz = vec3f(0.0,0.0,h);let ez =(secOf(k,way.q + zz).top - secOf(k,way.q - zz).top)/(2.0 * h);let n2 = normalize(vec3f(f.m.x,1.0,-ez + f.m.y));let c2 = dot(Tr,n2);let up = smoothstep(0.52,0.86,c2)* smoothstep(-0.04,0.34,Tr.y)* select(1.0,0.0,way.hit > 2.5);
let T3 = normalize(Tr + n2 *(0.55 * max(c2,0.0)- 0.30));let env = textureSampleLevel(tEnv,sLin,normalize(vec3f(T3.x,max(T3.y,0.02),T3.z)),clamp(3.0 + way.len * 0.3,3.0,6.0)).rgb;let dl = length(T3 - S);
let dp = Lb * ba + way.S * 0.5 *(vec3f(1.0)- ba);let far3 = select(dp,dp * 0.45 + way.S * 1.1 + l.amb * vec3f(0.03,0.11,0.12),way.hit > 2.5);
body += way.T * exp(-(B.a.xyz + B.c.xyz)* 0.7)* mix(far3,env * 0.96 + l.sun * exp(-0.5 * dl * dl / 0.02)* 1.1,up);
}else if(way.hit > 0.5){
let cp = F.viewProjN * vec4f(way.q,1.0);
if(cp.w > 0.1){let u = cp.xy / cp.w * vec2f(0.5,-0.5)+ 0.5 + F.jitter.xy;let ed = min(min(u.x,1.0 - u.x),min(u.y,1.0 - u.y));if(ed > 0.0){let zs = lin(u);let kk = smoothstep(0.35,0.10,abs(zs - cp.w)/ cp.w)* smoothstep(0.0,0.04,ed);Lb = mix(Lb,textureSampleLevel(tScene,sLin,u,clamp(way.len * 0.55 - 0.4 + air * 3.0,0.0,5.0)).rgb,kk);}}body += way.T * Lb;
}else{body += way.T * way.S * 0.6;}
var blk = 0.0;let dw = abs(W.z - k.zc)/ B.s.y;let nk = smoothstep(6.5,3.5,dw)* smoothstep(-5.0,-3.0,s);if(nk > 0.0){let Rb = reflect(-V,N0);blk = blocked(k,W,normalize(vec3f(Rb.x,Rb.y + sqrt(f.v.y)* 1.3 * smoothstep(0.8,2.4,dw),Rb.z)),mix(1.42,1.62,smoothstep(1.2,3.0,dw)))* nk;}let sk = skyLocal(V,T1,N0,T2,f,mix(way.S,body,0.5),blk);var col = body *(1.0 - sk.F)+ sk.L;
let Sl = vec3f(dot(S,T1),dot(S,N0),dot(S,T2));var sv = vec3f(shadowAt(v.w,N0,e));if(near){let ln = slab(k,W + N0 * 0.10,S,e);sv *= exp(-(cx + vec3f(1.4)* smoothstep(0.0,0.5,s))* max(ln - 0.05,0.0));}
var spark = 0.0;if(Sl.y > 0.0){let g = sunGlitter(vec3f(Vl.x,max(Vl.y,0.02),Vl.z),Sl,f,sk.area);let gl = glints(g.L,g.F,qf,fx,fy,4e-5,F.time.x);col += l.sun * sv * min(gl.L,600.0)*(1.0 - blk);spark = gl.p *(1.0 - blk)* sv.g * l.sun.g / max(F.sunE.g,1e-3);}
var fo:Foam;let ag = age;fo.a =(wh * 2.3 + brk *(1.3 * exp(-ag / 0.8)+ 0.9 * exp(-ag / 2.8)))* B.h.w;fo.r =(brk * foamOf(ag)+ old * 0.30)* pw * B.h.w;fo.air = 0.0;fo.age = 1.0;var la = lace(pt,fo,0.0);
if(v.k.w > 0.002){let r = vnoise(vec2f(q.x * 1.1,q.y * 0.20))* 0.55 + vnoise(vec2f(q.x * 3.7,q.y * 0.42 + 9.0))* 0.45 + vnoise(vec2f(q.x * 11.0,q.y * 0.8))* 0.30 +(pt.a.r - 0.5)* 0.9;let vl = saturate(v.k.w * 1.15 * smoothstep(-0.45,0.95,r + v.k.w * 0.7 - 0.25));la.cov = max(la.cov,vl * 0.78);la.thick = max(la.thick,vl * 0.45);}
if(la.cov > 0.003){
let be = 0.010 + pt.fp * 0.8;let h0 = billow(pt);let bump = vec2f(billow(pattern(qf + vec2f(be,0.0),fx,fy,1.35))- h0,billow(pattern(qf + vec2f(0.0,be),fx,fy,1.35))- h0)/ be * mix(0.25,1.1,la.thick);let nf = normalize(N0 - T1 *(bump.x + f.m.x * 0.6)- T2 *(bump.y / str + f.m.y * 0.6));
let wrap = mix(mix(0.40,0.18,la.thick),0.55,wh);let nl = saturate((dot(nf,S)+ wrap)/(1.0 + wrap));let ao = mix(mix(1.0,mix(0.40,1.0,smoothstep(0.24,0.62,la.h)),la.thick),1.0,wh * 0.45);let vis = saturate(v.q.w * 1.05);let bk =(pow(saturate(dot(-V,S)),3.0)* 0.60 *(1.0 - la.thick * 0.5)+ 0.10)* exp(-cx * max(v.q.z,0.0))* vec3f(0.80,1.0,0.98);
let alb = mix(vec3f(0.52,0.62,0.65),vec3f(0.86,0.88,0.89),saturate(la.thick * 1.2))* mix(0.70,1.06,smoothstep(0.24,0.72,la.tone));let Lf = alb * INV_PI *(l.sun *(sv * nl + bk + vec3f(0.12,0.135,0.135)* wh)* mix(1.0,ao,0.6)+(l.amb * mix(0.15,1.0,vis)+ way.S *(1.0 - vis)* 0.8)* PI * mix(0.55 + 0.45 * nf.y,0.85 + 0.25 * nf.y,wh)* ao);
spark *= 1.0 - la.cov;let keep = 1.0 - la.cov * mix(0.60,0.98,saturate(la.thick * 1.6));col = col * keep + Lf * la.cov * mix(0.55,1.0,saturate(la.thick * 1.6));
}
let ae = aerial(uv0,dist,-V);col = col * ae.t + ae.s;let mvp = v.pc.xy / v.pc.z * vec2f(0.5,-0.5)+ 0.5;var o:Out;o.c = vec4f(min(col,vec3f(15000.0)),1.0 + spark * ae.t.g);o.m = vec4f(uv0 - F.jitter.xy - mvp,mix(0.45,0.6,wh),2.0);return o;
}`,"../shaders/surf/swash.wgsl":`#include lib/common
#include lib/fullscreen
var sLin:sampler;
#include surf/wave
#include surf/bore
struct SwP{
a:vec4f,
b:vec4f,
c:vec4f
}
var<uniform> R:SwP;
var tS:texture_2d<f32>;
var tBed:texture_2d<f32>;
var tB:texture_2d<f32>;
var tHgt:texture_2d<f32>;
var tK:texture_2d<f32>;
var sWX:sampler;
const GR = 9.81;
fn dim()-> vec2i{return vec2i(textureDimensions(tBed));}
fn cl(i:vec2i)-> vec2i{let n = dim();return vec2i(((i.x % n.x)+ n.x)% n.x,clamp(i.y,0,n.y - 1));}
fn St(i:vec2i)-> vec4f{return textureLoad(tS,cl(i),0);}
fn Bd(i:vec2i)-> f32{return textureLoad(tBed,cl(i),0).r;}
fn posOf(i:vec2i)-> vec2f{return vec2f((f32(i.x)+ 0.5)* R.a.x - R.b.x * 0.5,R.b.y +(f32(i.y)+ 0.5)* R.a.x);}
fn hw(i:vec2i,n:vec2i)-> vec2i{return vec2i(((i.x % n.x)+ n.x)% n.x,clamp(i.y,0,n.y - 1));}
@fragment fn fsBed(v:FS)-> @location(0)vec4f{
let p = R.b.xy * vec2f(-0.5,1.0)+ v.pos.xy * R.a.x;let n = vec2i(textureDimensions(tHgt));let q =(p - R.c.xy)/ R.c.z + vec2f(n)* 0.5 - 0.5;let i = floor(q);let f = q - i;let g = 1.0 - f;let f2 = f * f;let f3 = f2 * f;let b = vec2i(i);
var wx = vec4f(g.x * g.x * g.x,3.0 * f3.x - 6.0 * f2.x + 4.0,-3.0 * f3.x + 3.0 * f2.x + 3.0 * f.x + 1.0,f3.x)/ 6.0;var wy = vec4f(g.y * g.y * g.y,3.0 * f3.y - 6.0 * f2.y + 4.0,-3.0 * f3.y + 3.0 * f2.y + 3.0 * f.y + 1.0,f3.y)/ 6.0;var s = 0.0;
for(var y = 0;y < 4;y++){for(var x = 0;x < 4;x++){s += textureLoad(tHgt,hw(b + vec2i(x - 1,y - 1),n),0).r * wx[x] * wy[y];}}return vec4f(s,0.0,0.0,1.0);
}
@fragment fn fsInit(v:FS)-> @location(0)vec4f{return vec4f(max(-Bd(vec2i(v.pos.xy)),0.0),0.0,0.0,0.0);}
fn face(ha:f32,ba:f32,hb:f32,bb:f32,u:f32)-> f32{return max(select(hb + bb,ha + ba,u >= 0.0)- max(ba,bb),0.0);}
struct Sea{h:f32,w:f32,k:f32}
fn seaAt(i:vec2i,bed:f32)-> Sea{var o:Sea;let k = 1.0 - f32(i.y)* R.a.x / 2.2;o.k = 0.0;o.h = 0.0;o.w = 0.0;if(k <= 0.0){return o;}let p = posOf(i);let e = surfTop(p.x,p.y,R.b.w);let h0 = max(-bed,0.1);o.h = max(h0 + e,0.05);let c = sqrt(GR * o.h *(h0 + o.h)/(2.0 * h0));o.w = c *(1.0 - h0 / o.h);o.k = 1.0 - pow(1.0 - k * k,R.a.y * 60.0);return o;}
fn squash(d:f32)-> f32{let m = min(d,0.0);return 1.6 * m * m;}
@fragment fn fsV(v:FS)-> @location(0)vec4f{
let i = vec2i(v.pos.xy);let n = dim();let c = St(i);let r = St(i + vec2i(1,0));let l = St(i - vec2i(1,0));let t = St(i + vec2i(0,1));let b = St(i - vec2i(0,1));let rb = St(i + vec2i(1,-1));let lt = St(i + vec2i(-1,1));let bc = Bd(i);let br = Bd(i + vec2i(1,0));let bt = Bd(i + vec2i(0,1));let dx = R.a.x;let dt = R.a.y;
let wu = 0.25 *(c.z + r.z + b.z + rb.z);let uw = 0.25 *(c.y + l.y + t.y + lt.y);let up = 0.72;
let ux = mix((r.y - l.y)* 0.5,select(r.y - c.y,c.y - l.y,c.y > 0.0),up);let uz = mix((t.y - b.y)* 0.5,select(t.y - c.y,c.y - b.y,wu > 0.0),up);let wx = mix((r.z - l.z)* 0.5,select(r.z - c.z,c.z - l.z,uw > 0.0),up);let wz = mix((t.z - b.z)* 0.5,select(t.z - c.z,c.z - b.z,c.z > 0.0),up);
var u = c.y - dt / dx *(c.y * ux + wu * uz)- dt * GR *(r.x + br - c.x - bc)/ dx;var w = c.z - dt / dx *(uw * wx + c.z * wz)- dt *(GR *(t.x + bt - c.x - bc)+ squash(t.z - c.z)- squash(c.z - b.z))/ dx;
let hu = face(c.x,bc,r.x,br,u);let hw = face(c.x,bc,t.x,bt,w);u /= 1.0 + dt * R.a.z * length(vec2f(u,wu))/ pow(max(hu,0.006),1.333);w /= 1.0 + dt * R.a.z * length(vec2f(uw,w))/ pow(max(hw,0.006),1.333);
if(hu < 0.0012){u = 0.0;}if(hw < 0.0012 || i.y == n.y - 1){w = 0.0;}let s = seaAt(i,bc);w = mix(w,s.w,s.k);u *= 1.0 - s.k;let lim = 0.45 * dx / dt;return vec4f(c.x,clamp(u,-lim,lim),clamp(w,-lim,lim),0.0);
}
fn flux(a:vec4f,ba:f32,b:vec4f,bb:f32,u:f32)-> f32{let q = u * face(a.x,ba,b.x,bb,u)* R.a.y / R.a.x;return clamp(q,-0.24 * b.x,0.24 * a.x);}
@fragment fn fsH(v:FS)-> @location(0)vec4f{
let i = vec2i(v.pos.xy);let c = St(i);let r = St(i + vec2i(1,0));let l = St(i - vec2i(1,0));let t = St(i + vec2i(0,1));let b = St(i - vec2i(0,1));let bc = Bd(i);var fb = flux(b,Bd(i - vec2i(0,1)),c,bc,b.z);if(i.y == 0){fb = 0.0;}
var h = c.x - flux(c,bc,r,Bd(i + vec2i(1,0)),c.y)+ flux(l,Bd(i - vec2i(1,0)),c,bc,l.y)- flux(c,bc,t,Bd(i + vec2i(0,1)),c.z)+ fb;let s = seaAt(i,bc);h = mix(h,s.h,s.k);if(bc > -0.02){h -= R.c.w * R.a.y;}return vec4f(max(h,0.0),c.y,c.z,0.0);
}
@fragment fn fsK(v:FS)-> @location(0)vec4f{
let x = i32(v.pos.x);let n = dim().y;let dx = R.a.x;let a = textureLoad(tBore,vec2i(x,0),0);let zp = a.x + a.y * R.a.w;var top = 0.0;var st = 0.0;var jb = 0;
for(var j = 2;j < n - 2;j++){
let b = textureLoad(tS,vec2i(x,j - 2),0);if(b.z < 0.02 || b.x < 0.004){continue;}let f = textureLoad(tS,vec2i(x,j + 2),0).x;let d = b.x - f - max(Bd(vec2i(x,j + 2))- Bd(vec2i(x,j - 2)),0.0)* smoothstep(0.0,0.04,f);if(d <= 0.0){continue;}
let z = R.b.y +(f32(j)+ 0.5)* dx;let c = d * smoothstep(0.02,0.4,b.z)*(1.0 + 0.6 * a.w * exp(-sq((z - zp)/ 0.5)));if(c > top){top = c;st = d;jb = j;}
}
if(jb == 0){return vec4f(0.0);}
let m = max(i32(ceil(0.75 / dx)),3);let jc = max(jb - m,1);let ja = min(jb + m,n - 1);let q0 = St(vec2i(x,jc - 1));let q1 = St(vec2i(x,jc));let q2 = St(vec2i(x,jc + 1));let e =(q0.x + Bd(vec2i(x,jc - 1))+ q1.x + Bd(vec2i(x,jc))+ q2.x + Bd(vec2i(x,jc + 1)))/ 3.0;let w =(q0.z + q1.z + q2.z)/ 3.0;
let ha = St(vec2i(x,ja)).x;let ea = ha + Bd(vec2i(x,ja));let wet = smoothstep(0.0,0.04,ha);var s = 0.0;var H = 0.0;
for(var j = jc;j <= ja;j++){let bd = Bd(vec2i(x,j));let am = mix(ha,max(ea - bd,0.0),wet);let full = max(e - bd - am,0.0);s += clamp((St(vec2i(x,j)).x - am)/ max(full,0.01),0.0,1.2);if(j == jb){H = full;}}
let wa = St(vec2i(x,ja)).z * step(0.01,ha);let du = w - wa;if(v.pos.y < 1.0){return vec4f(R.b.y +(f32(jc)+ s)* dx,e,clamp(((ha + H)* w - ha * wa)/ max(H,0.02),0.0,6.0),H);}
let wide = 4.0 * dx * H / max(st,1e-3)- 3.0 * dx;let sharp = max(smoothstep(0.35,0.70,H / max(wide,0.10)),1.0 - wet);return vec4f(sharp * smoothstep(0.015,0.07,H)* smoothstep(0.04,0.35,du),sharp * smoothstep(0.25,1.1,du)* smoothstep(0.02,0.12,H)* smoothstep(1.33,1.60,(ha + H)/ max(ha,0.02)),smoothstep(0.004,0.05,H)* smoothstep(0.02,0.2,du),0.0);
}
@fragment fn fsM(v:FS)-> @location(0)vec4f{
let n = i32(textureDimensions(tBore).x);let x = i32(v.pos.x);let dt = max(R.a.w,1e-4);let a = textureLoad(tBore,vec2i(x,0),0);let b = textureLoad(tBore,vec2i(x,1),0);let zp = a.x + a.y * dt;let c = textureLoad(tK,vec2i(x,0),0);let old = b.w > 0.5 && abs(c.x - zp)< 1.0;let z0 = select(c.x,zp,old);
let m = max(i32(round(1.3 / R.a.x)),4);var k0 = 0.0;var k1 = 0.0;var k2 = 0.0;var y0 = 0.0;var y1 = 0.0;var q = vec3f(0.0);var g = vec2f(0.0);var gw = 0.0;
for(var i = -m;i <= m;i++){let xi =(((x + i)% n)+ n)% n;let r = textureLoad(tK,vec2i(xi,0),0);let l = textureLoad(tK,vec2i(xi,1),0);let d = f32(i)/ f32(m + 1);let u = sq(1.0 - d * d);let w = u * l.z *(1.0 - smoothstep(0.7,1.2,abs(r.x - z0)));let y = r.x - z0;k0 += w;k1 += w * d;k2 += w * d * d;y0 += w * y;y1 += w * y * d;q += r.yzw * w;g += l.xy * w;gw += u;}
var o0 = vec4f(a.x,a.y,a.z,a.w * exp(-dt / 0.15));var o1 = vec4f(b.x,b.y * exp(-dt / 0.15),b.z,b.w);
if(k0 > 1e-3){
let D = k0 * k2 - k1 * k1;let z = z0 + select(y0 / k0,(k2 * y0 - k1 * y1)/ max(D,1e-6),D > 1e-3 * k0 * k0);let e = q / k0;let f = g / max(gw,1e-4);
if(old){let h = exp(-dt / 0.10);let r = z - zp;let s = 1.0 - exp(-dt / 0.12);o0 = vec4f(zp +(1.0 - h * h)* r,clamp(a.y + sq(1.0 - h)* r / dt,-1.0,9.0),mix(a.z,e.x,s),mix(a.w,f.x,s));o1 = vec4f(mix(b.x,e.z,s),mix(b.y,f.y,s),mix(b.z,e.y,s),1.0);}
else{o0 = vec4f(z,e.y,e.x,0.0);o1 = vec4f(e.z,0.0,e.y,1.0);}
}
if(v.pos.y < 1.0){return o0;}return o1;
}
@fragment fn fsT(v:FS)-> @location(0)vec4f{
let i = vec2i(v.pos.xy);let c = St(i);let l = St(i - vec2i(1,0));let b = St(i - vec2i(0,1));let dx = R.a.x;let dt = R.a.w;let p = posOf(i);let k = boreAt(p.x,R.b.w);let sb = p.y - k.z;let on = boreOn(k,sb,dx);let bc = Bd(i);
let zf =(k.z + k.l + 1.5 * dx - R.b.y)/ dx - 0.5;let jf = i32(floor(zf));let fa = mix(St(vec2i(i.x,jf)),St(vec2i(i.x,jf + 1)),zf - floor(zf));let am = fa.x;let past = sb - k.l;let ft = boreTop(k,sb,bc + am,bc + c.x);var hb = ft.x - bc;if(past > 0.0){hb = select(am,-min(past * 2.0 * k.h / k.l,0.25),am < 0.003);}let dep = mix(c.x,hb,on);let dp = max(dep,0.0);let wet = smoothstep(0.003,0.02,dp);
let U = boreFlow(k,sb,on,vec2f(c.y + l.y,c.z + b.z)* 0.5,fa.yz,min(am / max(dp,1e-3),1.0));let sz = vec2f(dim())* dx;let q = v.uv - U * dt / sz;let o = textureSampleLevel(tB,sWX,q,0.0);let me = textureLoad(tB,i,0);
let e = 1.5 / vec2f(dim());let bl =(textureSampleLevel(tB,sWX,q + vec2f(e.x,0.0),0.0)+ textureSampleLevel(tB,sWX,q - vec2f(e.x,0.0),0.0)+ textureSampleLevel(tB,sWX,q + vec2f(0.0,e.y),0.0)+ textureSampleLevel(tB,sWX,q - vec2f(0.0,e.y),0.0))* 0.25;
let sp = length(U);let dv =(c.y - l.y + c.z - b.z)/ dx;let r = St(i + vec2i(1,0));let t = St(i + vec2i(0,1));let gx =(r.x + Bd(i + vec2i(1,0))- l.x - Bd(i - vec2i(1,0)))/(2.0 * dx);let gz =(t.x + Bd(i + vec2i(0,1))- b.x - Bd(i - vec2i(0,1)))/(2.0 * dx);let steep = smoothstep(0.10,0.36,length(vec2f(gx,gz))- 0.10 * step(c.x,0.02));
let src =(smoothstep(0.6,3.2,-dv)* smoothstep(0.3,1.3,sp)+ steep * smoothstep(0.5,1.8,sp)* 0.8)* wet *(1.0 - on);let wh = boreWhite(k,sb,dp - am,dp);
let turb = max(clamp(mix(o.y,bl.y,0.2)* exp(-dt / 0.9)+ src * 7.0 * dt,0.0,1.4),wh.y);let f0 = mix(o.x,bl.x,0.03 + 0.10 * saturate(turb));var foam = clamp(f0 * exp(-dt / mix(26.0,3.2,smoothstep(0.25,1.1,f0)))+ src * 11.0 * dt,0.0,1.8);
let ks = 1.0 - f32(i.y)* dx / 2.6;if(ks > 0.0){foam = mix(foam,foamOf(ageAt(tauOfCut(cutNear(p.x,p.y,R.b.w)),p.y))* 0.75,ks);}
if(dp < 0.003){foam = min(foam,me.x)* exp(-dt / 1.6);}let w = max(me.z * exp(-dt / 26.0),mix(smoothstep(0.001,0.006,dp),max(saturate(0.5 - past / dx),smoothstep(0.001,0.006,am)),on));return vec4f(max(foam,wh.x),turb,w,dep);
}
@fragment fn fsSS(v:FS)-> @location(0)vec4f{return St(vec2i(v.pos.xy)- vec2i(i32(R.a.x),0));}
@fragment fn fsSB(v:FS)-> @location(0)vec4f{return textureLoad(tB,cl(vec2i(v.pos.xy)- vec2i(i32(R.a.x),0)),0);}
@fragment fn fsSM(v:FS)-> @location(0)vec4f{let n = i32(textureDimensions(tBore).x);let x = i32(v.pos.x)- i32(R.a.x);return textureLoad(tBore,vec2i(((x % n)+ n)% n,i32(v.pos.y)),0);}
fn Top(i:vec2i)-> f32{return max(textureLoad(tB,cl(i),0).w,0.0)+ Bd(i);}
@fragment fn fsF(v:FS)-> @location(0)vec4f{let i = vec2i(v.pos.xy);let c = St(i);let l = St(i - vec2i(1,0));let b = St(i - vec2i(0,1));let k = 1.0 /(2.0 * R.a.x);return vec4f((Top(i + vec2i(1,0))- Top(i - vec2i(1,0)))* k,(Top(i + vec2i(0,1))- Top(i - vec2i(0,1)))* k,(c.y + l.y)* 0.5,(c.z + b.z)* 0.5);}`,"../shaders/surf/swash_surface.wgsl":`#include lib/frame
#include sky/atmo_lut
#include lib/aerial
#include ocean/field
#include water/optics
#include water/foamlook
#include water/rewind
#include surf/wave
#include surf/swashmap
#include surf/bore
#include surf/white
struct SwS{
g:vec4f,
o:vec4f,
t:vec4f
}
var<uniform> G:SwS;
var tHgt:texture_2d<f32>;
var tFlow:texture_2d<f32>;
var tRip:texture_2d<f32>;
var tScene:texture_2d<f32>;
var tLin:texture_2d<f32>;
var tIrr:texture_cube<f32>;
var tEnv:texture_cube<f32>;
var tCShadow:texture_2d<f32>;
fn hw(i:vec2i,n:vec2i)-> vec2i{return vec2i(((i.x % n.x)+ n.x)% n.x,clamp(i.y,0,n.y - 1));}
fn hgt(p:vec2f)-> f32{
let n = vec2i(textureDimensions(tHgt));let q =(p - G.t.xy)/ G.t.z + vec2f(n)* 0.5 - 0.5;let i = floor(q);let f = q - i;let g = 1.0 - f;let f2 = f * f;let f3 = f2 * f;let b = vec2i(i);
var wx = vec4f(g.x * g.x * g.x,3.0 * f3.x - 6.0 * f2.x + 4.0,-3.0 * f3.x + 3.0 * f2.x + 3.0 * f.x + 1.0,f3.x)/ 6.0;var wy = vec4f(g.y * g.y * g.y,3.0 * f3.y - 6.0 * f2.y + 4.0,-3.0 * f3.y + 3.0 * f2.y + 3.0 * f.y + 1.0,f3.y)/ 6.0;var s = 0.0;
for(var y = 0;y < 4;y++){for(var x = 0;x < 4;x++){s += textureLoad(tHgt,hw(b + vec2i(x - 1,y - 1),n),0).r * wx[x] * wy[y];}}return s;
}
struct VO{@builtin(position)pos:vec4f,@location(0)w:vec3f,@location(1)k:vec4f}
fn lump(tb:vec4f,z:f32)-> f32{return smoothstep(0.30,1.10,tb.y)* min(tb.w,0.55)* 0.60 * smoothstep(0.05,0.22,tb.w)* smoothstep(B.h.x,B.h.x + 1.6,z);}
fn cellOf()-> f32{return B.m.y / f32(textureDimensions(tSw).y);}
fn ahead(k:Bore,p:vec2f,cell:f32)-> vec2f{return vec2f(p.x,max(p.y,k.z + k.l + 1.5 * cell));}
fn stateAt(k:Bore,s:f32,on:f32,bed:f32,a:vec4f,c:vec4f)-> vec4f{
let am = max(c.w,0.0);if(s >= k.l){return mix(a,c,on);}let d = max(boreTop(k,s,bed + am,bed + max(a.w,0.0)).x - bed,0.0);let wh = boreWhite(k,s,d - am,d);return mix(a,vec4f(max(a.x,wh.x),max(a.y,wh.y),max(a.z,smoothstep(0.001,0.006,d)),d),on);
}
fn under(c:vec4f,tb:vec4f)-> f32{return clamp(c.w / max(tb.w,1e-3),0.0,1.0);}
struct Wash{tb:vec4f,U:vec2f,sl:vec2f,on:f32,v:f32}
fn washAt(p:vec2f,bed:f32,gx:vec2f,gy:vec2f)-> Wash{
let sz = vec2f(B.s.z * B.t.y,B.m.y);let hx = gx / sz;let hy = gy / sz;let cell = cellOf();let kb = boreAt(p.x,B.t.x);let sb = p.y - kb.z;let on = boreOn(kb,sb,cell);let u0 = swUV(p);let tl = textureSampleGrad(tSw,sWX,u0,hx,hy);let fl = textureSampleGrad(tFlow,sWX,u0,hx,hy);var o:Wash;o.tb = tl;o.sl = fl.xy;o.on = on;o.v = kb.v;var fa = fl;var r = 1.0;
if(on > 0.0){
let u1 = swUV(ahead(kb,p,cell));let ta = textureSampleGrad(tSw,sWX,u1,hx,hy);fa = textureSampleGrad(tFlow,sWX,u1,hx,hy);o.tb = stateAt(kb,sb,on,bed,tl,ta);r = under(ta,o.tb);
if(sb > 0.0){var g = fa.xy;if(sb < kb.l){let q = sb / kb.l;let d = boreTop(kb,sb,bed + max(ta.w,0.0),0.0).y;g = fa.xy *(q * q)+ vec2f(-d * kb.d,d);}o.sl = mix(fl.xy,g,on);}
}
let thin = smoothstep(0.001,0.012,max(o.tb.w,0.0));o.U = boreFlow(kb,sb,on,fl.zw,fa.zw,r)* mix(thin,1.0,select(0.0,on,sb < kb.l));return o;
}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{
let ring = f32(ii +(vi & 1u));let r = G.g.z *(exp(ring * G.g.w)- 1.0);let a = G.g.x + f32(vi >> 1u)* G.g.y;var x = G.o.xy + vec2f(sin(a),-cos(a))* r;x.y = clamp(x.y,B.h.x,B.m.z);let k = smoothstep(B.h.x,B.h.x + 2.4,x.y);let cell = cellOf();
let sp = max((r + G.g.z)* G.g.w,r * G.g.y);let lod = clamp(log2(sp / cell),0.0,3.0);var tb = textureSampleLevel(tSw,sWX,swUV(x),lod);let bed = hgt(x);let kb = boreAt(x.x,B.t.x);let s = x.y - kb.z;let on = boreOn(kb,s,cell);let ua = swUV(ahead(kb,x,cell));var r1 = 1.0;if(on > 0.0){let c = textureSampleLevel(tSw,sWX,ua,lod);tb = stateAt(kb,s,on,bed,tb,c);r1 = under(c,tb);}
let dep = max(tb.w,0.0);var y = bed + dep + 0.0025;let am = lump(tb,x.y)*(1.0 - smoothstep(0.35,1.2,sp));var z = x.y;
if(am > 0.004){let h =(lumps(vec2f(x.x,x.y - dep),boreFlow(kb,s,on,textureSampleLevel(tFlow,sWX,swUV(x),lod).zw,textureSampleLevel(tFlow,sWX,ua,lod).zw,r1),F.time.x,sp * 2.2).x + 0.23)* am;y += h;z += h * 0.35;}
if(k < 1.0){y = mix(surfTop(x.x,x.y,B.t.x),y,k);}var o:VO;o.w = vec3f(x.x,y,z)- F.cam.xyz;o.k = vec4f(am,sp,bed,x.y);o.pos = F.viewProj * vec4f(o.w + F.cam.xyz,1.0);return o;
}
struct Out{@location(0)c:vec4f,@location(1)m:vec4f}
fn proj(p:vec3f)-> vec3f{let c = F.viewProjN * vec4f(p + F.cam.xyz,1.0);return vec3f(c.xy / max(c.w,1e-4)* vec2f(0.5,-0.5)+ 0.5 + F.jitter.xy,c.w);}
fn at(uv:vec2f,z:f32)-> vec3f{let n =(uv - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);return(F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w))* z;}
fn lin(uv:vec2f)-> f32{return textureLoad(tLin,vec2i(clamp(uv,vec2f(0.0),vec2f(0.99999))* F.size.xy),0).r;}
fn front(P:vec3f,R:vec3f,t:f32,foamL:vec3f)-> vec4f{
let w = P + R * t + F.cam.xyz;if(w.z < B.h.x || w.z > B.m.z){return vec4f(0.0);}let s = textureSampleLevel(tSw,sWX,swUV(w.xz),1.0);if(s.w < 0.05){return vec4f(0.0);}
let n = vec2i(textureDimensions(tHgt));let g = textureLoad(tHgt,hw(vec2i(floor((w.xz - G.t.xy)/ G.t.z + vec2f(n)* 0.5)),n),0).r;return vec4f(foamL,smoothstep(0.02,-0.10,w.y - g - s.w)* saturate(s.y * 1.3 + s.x * 0.4));
}
fn ssr(P:vec3f,R:vec3f,e:f32,lod:f32,foamL:vec3f)-> vec4f{
let z0 = dot(P,F.fwd.xyz);var tp = 0.0;var t =(0.05 + z0 * 0.010)*(1.0 + e * 0.3);
for(var i = 0;i < 28;i++){
let fr = front(P,R,t,foamL);if(fr.w > 0.05){return fr;}let q = proj(P + R * t);if(q.z < 0.05 || any(q.xy < vec2f(0.0))|| any(q.xy > vec2f(1.0))){break;}let d = q.z - lin(q.xy);
if(d > 0.0 && d <(t - tp)* 1.6 + 0.2){var a = tp;var b = t;for(var k = 0;k < 5;k++){let m = 0.5 *(a + b);let u = proj(P + R * m);if(u.z > lin(u.xy)){b = m;}else{a = m;}}let u = proj(P + R * b);let ed = min(min(u.x,1.0 - u.x),min(u.y,1.0 - u.y));return vec4f(textureSampleLevel(tScene,sLin,u.xy,lod).rgb,smoothstep(0.0,0.07,ed));}
tp = t;t *= 1.30;
}return vec4f(0.0);
}
fn ripples(p:vec2f,U:vec2f,t:f32,lod:f32)-> vec4f{
var o = vec4f(0.0);for(var k = 0;k < 2;k++){let r = rewind(t,0.8,k);let q =(p - U * r.z)/ 1.6 + r.xy;let s =(textureSampleLevel(tRip,sWave,q,lod)+ textureSampleLevel(tRip,sWave,q.yx * 0.43,lod - 1.2).yxzw)* 0.6;o += vec4f(s.xyz * r.w,s.w * r.w * r.w);}return o;
}
fn wash(p:vec2f,U:vec2f,t:f32,gx:vec2f,gy:vec2f)-> Pat{
let m = textureSampleLevel(tFoamTex,sWave,vec2f(0.5),12.0);var o:Pat;o.a = m;o.b = m;o.c = m;o.e = m;o.st = m.b;
for(var k = 0;k < 2;k++){let r = rewind(t,1.3,k);let q = pattern(p - U * r.z + r.xy * 23.0,gx,gy,1.35);o.a +=(q.a - m)* r.w;o.b +=(q.b - m)* r.w;o.c +=(q.c - m)* r.w;o.e +=(q.e - m)* r.w;o.st +=(q.st - m.b)* r.w;o.fp = q.fp;}return o;
}
fn washBump(p:vec2f,U:vec2f,t:f32,gx:vec2f,gy:vec2f,be:f32)-> vec2f{
var o = vec2f(0.0);for(var k = 0;k < 2;k++){let r = rewind(t,1.3,k);let q = p - U * r.z + r.xy * 23.0;o +=(vec2f(billowAt(q + vec2f(be,0.0),gx,gy,1.35),billowAt(q + vec2f(0.0,be),gx,gy,1.35))- billowAt(q,gx,gy,1.35))*(r.w / be);}return o;
}
@fragment fn fs(v:VO)-> Out{
let W = v.w + F.cam.xyz;let p = vec2f(W.x,v.k.w);let gx = dpdx(p);let gy = dpdy(p);let kk = smoothstep(B.h.x,B.h.x + 4.0,p.y);let a = washAt(p,v.k.z,gx,gy);let tb = a.tb;let U = a.U;
let dep = max(tb.w,0.0);let pf = vec2f(p.x,p.y - mix(v.k.z + dep,W.y,0.6)* 1.3 * kk);let hx = dpdx(pf);let hy = dpdy(pf);let sheen = smoothstep(0.30,0.95,tb.z);let sea = 1.0 - smoothstep(B.h.x,B.h.x + 3.0,p.y);if((dep < 0.0015 && sheen < 0.01)|| p.y > B.m.z - 0.1){discard;}
let dist = length(v.w);let V = -v.w / dist;let e = ign(v.pos.xy,F.time.z);let S = F.sun.xyz;let sp = length(U);let t = F.time.x;let fp = max(length(gx),length(gy));
let lod = max(log2(max(sqrt(max(length(gx),1e-6)* max(length(gy),1e-6))* 0.75 / 0.0032,1.0)),0.0);let film = smoothstep(0.002,0.03,dep);let am =(0.10 + 0.55 * smoothstep(0.15,1.8,sp)+ 0.7 * saturate(tb.y))* film * mix(0.55,1.0,smoothstep(0.03,0.3,dep));let rr = ripples(p,U,t,lod);let rs = rr.xy * am;let rv = rr.w * am * am;
var wave = clamp(a.sl,vec2f(-1.6),vec2f(1.6));let wh = saturate(v.k.x / 0.16);if(v.k.x > 0.004){let h = lumps(vec2f(p.x,p.y - dep),U,t,sqrt(length(gx)* length(gy))* 1.4);wave += h.yz * vec2f(1.0,clamp(1.0 - a.sl.y,0.5,2.5))*(v.k.x * clamp(0.5 / max(v.k.y,0.05),0.25,1.0));}let s = wave + rs;let va = max(rv - dot(rs,rs),0.0)* 0.5 + mix(mix(0.030,0.0009,sheen),0.0004,film)+ 0.02 * saturate(tb.y - 0.25);
var N = normalize(vec3f(-s.x,1.0,-s.y));let nv0 = dot(N,V);if(nv0 < 0.03){N = normalize(N + V *(0.03 - nv0));}let nv = max(dot(N,V),0.03);let cs = textureSampleLevel(tCShadow,sLin,v.w.xz / 24000.0 + 0.5,0.0).r;let sun = F.sunE.xyz * cs;let amb = textureSampleLevel(tIrr,sLin,vec3f(0.0,1.0,0.0),0.0).rgb * INV_PI;
let T = refract(-V,N,1.0 / N_W);let z0 = dot(v.w,F.fwd.xyz);let ty = max(-T.y,0.12);var len = max(dep,0.001)/ ty;var q = v.pos.xy * F.size.zw;let uv0 = q;if(dep > 0.004){for(var i = 0;i < 2;i++){let r = proj(v.w + T * len);if(any(r.xy < vec2f(0.001))|| any(r.xy > vec2f(0.999))){break;}let zs = lin(r.xy);if(zs < z0 - 0.03){break;}q = r.xy;let g = at(q,zs);len = clamp((v.w.y - g.y)/ ty,0.001,9.0);}}
let air = saturate(tb.y * 0.8 + tb.x * 0.15);let bs = B.c.xyz + vec3f(1.2,1.35,1.35)* air * air + vec3f(0.34,0.27,0.18)* smoothstep(0.5,2.5,sp);let c = B.a.xyz + bs * 0.35;let bed = textureSampleLevel(tScene,sLin,q,saturate(len * 0.4)).rgb;let Tr = exp(-c * len);let mu = dot(T,B.l.xyz);let Ed = sun *(S.y * 0.95)+ amb * PI * 0.93;let src = bs / c *(sun * 0.95 * exp(-c *(dep * 0.5 / B.l.y))*(phaseW(mu)+ hg(mu,0.90)* 1.6)+(amb * exp(-c *(dep * 0.6))* 0.5 + Ed * exp(-c *(dep * 1.15))* 0.115)* 0.55);let body = bed * Tr + src *(vec3f(1.0)- Tr);
let R0 = reflect(-V,N);let R = normalize(vec3f(R0.x,max(R0.y,0.015),R0.z));let el = max(log2(G.o.z * 0.6366 *(sqrt(va)* 2.0 + 0.0016)),0.0);let hit = ssr(v.w,R,e,clamp(el * 0.9 - 0.5,0.0,6.0),vec3f(0.80,0.83,0.84)* INV_PI *(sun * 0.42 + amb * PI * 0.85));let env = textureSampleLevel(tEnv,sLin,R,el).rgb;let refl = mix(env,hit.rgb,hit.w);let Fr = fresnelW(mix(nv,max(nv,sqrt(va)* 0.8),0.7))* mix(mix(0.25,1.0,sheen)* smoothstep(0.0,0.25,sheen),1.0,film);
var f:Facets;f.m = s;f.v = vec3f(va,va,0.0);let area = max(V.y - dot(V.xz,s),0.0)+ sqrt(va)* 0.2 + 0.02;let g = sunGlitter(V,S,f,area);let gl = glints(g.L,g.F,pf,hx,hy,4e-5,F.time.x);var spark = gl.p * mix(sheen,1.0,film)* sun.g / max(F.sunE.g,1e-3);var col = body *(1.0 - Fr)+ refl * Fr + sun * min(gl.L,400.0)* mix(sheen,1.0,film);
var cv = 0.0;var fo0 = tb.x * G.o.w;let ks = 1.0 - smoothstep(B.h.x,B.h.x + 9.0,p.y);if(ks > 0.0){let pw = max(0.62 + 0.55 * fbm2(p / 7.5 + 3.0,3)+ 0.35 * fbm2(p / 26.0,2),0.05);fo0 = mix(fo0,foamOf(ageAt(tauOfCut(cutNear(p.x,p.y,B.t.x)),p.y))* pw * B.h.w,ks);}if(fo0 > 0.01 || tb.y > 0.05){
var pt = wash(pf,U,t,hx,hy);if(kk < 1.0){let p0 = pattern(pf,hx,hy,1.35);pt.a = mix(p0.a,pt.a,kk);pt.b = mix(p0.b,pt.b,kk);pt.c = mix(p0.c,pt.c,kk);pt.e = mix(p0.e,pt.e,kk);pt.st = mix(p0.st,pt.st,kk);}var fo:Foam;fo.a = tb.y * 1.3 + wh * 1.2;fo.r = fo0 * 1.15;fo.air = 0.0;fo.age = 0.7;let la = lace(pt,fo,0.0);let cov = la.cov * smoothstep(0.0008,0.004,dep + tb.z * 0.002);cv = cov;
let bump = washBump(pf,U,t,hx,hy,0.010 + pt.fp * 0.8)* mix(0.2,0.9,la.thick);let nf = normalize(vec3f(-wave.x - rs.x * 0.5 - bump.x,1.0,-wave.y - rs.y * 0.5 - bump.y));
let wrap = mix(mix(0.40,0.18,la.thick),0.55,wh);let wr = saturate((dot(nf,S)+ wrap)/(1.0 + wrap));let ao = mix(mix(1.0,mix(0.45,1.0,smoothstep(0.24,0.62,la.h)),la.thick),1.0,wh * 0.45);let bk = pow(saturate(dot(-V,S)),3.0)* 0.5 *(1.0 - la.thick * 0.5)* exp(-c * dep);
spark *= 1.0 - cov;let alb = mix(vec3f(0.62,0.66,0.66),vec3f(0.86,0.88,0.89),saturate(la.thick * 1.2 + 0.2))* mix(0.72,1.06,smoothstep(0.24,0.72,la.tone));let Lf = alb * INV_PI *(sun *(wr + bk + vec3f(0.12,0.135,0.135)* wh)* mix(1.0,ao,0.6)+ amb * PI * mix(0.55 + 0.45 * nf.y,0.85 + 0.25 * nf.y,wh)* ao);col = mix(col,Lf,cov * mix(0.62,0.98,saturate(la.thick * 1.6)));
}
let ae = aerial(uv0,dist,-V);let mvp = F.prevViewProjN * vec4f(W - vec3f(U.x,a.sl.y *(U.y - a.v)* a.on,U.y)*(F.time.y * kk * mix(0.4,1.0,cv)),1.0);var o:Out;o.c = vec4f(min(col * ae.t + ae.s,vec3f(20000.0)),1.0 + spark * ae.t.g);o.m = vec4f(uv0 - F.jitter.xy -(mvp.xy / max(mvp.w,1e-3)* vec2f(0.5,-0.5)+ 0.5),0.55 * film + 0.1,1.0);return o;
}`,"../shaders/surf/swashmap.wgsl":`var tSw:texture_2d<f32>;
var sWX:sampler;
fn swUV(p:vec2f)-> vec2f{return vec2f(p.x /(B.s.z * B.t.y)+ 0.5,(p.y - B.m.x)/ B.m.y);}`,"../shaders/surf/under.wgsl":`#include lib/common
#include lib/frame
#include lib/fullscreen
var sLin:sampler;
#include surf/wave
#include water/optics
var sWave:sampler;
#include water/causmap
struct UnP{
a:vec4f,
b:vec4f
}
var<uniform> U:UnP;
var tScene:texture_2d<f32>;
var tLin:texture_2d<f32>;
var tMat:texture_2d<f32>;
var tIrr:texture_cube<f32>;
var tCShadow:texture_2d<f32>;
fn rayOf(px:vec2f)-> vec3f{let n =(px * F.size.zw - F.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);return F.fwd.xyz + F.right.xyz *(n.x * F.right.w)+ F.up.xyz *(n.y * F.up.w);}
fn wetPx(p0:vec2i)-> bool{
let p = clamp(p0,vec2i(0),vec2i(F.size.xy)- 1);let w = textureLoad(tMat,p,0).w;if(w > 2.5){return true;}if(w > 1.5){return false;}let z = textureLoad(tLin,p,0).r;if(z > 9e5){return U.a.x > 0.5 && U.a.y < 0.5;}let W = F.cam.xyz + rayOf(vec2f(p)+ 0.5)* z;if(W.z < B.c.w || W.z > B.h.x){return U.a.x > 0.5 && W.y < 0.0;}return W.y < surfTop(W.x,W.z,B.t.x)- 0.03;
}
#include water/motes
@fragment fn fs(v:FS)-> @location(0)vec4f{
let px = vec2i(v.pos.xy);let c0 = textureLoad(tScene,px,0).rgb;let wet = wetPx(px);var col = c0;
if(wet){
let r = rayOf(v.pos.xy);let kl = length(r);let R = r / kl;let dist = min(textureLoad(tLin,px,0).r * kl,U.a.w);let N = U.a.z;let e = ign(v.pos.xy,F.time.z);let S2 = B.l.xyz;let mu = dot(R,S2);let ph =(phaseW(mu)+ hg(mu,0.90)* 1.6)* U.b.z;let sh = S2.z / max(S2.y,0.2);
let cs = textureSampleLevel(tCShadow,sLin,vec2f(0.5),0.0).r;let sun = F.sunE.xyz * cs;let amb = textureSampleLevel(tIrr,sLin,vec3f(0.0,1.0,0.0),0.0).rgb * INV_PI;let Ed = sun *(F.sun.y * 0.95)+ amb * PI * 0.93;let k = cutNear(F.cam.x + R.x * 4.0,F.cam.z + R.z * 4.0,B.t.x);let tk = tauOfCut(k);var L = vec3f(0.0);var T = vec3f(1.0);var t0 = 0.0;
for(var i = 0.0;i < N;i += 1.0){
let t1 = dist * pow((i + 1.0)/ N,1.5);let t = mix(t0,t1,e);let dt = t1 - t0;t0 = t1;let p = F.cam.xyz + R * t;let c = secOf(k,p);let cav = hollow(c)&& p.y < c.low;let h0 = max(select(c.top - p.y,(c.top - c.und)+(c.low - p.y),cav),0.0);if(h0 <= 0.0 ||(hollow(c)&& p.y > c.low && p.y < c.und)){continue;}
let c1 = secOf(k,p + vec3f(0.0,0.0,sh * h0 * 0.6));let lw = mix(h0,min(h0,max(c1.top - p.y,0.0)),0.7)/ max(S2.y,0.3);
var air = 0.0;let brk = smoothstep(B.k.w - 2.0,B.k.w + 2.5,p.z);if(brk > 0.0){let ag = ageAt(tk -(p.x - k.x)/(B.s.z * B.s.w),p.z);if(ag < 9.0){let pd = 0.35 + 1.5 *(1.0 - exp(-ag / 0.9));let q = vec3f(p.x,p.y - ag * 0.35,p.z)* 1.15;let n = vnoise3(q)* 0.55 + vnoise3(q * 2.3 + 5.0)* 0.30 + vnoise3(q * 5.1 + 9.0)* 0.15;air = brk * exp(-ag / 3.0)* smoothstep(-0.10,0.45,n + 0.75 * exp(-h0 / pd)- 0.38 - ag * 0.03)* exp(-h0 /(pd * 1.6));}}
let bs = B.c.xyz + vec3f(1.9,2.05,2.08)*(air * U.b.y);let ex = B.a.xyz + bs * mix(0.35,0.22,saturate(air * 2.0));let c0a = causAt(p.xz + S2.xz / S2.y * h0,h0,1.6 + t * 0.05,B.k.y);let ca = mix(1.0,c0a * mix(1.0,c0a,0.6),B.l.w * U.b.x * smoothstep(0.02,0.3,h0)* exp(-t * 0.03));
let Ls = sun * 0.95 * exp(-(B.a.xyz + B.c.xyz * 0.35)* lw);let dp = max(max(c.top,c.low)- bedY(p.z),0.2);let c2 = B.a.xyz + B.c.xyz * 0.35;let Lb = Ed * exp(-c2 *(dp * 1.15))* 0.115;let La = amb * exp(-c2 *(h0 * 1.2))* 0.5;let a = exp(-ex * dt);
let src = bs *(Ls *(ph * ca + 0.085 * saturate(air * 1.5))+(La + Lb)* mix(0.55,1.6,saturate(air * 1.5)));L += T *(src / ex)*(vec3f(1.0)- a);T *= a;if(T.y < 0.01){break;}
}
col = c0 * T + L;
if(U.b.w > 0.0){let hc = max(surfTop(F.cam.x,F.cam.z,B.t.x)- F.cam.y,0.0);col +=(sun * exp(-(B.a.xyz + B.c.xyz)* hc * 1.2)*(hg(mu,0.75)+ 0.05)+ amb * 0.6)*(motes(R,dist,2.0 * F.up.w * F.size.w)* U.b.w);}
}
if(U.a.y > 0.5){
let u = F.size.y / 1080.0;let M = i32(32.0 * u);var m = vec4f(0.0);var xy = 0.0;
for(var i = 0;i < 5;i++){
let x = select(-1,1,(i & 1)== 0)*((i + 1)/ 2)* i32(6.0 * u);var a = -M;var b = M;var up = false;var ok = true;
for(var j = 0;j < 9;j++){let h = select(select((a + b)/ 2,M,j == 1),-M,j == 0);let q = wetPx(px + vec2i(x,h));if(j == 0){up = q;}else if(j == 1){if(q == up){ok = false;break;}}else if(q == up){a = h;}else{b = h;}if(j > 1 && b - a < 2){break;}}
if(!ok){if(i == 0){break;}continue;}let q = vec2f(f32(x),f32(a + b)* 0.5);m += vec4f(1.0,q,q.x * q.x);xy += q.x * q.y;
}
if(m.x > 0.5){
let D = m.x * m.w - m.y * m.y;let g = select(0.0,(m.x * xy - m.y * m.z)/ max(D,1e-3),D > 1.0);let d = abs((m.z - g * m.y)/ m.x)/ sqrt(1.0 + g * g)/ u;
let s = textureSampleLevel(tScene,sLin,v.uv - vec2f(0.0,0.03),3.0).rgb;col = mix(col,mix(s,col,smoothstep(1.5,9.0,d))* vec3f(0.42,0.50,0.52),0.93 *(1.0 - smoothstep(0.8,11.0,d)));
}
}
return vec4f(min(max(col,vec3f(0.0)),vec3f(20000.0)),1.0);
}`,"../shaders/surf/wave.wgsl":`struct SurfP{
s:vec4f,
t:vec4f,
r:vec4f,
q:vec4f,
e:vec4f,
b:vec4f,
h:vec4f,
a:vec4f,
c:vec4f,
g:vec4f,
k:vec4f,
l:vec4f,
m:vec4f,
v:vec4f
}
var<uniform> B:SurfP;
var tWave:texture_2d<f32>;
var tProf:texture_2d<f32>;
var tRow:texture_2d<f32>;
fn wob1(u:f32,n:i32,k:i32)-> f32{let q = u * f32(n);let i = i32(floor(q));let f = fract(q);let a = hash12(vec2i(((i % n)+ n)% n,k));let b = hash12(vec2i((((i + 1)% n)+ n)% n,k));return mix(a,b,f * f * f *(f *(f * 6.0 - 15.0)+ 10.0))* 2.0 - 1.0;}
fn wob(x:f32)-> f32{let u = x /(B.s.z * B.t.y);return wob1(u,9,3)* 0.20 + wob1(u,44,9)* 0.045;}
fn tauOf(x:f32,i:f32,t:f32)-> f32{return(t - i * B.t.y - x / B.s.z)/ B.s.w + B.q.x + wob(x);}
fn baseWave(x:f32,t:f32)-> f32{return round((t - x / B.s.z)/ B.t.y);}
fn rowOf(tau:f32)-> f32{return clamp(select(B.r.x - 1.0 +(tau - B.q.x)/ B.r.w,tau / B.r.z,tau <= B.q.x),0.0,B.r.y - 1.0);}
struct Cub{i:vec4<i32>,w:vec4f,d:vec4f}
fn cubic(r:f32)-> Cub{
let n = i32(B.r.y)- 1;let i = i32(floor(r));let f = r - f32(i);let f2 = f * f;let f3 = f2 * f;var o:Cub;o.i = clamp(vec4<i32>(i - 1,i,i + 1,i + 2),vec4<i32>(0),vec4<i32>(n));
o.w = vec4f(-0.5 * f3 + f2 - 0.5 * f,1.5 * f3 - 2.5 * f2 + 1.0,-1.5 * f3 + 2.0 * f2 + 0.5 * f,0.5 * f3 - 0.5 * f2);o.d = vec4f(-1.5 * f2 + 2.0 * f - 0.5,4.5 * f2 - 5.0 * f,-4.5 * f2 + 4.0 * f + 0.5,1.5 * f2 - f);return o;
}
fn refOf(tau:f32)-> vec2f{
let te = B.q.x +(B.r.y - B.r.x)* B.r.w;if(tau <= 0.0){return vec2f(textureLoad(tRow,vec2i(0,0),0).r + B.q.y * tau,B.q.y);}if(tau >= te){return vec2f(textureLoad(tRow,vec2i(i32(B.r.y)- 1,0),0).r + B.q.z *(tau - te),B.q.z);}
let c = cubic(rowOf(tau));let v = vec4f(textureLoad(tRow,vec2i(c.i.x,0),0).r,textureLoad(tRow,vec2i(c.i.y,0),0).r,textureLoad(tRow,vec2i(c.i.z,0),0).r,textureLoad(tRow,vec2i(c.i.w,0),0).r);return vec2f(dot(v,c.w),dot(v,c.d)/ select(B.r.w,B.r.z,tau <= B.q.x));
}
fn zOf(r:f32)-> f32{return B.t.z + B.s.y *(r - B.t.w);}
fn zcAt(tau:f32)-> f32{return zOf(refOf(tau).x);}
fn ampOf(z:f32)-> f32{return mix(0.40,1.0,smoothstep(B.t.z - 175.0,B.t.z - 62.0,z))* mix(1.0,0.52,smoothstep(B.t.z + 18.0,B.h.x,z));}
fn bedY(z:f32)-> f32{let o = max(B.b.z - z,0.0);let d = mix(B.b.x,B.b.y,smoothstep(B.b.z,B.b.w,z))+ o *(0.03 + 0.0011 * o);let f = 0.105 * z;let k = 0.5;let h = max(k - abs(f + d),0.0)/ k;return max(-d,f)+ h * h * k * 0.25;}
fn reefAt(p:vec2f)-> f32{
let k = smoothstep(B.h.x - 5.0,B.h.x - 20.0,p.y);if(k <= 0.0){return 0.0;}let a = p.x / 99.313;let q = vec3f(cos(a)* 99.313,sin(a)* 99.313,p.y);let n = vnoise3(q / 24.0 + 3.7)* 0.62 + vnoise3(q / 9.7 + 9.1)* 0.34 + vnoise3(q / 3.6 + 17.3)* 0.20;
return smoothstep(0.12,0.26,n + 0.14 * exp(-sq((p.y - B.b.w + 3.0)/ 7.0)))* k;
}
fn coral(p:vec2f)-> vec3f{let a = gnoise(p * 0.8)* 0.5 + 0.5;let b = gnoise(p * 3.1 + 7.0)* 0.5 + 0.5;return mix(vec3f(0.075,0.058,0.030),vec3f(0.20,0.165,0.105),a * a * 0.8 + b * 0.35);}
struct Sec{top:f32,und:f32,low:f32}
fn secAt(dz:f32,row:f32,amp:f32)-> Sec{
let u = dz / B.s.y;var a = clamp((u - B.e.x)* B.e.y,0.001,0.999)* 0.5;if(abs(u)< 1.58){a = 0.5 +(u + 1.6)/ 6.4;}let e = textureSampleLevel(tProf,sLin,vec2f(a,(row + 0.5)/ B.r.y),0.0).xyz *(B.s.x * amp * smoothstep(B.e.x,B.e.x + 4.0,u));var o:Sec;o.top = e.x;o.und = e.y;o.low = e.z;if(abs(u)> 1.5){let t = select(e.x,e.z,u > 0.0);o.top = t;o.und = t;o.low = t;return o;}
let i = i32(floor(row));let r0 = textureLoad(tRow,vec2i(i,0),0).yz;let r1 = textureLoad(tRow,vec2i(min(i + 1,i32(B.r.y)- 1),0),0).yz;let ab = mix(r0,r1,fract(row));if(u > ab.x){o.top = e.z;o.und = e.z;}else if(u < ab.y){o.und = e.x;o.low = e.x;}return o;
}
struct Cut{x:f32,row:f32,dr:f32,zc:f32,amp:f32}
fn cutOf(x:f32,tau:f32,zc:f32,amp:f32)-> Cut{var k:Cut;k.x = x;k.row = rowOf(tau);k.dr = 1.0 /(B.s.z * B.s.w)/ select(B.r.w,B.r.z,tau <= B.q.x);k.zc = zc;k.amp = amp;return k;}
fn secOf(k:Cut,q:vec3f)-> Sec{let ex = q.x - k.x;return secAt(q.z - k.zc + ex * B.a.w,clamp(k.row - ex * k.dr,0.0,B.r.y - 1.0),k.amp);}
fn hollow(e:Sec)-> bool{return e.und > e.low + 0.02;}
fn slab(k:Cut,q:vec3f,D:vec3f,e:f32)-> f32{
let L = min((B.s.x * 0.66 * k.amp + 0.3 - q.y)/ max(D.y,0.08),26.0);if(L <= 0.0){return 0.0;}let n = 9.0;let st = L / n;let w = max(st * D.y,0.04);var s = 0.0;
for(var i = 0.0;i < n;i += 1.0){let r = q + D *(st *(i + e));let c = secOf(k,r);s += saturate((c.low - r.y)/ w + 0.5);if(hollow(c)){s += saturate(min(c.top - r.y,r.y - c.und)/ w + 0.5);}}return s * st;
}
fn cutNear(x:f32,z:f32,t:f32)-> Cut{let i = baseWave(x,t);var o = cutOf(x,0.0,1e6,1.0);for(var j = -1;j <= 1;j++){let tau = tauOf(x,i + f32(j),t);let zc = zcAt(tau);if(abs(z - zc)< abs(z - o.zc)){o = cutOf(x,tau,zc,ampOf(zc));}}return o;}
fn surfTop(x:f32,z:f32,t:f32)-> f32{let i = baseWave(x,t);var h = 0.0;for(var k = -1;k <= 1;k++){let tau = tauOf(x,i + f32(k),t);let zc = zcAt(tau);h += secAt(z - zc,rowOf(tau),ampOf(zc)).top;}return h;}
fn ageAt(tau:f32,z:f32)-> f32{
let r =(z - B.k.z - B.t.z)/ B.s.y + B.t.w;let r0 = textureLoad(tRow,vec2i(0,0),0).r;let r1 = textureLoad(tRow,vec2i(i32(B.r.y)- 1,0),0).r;let te = B.q.x +(B.r.y - B.r.x)* B.r.w;var tp:f32;
if(r <= r0){tp =(r - r0)/ B.q.y;}else if(r >= r1){tp = te +(r - r1)/ B.q.z;}else{let u =(r - r0)/(r1 - r0)* 511.0;let i = i32(floor(u));tp = mix(textureLoad(tRow,vec2i(i,1),0).r,textureLoad(tRow,vec2i(min(i + 1,511),1),0).r,fract(u));}
let P = B.t.y / B.s.w;var a = tau - tp;a -= floor(a / P)* P;return a * B.s.w;
}
fn foamOf(a:f32)-> f32{return(1.00 * exp(-a / 2.8)+ 1.20 * exp(-a / 30.0))* 1.25;}
fn tauOfCut(k:Cut)-> f32{let s = k.row - B.r.x + 1.0;return B.q.x + s * select(B.r.w,B.r.z,s < 0.0);}`,"../shaders/surf/wet.wgsl":`#include surf/wave
var sWave:sampler;
#include water/causmap
#include surf/swashmap
fn wetAt(W:vec3f,n:vec3f,dist:f32,e:f32)-> Wet{
var o:Wet;o.d = 0.0;o.w = 0.0;o.c = 1.0;o.l = -1.0;if(W.y > 2.2){return o;}if(W.z < B.c.w){o.d = max(-W.y,0.0);o.w = 1.0;return o;}
if(W.z > B.h.x + 1.2){
if(W.z > B.m.z){return o;}let s = textureSampleLevel(tSw,sWX,swUV(W.xz),max(log2(dist * F.up.w * 2.0 * F.size.w / 0.13),0.0));o.w = saturate(s.z * 1.15);if(s.w < 0.002){return o;}o.w = 1.0;o.d = s.w;let fq = max(dist * F.up.w * 2.0 * F.size.w,0.001)/ B.k.y * 512.0;let qq = W.xz + B.l.xz / B.l.y * s.w;o.c = mix(1.0,causAt(qq,s.w,max(log2(fq),0.0)+ 0.6,B.k.y),B.l.w * smoothstep(0.01,0.12,s.w)* mix(1.0,0.45,smoothstep(8.0,60.0,dist)))*(1.0 - 0.55 * saturate(s.x));return o;
}
let h = surfTop(W.x,min(W.z,B.h.x),B.t.x);let d = h - W.y;o.w = 1.0 - smoothstep(0.05,0.5,-d);if(d <= 0.0){return o;}let k = cutNear(W.x,W.z,B.t.x);let c = secOf(k,W);o.d = select(d,max(c.low - W.y,0.0)+ max(c.top - c.und,0.0),hollow(c));o.l = d / B.l.y;if(abs(W.z - k.zc)< B.s.y * 3.0){o.l = slab(k,W,B.l.xyz,e);}
let fp = max(dist * F.up.w * 2.0 * F.size.w,0.001)/ B.k.y * 512.0;let q = W.xz + B.l.xz / B.l.y * d;o.c = mix(1.0,causAt(q,d,max(log2(fp),0.0)+ 0.6,B.k.y),B.l.w * exp(-d * 0.05)* mix(1.0,0.45,smoothstep(8.0,60.0,dist)));return o;
}`,"../shaders/surf/white.wgsl":`fn puff(p:vec3f)-> f32{let a = vnoise3(p)* 0.5 + 0.5;let b = abs(vnoise3(p * 2.17 + 5.3));let c = abs(vnoise3(p * 4.6 + 11.7));return a * 0.62 + b * 0.42 + c * 0.22;}
fn puffQ(x:f32,s:f32,t:f32)-> vec3f{return vec3f(x * 0.62,s * 0.70 - t * 1.9,t * 0.85 + x * 0.05);}
fn vnoise3g(p:vec3f)-> vec3f{
let i = vec3i(floor(p));let f = fract(p);let u = f * f * f *(f *(f * 6.0 - 15.0)+ 10.0);let d = 60.0 * f * f *(f *(f - 2.0)+ 1.0);
let x = vec4u(vec2u(bitcast<u32>(i.x)),vec2u(bitcast<u32>(i.x)))+ vec4u(0u,1u,0u,1u);let y = bitcast<u32>(i.y);let z = bitcast<u32>(i.z);let hz = pcg4(vec4u(z,z + 1u,0u,0u));let hy = pcg4(vec4u(y,y + 1u,y,y + 1u)+ vec4u(hz.x,hz.x,hz.y,hz.y));
let h = mix(u2f4(pcg4(x + vec4u(hy.x,hy.x,hy.y,hy.y))),u2f4(pcg4(x + vec4u(hy.z,hy.z,hy.w,hy.w))),u.z);let a = mix(h.x,h.y,u.x);let b = mix(h.z,h.w,u.x);return vec3f(mix(a,b,u.y)* 2.0 - 1.0,mix(h.y - h.x,h.w - h.z,u.y)* d.x,(b - a)* d.y);
}
fn puffG(p:vec3f,fp:f32)-> vec3f{
let a = vnoise3g(p);var o = vec3f(a.x * 0.5 + 0.5,a.yz * 0.5)* 0.62;let k = 1.0 - smoothstep(vec2f(0.30),vec2f(0.75),fp * vec2f(2.17,4.6));o.x += 0.27 *(0.42 *(1.0 - k.x)+ 0.22 *(1.0 - k.y));
if(k.x > 0.0){let b = vnoise3g(p * 2.17 + 5.3);let m = sqrt(b.x * b.x + 0.004);o += vec3f(m,b.yz *(b.x / m * 2.17))*(0.42 * k.x);}if(k.y > 0.0){let c = vnoise3g(p * 4.6 + 11.7);let m = sqrt(c.x * c.x + 0.004);o += vec3f(m,c.yz *(c.x / m * 4.6))*(0.22 * k.y);}return o;
}
#include water/rewind
fn lumps(p:vec2f,U:vec2f,t:f32,fp:f32)-> vec3f{
let sc = vec2f(1.30,1.68);var o = vec3f(0.0);for(var k = 0;k < 2;k++){let r = rewind(t,1.6,k);let q =(p - U * r.z)* sc + r.xy * 61.0;let g = puffG(vec3f(q,t * 0.55 + f32(k)* 17.3),fp * 1.5);o += vec3f(g.x - 0.48,g.yz * sc)* r.w;}return o;
}`,"../shaders/water/causmap.wgsl":`var tCaus:texture_2d<f32>;
fn causAt(p:vec2f,d:f32,lod:f32,tile:f32)-> f32{
let c = textureSampleLevel(tCaus,sWave,p / tile,lod);if(d < 0.35){return mix(1.0,c.r,max(d,0.0)/ 0.35);}if(d < 1.1){return mix(c.r,c.g,(d - 0.35)/ 0.75);}if(d < 3.2){return mix(c.g,c.b,(d - 1.1)/ 2.1);}return mix(c.b,c.a,saturate((d - 3.2)/ 4.8));
}`,"../shaders/water/caustic.wgsl":`#include lib/common
struct CauP{
a:vec4f,
s:vec4f,
d:vec4f,
w:vec4f
}
var<uniform> P:CauP;
struct VO{@builtin(position)pos:vec4f,@location(0)o:vec2f}
fn slopeAt(p:vec2f)-> vec2f{
var s = vec2f(0.0);let n = 44;
for(var i = 0;i < n;i++){
let h = hash32(vec2i(i,71));let l = P.w.z * pow(0.06,(f32(i)+ h.x)/ f32(n));let a = P.w.x +(h.y - 0.5)* 2.0 * P.w.y *(0.6 + 1.2 * h.z);let m = round(vec2f(sin(a),-cos(a))*(P.a.x / l));let mm = dot(m,m);if(mm < 0.5){continue;}
let kv = m *(TAU / P.a.x);let k = sqrt(mm)* TAU / P.a.x;let ph = dot(kv,p)- sqrt(9.81 * k)* P.a.y + h.z * 57.0;let c = cos(ph);let e = exp(0.45 *(c - 1.0));s += kv / k *(-sin(ph)* e * 0.052 * P.s.w);
}
return s;
}
@vertex fn vs(@builtin(vertex_index)vi:u32,@builtin(instance_index)ii:u32)-> VO{
let g = vec2f(f32(vi >> 1u),f32(ii)+ f32(vi & 1u))/ P.a.z;let u = g *(1.0 + 2.0 * P.a.w)- P.a.w;let p = u * P.a.x;let s = slopeAt(p);let n = normalize(vec3f(-s.x,1.0,-s.y));
let t = refract(-P.s.xyz,n,1.0 / 1.34);let t0 = refract(-P.s.xyz,vec3f(0.0,1.0,0.0),1.0 / 1.34);let q = p +(t.xz / max(-t.y,0.2)- t0.xz / max(-t0.y,0.2))* DEP;var o:VO;o.o = p;o.pos = vec4f(q / P.a.x * vec2f(2.0,-2.0)+ vec2f(-1.0,1.0),0.5,1.0);return o;
}
@fragment fn fs(v:VO)-> @location(0)vec4f{let a = dpdx(v.o);let b = dpdy(v.o);let tx = P.a.x / P.w.w;return vec4f(min(abs(a.x * b.y - a.y * b.x)/(tx * tx),24.0));}`,"../shaders/water/foamlook.wgsl":`var tFoamTex:texture_2d<f32>;
struct Foam{a:f32,r:f32,air:f32,age:f32}
fn rot(p:vec2f,a:f32)-> vec2f{let c = cos(a);let s = sin(a);return vec2f(c * p.x + s * p.y,c * p.y - s * p.x);}
fn ft(q:vec2f,z:f32,gx:vec2f,gy:vec2f)-> vec4f{return textureSampleGrad(tFoamTex,sWave,q / z,gx / z,gy / z);}
struct Pat{a:vec4f,b:vec4f,c:vec4f,e:vec4f,st:f32,fp:f32}
fn pattern(q0:vec2f,gx0:vec2f,gy0:vec2f,ang:f32)-> Pat{
let q = rot(q0,ang);let gx = rot(gx0,ang);let gy = rot(gy0,ang);var p:Pat;p.fp = max(length(gx),length(gy));p.a = ft(q,6.3,gx,gy);p.b = ft(q.yx + 3.1,2.17,gx.yx,gy.yx);p.c = ft(q + 11.7,23.0,gx,gy);p.e = ft(q.yx * vec2f(1.0,-1.0)+ 1.7,0.83,gx.yx,gy.yx);p.st = ft(q +(vec2f(p.a.b,p.a.r)- 0.5)* vec2f(3.2,1.5)+(vec2f(p.b.b,p.b.r)- 0.5)* vec2f(1.2,0.7),31.0,gx,gy).b;return p;
}
fn ragged(p:Pat)-> vec2f{return(vec2f(p.c.r,p.c.b)- 0.5)* 2.6 +(vec2f(p.a.r,p.a.b)- 0.5)* 1.3 +(vec2f(p.b.r,p.b.b)- 0.5)* 0.45;}
fn billow(p:Pat)-> f32{return p.c.a * 0.26 + p.a.a * 0.085 + p.b.a * 0.026 + p.e.a * 0.008;}
fn billowAt(q0:vec2f,gx0:vec2f,gy0:vec2f,ang:f32)-> f32{let q = rot(q0,ang);let gx = rot(gx0,ang);let gy = rot(gy0,ang);return ft(q + 11.7,23.0,gx,gy).a * 0.26 + ft(q,6.3,gx,gy).a * 0.085 + ft(q.yx + 3.1,2.17,gx.yx,gy.yx).a * 0.026 + ft(q.yx * vec2f(1.0,-1.0)+ 1.7,0.83,gx.yx,gy.yx).a * 0.008;}
struct Lace{cov:f32,thick:f32,h:f32,tone:f32}
fn fringe(p:Pat,l0:Lace,b:f32)-> Lace{
var l = l0;let A = 1.0 - exp(-1.5 * b);let n = p.b.g * 0.44 + p.e.g * 0.38 + p.a.g * 0.18;let fz = smoothstep(0.01,0.35,p.fp);let e = mix(0.09,0.40,fz);let m = 0.60 * A - 0.92 * n - 0.30 *(p.a.r - 0.35);
let t = smoothstep(-0.04,0.34,m);let c = smoothstep(-e,e,m)* smoothstep(0.03,0.40,A)* mix(0.50,0.92,t);l.thick = max(l.thick * mix(0.6,1.0,smoothstep(0.35,0.95,l.cov)),t * 0.75);l.cov = max(l.cov,c);return l;
}
fn lace(p:Pat,f:Foam,gale:f32)-> Lace{
let T = p.a.r * 0.34 + p.b.r * 0.28 + p.c.r * 0.22 + p.e.r * 0.16;let net = p.a.g * 0.46 + p.b.g * 0.34 + p.e.g * 0.20;let F1 = 1.0 - exp(-1.05 * f.r);let Fs = F1 * mix(1.0,0.16 + 1.75 * p.st * p.st,gale);let fz = smoothstep(0.02,0.9,p.fp);
let A = 1.0 - exp(-1.55 * f.a);let pa = 0.14 + 0.62 * smoothstep(0.18,0.82,T)+ 0.34 * net *(1.0 - 0.75 * smoothstep(0.6,1.0,A));let ea = 0.075 + 0.30 * fz;let ca = smoothstep(-ea,ea,1.12 * A - pa)* smoothstep(0.02,0.16,A);
let pr = 0.80 * net + 0.36 * T - 0.05;let er = mix(0.13,0.065,f.age)+ 0.30 * fz;let dens = Fs * mix(0.62,0.86,smoothstep(0.35,0.9,F1));let md = dens - pr;let cr = smoothstep(-er,er,md)* mix(mix(0.30,0.66,f.age),0.82,smoothstep(0.10,0.80,F1))* smoothstep(0.03,0.25,Fs);let tr = smoothstep(0.04,0.46,md)*(1.0 - fz * 0.6);
let mean = 0.66 * A * A + 0.30 * Fs *(1.0 - A);let far = smoothstep(0.7,5.0,p.fp);var o:Lace;o.cov = mix(max(ca,cr),mean,far);o.thick = saturate(max(ca *(0.25 + 0.75 * A),cr * max(tr,0.25 * F1)));o.h = p.c.a * 0.25 + p.a.a * 0.33 + p.b.a * 0.27 + p.e.a * 0.15;o.tone = T;return o;
}`,"../shaders/water/mirror.wgsl":`struct Cam2{view:mat4x4f,proj:mat4x4f,viewProj:mat4x4f,invViewProj:mat4x4f,viewProjN:mat4x4f,prevViewProjN:mat4x4f,cam:vec4f,prevCam:vec4f,right:vec4f,up:vec4f,fwd:vec4f,sun:vec4f,sunE:vec4f,size:vec4f,jitter:vec4f,time:vec4f,wind:vec4f,amb:vec4f}
var<uniform> M:Cam2;
var tRefl:texture_2d<f32>;
var tReflZ:texture_2d<f32>;
fn refl(W:vec3f,R:vec3f,lod:f32,mist:vec3f,fg:vec2f)-> vec3f{
var t = 400.0;var uv = vec2f(0.0);for(var i = 0;i < 3;i++){let c = M.viewProj * vec4f(W + R * t,1.0);uv = clamp(c.xy / max(c.w,1e-3)* vec2f(0.5,-0.5)+ 0.5,vec2f(0.0015),vec2f(0.9985));let z = textureLoad(tReflZ,vec2i(uv * M.size.xy),0).r;if(z > 9e5){break;}let n =(uv - M.jitter.xy)* vec2f(2.0,-2.0)+ vec2f(-1.0,1.0);let q = M.cam.xyz +(M.fwd.xyz + M.right.xyz *(n.x * M.right.w)+ M.up.xyz *(n.y * M.up.w))* z;t = clamp(length(q - W),0.05,20000.0);}
let u = fg.y * R.y;let od = fg.x * select((1.0 - exp(-u * t))/ u,t,u * t < 0.01);let k = exp(-od);return textureSampleLevel(tRefl,sLin,uv,lod).rgb * k + mist *(1.0 - k);
}`,"../shaders/water/motes.wgsl":`fn motes(R:vec3f,far:f32,px:f32)-> f32{
var s = 0.0;var d = 0.28;
for(var i = 0;i < 7;i++){if(d > far){break;}let c = d * 0.105;let w = F.cam.xyz + R * d + vec3f(0.16 * sin(F.time.x * 0.55),0.05 * sin(F.time.x * 0.83 + 1.0),0.20 * sin(F.time.x * 0.48 + 2.0));let k = vec3i(floor(w / c));let h = hash33(k + vec3i(i * 131));let o =(vec3f(k)+ 0.25 + 0.5 * h)* c -(w - R * d);let m = length(o - R * dot(o,R));let r = 0.00030 + 0.0011 * h.x * h.x * h.y;let rr = max(r,px * d * 0.75);s += smoothstep(rr,rr * 0.25,m)* sq(r / rr)* exp(-d * 0.18);d *= 1.62;}
return s;
}`,"../shaders/water/optics.wgsl":`const N_W = 1.34;
fn fresnelW(c0:f32)-> f32{let c = max(c0,1e-4);let g = sqrt(N_W * N_W - 1.0 + c * c);let a =(g - c)/(g + c);let b =(c *(g + c)- 1.0)/(c *(g - c)+ 1.0);return 0.5 * a * a *(1.0 + b * b);}
fn fresnelUp(c0:f32)-> f32{let c = max(c0,1e-4);let g2 = 1.0 /(N_W * N_W)- 1.0 + c * c;if(g2 <= 0.0){return 1.0;}let g = sqrt(g2);let a =(g - c)/(g + c);let b =(c *(g + c)- 1.0)/(c *(g - c)+ 1.0);return 0.5 * a * a *(1.0 + b * b);}
fn hg(mu:f32,g:f32)-> f32{let d = 1.0 + g * g - 2.0 * g * mu;return 0.0795775 *(1.0 - g * g)/(d * sqrt(max(d,1e-6)));}
fn phaseW(mu:f32)-> f32{return hg(mu,0.86)* 0.72 + 0.0795775 * 0.28;}
struct Facets{m:vec2f,v:vec3f}
fn slopePdf(s:vec2f,f:Facets)-> f32{let d = s - f.m;let det = max(f.v.x * f.v.y - f.v.z * f.v.z,1e-12);let q =(f.v.y * d.x * d.x - 2.0 * f.v.z * d.x * d.y + f.v.x * d.y * d.y)/ det;return exp(-0.5 * min(q,80.0))/(TAU * sqrt(det));}
fn areaOf(V:vec3f,f:Facets)-> f32{
let u = V.y - dot(V.xz,f.m);let s = sqrt(max(f.v.x * V.x * V.x + 2.0 * f.v.z * V.x * V.z + f.v.y * V.z * V.z,1e-8));let t = clamp(u / s,-6.0,6.0);
let e = 1.0 /(1.0 + 0.33267 * abs(t));let tail = exp(-0.5 * t * t)* 0.3989423 * e *(0.4361836 + e *(-0.1201676 + 0.9372980 * e));let cdf = select(tail,1.0 - tail,t > 0.0);
return max(u * cdf + s * 0.3989423 * exp(-0.5 * t * t),1e-4);
}
struct SunR{L:f32,H:vec3f,F:f32}
fn sunGlitter(V:vec3f,S:vec3f,f:Facets,area:f32)-> SunR{
var o:SunR;let h = normalize(V + S);o.H = h;o.F = fresnelW(max(dot(V,h),0.0));o.L = 0.0;if(h.y < 0.02){return o;}
let s = -h.xz / h.y;let sh = min(1.0,max(S.y,0.0)/ areaOf(S,f));o.L = o.F * slopePdf(s,f)/(4.0 * h.y * h.y * h.y * h.y * area)* sh;
return o;
}
fn poisson(l:f32,u:f32)-> f32{let e = exp(-l);let s1 = e + e * l;let s2 = s1 + e * l * l * 0.5;let few = select(select(select(3.0,2.0,u <= s2),1.0,u <= s1),0.0,u <= e);let w = clamp(u,1e-4,0.9999);let many = max(floor(l + sqrt(l)* log(w /(1.0 - w))* 0.5875 + 0.5),0.0);return select(many,few,l < 1.5);}
struct Glint{L:f32,p:f32}
fn glints(L:f32,Fr:f32,x:vec2f,dx:vec2f,dy:vec2f,A:f32,t:f32)-> Glint{
var o:Glint;o.L = L;o.p = 0.0;let lx = length(dx);let ly = length(dy);let frac = saturate(L * 6.8e-5 / max(Fr,1e-3));let b = smoothstep(20.0,3.0,frac * lx * ly / A)* smoothstep(0.0002,0.0011,sqrt(lx * ly));if(b <= 0.0 || L < 1e-5){return o;}
let e = select(dy,dx,lx > ly);let s = exp2(round(log2(max(min(lx,ly)* 1.2,0.0035))));let n = i32(clamp(ceil(max(lx,ly)/ s),1.0,6.0));let lc = max(frac * s * s / A,1e-9);var k = 0.0;
for(var i = 0;i < n;i++){let c = vec2i(floor((x + e *((f32(i)+ 0.5)/ f32(n)- 0.5))/ s));let q = t * 11.0 + hash12(c)* 7.0;let u = hash33(vec3i(c,i32(floor(q))));let m = poisson(min(lc,14.0),u.x);if(m > 0.0){k += m * sin(PI * fract(q))* 1.5708 * mix(-log(max(u.y,1e-4)),1.0,saturate(m * 0.2));}}
o.L = L *(1.0 - b);o.p = min(L * b * k /(f32(n)* lc),Fr * 1.47e4);return o;
}`,"../shaders/water/rewind.wgsl":`fn rewind(t:f32,T:f32,k:i32)-> vec4f{let ph = t / T + f32(k)* 0.5;let i = floor(ph);return vec4f(fract(i * vec2f(0.37,0.61)+ f32(k)* vec2f(0.5,0.25)),(ph - i - 0.5)* T,sin(PI *(ph - i)));}`,"../shaders/water/ripple.wgsl":`#include lib/common
#include lib/fullscreen
struct RiP{p:vec4f}
var<uniform> P:RiP;
@fragment fn fs(v:FS)-> @location(0)vec4f{
var s = vec2f(0.0);var h = 0.0;let q = v.uv * TAU;let n = 72;
for(var i = 0;i < n;i++){
let u = hash32(vec2i(i,i32(P.p.w)));let l = P.p.y * pow(P.p.z / P.p.y,(f32(i)+ u.x)/ f32(n));let k = P.p.x / l;let a = u.y * TAU;let m = round(vec2f(cos(a),sin(a))* k);if(dot(m,m)< 0.5){continue;}let km = length(m)* TAU / P.p.x;let ph = dot(m,q)+ u.z * TAU;
let amp = 0.0105 * pow(l / 0.1,1.25)* 0.35;let c = cos(ph);let e = exp(0.55 *(c - 1.0));h += amp *(e * 1.6 - 1.0);s += -sin(ph)* e * 0.88 * amp * m * TAU / P.p.x;
}
return vec4f(s,h,dot(s,s));
}`})),K=(e,t={})=>ie(e,{...t,shaders:G});export{W as n,K as t};