import{r as E,c as $,K as Ne,a4 as ee,_ as A,O as We,bC as te,a9 as ae,ab as oe,ah as Oe,am as Fe,an as X,at as O,ap as C,b6 as Ye,b,au as M,av as V,ar as Je,F as Qe,aB as Xe,s as Ze}from"./iframe-CBSP965r.js";import{v as ze}from"./visibility-CnaBMu1k.js";import{u as _e}from"./useAnimationFrame-DoetvW7h.js";import{C as He}from"./composableFactory-CZKaiH44.js";import{D as et,c as tt}from"./deviceOrganisationDetails-D8wIMXJc.js";import{u as at}from"./FSFadeOut-YGyWmHQL.js";import{_ as ot}from"./FSVirtualTableUI-CgsWTHYx.js";import{_ as D}from"./FSButton-CYG9BlzJ.js";import{F as Z}from"./FSCol-C6hAAl5_.js";import{_ as H}from"./FSRow-BKKDkAVt.js";import{_ as N}from"./FSText-al-eTlJz.js";import"./preload-helper-Dp1pzeXC.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./useBreakpoints-5qf3p28L.js";import"./useColors-B9Ga33B2.js";import"./css-CZjRhrIJ.js";import"./FSVirtualGrid-CdSJnluV.js";import"./cssVars-L2m4QmBr.js";import"./index-BfU1_5Cs.js";import"./FSLoader-DZ4iOeM7.js";import"./color-D1yWOD9O.js";import"./elevation-DcLv3nwd.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./FSIcon-BX4CHYfq.js";import"./VIcon-DdkXg_v-.js";import"./size-BueL-okc.js";import"./FSCard-Du7tz7Zp.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";import"./attrs-MHE5gvkP.js";function nt(e){return new Promise(t=>setTimeout(t,e))}const st=(e,t)=>{const a=E(!1),n=$(()=>e.value),i=$(()=>t.value||!a.value),c=async()=>{};return Ne(t,y=>{y||(a.value=!0)},{flush:"sync"}),{items:n,loading:i,onUpdateRange:c}},lt=({blockSize:e,maxBlocks:t})=>{const a=ee(new Map),n=E(null),i=E(0),c=ee([]),y=$(()=>{const u=n.value??i.value,w=new Array(u).fill(null);for(const[o,r]of a.value)r.forEach((m,h)=>{w[o*e+h]=m});w.length=u;const d=new Set(c.value);return d.size===0?w:w.filter((o,r)=>!d.has(r))}),l=u=>{let w=u;for(const d of c.value)d<=w&&w++;return Math.floor(w/e)},T=u=>a.value.has(u),p=u=>u>=0&&(n.value==null||u*e<n.value),v=({skip:u,take:w},d)=>{const o=u+d.length;i.value=Math.max(i.value,o),d.length<w&&(n.value=Math.min(n.value??o,o))},g=({skip:u,take:w},d)=>{const o=new Set(A.compact(y.value).map(m=>m.id)),r=c.value.filter(m=>m<u||m>=u+w);d.forEach((m,h)=>{o.has(m.id)&&r.push(u+h),o.add(m.id)}),c.value=A.sortBy(r)},B=(u,w)=>{const d=r=>Math.max(w.first-r,r-w.last,0),o=A.sortBy([...u.keys()],d).slice(0,Math.max(t,w.last-w.first+1));return new Map(o.map(r=>[r,u.get(r)??[]]))};return{total:n,items:y,blockOf:l,has:T,exists:p,store:(u,w,d)=>{v(u,w),g(u,w);const o=new Map(a.value);A.chunk(w,e).forEach((r,m)=>o.set(u.skip/e+m,r)),a.value=B(o,d)},setTotal:u=>{n.value??(n.value=u)},clear:()=>{a.value=new Map,n.value=null,i.value=0,c.value=[]}}},rt=(e,t,a,n)=>{let i={first:0,last:0},c=null,y=!1;const l=o=>o>=i.first&&o<=i.last,T=()=>({first:i.first-1,last:i.last+1}),p=o=>o>=i.first-1&&o<=i.last+1,v=o=>(l(o)||!y)&&p(o)&&a.exists(o)&&!a.has(o),g=()=>A.range(i.first,i.last+1).every(a.has),B=()=>{const o=[...A.range(i.first,i.last+1),i.last+1,i.first-1].find(v);if(o==null)return null;const r={first:o,last:o};for(;v(r.first-1);)r.first--;for(;v(r.last+1);)r.last++;return r},x=()=>new Promise(o=>{const r=Ne(t,m=>{m||(r(),o())})}),R=async o=>{const r={skip:o.first*n,take:(o.last-o.first+1)*n},m=()=>(c==null?void 0:c.blocks)===o;try{const h=await e(r);if(!m())return;if(t.value){await x();return}y=!1,a.store(r,h.value,T())}catch(h){throw m()&&(y=!0),h}finally{m()&&(c=null)}},k=({first:o,last:r})=>{const m=A.range(o,r+1);return m.some(l)||g()&&m.some(p)};return{show:(o,r)=>(i={first:o,last:r},g()),loadNext:async()=>{if(c!=null&&k(c.blocks))return await c.done.catch(A.noop),!0;const o=B();return o==null?!1:(c={blocks:o,done:R(o)},await c.done,!0)},reset:()=>{i={first:0,last:0},c=null,y=!1}}},it={blockSize:100,maxBlocks:20,scrollDebounce:150},ct=(e,t,a,n={})=>{const{blockSize:i,maxBlocks:c,scrollDebounce:y}={...it,...n},l=lt({blockSize:i,maxBlocks:c}),{show:T,loadNext:p,reset:v}=rt(e,t,l,i),{debounce:g,cancel:B}=at();let x=0,R=0;const k=$(()=>l.total.value==null&&l.items.value.length===0),u=async()=>{const r=++R,m=await a();r===R&&m.value!=null&&l.setTotal(m.value)},w=async()=>{l.clear(),v(),await Promise.all([p(),u()])},d=()=>{B(),x++},o=async({first:r,end:m})=>{if(d(),k.value||r>=m)return;const h=x;T(l.blockOf(r),l.blockOf(m-1))||await new Promise(q=>g(q,y));let f=!0;for(;f&&h===x;)f=await p()};return We(d),{items:l.items,loading:k,load:w,onUpdateRange:o}},ut=e=>{let t={from:0,to:0,duration:0,startedAt:0};const{start:a,stop:n}=_e(()=>{const{from:c,to:y,duration:l,startedAt:T}=t,p=Math.min(1,(performance.now()-T)/l);e(Math.round(c+(y-c)*p)),p===1&&n()});return{scroll:(c,y,l)=>{n(),t={from:c,to:y,duration:l,startedAt:performance.now()},a()},stop:n}},z="/api/simulator/device-organisations",Le=`${z}/count`,dt={normal:()=>500,slow:()=>3e3,irregular:e=>e%2===0?1500:100,down:()=>500},Ie=503,wt=e=>{var t;return((t=e.response)==null?void 0:t.status)===Ie},ne=(e,t,a)=>({...ae[a%ae.length],id:`device-organisation-${e}`,deviceId:`device-${e}`,label:t,code:`D-${e}`}),mt=()=>{const e=E("normal"),t=E(0),a=E(0),n=E([]);let i=0;const c=p=>{t.value=p,a.value=0,n.value=[]},y=p=>{a.value+=p},l=p=>{const v=p-a.value;return v<0?ne(`new-${-v}`,`New device ${-v}`,0):ne(`${v+1}`,`Device ${v+1}`,v)},T=async(p,v,g,B)=>{const x=++i,R=dt[e.value](x)*v,k=e.value==="down",u=performance.now();n.value=[{id:x,label:p,status:"waiting",answer:null,duration:null},...n.value];const w=new Promise(h=>g==null?void 0:g.addEventListener("abort",()=>h()));await Promise.race([nt(R),w]);const d=g!=null&&g.aborted?"cancelled":k?"failed":"answered",{data:o,answer:r}=d==="answered"?B():{data:null,answer:null},m=Math.round(performance.now()-u);return n.value=n.value.map(h=>h.id===x?{...h,status:d,answer:r,duration:m}:h),{status:d==="failed"?Ie:200,data:o,headers:{}}};return te(z,(p,v)=>{const g=p.split("?")[1],B=new URLSearchParams(g),x=t.value;return T(g?`?${g}`:"everything",1,v,()=>{const R=x+a.value,k=Number(B.get("skip")??0),u=Number(B.get("take")??R),w=Math.max(0,Math.min(u,R-k));return{data:Array.from({length:w},(d,o)=>l(k+o)),answer:`${w} rows`}})}),te(Le,(p,v)=>{const g=t.value;return T("/count",2,v,()=>{const B=g+a.value;return{data:B,answer:B.toString()}})}),{network:e,requests:n,restart:c,addDevices:y}},Ue=new oe("simulatedDevice",et).create(e=>e.build(e.addNotify(),e.addGetMany(z,tt),oe.addCustom("countMany",t=>t.get(Le),t=>t))),vt=He.getMany(Ue),pt=He.custom(Ue.countMany),yt=Oe({name:"SimulatedDevicesList",props:{loadMode:{type:String,required:!1,default:"client"}},emits:["update:range"],setup(e,{emit:t}){const{entities:a,fetching:n,getMany:i}=vt(),{fetch:c}=pt(),y=st(a,n),l=ct(i,n,c),T=E(null),p=e.loadMode==="server",{items:v,loading:g,onUpdateRange:B}=p?l:y,x=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"modelLabel",index:2,hidden:!1},{text:"Manufacturer",value:"manufacturerLabel",index:3,hidden:!1}],R=d=>{if(!wt(d))throw d},k=async d=>{t("update:range",d),await B(d).catch(R)},u=async d=>{var o;await((o=T.value)==null?void 0:o.scrollToIndex(d))};return(async()=>{await(p?l.load():i())})().catch(R),{table:T,headers:x,items:v,loading:g,onRange:k,scrollToIndex:u}}});function gt(e,t,a,n,i,c){return O(),X(ot,{ref:"table",headers:e.headers,items:e.items,loading:e.loading,height:600,"onUpdate:range":e.onRange},null,8,["headers","items","loading","onUpdate:range"])}const bt=Fe(yt,[["render",gt]]),ft=25,se={rows:300,duration:5e3},Bt=1e3,Tt=({status:e,answer:t,duration:a})=>{switch(e){case"waiting":return"waiting";case"answered":return`${t} in ${a} ms`;case"failed":return`failed in ${a} ms`;case"cancelled":return`cancelled after ${a} ms`}},ht=Oe({name:"VirtualTableSimulator",components:{SimulatedDevicesList:bt},setup(){const{network:e,requests:t,restart:a,addDevices:n}=mt(),{scroll:i,stop:c}=ut(f=>{var q;return(q=y.value)==null?void 0:q.scrollToIndex(f)}),y=E(null),l=E("client"),T=E(0),p=E(0),v=E(null),g=$(()=>{var f;return((f=v.value)==null?void 0:f.first)??0}),B=$(()=>T.value-1),x=$(()=>Math.floor(T.value/2)),R=$(()=>v.value?`${v.value.first+1} to ${v.value.end}`:"-"),k=$(()=>t.value.length.toString()),u=$(()=>t.value.filter(f=>f.status==="cancelled").length.toString()),w=$(()=>t.value.slice(0,ft).map(f=>({id:f.id,text:`GET ${f.label}: ${Tt(f)}`}))),d=(f,q)=>{c(),a(q),T.value=q,l.value=f,v.value=null,p.value++},o=f=>{e.value=f},r=async f=>{var q;c(),await((q=y.value)==null?void 0:q.scrollToIndex(f))},m=()=>{i(g.value,Math.min(g.value+se.rows,B.value),se.duration)},h=()=>{i(g.value,B.value,Bt)},_=f=>{v.value=f};return d("client",2e3),{network:e,list:y,loadMode:l,run:p,lastIndex:B,middleIndex:x,renderedRows:R,requestsCount:k,cancelledCount:u,log:w,start:d,setNetwork:o,addDevices:n,goTo:r,scrollDown:m,dragToEnd:h,onRange:_}}});function xt(e,t,a,n,i,c){const y=Ye("SimulatedDevicesList");return O(),X(Z,{gap:"16px"},{default:C(()=>[b(H,null,{default:C(()=>[b(D,{label:e.$tr("ui.simulator.front-mode","Front mode: 2,000 devices at once"),onClick:t[0]||(t[0]=l=>e.start("client",2e3))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.server-mode","Server mode: 50,000 devices by blocks"),onClick:t[1]||(t[1]=l=>e.start("server",5e4))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.empty-list","Server mode: empty list"),onClick:t[2]||(t[2]=l=>e.start("server",0))},null,8,["label"])]),_:1}),b(H,null,{default:C(()=>[b(D,{label:e.$tr("ui.simulator.normal-network","Normal server (0.5 s)"),onClick:t[3]||(t[3]=l=>e.setNetwork("normal"))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.slow-network","Slow server (3 s)"),onClick:t[4]||(t[4]=l=>e.setNetwork("slow"))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.irregular-network","Irregular server (0.1 s or 1.5 s)"),onClick:t[5]||(t[5]=l=>e.setNetwork("irregular"))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.network-down","Server down"),onClick:t[6]||(t[6]=l=>e.setNetwork("down"))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.add-devices","Add 5 devices at the top"),onClick:t[7]||(t[7]=l=>e.addDevices(5))},null,8,["label"])]),_:1}),b(H,null,{default:C(()=>[b(D,{label:e.$tr("ui.simulator.first-row","Go to the first row"),onClick:t[8]||(t[8]=l=>e.goTo(0))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.middle-row","Go to the middle"),onClick:t[9]||(t[9]=l=>e.goTo(e.middleIndex))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.last-row","Go to the last row"),onClick:t[10]||(t[10]=l=>e.goTo(e.lastIndex))},null,8,["label"]),b(D,{label:e.$tr("ui.simulator.scroll-down","Scroll down 300 rows"),onClick:e.scrollDown},null,8,["label","onClick"]),b(D,{label:e.$tr("ui.simulator.drag-to-end","Drag the scrollbar to the end"),onClick:e.dragToEnd},null,8,["label","onClick"])]),_:1}),b(H,{gap:"24px",wrap:!1},{default:C(()=>[(O(),X(y,{ref:"list",key:e.run,loadMode:e.loadMode,"onUpdate:range":e.onRange},null,8,["loadMode","onUpdate:range"])),b(Z,{width:"220px"},{default:C(()=>[b(N,null,{default:C(()=>[M(V(e.$tr("ui.simulator.network","Server: {0}",e.network)),1)]),_:1}),b(N,null,{default:C(()=>[M(V(e.$tr("ui.simulator.rendered-rows","Rendered rows: {0}",e.renderedRows)),1)]),_:1}),b(N,null,{default:C(()=>[M(V(e.$tr("ui.simulator.requests","Requests: {0}",e.requestsCount)),1)]),_:1}),b(N,null,{default:C(()=>[M(V(e.$tr("ui.simulator.cancelled-requests","Cancelled: {0}",e.cancelledCount)),1)]),_:1}),b(Z,{role:"log"},{default:C(()=>[(O(!0),Je(Qe,null,Xe(e.log,l=>(O(),X(N,{key:l.id,lineClamp:3},{default:C(()=>[M(V(l.text),1)]),_:2},1024))),128))]),_:1})]),_:1})]),_:1})]),_:1})}const Rt=Fe(ht,[["render",xt]]);Ze();const{expect:s,waitFor:G}=__STORYBOOK_MODULE_TEST__,ca={title:"Tests/VirtualTable/Simulator",component:Rt,tags:["!autodocs","!manifest"]},Pe=e=>Math.floor(ze(e).scrollHeight/40),je=()=>new Promise(e=>requestAnimationFrame(e)),S=(e,t,a)=>t.click(e.getByRole("button",{name:a})),F=async(e,t)=>{const a=e.getByRole("log");await S(e,t,"Server mode: 50,000 devices by blocks"),await G(()=>s(a).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await G(()=>s(a).toHaveTextContent("GET /count: 50000"),{timeout:5e3})},Ke=e=>e.getAllByText(/^Device \d+$/).map(t=>{var a,n;return{row:Number((a=t.closest("[role=row]"))==null?void 0:a.getAttribute("aria-rowindex"))-1,label:((n=t.textContent)==null?void 0:n.trim())??""}}),L={},I={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("table");await s(a).toHaveAttribute("aria-busy","true"),await s(e.queryByText("No data")).toBeNull();const n=await e.findByText("Device 1");await s(a).toHaveAttribute("aria-busy","false"),await s(a).toHaveAttribute("aria-rowcount","2001"),await s(e.getAllByRole("row").length).toBeLessThan(60),await s(Pe(n)).toBe(2001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await s(await e.findByText("Device 2000")).toBeVisible(),await s(e.queryByText("Device 1")).toBeNull(),await s(e.getByText("Requests: 1")).toBeVisible(),await s(e.getByRole("log")).toHaveTextContent("GET everything: 2000 rows")}},U={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"}));const n=await e.findByText("Device 1");await s(a).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),await s(a).toHaveTextContent("GET /count: waiting"),await G(()=>s(e.getByRole("table")).toHaveAttribute("aria-rowcount","50001")),await s(Pe(n)).toBe(50001),await t.click(e.getByRole("button",{name:"Go to the last row"})),await G(()=>s(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0)),await G(()=>s(a).toHaveTextContent("GET ?skip=49800&take=200: waiting")),await s(await e.findByText("Device 50000")).toBeVisible(),await s(e.queryAllByRole("row",{busy:!0})).toEqual([]),await s(e.getByText("Requests: 3")).toBeVisible(),await t.click(e.getByRole("button",{name:"Go to the first row"})),await s(await e.findByText("Device 1")).toBeVisible(),await s(e.getByText("Requests: 3")).toBeVisible()}},P={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Scroll down 300 rows"}));let a=0;for(;!e.queryByText("Device 301");)a+=e.queryAllByRole("row",{busy:!0}).length,await je();await s(a).toBe(0),await G(()=>s(e.getByText("Requests: 5")).toBeVisible()),await s(e.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100")}},j={play:async({canvas:e,userEvent:t})=>{var n;await F(e,t),await t.click(e.getByRole("button",{name:"Drag the scrollbar to the end"})),await s(await e.findByText("Device 50000",{},{timeout:5e3})).toBeVisible();const a=(n=e.getByText(/^Requests: /).textContent)==null?void 0:n.replace(/\D/g,"");await s(Number(a)).toBeLessThan(12)}},K={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("log");await F(e,t),await S(e,t,"Slow server (3 s)"),await S(e,t,"Go to the middle"),await G(()=>s(a).toHaveTextContent("GET ?skip=24800&take=400: waiting")),await S(e,t,"Go to the last row"),await G(()=>s(a).toHaveTextContent("GET ?skip=24800&take=400: cancelled")),await s(await e.findByText("Device 50000",{},{timeout:8e3})).toBeVisible(),await s(e.getByText("Cancelled: 1")).toBeVisible(),await s(e.getByText("Requests: 4")).toBeVisible()}},W={play:async({canvas:e,userEvent:t})=>{await F(e,t),await S(e,t,"Irregular server (0.1 s or 1.5 s)"),await S(e,t,"Go to the middle"),await e.findByText("Device 25001",{},{timeout:5e3}),await G(()=>s(e.queryAllByRole("row",{busy:!0})).toEqual([]),{timeout:5e3});const a=Ke(e);await s(a.length).toBeGreaterThan(10),await s(a.map(({label:n})=>n)).toEqual(a.map(({row:n})=>`Device ${n}`))}},Y={play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("log");await F(e,t),await S(e,t,"Server down"),await S(e,t,"Go to the middle"),await G(()=>s(a).toHaveTextContent("GET ?skip=24800&take=400: failed"),{timeout:5e3}),await s(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0),await s(e.getByText("Requests: 3")).toBeVisible(),await S(e,t,"Go to the first row"),await s(await e.findByText("Device 1")).toBeVisible(),await S(e,t,"Normal server (0.5 s)"),await S(e,t,"Go to the middle"),await s(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible()}},J={play:async({canvas:e,userEvent:t})=>{await F(e,t),await S(e,t,"Add 5 devices at the top"),await S(e,t,"Scroll down 300 rows");const a=()=>Ke(e).filter(({row:i,label:c})=>c!==`Device ${i}`),n=[];for(;!e.queryByText("Device 301");)n.push(...a()),await je();await s([...n,...a()]).toEqual([]),await s(e.getByRole("table")).toHaveAttribute("aria-rowcount","49996")}},Q={play:async({canvas:e,userEvent:t})=>{await S(e,t,"Server mode: empty list"),await s(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await s(e.queryByText("No data")).toBeNull(),await s(await e.findByText("No data")).toBeVisible(),await s(e.getByText("Requests: 2")).toBeVisible()}},ua=["Simulator","FrontMode","ServerMode","ServerReading","ServerDrag","ServerSlow","ServerIrregular","ServerDown","ServerListChanges","ServerEmpty"];var le,re,ie;L.parameters={...L.parameters,docs:{...(le=L.parameters)==null?void 0:le.docs,source:{originalSource:"{}",...(ie=(re=L.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var ce,ue,de;I.parameters={...I.parameters,docs:{...(ce=I.parameters)==null?void 0:ce.docs,source:{originalSource:`{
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

    // Une seule requête, sans bloc, quel que soit le défilement.
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
    await expect(canvas.getByRole("log")).toHaveTextContent("GET everything: 2000 rows");
  }
}`,...(de=(ue=I.parameters)==null?void 0:ue.docs)==null?void 0:de.source}}};var we,me,ve;U.parameters={...U.parameters,docs:{...(we=U.parameters)==null?void 0:we.docs,source:{originalSource:`{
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
    await expect(canvas.getByText("Requests: 3")).toBeVisible();

    // De retour en haut, les premières lignes sont toujours là : rien n'est redemandé.
    await userEvent.click(canvas.getByRole("button", { name: "Go to the first row" }));
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(ve=(me=U.parameters)==null?void 0:me.docs)==null?void 0:ve.source}}};var pe,ye,ge;P.parameters={...P.parameters,docs:{...(pe=P.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
    // Les deux de l'ouverture, puis une tous les cent lignes, en avance.
    await waitFor(() => expect(canvas.getByText("Requests: 5")).toBeVisible());
    await expect(canvas.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100");
  }
}`,...(ge=(ye=P.parameters)==null?void 0:ye.docs)==null?void 0:ge.source}}};var be,fe,Be;j.parameters={...j.parameters,docs:{...(be=j.parameters)==null?void 0:be.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Drag the scrollbar to the end" }));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 5000 })).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent?.replace(/\\D/g, "");
    await expect(Number(requests)).toBeLessThan(12);
  }
}`,...(Be=(fe=j.parameters)==null?void 0:fe.docs)==null?void 0:Be.source}}};var Te,he,xe;K.parameters={...K.parameters,docs:{...(Te=K.parameters)==null?void 0:Te.docs,source:{originalSource:`{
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
    await expect(canvas.getByText("Requests: 4")).toBeVisible();
  }
}`,...(xe=(he=K.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};var Re,ke,Se;W.parameters={...W.parameters,docs:{...(Re=W.parameters)==null?void 0:Re.docs,source:{originalSource:`{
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
}`,...(Se=(ke=W.parameters)==null?void 0:ke.docs)==null?void 0:Se.source}}};var De,Ee,Ce;Y.parameters={...Y.parameters,docs:{...(De=Y.parameters)==null?void 0:De.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await clickOn(canvas, userEvent, "Server down");
    await clickOn(canvas, userEvent, "Go to the middle");
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=24800&take=400: failed"), { timeout: 5000 });
    await expect(canvas.getAllByRole("row", { busy: true }).length).toBeGreaterThan(0);
    await expect(canvas.getByText("Requests: 3")).toBeVisible();

    // Celles déjà reçues s'affichent toujours.
    await clickOn(canvas, userEvent, "Go to the first row");
    await expect(await canvas.findByText("Device 1")).toBeVisible();

    await clickOn(canvas, userEvent, "Normal server (0.5 s)");
    await clickOn(canvas, userEvent, "Go to the middle");
    await expect(await canvas.findByText("Device 25001", {}, { timeout: 5000 })).toBeVisible();
  }
}`,...(Ce=(Ee=Y.parameters)==null?void 0:Ee.docs)==null?void 0:Ce.source}}};var $e,qe,Ge;J.parameters={...J.parameters,docs:{...($e=J.parameters)==null?void 0:$e.docs,source:{originalSource:`{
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
}`,...(Ge=(qe=J.parameters)==null?void 0:qe.docs)==null?void 0:Ge.source}}};var Ae,Me,Ve;Q.parameters={...Q.parameters,docs:{...(Ae=Q.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await clickOn(canvas, userEvent, "Server mode: empty list");
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
    await expect(await canvas.findByText("No data")).toBeVisible();
    await expect(canvas.getByText("Requests: 2")).toBeVisible();
  }
}`,...(Ve=(Me=Q.parameters)==null?void 0:Me.docs)==null?void 0:Ve.source}}};export{I as FrontMode,Y as ServerDown,j as ServerDrag,Q as ServerEmpty,W as ServerIrregular,J as ServerListChanges,U as ServerMode,P as ServerReading,K as ServerSlow,L as Simulator,ua as __namedExportsOrder,ca as default};
