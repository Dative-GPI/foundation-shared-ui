import{a4 as fe,r as C,c as G,_ as $,K as we,O as It,bB as ge,bC as J,bD as me,a9 as De,ab as xe,bE as Ut,ah as ht,am as Rt,an as de,at as Y,ap as L,b6 as Ot,b as B,au as j,av as W,ar as Pt,F as jt,aB as Wt,s as Kt}from"./iframe-t61Uw_wq.js";import{u as kt,v as Jt}from"./visibility-435H74pI.js";import{u as Yt}from"./useAnimationFrame-Db3CZpna.js";import{C as Te}from"./composableFactory-BtcDWE_P.js";import{D as Qt,c as Xt}from"./deviceOrganisationDetails-D8wIMXJc.js";import{M as Zt}from"./modelDetails-DjLhYWYo.js";import{M as zt}from"./modelInfos-C734A82I.js";import{u as _t,a as ea}from"./useClientTable-BTXR7G2m.js";import{u as Ee}from"./FSFadeOut-BdgjL3bs.js";import{_ as ta}from"./FSVirtualTableUI-CS6KwClb.js";import{_ as F}from"./FSButton-CuKpbHj0.js";import{F as Be}from"./FSCol-Cd028VgW.js";import{_ as Q}from"./FSRow-COLt22nu.js";import{_ as K}from"./FSText-nVm17Fai.js";import"./preload-helper-Dp1pzeXC.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./sort-CPeRX7o5.js";import"./searchTools-BJkFNaqN.js";import"./useBreakpoints-DEqbQhD1.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./FSVirtualGrid-BZp1bV3s.js";import"./cssVars-Df80_vAn.js";import"./index-sRNaK4U3.js";import"./FSFilterButton-c3rxmKJk.js";import"./FSSearchField-C5wJ3yoM.js";import"./FSTextField-Chtw2UzX.js";import"./FSBaseField-DASBNasu.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./useRules-DlGsDjNf.js";import"./VInput-DKV57nUl.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./index-DlWtMRhC.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./intersectionObserver-Bn79pqEF.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./forwardRefs-C-GTDzx5.js";import"./index-r4WpFvsW.js";import"./props-CkbQL5BV.js";import"./FSDivider-Di3KAhkh.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./VProgressCircular-BXss7C5q.js";import"./FSChip-G8ZJsiq2.js";import"./FSIcon-CIeoubGq.js";import"./FSMenu-CmDdMMV7.js";import"./VMenu-B65fJ57W.js";import"./VOverlay-D2rmqGIU.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./dialog-transition-Cy5oGBWX.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";function aa(e){return new Promise(t=>setTimeout(t,e))}const oa=({blockSize:e,maxBlocks:t})=>{const a=fe(new Map),n=C(null),s=C(0),l=fe([]),f=G(()=>{const u=n.value??s.value,r=new Array(u).fill(null);for(const[i,c]of a.value)c.forEach((p,D)=>{r[i*e+D]=p});r.length=u;const m=new Set(l.value);return m.size===0?r:r.filter((i,c)=>!m.has(c))}),d=u=>{let r=u;for(const m of l.value)m<=r&&r++;return Math.floor(r/e)},E=u=>a.value.has(u),k=u=>u>=0&&(n.value==null||u*e<n.value),y=({skip:u,take:r},m)=>{const i=u+m.length;s.value=Math.max(s.value,i),m.length<r&&(n.value=Math.min(n.value??i,i))},w=({skip:u,take:r},m)=>{const i=new Set($.compact(f.value).map(p=>p.id)),c=l.value.filter(p=>p<u||p>=u+r);m.forEach((p,D)=>{i.has(p.id)&&c.push(u+D),i.add(p.id)}),l.value=$.sortBy(c)},v=(u,r)=>{const m=c=>Math.max(r.first-c,c-r.last,0),i=$.sortBy([...u.keys()],m).slice(0,Math.max(t,r.last-r.first+1));return new Map(i.map(c=>[c,u.get(c)??[]]))};return{total:n,items:f,blockOf:d,has:E,exists:k,store:(u,r,m)=>{y(u,r),w(u,r);const i=new Map(a.value);$.chunk(r,e).forEach((c,p)=>i.set(u.skip/e+p,c)),a.value=v(i,m)},setTotal:u=>{n.value??(n.value=u)},clear:()=>{a.value=new Map,n.value=null,s.value=0,l.value=[]}}},na=(e,t,a,n)=>{let s={first:0,last:0},l=null,f=!1;const d=i=>i>=s.first&&i<=s.last,E=()=>({first:s.first-1,last:s.last+1}),k=i=>i>=s.first-1&&i<=s.last+1,y=i=>(d(i)||!f)&&k(i)&&a.exists(i)&&!a.has(i),w=()=>$.range(s.first,s.last+1).every(a.has),v=()=>{const i=[...$.range(s.first,s.last+1),s.last+1,s.first-1].find(y);if(i==null)return null;const c={first:i,last:i};for(;y(c.first-1);)c.first--;for(;y(c.last+1);)c.last++;return c},R=()=>new Promise(i=>{const c=we(t,p=>{p||(c(),i())})}),S=async i=>{const c={skip:i.first*n,take:(i.last-i.first+1)*n},p=()=>(l==null?void 0:l.blocks)===i;try{const D=await e(c);if(!p())return;if(t.value){await R();return}f=!1,a.store(c,D.value,E())}catch(D){throw p()&&(f=!0),D}finally{p()&&(l=null)}},T=({first:i,last:c})=>{const p=$.range(i,c+1);return p.some(d)||w()&&p.some(k)};return{show:(i,c)=>(s={first:i,last:c},w()),loadNext:async()=>{if(l!=null&&T(l.blocks))return await l.done.catch($.noop),!0;const i=v();return i==null?!1:(l={blocks:i,done:S(i)},await l.done,!0)},reset:()=>{s={first:0,last:0},l=null,f=!1}}},ia={blockSize:100,maxBlocks:20,scrollDebounce:150,searchDebounce:1e3,toFilters:()=>({})},sa=(e,t,a,n,s={})=>{const{blockSize:l,maxBlocks:f,scrollDebounce:d,searchDebounce:E,toFilters:k}={...ia,...s},y=C(null),w=C(null),{filters:v,shown:R,setFilters:S}=_t(n),T=()=>({...k(R.value),search:y.value||null}),u=()=>{var x;return{sortBy:((x=w.value)==null?void 0:x.key)??null,sortDesc:w.value?w.value.order==="desc":null}};let r=T(),m=u();const i=oa({blockSize:l,maxBlocks:f}),{show:c,loadNext:p,reset:D}=na(x=>e({...r,...m,...x}),t,i,l),A=Ee(),O=Ee();let U=0,P=0;const V=fe(null),b=G(()=>V.value??i.items.value),M=G(()=>i.total.value==null&&i.items.value.length===0),h=G(()=>V.value!=null||M.value),N=G(()=>i.has(0)||i.total.value===0),Ht=async()=>{const x=++P,q=await a(r);x===P&&q.value!=null&&i.setTotal(q.value)},pe=()=>{A.cancel(),U++},Lt=()=>{pe(),i.clear(),D()},ke=async x=>{const q=i.total.value;V.value=b.value.length>0?b.value:null,Lt(),r=T(),m=u(),!x&&q!=null&&i.setTotal(q);try{await Promise.all([p(),x||q==null?Ht():null])}catch(be){throw V.value=null,be}},Ft=async()=>{await ke(!0)},ye=async()=>{const x=!$.isEqual(T(),r);(x||!$.isEqual(u(),m))&&await ke(x)},Mt=async x=>{y.value=x,await new Promise(q=>O.debounce(q,E)),await ye()},qt=async x=>{S(x),await ye()},$t=async x=>{w.value=x,await ye()},Vt=async({first:x,end:q})=>{if(pe(),M.value||x>=q)return;const be=U;c(i.blockOf(x),i.blockOf(q-1))||await new Promise(Nt=>A.debounce(Nt,d));let Se=!0;for(;Se&&be===U;)Se=await p()};return we(N,x=>{x&&(V.value=null)}),It(()=>{pe(),O.cancel()}),{items:b,loading:h,search:y,filters:v,sortBy:w,load:Ft,onUpdateSearch:Mt,onUpdateFilters:qt,onUpdateSortBy:$t,onUpdateRange:Vt}},la=e=>{let t={from:0,to:0,duration:0,startedAt:0};const{start:a,stop:n}=Yt(()=>{const{from:l,to:f,duration:d,startedAt:E}=t,k=Math.min(1,(performance.now()-E)/d);e(Math.round(l+(f-l)*k)),k===1&&n()});return{scroll:(l,f,d)=>{n(),t={from:l,to:f,duration:d,startedAt:performance.now()},a()},stop:n}},he="/api/simulator/device-organisations",St=`${he}/count`,Dt="/api/simulator/models",ra={normal:()=>500,slow:()=>3e3,irregular:e=>e%2===0?1500:100,down:()=>500},Et=503,ca=e=>{var t;return((t=e.response)==null?void 0:t.status)===Et},Ce=(e,t)=>{const a=e-t,n=a<0,s=n?`new-${-a}`:`${a+1}`,l=J[Math.max(a,0)%J.length];return{id:s,index:Math.max(a,0),label:n?`New device ${-a}`:`Device ${a+1}`,code:`D-${s}`,modelId:l.id,modelLabel:l.label,manufacturerLabel:me[Math.max(a,0)%me.length].label}},ua=({id:e,index:t,label:a,code:n})=>{const s=J[t%J.length],l=me[t%me.length];return{...De[t%De.length],id:`device-organisation-${e}`,deviceId:`device-${e}`,label:a,code:n,modelId:s.id,modelLabel:s.label,manufacturerId:l.id,manufacturerLabel:l.label}},da=["label","code","modelLabel","manufacturerLabel"],Ae=e=>{var a;const t=[];return e.forEach((n,s)=>{/^modelsIds\[\d+\]$/.test(s)&&t.push(n)}),{search:((a=e.get("search"))==null?void 0:a.toLowerCase())||null,modelsIds:t,sortBy:da.find(n=>n===e.get("sortBy"))??null,sortDesc:e.get("sortDesc")==="true"}},wa=(e,{search:t,modelsIds:a})=>(t==null||e.label.toLowerCase().includes(t)||e.code.toLowerCase().includes(t))&&(a.length===0||a.includes(e.modelId)),ma=new Intl.Collator("en",{numeric:!0}),va=()=>{const e=C("normal"),t=C(0),a=C(0),n=C([]);let s=0;const l=y=>{t.value=y,a.value=0,n.value=[]},f=y=>{a.value+=y};let d=null;const E=(y,w)=>{const v=a.value,R=JSON.stringify({count:y,added:v,query:w});if((d==null?void 0:d.key)!==R){const S=Array.from({length:y+v},(r,m)=>({position:m,fields:Ce(m,v)})).filter(({fields:r})=>wa(r,w)),{sortBy:T,sortDesc:u}=w;if(T!=null){const r=u?-1:1;S.sort((m,i)=>r*ma.compare(String(m.fields[T]),String(i.fields[T]))||m.position-i.position)}d={key:R,positions:S.map(({position:r})=>r)}}return d.positions},k=async(y,w,v,R)=>{const S=++s,T=ra[e.value](S)*w,u=e.value==="down",r=performance.now();n.value=[{id:S,label:y,status:"waiting",answer:null,duration:null},...n.value];const m=new Promise(A=>v==null?void 0:v.addEventListener("abort",()=>A()));await Promise.race([aa(T),m]);const i=v!=null&&v.aborted?"cancelled":u?"failed":"answered",{data:c,answer:p}=i==="answered"?R():{data:null,answer:null},D=Math.round(performance.now()-r);return n.value=n.value.map(A=>A.id===S?{...A,status:i,answer:p,duration:D}:A),{status:i==="failed"?Et:200,data:c,headers:{}}};return ge(he,(y,w)=>{const v=y.split("?")[1],R=new URLSearchParams(v),S=t.value;return k(v?`?${v}`:"everything",1,w,()=>{const T=E(S,Ae(R)),u=Number(R.get("skip")??0),r=Number(R.get("take")??T.length),m=a.value,i=T.slice(u,u+r).map(c=>ua(Ce(c,m)));return{data:i,answer:`${i.length} rows`}})}),ge(St,(y,w)=>{const v=y.split("?")[1],R=new URLSearchParams(v),S=t.value;return k(v?`/count?${v}`:"/count",2,w,()=>{const T=E(S,Ae(R)).length;return{data:T,answer:T.toString()}})}),ge(Dt,(y,w)=>k("/models",1,w,()=>({data:J,answer:`${J.length} models`}))),{network:e,requests:n,restart:l,addDevices:f}},Ct=new xe("simulatedDevice",Qt).create(e=>e.build(e.addNotify(),e.addGetMany(he,Xt),xe.addCustom("countMany",(t,a)=>t.get(Ut(St,a)),t=>t))),pa=new xe("simulatedModel",Zt).create(e=>e.build(e.addNotify(),e.addGetMany(Dt,zt))),ya=Te.getMany(Ct),ba=Te.custom(Ct.countMany),ga=Te.getMany(pa),Ba=ht({name:"SimulatedDevicesList",props:{loadMode:{type:String,required:!1,default:"client"}},emits:["update:range","update:rowsCount","update:loading"],setup(e,{emit:t}){const a=e.loadMode==="server",{entities:n,fetching:s,getMany:l}=ya(),{fetch:f}=ba(),{entities:d,getMany:E}=ga(),k=G(()=>[{text:"Label",value:"label",index:0,hidden:!1,sortable:!0},{text:"Code",value:"code",index:1,hidden:!1,width:160,sortable:!0},{text:"Model",value:"modelLabel",index:2,hidden:!1,sortable:!0,filterable:!0,fixedFilters:d.value.map(h=>({value:h.id,text:h.label})),methodFilterRaw:(h,N)=>N.modelId===h},{text:"Manufacturer",value:"manufacturerLabel",index:3,hidden:!1,sortable:!0,filterable:!a}]),y=ea(n,s,()=>k.value),w=sa(l,s,f,()=>k.value,{toFilters:({modelLabel:h})=>({modelsIds:h??null})}),v=C(null),{items:R,loading:S,search:T,filters:u,sortBy:r,onUpdateSearch:m,onUpdateFilters:i,onUpdateSortBy:c,onUpdateRange:p}=a?w:y,D=h=>{if(!ca(h))throw h},A=h=>async N=>{await h(N).catch(D)},O=A(m),U=A(i),P=A(c),V=async h=>{t("update:range",h),await p(h).catch(D)},b=async h=>{var N;await((N=v.value)==null?void 0:N.scrollToIndex(h))};return(async()=>{await(a?w.load():l())})().catch(D),E().catch(D),we(()=>R.value.length,h=>{t("update:rowsCount",h)},{immediate:!0}),we(S,h=>{t("update:loading",h)},{immediate:!0}),{table:v,headers:k,items:R,loading:S,search:T,filters:u,sortBy:r,onSearch:O,onFilters:U,onSortBy:P,onRange:V,scrollToIndex:b}}});function fa(e,t,a,n,s,l){return Y(),de(ta,{ref:"table",headers:e.headers,items:e.items,loading:e.loading,search:e.search,filters:e.filters,sortBy:e.sortBy,height:600,"onUpdate:search":e.onSearch,"onUpdate:filters":e.onFilters,"onUpdate:sortBy":e.onSortBy,"onUpdate:range":e.onRange},null,8,["headers","items","loading","search","filters","sortBy","onUpdate:search","onUpdate:filters","onUpdate:sortBy","onUpdate:range"])}const xa=Rt(Ba,[["render",fa]]),Ta=25,Ge={rows:300,duration:5e3},ha=1e3,Ra=({status:e,answer:t,duration:a})=>{switch(e){case"waiting":return"waiting";case"answered":return`${t} in ${a} ms`;case"failed":return`failed in ${a} ms`;case"cancelled":return`cancelled after ${a} ms`}},ka=ht({name:"VirtualTableSimulator",components:{SimulatedDevicesList:xa},setup(){const{network:e,requests:t,restart:a,addDevices:n}=va(),{scroll:s,stop:l}=la(b=>{var M;return(M=f.value)==null?void 0:M.scrollToIndex(b)}),f=C(null),d=C("client"),E=C(0),k=C(!1),y=C(0),w=C(null),v=G(()=>{var b;return((b=w.value)==null?void 0:b.first)??0}),R=G(()=>E.value-1),S=G(()=>Math.floor(E.value/2)),T=G(()=>k.value?"loading":"ready"),u=G(()=>w.value?`${w.value.first+1} to ${w.value.end}`:"-"),r=G(()=>t.value.length.toString()),m=G(()=>t.value.filter(b=>b.status==="cancelled").length.toString()),i=G(()=>t.value.slice(0,Ta).map(b=>({id:b.id,text:`GET ${b.label}: ${Ra(b)}`}))),c=(b,M)=>{l(),a(M),d.value=b,w.value=null,y.value++},p=b=>{e.value=b},D=async b=>{var M;l(),await((M=f.value)==null?void 0:M.scrollToIndex(b))},A=()=>{s(v.value,v.value+Ge.rows,Ge.duration)},O=()=>{s(v.value,R.value,ha)},U=b=>{w.value=b},P=b=>{E.value=b},V=b=>{k.value=b};return c("client",2e3),{network:e,list:f,loadMode:d,run:y,lastIndex:R,middleIndex:S,tableState:T,renderedRows:u,requestsCount:r,cancelledCount:m,log:i,start:c,setNetwork:p,addDevices:n,goTo:D,scrollDown:A,dragToEnd:O,onRange:U,onRowsCount:P,onLoading:V}}});function Sa(e,t,a,n,s,l){const f=Ot("SimulatedDevicesList");return Y(),de(Be,{gap:"16px"},{default:L(()=>[B(Q,null,{default:L(()=>[B(F,{label:e.$tr("ui.simulator.front-mode","Front mode: 2,000 devices at once"),onClick:t[0]||(t[0]=d=>e.start("client",2e3))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.server-mode","Server mode: 50,000 devices by blocks"),onClick:t[1]||(t[1]=d=>e.start("server",5e4))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.empty-list","Server mode: empty list"),onClick:t[2]||(t[2]=d=>e.start("server",0))},null,8,["label"])]),_:1}),B(Q,null,{default:L(()=>[B(F,{label:e.$tr("ui.simulator.normal-network","Normal server (0.5 s)"),onClick:t[3]||(t[3]=d=>e.setNetwork("normal"))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.slow-network","Slow server (3 s)"),onClick:t[4]||(t[4]=d=>e.setNetwork("slow"))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.irregular-network","Irregular server (0.1 s or 1.5 s)"),onClick:t[5]||(t[5]=d=>e.setNetwork("irregular"))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.network-down","Server down"),onClick:t[6]||(t[6]=d=>e.setNetwork("down"))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.add-devices","Add 5 devices at the top"),onClick:t[7]||(t[7]=d=>e.addDevices(5))},null,8,["label"])]),_:1}),B(Q,null,{default:L(()=>[B(F,{label:e.$tr("ui.simulator.first-row","Go to the first row"),onClick:t[8]||(t[8]=d=>e.goTo(0))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.middle-row","Go to the middle"),onClick:t[9]||(t[9]=d=>e.goTo(e.middleIndex))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.last-row","Go to the last row"),onClick:t[10]||(t[10]=d=>e.goTo(e.lastIndex))},null,8,["label"]),B(F,{label:e.$tr("ui.simulator.scroll-down","Scroll down 300 rows"),onClick:e.scrollDown},null,8,["label","onClick"]),B(F,{label:e.$tr("ui.simulator.drag-to-end","Drag the scrollbar to the end"),onClick:e.dragToEnd},null,8,["label","onClick"])]),_:1}),B(Q,{gap:"24px",wrap:!1},{default:L(()=>[(Y(),de(f,{ref:"list",key:e.run,loadMode:e.loadMode,"onUpdate:range":e.onRange,"onUpdate:rowsCount":e.onRowsCount,"onUpdate:loading":e.onLoading},null,8,["loadMode","onUpdate:range","onUpdate:rowsCount","onUpdate:loading"])),B(Be,{width:"220px"},{default:L(()=>[B(K,null,{default:L(()=>[j(W(e.$tr("ui.simulator.network","Server: {0}",e.network)),1)]),_:1}),B(K,null,{default:L(()=>[j(W(e.$tr("ui.simulator.table-state","Table: {0}",e.tableState)),1)]),_:1}),B(K,null,{default:L(()=>[j(W(e.$tr("ui.simulator.rendered-rows","Rendered rows: {0}",e.renderedRows)),1)]),_:1}),B(K,null,{default:L(()=>[j(W(e.$tr("ui.simulator.requests","Requests: {0}",e.requestsCount)),1)]),_:1}),B(K,null,{default:L(()=>[j(W(e.$tr("ui.simulator.cancelled-requests","Cancelled: {0}",e.cancelledCount)),1)]),_:1}),B(Be,{role:"log"},{default:L(()=>[(Y(!0),Pt(jt,null,Wt(e.log,d=>(Y(),de(K,{key:d.id,lineClamp:3},{default:L(()=>[j(W(d.text),1)]),_:2},1024))),128))]),_:1})]),_:1})]),_:1})]),_:1})}const Da=Rt(ka,[["render",Sa]]);Kt();const{expect:o,screen:At,waitFor:g}=__STORYBOOK_MODULE_TEST__,Qo={title:"Tests/VirtualTable/Simulator",component:Da,tags:["!autodocs","!manifest"]},Re=e=>Math.floor(Jt(e).scrollHeight/40),Gt=()=>new Promise(e=>requestAnimationFrame(e)),H=(e,t,a)=>t.click(e.getByRole("button",{name:a})),I=async(e,t)=>{const a=e.getByRole("log");await H(e,t,"Server mode: 50,000 devices by blocks"),await g(()=>o(a).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await g(()=>o(a).toHaveTextContent("GET /count: 50000"),{timeout:5e3})},ve=e=>e.getAllByText(/^Device \d+$/).map(t=>{var a,n;return{row:Number((a=t.closest("[role=row]"))==null?void 0:a.getAttribute("aria-rowindex"))-1,label:((n=t.textContent)==null?void 0:n.trim())??""}}),X={},Z={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("table");await o(a).toHaveAttribute("aria-busy","true"),await o(e.queryByText("No data")).toBeNull();const n=await e.findByText("Device 1");await o(a).toHaveAttribute("aria-busy","false"),await o(a).toHaveAttribute("aria-rowcount","2001"),await o(e.getAllByRole("row").length).toBeLessThan(60),await o(Re(n)).toBe(2001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await o(await e.findByText("Device 2000")).toBeVisible(),await o(e.queryByText("Device 1")).toBeNull(),await o(e.getByText("Requests: 2")).toBeVisible(),await o(e.getByRole("log")).toHaveTextContent("GET everything: 2000 rows"),await o(e.getByRole("log")).toHaveTextContent("GET /models: 2 models")}},z={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"}));const n=await e.findByText("Device 1");await o(a).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),await o(a).toHaveTextContent("GET /count: waiting"),await g(()=>o(e.getByRole("table")).toHaveAttribute("aria-rowcount","50001")),await o(Re(n)).toBe(50001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await g(()=>o(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0)),await g(()=>o(a).toHaveTextContent("GET ?skip=49800&take=200: waiting")),await o(await e.findByText("Device 50000")).toBeVisible(),await o(e.queryAllByRole("row",{busy:!0})).toEqual([]),await o(e.getByText("Requests: 4")).toBeVisible(),await t.click(e.getByRole("button",{name:"Go to the first row"})),await o(await e.findByText("Device 1")).toBeVisible(),await o(e.getByText("Requests: 4")).toBeVisible()}},_={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Scroll down 300 rows"}));let a=0;for(;!e.queryByText("Device 301");)a+=e.queryAllByRole("row",{busy:!0}).length,await Gt();await o(a).toBe(0),await g(()=>o(e.getByText("Requests: 6")).toBeVisible()),await o(e.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100")}},ee={play:async({canvas:e,userEvent:t})=>{var n;await I(e,t),await t.click(e.getByRole("button",{name:"Drag the scrollbar to the end"})),await o(await e.findByText("Device 50000",{},{timeout:5e3})).toBeVisible();const a=(n=e.getByText(/^Requests: /).textContent)==null?void 0:n.replace(/\D/g,"");await o(Number(a)).toBeLessThan(12)}},te={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("log");await I(e,t),await H(e,t,"Slow server (3 s)"),await H(e,t,"Go to the middle"),await g(()=>o(a).toHaveTextContent("GET ?skip=24800&take=400: waiting")),await H(e,t,"Go to the last row"),await g(()=>o(a).toHaveTextContent("GET ?skip=24800&take=400: cancelled")),await o(await e.findByText("Device 50000",{},{timeout:8e3})).toBeVisible(),await o(e.getByText("Cancelled: 1")).toBeVisible(),await o(e.getByText("Requests: 5")).toBeVisible()}},ae={play:async({canvas:e,userEvent:t})=>{await I(e,t),await H(e,t,"Irregular server (0.1 s or 1.5 s)"),await H(e,t,"Go to the middle"),await e.findByText("Device 25001",{},{timeout:5e3}),await g(()=>o(e.queryAllByRole("row",{busy:!0})).toEqual([]),{timeout:5e3});const a=ve(e);await o(a.length).toBeGreaterThan(10),await o(a.map(({label:n})=>n)).toEqual(a.map(({row:n})=>`Device ${n}`))}},oe={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("log");await I(e,t),await H(e,t,"Server down"),await H(e,t,"Go to the middle"),await g(()=>o(a).toHaveTextContent("GET ?skip=24800&take=400: failed"),{timeout:5e3}),await o(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0),await o(e.getByText("Requests: 4")).toBeVisible(),await H(e,t,"Go to the first row"),await o(await e.findByText("Device 1")).toBeVisible(),await H(e,t,"Normal server (0.5 s)"),await H(e,t,"Go to the middle"),await o(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible()}},ne={play:async({canvas:e,userEvent:t})=>{await I(e,t),await H(e,t,"Add 5 devices at the top"),await H(e,t,"Scroll down 300 rows");const a=()=>ve(e).filter(({row:s,label:l})=>l!==`Device ${s}`),n=[];for(;!e.queryByText("Device 301");)n.push(...a()),await Gt();await o([...n,...a()]).toEqual([]),await o(e.getByRole("table")).toHaveAttribute("aria-rowcount","49996")}},ie={play:async({canvas:e,userEvent:t})=>{await H(e,t,"Server mode: empty list"),await o(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await o(e.queryByText("No data")).toBeNull(),await o(await e.findByText("No data")).toBeVisible(),await o(e.getByText("Requests: 3")).toBeVisible()}},se={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("table");await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the last row"})),await e.findByText("Device 2000"),await t.type(e.getByRole("textbox"),"Device 12"),await g(()=>o(a).toHaveAttribute("aria-rowcount","112")),await o(await e.findByText("Device 12")).toBeVisible();const n=e.getByRole("button",{name:"Label"});await t.click(n),await t.click(n),await g(()=>o(ve(e).slice(0,3).map(({label:s})=>s)).toEqual(["Device 1299","Device 1298","Device 1297"])),await t.click(e.getByRole("button",{name:"Manufacturer: All visible"})),await t.click(await kt(await At.findByRole("button",{name:"DCorp"}))),await t.keyboard("{Escape}"),await g(()=>o(a).toHaveAttribute("aria-rowcount","40")),await o(ve(e).slice(0,3).map(({label:s})=>s)).toEqual(["Device 1299","Device 1296","Device 1293"]),await o(e.getByText("Requests: 2")).toBeVisible()}},le={play:async({canvas:e,userEvent:t})=>{var l;const a=e.getByRole("log");await I(e,t);const n=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001"),await t.type(e.getByRole("textbox"),"Device 12"),await o(await e.findByText("Device 1")).toBeVisible(),await o(n).toHaveAttribute("aria-busy","false"),await o(a).not.toHaveTextContent("search="),await g(()=>o(a).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: waiting"),{timeout:5e3}),await o(n).toHaveAttribute("aria-busy","true"),await o(e.getByText("Device 1")).toBeVisible(),await g(()=>o(a).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: 200 rows"),{timeout:5e3}),await g(()=>o(a).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:5e3}),await g(()=>o(n).toHaveAttribute("aria-rowcount","1112")),await o(n).toHaveAttribute("aria-busy","false");const s=await e.findByText("Device 12");await o(s).toBeVisible(),await o(Re(s)).toBe(1112),await o((l=a.textContent)==null?void 0:l.match(/search=/g)).toHaveLength(2)}},re={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("log");await I(e,t),await t.type(e.getByRole("textbox"),"Pump"),await o(e.queryByText("No data")).toBeNull(),await g(()=>o(a).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"),{timeout:5e3}),await o(await e.findByText("No data")).toBeVisible()}},ce={play:async({canvas:e,userEvent:t})=>{var l;const a=e.getByRole("log");await I(e,t);const n=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001");const s=e.getByRole("button",{name:"Label"});await t.click(s),await t.click(s),await g(()=>o(a).toHaveTextContent("GET ?sortBy=label&sortDesc=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await o(await e.findByText("Device 50000")).toBeVisible(),await o(e.getAllByRole("columnheader")[0]).toHaveAttribute("aria-sort","descending"),await o((l=a.textContent)==null?void 0:l.match(/GET \/count/g)).toHaveLength(1),await t.click(e.getByRole("button",{name:"Model: All visible"})),await t.click(await kt(await At.findByRole("button",{name:"Model 1"}))),await t.keyboard("{Escape}"),await g(()=>o(a).toHaveTextContent("GET ?modelsIds[0]=1&sortBy=label&sortDesc=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await g(()=>o(a).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"),{timeout:5e3}),await g(()=>o(n).toHaveAttribute("aria-rowcount","25001")),await o(await e.findByText("Device 49999")).toBeVisible()}},ue={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("log");await t.click(e.getByRole("button",{name:"Slow server (3 s)"})),await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await e.findByText("Device 1",{},{timeout:5e3});const n=e.getByRole("table");await t.type(e.getByRole("textbox"),"Device 12"),await g(()=>o(a).toHaveTextContent("GET /count: 50000"),{timeout:8e3}),await o(n).not.toHaveAttribute("aria-rowcount","50001"),await g(()=>o(a).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:12e3}),await g(()=>o(n).toHaveAttribute("aria-rowcount","1112"))}},Xo=["Simulator","FrontMode","ServerMode","ServerReading","ServerDrag","ServerSlow","ServerIrregular","ServerDown","ServerListChanges","ServerEmpty","FrontSearchSortAndFilters","ServerSearch","ServerSearchWithoutResult","ServerSortAndFilters","ServerIgnoresFormerResponses"];var He,Le,Fe;X.parameters={...X.parameters,docs:{...(He=X.parameters)==null?void 0:He.docs,source:{originalSource:"{}",...(Fe=(Le=X.parameters)==null?void 0:Le.docs)==null?void 0:Fe.source}}};var Me,qe,$e;Z.parameters={...Z.parameters,docs:{...(Me=Z.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = canvas.getByRole("table");
    // La réponse n'est pas arrivée : la table se charge, elle n'annonce pas une liste vide.
    await expect(table).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();

    // Toute la liste est là, mais seules les lignes visibles sont rendues.
    const firstRow = await canvas.findByText("Device 1");
    await expect(table).toHaveAttribute("aria-busy", "false");
    await expect(table).toHaveAttribute("aria-rowcount", "2001");
    await expect(canvas.getAllByRole("row").length).toBeLessThan(60);
    await expect(scrollableRows(firstRow)).toBe(2001);

    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(canvas.queryByText("Device 1")).toBeNull();

    // Une seule requête pour les équipements, sans bloc, quel que soit le défilement. L'autre charge les modèles, pour leur
    // filtre.
    await expect(canvas.getByText("Requests: 2")).toBeVisible();
    await expect(canvas.getByRole("log")).toHaveTextContent("GET everything: 2000 rows");
    await expect(canvas.getByRole("log")).toHaveTextContent("GET /models: 2 models");
  }
}`,...($e=(qe=Z.parameters)==null?void 0:qe.docs)==null?void 0:$e.source}}};var Ve,Ne,Ie;z.parameters={...z.parameters,docs:{...(Ve=z.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");

    // À l'ouverture : les lignes visibles et les suivantes, en avance. Elles n'attendent pas le total, qui donne sa taille
    // à la barre de défilement.
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    const firstRow = await canvas.findByText("Device 1");
    await expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows");
    await expect(log).toHaveTextContent("GET /count: waiting");
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "50001"));
    await expect(scrollableRows(firstRow)).toBe(50001);

    // À la fin : une seule requête, pour les dernières lignes et celles d'avant. Elles ont déjà leur place, et s'affichent
    // à la réponse.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await waitFor(() => expect(canvas.getAllByRole("row", { busy: true }).length).toBeGreaterThan(0));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=49800&take=200: waiting"));
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.queryAllByRole("row", { busy: true })).toEqual([]);
    await expect(canvas.getByText("Requests: 4")).toBeVisible();

    // De retour en haut, les premières lignes sont toujours là : rien n'est redemandé.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the first row" }));
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 4")).toBeVisible();
  }
}`,...(Ie=(Ne=z.parameters)==null?void 0:Ne.docs)==null?void 0:Ie.source}}};var Ue,Oe,Pe;_.parameters={..._.parameters,docs:{...(Ue=_.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    await canvas.findByText("Device 1");

    await userEvent.click(canvas.getByRole("button", { name: "Scroll down 300 rows" }));
    let emptyRows = 0;
    while (!canvas.queryByText("Device 301")) {
      emptyRows += canvas.queryAllByRole("row", { busy: true }).length;
      await nextFrame();
    }
    await expect(emptyRows).toBe(0);
    // Les deux de l'ouverture et celle des modèles, puis une tous les cent lignes, en avance.
    await waitFor(() => expect(canvas.getByText("Requests: 6")).toBeVisible());
    await expect(canvas.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100");
  }
}`,...(Pe=(Oe=_.parameters)==null?void 0:Oe.docs)==null?void 0:Pe.source}}};var je,We,Ke;ee.parameters={...ee.parameters,docs:{...(je=ee.parameters)==null?void 0:je.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Drag the scrollbar to the end" }));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 5000 })).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent?.replace(/\\D/g, "");
    await expect(Number(requests)).toBeLessThan(12);
  }
}`,...(Ke=(We=ee.parameters)==null?void 0:We.docs)==null?void 0:Ke.source}}};var Je,Ye,Qe;te.parameters={...te.parameters,docs:{...(Je=te.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Slow server (3 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: waiting"));

    await clickOn(canvas, userEvent, "Go to the last row");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: cancelled"));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 8000 })).toBeVisible();
    await expect(canvas.getByText("Cancelled: 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 5")).toBeVisible();
  }
}`,...(Qe=(Ye=te.parameters)==null?void 0:Ye.docs)==null?void 0:Qe.source}}};var Xe,Ze,ze;ae.parameters={...ae.parameters,docs:{...(Xe=ae.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Irregular server (0.1 s or 1.5 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });
    await waitFor(() => expect(canvas.queryAllByRole("row", { busy: true })).toEqual([]), { timeout: 5000 });

    const shown = shownDevices(canvas);
    await expect(shown.length).toBeGreaterThan(10);
    await expect(shown.map(({ label }) => label)).toEqual(shown.map(({ row }) => \`Device \${row}\`));
  }
}`,...(ze=(Ze=ae.parameters)==null?void 0:Ze.docs)==null?void 0:ze.source}}};var _e,et,tt;oe.parameters={...oe.parameters,docs:{...(_e=oe.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Server down");
    await clickOn(canvas, userEvent, "Go to the middle");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: failed"), { timeout: 5000 });
    await expect(canvas.getAllByRole("row", { busy: true }).length).toBeGreaterThan(0);
    await expect(canvas.getByText("Requests: 4")).toBeVisible();

    // Celles déjà reçues s'affichent toujours.
    await clickOn(canvas, userEvent, "Go to the first row");
    await expect(await canvas.findByText("Device 1")).toBeVisible();

    await clickOn(canvas, userEvent, "Normal server (0.5 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await expect(await canvas.findByText("Device 25001", {}, { timeout: 5000 })).toBeVisible();
  }
}`,...(tt=(et=oe.parameters)==null?void 0:et.docs)==null?void 0:tt.source}}};var at,ot,nt;ne.parameters={...ne.parameters,docs:{...(at=ne.parameters)==null?void 0:at.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Add 5 devices at the top");
    await clickOn(canvas, userEvent, "Scroll down 300 rows");

    // Image par image, chaque ligne affiche l'équipement de son rang : une ligne répétée ou sautée décalerait toutes les
    // suivantes.
    const misplacedRows = () => shownDevices(canvas).filter(({ row, label }) => label !== \`Device \${row}\`);
    const misplaced: ReturnType<typeof shownDevices> = [];
    while (!canvas.queryByText("Device 301")) {
      misplaced.push(...misplacedRows());
      await nextFrame();
    }
    await expect([...misplaced, ...misplacedRows()]).toEqual([]);
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "49996");
  }
}`,...(nt=(ot=ne.parameters)==null?void 0:ot.docs)==null?void 0:nt.source}}};var it,st,lt;ie.parameters={...ie.parameters,docs:{...(it=ie.parameters)==null?void 0:it.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await clickOn(canvas, userEvent, "Server mode: empty list");
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
    await expect(await canvas.findByText("No data")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(lt=(st=ie.parameters)==null?void 0:st.docs)==null?void 0:lt.source}}};var rt,ct,ut;se.parameters={...se.parameters,docs:{...(rt=se.parameters)==null?void 0:rt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = canvas.getByRole("table");
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await canvas.findByText("Device 2000");

    // « Device 12 », de 120 à 129 et de 1200 à 1299.
    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "112"));
    await expect(await canvas.findByText("Device 12")).toBeVisible();

    // Décroissant, dans l'ordre naturel : 1299 avant 129.
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(shownDevices(canvas).slice(0, 3).map(({ label }) => label)).toEqual(["Device 1299", "Device 1298", "Device 1297"]));

    await userEvent.click(canvas.getByRole("button", { name: "Manufacturer: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "DCorp" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "40"));
    await expect(shownDevices(canvas).slice(0, 3).map(({ label }) => label)).toEqual(["Device 1299", "Device 1296", "Device 1293"]);

    // Les équipements et les modèles, chargés à l'ouverture : rien d'autre.
    await expect(canvas.getByText("Requests: 2")).toBeVisible();
  }
}`,...(ut=(ct=se.parameters)==null?void 0:ct.docs)==null?void 0:ut.source}}};var dt,wt,mt;le.parameters={...le.parameters,docs:{...(dt=le.parameters)==null?void 0:dt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001");

    // Pendant la frappe, rien ne part : la table revient en haut de la liste d'avant, qui ne charge rien.
    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(table).toHaveAttribute("aria-busy", "false");
    await expect(log).not.toHaveTextContent("search=");

    // La recherche part : la liste d'avant reste affichée, et la table est en chargement jusqu'aux premières lignes trouvées.
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: waiting"), { timeout: 5000 });
    await expect(table).toHaveAttribute("aria-busy", "true");
    await expect(canvas.getByText("Device 1")).toBeVisible();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?search=Device+12: 1111"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1112"));
    await expect(table).toHaveAttribute("aria-busy", "false");
    const firstRow = await canvas.findByText("Device 12");
    await expect(firstRow).toBeVisible();
    await expect(scrollableRows(firstRow)).toBe(1112);
    // Une seule recherche pour toute la frappe : ses lignes et leur nombre.
    await expect(log.textContent?.match(/search=/g)).toHaveLength(2);
  }
}`,...(mt=(wt=le.parameters)==null?void 0:wt.docs)==null?void 0:mt.source}}};var vt,pt,yt;re.parameters={...re.parameters,docs:{...(vt=re.parameters)==null?void 0:vt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);

    await userEvent.type(canvas.getByRole("textbox"), "Pump");
    await expect(canvas.queryByText("No data")).toBeNull();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("No data")).toBeVisible();
  }
}`,...(yt=(pt=re.parameters)==null?void 0:pt.docs)==null?void 0:yt.source}}};var bt,gt,Bt;ce.parameters={...ce.parameters,docs:{...(bt=ce.parameters)==null?void 0:bt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001");

    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy=label&sortDesc=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.getAllByRole("columnheader")[0]).toHaveAttribute("aria-sort", "descending");
    await expect(log.textContent?.match(/GET \\/count/g)).toHaveLength(1);

    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Model 1" })));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(log).toHaveTextContent("GET ?modelsIds[0]=1&sortBy=label&sortDesc=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "25001"));
    await expect(await canvas.findByText("Device 49999")).toBeVisible();
  }
}`,...(Bt=(gt=ce.parameters)==null?void 0:gt.docs)==null?void 0:Bt.source}}};var ft,xt,Tt;ue.parameters={...ue.parameters,docs:{...(ft=ue.parameters)==null?void 0:ft.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Slow server (3 s)" }));
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    await canvas.findByText("Device 1", {}, { timeout: 5000 });
    const table = canvas.getByRole("table");

    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 50000"), { timeout: 8000 });
    await expect(table).not.toHaveAttribute("aria-rowcount", "50001");

    await waitFor(() => expect(log).toHaveTextContent("GET /count?search=Device+12: 1111"), { timeout: 12000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1112"));
  }
}`,...(Tt=(xt=ue.parameters)==null?void 0:xt.docs)==null?void 0:Tt.source}}};export{Z as FrontMode,se as FrontSearchSortAndFilters,oe as ServerDown,ee as ServerDrag,ie as ServerEmpty,ue as ServerIgnoresFormerResponses,ae as ServerIrregular,ne as ServerListChanges,z as ServerMode,_ as ServerReading,le as ServerSearch,re as ServerSearchWithoutResult,te as ServerSlow,ce as ServerSortAndFilters,X as Simulator,Xo as __namedExportsOrder,Qo as default};
