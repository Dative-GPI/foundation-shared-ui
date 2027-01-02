import{r as k,bH as Fe,bI as z,bJ as Ee,a9 as Ye,bK as Ha,ab as Ie,bC as qa,ai as Ba,c as V,K as Le,an as ga,ao as Y,au as K,aq as T,b1 as Fa,b as r,av as $,aw as N,as as La,F as Ma,aC as $a,s as Na}from"./iframe-BNPwdpDM.js";import{u as Ue,v as Oa}from"./visibility-lTyl-t9M.js";import{a as Q,c as Ge}from"./selection-CcwPm08I.js";import{c as Ia}from"./sort-CeEdGYWz.js";import{C as Ke}from"./composableFactory-C01m8vwd.js";import{D as Me,c as Ua}from"./deviceOrganisationDetails-D8wIMXJc.js";import{M as Pa}from"./modelDetails-DjLhYWYo.js";import{M as ja}from"./modelInfos-C734A82I.js";import{u as Ka}from"./useAnimationFrame-B7Xft762.js";import{u as Wa}from"./useClientTable-D9AQo41M.js";import{u as Ja,_ as Xa}from"./FSVirtualTable-C8nORJds.js";import{_ as B}from"./FSButton-If7Tyrs8.js";import{F as $e}from"./FSCol-XFdQJ_Q2.js";import{_ as X}from"./FSRow-C7DTK866.js";import{_ as O}from"./FSText-DeWK1YgR.js";import"./preload-helper-Dp1pzeXC.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./FSVirtualTableUI-Crm0e8sk.js";import"./FSDataIteratorItem-CjJzjDaN.js";import"./FSTile-DJ8BdkwN.js";import"./FSCard-DPHiPHiA.js";import"./FSRouterLink-CAS2BZex.js";import"./useColors-E_Q6oA-h.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./FSCheckbox-CnCGcvLm.js";import"./FSIcon-jVq2Stqv.js";import"./VIcon-0fn6ndsg.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useRules-BaEZxeq_.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./density-DodmD8N_.js";import"./index-CW-9kUM4.js";import"./VLabel-BN-VgCSR.js";import"./VInput-VadDcZ20.js";import"./index-u4cVXQkS.js";import"./transition-cS2hT4Jz.js";import"./FSVirtualCol-DgCo2lJ7.js";import"./FSFadeOut-h6KMK7YX.js";import"./index-Bx28fFn-.js";import"./useEagerImages-B3jaR1SU.js";import"./FSSearchField-BnPGKEgP.js";import"./FSTextField-DppCt1gR.js";import"./FSBaseField-CB9ixHq7.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./rounded-BrsMGifT.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bj9wjnnV.js";import"./props-CkbQL5BV.js";import"./FSLink-9BiaSef8.js";import"./FSChip-BtcAUQMe.js";import"./FSMenu-DSvChK88.js";import"./VMenu-DE7lflCJ.js";import"./VOverlay-CoPB58nf.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./dialog-transition-C04SYrL5.js";import"./FSDivider-pf6DmaZj.js";import"./FSBadge-B6z2MoHl.js";import"./FSVirtualGrid-DA_E_Wzo.js";import"./FSVirtualWrap-C61O6UIM.js";import"./FSOptionGroup-Do8eZjpH.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSWrapGroup-DFAJC66A.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";import"./searchTools-BJkFNaqN.js";import"./FSLoadDataTable-y0YnBGFu.js";import"./base-OzpwsVx8.js";function Ya(e){return new Promise(t=>setTimeout(t,e))}const We="/api/simulator/device-organisations",xa=`${We}/count`,Ta="/api/simulator/models",za={normal:()=>500,slow:()=>3e3,irregular:e=>e%2===0?1500:100,down:()=>500},fa=503,Qa=e=>{var t;return((t=e.response)==null?void 0:t.status)===fa},ze=(e,t)=>{const o=e-t,i=o<0,s=i?`new-${-o}`:`${o+1}`,l=z[Math.max(o,0)%z.length];return{id:s,index:Math.max(o,0),label:i?`New device ${-o}`:`Device ${o+1}`,code:`D-${s}`,modelId:l.id,modelLabel:l.label,manufacturerLabel:Ee[Math.max(o,0)%Ee.length].label}},Pe="device-organisation-",Ne=({id:e,index:t,label:o,code:i})=>{const s=z[t%z.length],l=Ee[t%Ee.length];return{...Ye[t%Ye.length],id:`${Pe}${e}`,deviceId:`device-${e}`,label:o,code:i,modelId:s.id,modelLabel:s.label,manufacturerId:l.id,manufacturerLabel:l.label}},Za=["label","code","modelLabel","manufacturerLabel"],Oe=(e,t)=>{const o=[];return e.forEach((i,s)=>{const l=s.match(/^(\w+)\[(\d+)\]$/);l!=null&&l[1]===t&&(o[Number(l[2])]=i)}),o},Qe=e=>{var o;const t=Oe(e,"sortDesc");return{search:((o=e.get("search"))==null?void 0:o.toLowerCase())||null,modelsIds:Oe(e,"modelsIds"),sorts:Oe(e,"sortBy").flatMap((i,s)=>{const l=Za.find(y=>y===i);return l!=null?[{field:l,isDesc:t[s]==="true"}]:[]})}},_a=(e,{search:t,modelsIds:o})=>(t==null||e.label.toLowerCase().includes(t)||e.code.toLowerCase().includes(t))&&(o.length===0||o.includes(e.modelId)),eo=()=>{const e=k("normal"),t=k(0),o=k(0),i=new Map,s=new Set;let l=0;const y=k([]);let c=0;const I=p=>{t.value=p,o.value=0,y.value=[],i.clear(),s.clear(),l++},D=p=>{o.value+=p},A=(p,v)=>{const u=ze(p,v),x=i.get(u.id);return x==null?u:{...u,label:x}},F=p=>p.startsWith("new-")?o.value-Number(p.slice(4)):Number(p)-1+o.value,P=p=>{const v=p.slice(Pe.length),u=F(v);return i.set(v,`${ze(u,o.value).label} (renamed)`),l++,Ne(A(u,o.value))},j=()=>(D(1),Ne(A(0,o.value))),Z=p=>{s.add(p.slice(Pe.length)),l++};let S=null;const C=(p,v)=>{const u=o.value,x=JSON.stringify({count:p,added:u,changes:l,query:v});if((S==null?void 0:S.key)!==x){const R=Array.from({length:p+u},(b,h)=>({position:h,fields:A(h,u)})).filter(({fields:b})=>!s.has(b.id)&&_a(b,v)),g=(b,h)=>{for(const{field:H,isDesc:E}of v.sorts){const G=Ia(b[H],h[H]);if(G!==0)return E?-G:G}return 0};R.sort((b,h)=>g(b.fields,h.fields)||b.position-h.position),S={key:x,positions:R.map(({position:b})=>b)}}return S.positions},L=async(p,v,u,x)=>{const R=++c,g=za[e.value](R)*v,b=e.value==="down",h=performance.now();y.value=[{id:R,label:p,status:"waiting",answer:null,duration:null},...y.value];const H=new Promise(M=>u==null?void 0:u.addEventListener("abort",()=>M()));await Promise.race([Ya(g),H]);const E=u!=null&&u.aborted?"cancelled":b?"failed":"answered",{data:G,answer:_}=E==="answered"?x():{data:null,answer:null},J=Math.round(performance.now()-h);return y.value=y.value.map(M=>M.id===R?{...M,status:E,answer:_,duration:J}:M),{status:E==="failed"?fa:200,data:G,headers:{}}};return Fe(We,(p,v)=>{const u=p.split("?")[1],x=new URLSearchParams(u),R=t.value;return L(u?`?${u}`:"everything",1,v,()=>{const g=C(R,Qe(x)),b=Number(x.get("skip")??0),h=Number(x.get("take")??g.length),H=o.value,E=g.slice(b,b+h).map(G=>Ne(A(G,H)));return{data:E,answer:`${E.length} rows`}})}),Fe(xa,(p,v)=>{const u=p.split("?")[1],x=new URLSearchParams(u),R=t.value;return L(u?`/count?${u}`:"/count",2,v,()=>{const g=C(R,Qe(x)).length;return{data:g,answer:g.toString()}})}),Fe(Ta,(p,v)=>L("/models",1,v,()=>({data:z,answer:`${z.length} models`}))),{network:e,requests:y,restart:I,addDevices:D,renameDevice:P,createDevice:j,removeDevice:Z}},ae=new Ie("simulatedDevice",Me).create(e=>e.build(e.addNotify(t=>({notifyAdd:o=>t.notify("add",new Me(o)),notifyUpdate:o=>t.notify("update",new Me(o)),notifyRemove:o=>t.notify("delete",o)})),e.addGetMany(We,Ua),Ie.addCustom("countMany",(t,o)=>t.get(qa(xa,o)),t=>t))),to=new Ie("simulatedModel",Pa).create(e=>e.build(e.addNotify(),e.addGetMany(Ta,ja))),ao=ae.notifyAdd,oo=ae.notifyUpdate,io=ae.notifyRemove,Ze=Ke.getMany(ae),no=Ke.custom(ae.countMany),lo=Ke.getMany(to);let ro=0;const oe=(e,t,o)=>({columnId:e,text:t,value:e,sortable:!0,filterable:o>=2,index:o,hidden:!1}),so=()=>{const e=`simulator-devices-${++ro}`;return Ha(e,{id:e,code:e,mode:null,rowsPerPage:10,sortByKey:null,sortByOrder:null,columns:[oe("label","Label",0),oe("code","Code",1),oe("modelLabel","Model",2),oe("manufacturerLabel","Manufacturer",3)]}),e},co=e=>{let t={from:0,to:0,duration:0,startedAt:0};const{start:o,stop:i}=Ka(()=>{const{from:l,to:y,duration:c,startedAt:I}=t,D=Math.min(1,(performance.now()-I)/c);e(Math.round(l+(y-l)*D)),D===1&&i()});return{scroll:(l,y,c)=>{i(),t={from:l,to:y,duration:c,startedAt:performance.now()},o()},stop:i}},uo=Ba({name:"SimulatedDevicesList",props:{tableCode:{type:String,required:!0},loadMode:{type:String,required:!1,default:"client"},groupBy:{type:Object,required:!1,default:null},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:range","update:rowsCount","update:loading","update:modelValue","click:row"],setup(e,{emit:t}){const o=e.loadMode==="server",{fetch:i}=no(),{entities:s,getMany:l}=lo(),y=V(()=>({code:{width:160},...o?{modelLabel:{fixedFilters:s.value.map(d=>({value:d.id,text:d.label}))},manufacturerLabel:{filterable:!1}}:{}})),c=k([]),I=()=>{const{entities:d,fetching:U,getMany:qe}=Ze();return{...Wa(d,U,()=>c.value),load:async()=>{await qe()}}},D=()=>Ja(Ze,i,()=>c.value,{toFilters:({modelLabel:d})=>({modelsIds:d??null})}),A=k(null),{items:F,loading:P,search:j,filters:Z,sortBy:S,load:C,onUpdateSearch:L,onUpdateFilters:p,onUpdateSortBy:v,onUpdateGroupBy:u,onUpdateRange:x,selectAll:R}=o?D():I(),g=d=>{if(!Qa(d))throw d},b=d=>async U=>{await d(U).catch(g)},h=d=>{c.value=d},H=b(L),E=b(p),G=b(v),_=async d=>{t("update:range",d),await x(d).catch(g)},J=async()=>{await R().then(d=>t("update:modelValue",d),g)},M=async()=>{o&&await C().catch(g)},Ae=d=>F.value[d]??null,He=async d=>{var U;await((U=A.value)==null?void 0:U.scrollToIndex(d))};return o?l().catch(g):C().catch(g),Le(()=>e.groupBy,d=>{u(d).catch(g)},{immediate:!0}),Le(()=>F.value.length,d=>{t("update:rowsCount",d)},{immediate:!0}),Le(P,d=>{t("update:loading",d)},{immediate:!0}),{props:e,table:A,selectableGroups:!o,headersOptions:y,items:F,loading:P,search:j,filters:Z,sortBy:S,onHeaders:h,onSearch:H,onFilters:E,onSortBy:G,onRange:_,onSelectAll:J,onConfigured:M,deviceAt:Ae,scrollToIndex:He}}});function wo(e,t,o,i,s,l){return K(),Y(Xa,{ref:"table",tableCode:e.props.tableCode,headersOptions:e.headersOptions,items:e.items,loading:e.loading,search:e.search,filters:e.filters,sortBy:e.sortBy,groupBy:e.props.groupBy,selectableGroups:e.selectableGroups,modelValue:e.props.modelValue,height:600,"onUpdate:headers":e.onHeaders,"onUpdate:search":e.onSearch,"onUpdate:filters":e.onFilters,"onUpdate:sortBy":e.onSortBy,"onUpdate:range":e.onRange,"onUpdate:modelValue":t[0]||(t[0]=y=>e.$emit("update:modelValue",y)),"onSelect:all":e.onSelectAll,"onClick:row":t[1]||(t[1]=y=>e.$emit("click:row",y)),"onLoad:configuration":e.onConfigured},null,8,["tableCode","headersOptions","items","loading","search","filters","sortBy","groupBy","selectableGroups","modelValue","onUpdate:headers","onUpdate:search","onUpdate:filters","onUpdate:sortBy","onUpdate:range","onSelect:all","onLoad:configuration"])}const mo=ga(uo,[["render",wo]]),po=25,_e={rows:300,duration:5e3},vo=1e3,yo=({status:e,answer:t,duration:o})=>{switch(e){case"waiting":return"waiting";case"answered":return`${t} in ${o} ms`;case"failed":return`failed in ${o} ms`;case"cancelled":return`cancelled after ${o} ms`}},bo=Ba({name:"VirtualTableSimulator",components:{SimulatedDevicesList:mo},setup(){const{network:e,requests:t,restart:o,addDevices:i,renameDevice:s,createDevice:l,removeDevice:y}=eo(),{scroll:c,stop:I}=co(w=>{var f;return(f=D.value)==null?void 0:f.scrollToIndex(w)}),D=k(null),A=k("client"),F=k(0),P=k(!1),j=k(0),Z=so(),S=k(null),C=k(null),L=k([]),p=k("-"),v=k("-"),u=V(()=>{var w;return((w=C.value)==null?void 0:w.first)??0}),x=V(()=>F.value-1),R=V(()=>Math.floor(F.value/2)),g=V(()=>R.value+1),b=V(()=>L.value.length.toString()),h=V(()=>P.value?"loading":"ready"),H=V(()=>C.value?`${C.value.first+1} to ${C.value.end}`:"-"),E=V(()=>t.value.length.toString()),G=V(()=>t.value.filter(w=>w.status==="cancelled").length.toString()),_=V(()=>t.value.slice(0,po).map(w=>({id:w.id,text:`GET ${w.label}: ${yo(w)}`}))),J=(w,f)=>{I(),o(f),A.value=w,C.value=null,L.value=[],p.value="-",v.value="-",j.value++},M=w=>{var ee;const f=(ee=D.value)==null?void 0:ee.deviceAt(w);if(f){const Aa=s(f.id);oo(Aa),v.value=`${f.label} renamed`}},Ae=w=>{var ee;const f=(ee=D.value)==null?void 0:ee.deviceAt(w);f&&(y(f.id),io(f.id),v.value=`${f.label} removed`)},He=V(()=>S.value!=null),d=()=>{S.value=S.value?null:{key:"modelLabel",order:"asc"}},U=()=>{j.value++},qe=()=>{const w=l();ao(w),v.value=`${w.label} created`},Ra=w=>{p.value=w.label},ha=w=>{e.value=w},Da=async w=>{var f;I(),await((f=D.value)==null?void 0:f.scrollToIndex(w))},Sa=()=>{c(u.value,u.value+_e.rows,_e.duration)},Ca=()=>{c(u.value,x.value,vo)},Ea=w=>{C.value=w},Va=w=>{F.value=w},Ga=w=>{P.value=w};return J("client",2e3),{network:e,list:D,loadMode:A,run:j,tableCode:Z,groupBy:S,isGrouped:He,toggleGroup:d,comeBack:U,lastIndex:x,middleIndex:R,nextToMiddleIndex:g,selected:L,selectedCount:b,clickedRow:p,notification:v,tableState:h,renderedRows:H,requestsCount:E,cancelledCount:G,log:_,start:J,setNetwork:ha,addDevices:i,goTo:Da,scrollDown:Sa,dragToEnd:Ca,onRange:Ea,onRowsCount:Va,onLoading:Ga,onClickRow:Ra,renameAt:M,create:qe,removeAt:Ae}}});function Bo(e,t,o,i,s,l){const y=Fa("SimulatedDevicesList");return K(),Y($e,{gap:"16px"},{default:T(()=>[r(X,null,{default:T(()=>[r(B,{label:e.$tr("ui.simulator.front-mode","Front mode: 2,000 devices at once"),onClick:t[0]||(t[0]=c=>e.start("client",2e3))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.server-mode","Server mode: 50,000 devices by blocks"),onClick:t[1]||(t[1]=c=>e.start("server",5e4))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.server-mode-small","Server mode: 300 devices by blocks"),onClick:t[2]||(t[2]=c=>e.start("server",300))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.empty-list","Server mode: empty list"),onClick:t[3]||(t[3]=c=>e.start("server",0))},null,8,["label"])]),_:1}),r(X,null,{default:T(()=>[r(B,{label:e.$tr("ui.simulator.normal-network","Normal server (0.5 s)"),onClick:t[4]||(t[4]=c=>e.setNetwork("normal"))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.slow-network","Slow server (3 s)"),onClick:t[5]||(t[5]=c=>e.setNetwork("slow"))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.irregular-network","Irregular server (0.1 s or 1.5 s)"),onClick:t[6]||(t[6]=c=>e.setNetwork("irregular"))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.network-down","Server down"),onClick:t[7]||(t[7]=c=>e.setNetwork("down"))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.add-devices","Add 5 devices at the top"),onClick:t[8]||(t[8]=c=>e.addDevices(5))},null,8,["label"])]),_:1}),r(X,null,{default:T(()=>[r(B,{label:e.$tr("ui.simulator.first-row","Go to the first row"),onClick:t[9]||(t[9]=c=>e.goTo(0))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.middle-row","Go to the middle"),onClick:t[10]||(t[10]=c=>e.goTo(e.middleIndex))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.last-row","Go to the last row"),onClick:t[11]||(t[11]=c=>e.goTo(e.lastIndex))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.scroll-down","Scroll down 300 rows"),onClick:e.scrollDown},null,8,["label","onClick"]),r(B,{label:e.$tr("ui.simulator.drag-to-end","Drag the scrollbar to the end"),onClick:e.dragToEnd},null,8,["label","onClick"])]),_:1}),r(X,null,{default:T(()=>[r(B,{label:e.$tr("ui.simulator.rename-middle-row","Rename the middle row"),onClick:t[12]||(t[12]=c=>e.renameAt(e.middleIndex))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.remove-next-row","Remove the row after the middle"),onClick:t[13]||(t[13]=c=>e.removeAt(e.nextToMiddleIndex))},null,8,["label"]),r(B,{label:e.$tr("ui.simulator.create-device","Create a device"),onClick:e.create},null,8,["label","onClick"])]),_:1}),r(X,null,{default:T(()=>[e.isGrouped?(K(),Y(B,{key:0,label:e.$tr("ui.simulator.ungroup","Do not group"),onClick:e.toggleGroup},null,8,["label","onClick"])):(K(),Y(B,{key:1,label:e.$tr("ui.simulator.group-by-model","Group by model"),onClick:e.toggleGroup},null,8,["label","onClick"])),r(B,{label:e.$tr("ui.simulator.leave-and-come-back","Leave the list and come back"),onClick:e.comeBack},null,8,["label","onClick"])]),_:1}),r(X,{gap:"24px",wrap:!1},{default:T(()=>[(K(),Y(y,{ref:"list",key:e.run,modelValue:e.selected,"onUpdate:modelValue":t[14]||(t[14]=c=>e.selected=c),tableCode:e.tableCode,loadMode:e.loadMode,groupBy:e.groupBy,"onUpdate:range":e.onRange,"onUpdate:rowsCount":e.onRowsCount,"onUpdate:loading":e.onLoading,"onClick:row":e.onClickRow},null,8,["modelValue","tableCode","loadMode","groupBy","onUpdate:range","onUpdate:rowsCount","onUpdate:loading","onClick:row"])),r($e,{width:"220px"},{default:T(()=>[r(O,null,{default:T(()=>[$(N(e.$tr("ui.simulator.network","Server: {0}",e.network)),1)]),_:1}),r(O,null,{default:T(()=>[$(N(e.$tr("ui.simulator.table-state","Table: {0}",e.tableState)),1)]),_:1}),r(O,null,{default:T(()=>[$(N(e.$tr("ui.simulator.rendered-rows","Rendered rows: {0}",e.renderedRows)),1)]),_:1}),r(O,null,{default:T(()=>[$(N(e.$tr("ui.simulator.requests","Requests: {0}",e.requestsCount)),1)]),_:1}),r(O,null,{default:T(()=>[$(N(e.$tr("ui.simulator.cancelled-requests","Cancelled: {0}",e.cancelledCount)),1)]),_:1}),r(O,null,{default:T(()=>[$(N(e.$tr("ui.simulator.selected","Selected: {0}",e.selectedCount)),1)]),_:1}),r(O,null,{default:T(()=>[$(N(e.$tr("ui.simulator.clicked-row","Clicked row: {0}",e.clickedRow)),1)]),_:1}),r(O,null,{default:T(()=>[$(N(e.$tr("ui.simulator.notification","Notification: {0}",e.notification)),1)]),_:1}),r($e,{role:"log"},{default:T(()=>[(K(!0),La(Ma,null,$a(e.log,c=>(K(),Y(O,{key:c.id,lineClamp:3},{default:T(()=>[$(N(c.text),1)]),_:2},1024))),128))]),_:1})]),_:1})]),_:1})]),_:1})}const go=ga(bo,[["render",Bo]]);Na();const{expect:a,screen:te,waitFor:n,within:je}=__STORYBOOK_MODULE_TEST__,sn={title:"Tests/VirtualTable/Simulator",component:go,tags:["!autodocs","!manifest"]},Je=e=>Math.floor(Oa(e).scrollHeight/40),ka=()=>new Promise(e=>requestAnimationFrame(e)),m=(e,t,o)=>t.click(e.getByRole("button",{name:o})),q=async(e,t)=>{const o=e.getByRole("log");await m(e,t,"Server mode: 50,000 devices by blocks"),await n(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await n(()=>a(o).toHaveTextContent("GET /count: 50000"),{timeout:5e3})},Xe=async(e,t,o,i)=>{await m(e,t,`Filter ${o}`),await t.click(await Ue(await te.findByRole("menuitemcheckbox",{name:i}))),await t.keyboard("{Escape}")},Ve=e=>e.queryAllByText(/^Device \d+$/).map(t=>{var o,i;return{row:Number((o=t.closest("[role=row]"))==null?void 0:o.getAttribute("aria-rowindex"))-1,label:((i=t.textContent)==null?void 0:i.trim())??""}}),ie={},ne={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await a(o).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull();const i=await e.findByText("Device 1");await a(o).toHaveAttribute("aria-busy","false"),await a(o).toHaveAttribute("aria-rowcount","2001"),await a(e.getAllByRole("row").length).toBeLessThan(60),await a(Je(i)).toBe(2e3),await t.click(e.getByRole("button",{name:"Go to the last row"})),await a(await e.findByText("Device 2000")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull(),await a(e.getByText("Requests: 1")).toBeVisible(),await a(e.getByRole("log")).toHaveTextContent("GET everything: 2000 rows"),await a(e.getByRole("log")).not.toHaveTextContent("GET /models")}},le={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"}));const i=await e.findByText("Device 1");await a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),await a(o).toHaveTextContent("GET /count: waiting"),await n(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","50001")),await a(Je(i)).toBe(5e4),await t.click(e.getByRole("button",{name:"Go to the last row"})),await n(()=>a(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0)),await n(()=>a(o).toHaveTextContent("GET ?skip=49800&take=200: waiting")),await a(await e.findByText("Device 50000")).toBeVisible(),await a(e.queryAllByRole("row",{busy:!0})).toEqual([]),await a(e.getByText("Requests: 4")).toBeVisible(),await t.click(e.getByRole("button",{name:"Go to the first row"})),await a(await e.findByText("Device 1")).toBeVisible(),await a(e.getByText("Requests: 4")).toBeVisible()}},re={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Scroll down 300 rows"}));let o=0;for(;!e.queryByText("Device 301");)o+=e.queryAllByRole("row",{busy:!0}).length,await ka();await a(o).toBe(0),await n(()=>a(e.getByText("Requests: 6")).toBeVisible()),await a(e.getByRole("log")).toHaveTextContent("GET ?skip=400&take=100")}},se={play:async({canvas:e,userEvent:t})=>{var i;await q(e,t),await t.click(e.getByRole("button",{name:"Drag the scrollbar to the end"})),await a(await e.findByText("Device 50000",{},{timeout:5e3})).toBeVisible();const o=(i=e.getByText(/^Requests: /).textContent)==null?void 0:i.replace(/\D/g,"");await a(Number(o)).toBeLessThan(12)}},ce={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await q(e,t),await m(e,t,"Slow server (3 s)"),await m(e,t,"Go to the middle"),await n(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: waiting")),await m(e,t,"Go to the last row"),await n(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: cancelled")),await a(await e.findByText("Device 50000",{},{timeout:8e3})).toBeVisible(),await a(e.getByText("Cancelled: 1")).toBeVisible(),await a(e.getByText("Requests: 5")).toBeVisible()}},ue={play:async({canvas:e,userEvent:t})=>{await q(e,t),await m(e,t,"Irregular server (0.1 s or 1.5 s)"),await m(e,t,"Go to the middle"),await e.findByText("Device 25001",{},{timeout:5e3}),await n(()=>a(e.queryAllByRole("row",{busy:!0})).toEqual([]),{timeout:5e3});const o=Ve(e);await a(o.length).toBeGreaterThan(10),await a(o.map(({label:i})=>i)).toEqual(o.map(({row:i})=>`Device ${i}`))}},we={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await q(e,t),await m(e,t,"Server down"),await m(e,t,"Go to the middle"),await n(()=>a(o).toHaveTextContent("GET ?skip=24800&take=400: failed"),{timeout:5e3}),await a(e.getAllByRole("row",{busy:!0}).length).toBeGreaterThan(0),await a(e.getByText("Requests: 4")).toBeVisible(),await m(e,t,"Go to the first row"),await a(await e.findByText("Device 1")).toBeVisible(),await m(e,t,"Normal server (0.5 s)"),await m(e,t,"Go to the middle"),await a(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible()}},de={play:async({canvas:e,userEvent:t})=>{await q(e,t),await m(e,t,"Add 5 devices at the top"),await m(e,t,"Scroll down 300 rows");const o=()=>Ve(e).filter(({row:s,label:l})=>l!==`Device ${s}`),i=[];for(;!e.queryByText("Device 301");)i.push(...o()),await ka();await a([...i,...o()]).toEqual([]),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","49996")}},me={play:async({canvas:e,userEvent:t})=>{await m(e,t,"Server mode: empty list"),await a(await e.findByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull(),await a(await e.findByText("No data")).toBeVisible(),await a(e.getByText("Requests: 3")).toBeVisible()}},pe={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the last row"})),await e.findByText("Device 2000"),await t.type(e.getByRole("textbox"),"Device 12"),await n(()=>a(o).toHaveAttribute("aria-rowcount","112")),await a(await e.findByText("Device 12")).toBeVisible();const i=e.getByRole("button",{name:"Label"});await t.click(i),await t.click(i),await n(()=>a(Ve(e).slice(0,3).map(({label:l})=>l)).toEqual(["Device 1299","Device 1298","Device 1297"])),await Xe(e,t,"Manufacturer","DCorp"),await n(()=>a(o).toHaveAttribute("aria-rowcount","40")),await a(Ve(e).slice(0,3).map(({label:l})=>l)).toEqual(["Device 1299","Device 1296","Device 1293"]),await m(e,t,"Filter Model");const s=await te.findByRole("dialog",{name:"Model"});await n(()=>a(je(s).getByRole("menuitemcheckbox",{name:"Model 1"})).toBeVisible()),await a(je(s).getByRole("menuitemcheckbox",{name:"Model 2"})).toBeVisible(),await t.keyboard("{Escape}"),await a(e.getByText("Requests: 1")).toBeVisible()}},ve={play:async({canvas:e,userEvent:t})=>{var l;const o=e.getByRole("log");await q(e,t);const i=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001",{},{timeout:5e3}),await t.type(e.getByRole("textbox"),"Device 12"),await a(await e.findByText("Device 1")).toBeVisible(),await a(i).toHaveAttribute("aria-busy","false"),await a(o).not.toHaveTextContent("search="),await n(()=>a(o).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: waiting"),{timeout:5e3}),await a(i).toHaveAttribute("aria-busy","true"),await a(e.getByText("Device 1")).toBeVisible(),await n(()=>a(o).toHaveTextContent("GET ?search=Device+12&skip=0&take=200: 200 rows"),{timeout:5e3}),await n(()=>a(o).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:5e3}),await n(()=>a(i).toHaveAttribute("aria-rowcount","1112")),await a(i).toHaveAttribute("aria-busy","false");const s=await e.findByText("Device 12");await a(s).toBeVisible(),await a(Je(s)).toBe(1111),await a((l=o.textContent)==null?void 0:l.match(/search=/g)).toHaveLength(2)}},ye={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await q(e,t),await t.type(e.getByRole("textbox"),"Pump"),await a(e.queryByText("No data")).toBeNull(),await n(()=>a(o).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"),{timeout:5e3}),await a(await e.findByText("No data")).toBeVisible()}},be={play:async({canvas:e,userEvent:t})=>{var l;const o=e.getByRole("log");await q(e,t);const i=e.getByRole("table");await t.click(e.getByRole("button",{name:"Go to the middle"})),await e.findByText("Device 25001",{},{timeout:5e3});const s=e.getByRole("button",{name:"Label"});await t.click(s),await t.click(s),await n(()=>a(o).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await a(await e.findByText("Device 50000")).toBeVisible(),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await a((l=o.textContent)==null?void 0:l.match(/GET \/count/g)).toHaveLength(1),await Xe(e,t,"Model","Model 1"),await n(()=>a(o).toHaveTextContent("GET ?modelsIds[0]=1&sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await n(()=>a(o).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"),{timeout:5e3}),await n(()=>a(i).toHaveAttribute("aria-rowcount","25001")),await a(await e.findByText("Device 49999")).toBeVisible()}},Be={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Slow server (3 s)"})),await t.click(e.getByRole("button",{name:"Server mode: 50,000 devices by blocks"})),await n(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: waiting"),{timeout:5e3});const i=e.getByRole("table");await t.type(e.getByRole("textbox"),"Device 12"),await n(()=>a(o).toHaveTextContent("GET /count: 50000"),{timeout:8e3}),await a(i).not.toHaveAttribute("aria-rowcount","50001"),await n(()=>a(o).toHaveTextContent("GET /count?search=Device+12: 1111"),{timeout:12e3}),await n(()=>a(i).toHaveAttribute("aria-rowcount","1112"))}},W=e=>Q(e.getAllByRole("columnheader")[0]),ge={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(W(e)),await a(e.getByText("Selected: 0")).toBeVisible(),await t.hover(W(e)),await n(()=>a(te.getByText("Select all is limited to 500 elements")).toBeVisible()),await t.type(e.getByRole("textbox"),"Device 12"),await n(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","112")),await t.click(W(e)),await a(await e.findByText("Selected: 111")).toBeVisible(),await a(e.getByText(/all elements are selected/)).toBeVisible(),await a(Ge(W(e))).toBe("checked")}},xe={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 300 devices by blocks"})),await n(()=>a(o).toHaveTextContent("GET ?skip=0&take=200: 200 rows"),{timeout:5e3}),await n(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await t.click(W(e)),await n(()=>a(o).toHaveTextContent("GET ?skip=200&take=100: 100 rows"),{timeout:5e3}),await a(await e.findByText("Selected: 300")).toBeVisible(),await a(e.getByText(/all elements are selected/)).toBeVisible(),await a(Ge(W(e))).toBe("checked"),await q(e,t),await t.click(W(e)),await a(e.getByText("Selected: 0")).toBeVisible(),await a(e.getByText("Requests: 3")).toBeVisible()}},Te={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Go to the middle"}));const o=(await e.findByText("Device 1003")).closest("[role=row]");await t.click(Q(o)),await a(e.getByText("Selected: 1")).toBeVisible(),await t.click(e.getByRole("button",{name:"Rename the middle row"})),await a(await e.findByText("Device 1001 (renamed)")).toBeVisible(),await a(e.getByText("Notification: Device 1001 renamed")).toBeVisible(),await t.click(e.getByRole("button",{name:"Remove the row after the middle"})),await n(()=>a(e.queryByText("Device 1002")).toBeNull()),await a(e.getByText("Notification: Device 1002 removed")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull(),await a(e.getByText("Device 1001 (renamed)")).toBeVisible(),await a(Ge(Q(e.getByText("Device 1003").closest("[role=row]")))).toBe("checked"),await a(e.getByText("Selected: 1")).toBeVisible(),await a(e.getByText("Requests: 1")).toBeVisible()}},fe={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await t.click(e.getByRole("button",{name:"Server mode: 300 devices by blocks"})),await n(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await t.click(e.getByRole("button",{name:"Go to the middle"}));const i=(await e.findByText("Device 153",{},{timeout:5e3})).closest("[role=row]");await n(()=>a(o).toHaveTextContent("GET ?skip=200&take=100: 100 rows"),{timeout:5e3}),await t.click(Q(i)),await a(e.getByText("Selected: 1")).toBeVisible();const s=e.getByText(/^Requests: /).textContent;await t.click(e.getByRole("button",{name:"Rename the middle row"})),await a(await e.findByText("Device 151 (renamed)")).toBeVisible(),await t.click(e.getByRole("button",{name:"Remove the row after the middle"})),await n(()=>a(e.queryByText("Device 152")).toBeNull()),await a(e.getByText("Notification: Device 152 removed")).toBeVisible(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","300"),await t.click(e.getByRole("button",{name:"Create a device"})),await a(e.getByText("Notification: New device 1 created")).toBeVisible(),await n(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","301")),await a(e.queryByText("Device 1")).toBeNull(),await a(Ge(Q(e.getByText("Device 153").closest("[role=row]")))).toBe("checked"),await a(e.getByText("Selected: 1")).toBeVisible(),await a(e.getByText(/^Requests: /)).toHaveTextContent(s)}},xo=(e,t)=>e.getAllByRole("columnheader").find(o=>{var i;return((i=o.textContent)==null?void 0:i.trim())===t}),ke={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1");const o=e.getByRole("button",{name:"Label"});await t.click(o),await t.click(o),await a(await e.findByText("Device 2000")).toBeVisible(),await m(e,t,"Leave the list and come back"),await a(await e.findByText("Device 2000")).toBeVisible(),await a(xo(e,"Label")).toHaveAttribute("aria-sort","descending");const i=e.getByRole("log");await m(e,t,"Server mode: 300 devices by blocks"),await n(()=>a(i).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"),{timeout:5e3}),await a(i).not.toHaveTextContent("GET ?skip=0&take=200"),await a(await e.findByText("Device 300")).toBeVisible()}},Re={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table"),i=()=>Number(o.getAttribute("aria-rowcount"));await e.findByText("Device 1"),await Xe(e,t,"Manufacturer","DCorp"),await n(()=>a(i()).toBeLessThan(2001)),await a(e.getByRole("button",{name:"Filter Manufacturer"})).toHaveTextContent("1"),await a(e.queryByRole("button",{name:"Remove DCorp"})).toBeNull(),await m(e,t,"Tiles"),await a(await e.findByRole("button",{name:"Remove DCorp"})).toBeVisible(),await t.click(e.getByRole("button",{name:/^Filter( \d+)?$/})),await t.click(await Ue(await je(await te.findByRole("dialog",{name:"Filter the content"})).findByRole("button",{name:/^Model/}))),await t.click(await Ue(await te.findByRole("menuitemcheckbox",{name:"Model 1"}))),await t.keyboard("{Escape}"),await a(await e.findByRole("button",{name:"Remove Model 1"})).toBeVisible(),await m(e,t,"Remove DCorp"),await m(e,t,"Clear filters"),await n(()=>a(e.queryByRole("button",{name:"Clear filters"})).toBeNull()),await m(e,t,"Table"),await n(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","2001")),await a(e.getByText("Requests: 1")).toBeVisible()}},Ce=e=>e.getAllByRole("row").slice(1).map(t=>{var o;return(o=(t.querySelectorAll("[role=cell]")[1]??t).textContent)==null?void 0:o.trim()}),he={play:async({canvas:e,userEvent:t})=>{const o=await e.findByRole("table");await e.findByText("Device 1"),await m(e,t,"Group by model"),await n(()=>a(Ce(e).slice(0,3)).toEqual(["Model 1","Device 1","Device 3"])),await a(o).toHaveAttribute("aria-rowcount","2003");const i=e.getByRole("button",{name:"Label"});await t.click(i),await t.click(i),await n(()=>a(Ce(e).slice(0,3)).toEqual(["Model 1","Device 1999","Device 1997"])),await t.click(Q(e.getAllByRole("row")[1])),await a(await e.findByText("Selected: 1000")).toBeVisible(),await m(e,t,"Go to the last row"),await a(await e.findByText("Device 2")).toBeVisible(),await a(Ce(e)).toContain("Device 2"),await a(e.getByText("Requests: 1")).toBeVisible()}},De={play:async({canvas:e,userEvent:t})=>{const o=e.getByRole("log");await m(e,t,"Server mode: 300 devices by blocks"),await n(()=>a(o).toHaveTextContent("GET /count: 300"),{timeout:5e3}),await m(e,t,"Group by model"),await n(()=>a(o).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortDesc[0]=false&skip=0&take=200: 200 rows"),{timeout:5e3}),await n(()=>a(Ce(e).slice(0,3)).toEqual(["Model 1","Device 1","Device 3"])),await a(e.getAllByRole("row")[1].querySelector(".fs-checkbox")).toBeNull();const i=e.getByRole("button",{name:"Label"});await t.click(i),await n(()=>a(o).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortBy[1]=label&sortDesc[0]=false&sortDesc[1]=false&skip=0&take=200: 200 rows"),{timeout:5e3}),await m(e,t,"Go to the last row"),await a(await e.findByText("Device 300",{},{timeout:5e3})).toBeVisible(),await n(()=>a(e.getByRole("table")).toHaveAttribute("aria-rowcount","303"))}},Se={play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await m(e,t,"Tiles"),await a(e.queryByRole("table")).toBeNull(),await a(await e.findByText("Device 1")).toBeVisible(),await m(e,t,"Go to the last row"),await a(await e.findByText("Device 2000")).toBeVisible(),await a(e.queryByText("Device 1")).toBeNull();const o=e.getByRole("log");await q(e,t),await a(await e.findByText("Device 1",{},{timeout:5e3})).toBeVisible(),await a(e.queryByRole("table")).toBeNull(),await m(e,t,"Go to the middle"),await a(await e.findByText("Device 25001",{},{timeout:5e3})).toBeVisible(),await a(o).toHaveTextContent(/GET \?skip=24\d+&take=\d+: \d+ rows/)}},cn=["Simulator","FrontMode","ServerMode","ServerReading","ServerDrag","ServerSlow","ServerIrregular","ServerDown","ServerListChanges","ServerEmpty","FrontSearchSortAndFilters","ServerSearch","ServerSearchWithoutResult","ServerSortAndFilters","ServerIgnoresFormerResponses","FrontSelectAll","ServerSelectAll","FrontNotifications","ServerNotifications","SavedConfiguration","FilterMenus","FrontGroups","ServerGroups","Tiles"];var et,tt,at;ie.parameters={...ie.parameters,docs:{...(et=ie.parameters)==null?void 0:et.docs,source:{originalSource:"{}",...(at=(tt=ie.parameters)==null?void 0:tt.docs)==null?void 0:at.source}}};var ot,it,nt;ne.parameters={...ne.parameters,docs:{...(ot=ne.parameters)==null?void 0:ot.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    // La table attend d'abord ses réglages.
    const table = await canvas.findByRole("table");
    // La réponse n'est pas arrivée : la table se charge, elle n'annonce pas une liste vide.
    await expect(table).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();

    // Toute la liste est là, mais seules les lignes visibles sont rendues.
    const firstRow = await canvas.findByText("Device 1");
    await expect(table).toHaveAttribute("aria-busy", "false");
    await expect(table).toHaveAttribute("aria-rowcount", "2001");
    await expect(canvas.getAllByRole("row").length).toBeLessThan(60);
    await expect(scrollableRows(firstRow)).toBe(2000);

    await userEvent.click(canvas.getByRole("button", { name: "Go to the last row" }));
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(canvas.queryByText("Device 1")).toBeNull();

    // Une seule requête, sans bloc, quel que soit le défilement. Les modèles du filtre sont lus dans les équipements reçus :
    // la liste ne les demande pas (D23).
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
    await expect(canvas.getByRole("log")).toHaveTextContent("GET everything: 2000 rows");
    await expect(canvas.getByRole("log")).not.toHaveTextContent("GET /models");
  }
}`,...(nt=(it=ne.parameters)==null?void 0:it.docs)==null?void 0:nt.source}}};var lt,rt,st;le.parameters={...le.parameters,docs:{...(lt=le.parameters)==null?void 0:lt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");

    // À l'ouverture : les lignes visibles et les suivantes, en avance. Elles n'attendent pas le total, qui donne sa taille
    // à la barre de défilement.
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    const firstRow = await canvas.findByText("Device 1");
    await expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows");
    await expect(log).toHaveTextContent("GET /count: waiting");
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "50001"));
    await expect(scrollableRows(firstRow)).toBe(50000);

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
}`,...(st=(rt=le.parameters)==null?void 0:rt.docs)==null?void 0:st.source}}};var ct,ut,wt;re.parameters={...re.parameters,docs:{...(ct=re.parameters)==null?void 0:ct.docs,source:{originalSource:`{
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
}`,...(wt=(ut=re.parameters)==null?void 0:ut.docs)==null?void 0:wt.source}}};var dt,mt,pt;se.parameters={...se.parameters,docs:{...(dt=se.parameters)==null?void 0:dt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await openServerMode(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Drag the scrollbar to the end" }));
    await expect(await canvas.findByText("Device 50000", {}, { timeout: 5000 })).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent?.replace(/\\D/g, "");
    await expect(Number(requests)).toBeLessThan(12);
  }
}`,...(pt=(mt=se.parameters)==null?void 0:mt.docs)==null?void 0:pt.source}}};var vt,yt,bt;ce.parameters={...ce.parameters,docs:{...(vt=ce.parameters)==null?void 0:vt.docs,source:{originalSource:`{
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
}`,...(bt=(yt=ce.parameters)==null?void 0:yt.docs)==null?void 0:bt.source}}};var Bt,gt,xt;ue.parameters={...ue.parameters,docs:{...(Bt=ue.parameters)==null?void 0:Bt.docs,source:{originalSource:`{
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
}`,...(xt=(gt=ue.parameters)==null?void 0:gt.docs)==null?void 0:xt.source}}};var Tt,ft,kt;we.parameters={...we.parameters,docs:{...(Tt=we.parameters)==null?void 0:Tt.docs,source:{originalSource:`{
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
}`,...(kt=(ft=we.parameters)==null?void 0:ft.docs)==null?void 0:kt.source}}};var Rt,ht,Dt;de.parameters={...de.parameters,docs:{...(Rt=de.parameters)==null?void 0:Rt.docs,source:{originalSource:`{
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
}`,...(Dt=(ht=de.parameters)==null?void 0:ht.docs)==null?void 0:Dt.source}}};var St,Ct,Et;me.parameters={...me.parameters,docs:{...(St=me.parameters)==null?void 0:St.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await clickOn(canvas, userEvent, "Server mode: empty list");
    await expect(await canvas.findByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
    await expect(await canvas.findByText("No data")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(Et=(Ct=me.parameters)==null?void 0:Ct.docs)==null?void 0:Et.source}}};var Vt,Gt,At;pe.parameters={...pe.parameters,docs:{...(Vt=pe.parameters)==null?void 0:Vt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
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

    await checkInFilter(canvas, userEvent, "Manufacturer", "DCorp");
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "40"));
    await expect(shownDevices(canvas).slice(0, 3).map(({ label }) => label)).toEqual(["Device 1299", "Device 1296", "Device 1293"]);

    // Le filtre des modèles propose ceux des équipements reçus, sans requête de plus (D23).
    await clickOn(canvas, userEvent, "Filter Model");
    const modelFilter = await screen.findByRole("dialog", { name: "Model" });
    await waitFor(() => expect(within(modelFilter).getByRole("menuitemcheckbox", { name: "Model 1" })).toBeVisible());
    await expect(within(modelFilter).getByRole("menuitemcheckbox", { name: "Model 2" })).toBeVisible();
    await userEvent.keyboard("{Escape}");

    // Les équipements, chargés à l'ouverture : rien d'autre.
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(At=(Gt=pe.parameters)==null?void 0:Gt.docs)==null?void 0:At.source}}};var Ht,qt,Ft;ve.parameters={...ve.parameters,docs:{...(Ht=ve.parameters)==null?void 0:Ht.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });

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
    await expect(scrollableRows(firstRow)).toBe(1111);
    // Une seule recherche pour toute la frappe : ses lignes et leur nombre.
    await expect(log.textContent?.match(/search=/g)).toHaveLength(2);
  }
}`,...(Ft=(qt=ve.parameters)==null?void 0:qt.docs)==null?void 0:Ft.source}}};var Lt,Mt,$t;ye.parameters={...ye.parameters,docs:{...(Lt=ye.parameters)==null?void 0:Lt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);

    await userEvent.type(canvas.getByRole("textbox"), "Pump");
    await expect(canvas.queryByText("No data")).toBeNull();
    await waitFor(() => expect(log).toHaveTextContent("GET ?search=Pump&skip=0&take=200: 0 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("No data")).toBeVisible();
  }
}`,...($t=(Mt=ye.parameters)==null?void 0:Mt.docs)==null?void 0:$t.source}}};var Nt,Ot,It;be.parameters={...be.parameters,docs:{...(Nt=be.parameters)==null?void 0:Nt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    const table = canvas.getByRole("table");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    await canvas.findByText("Device 25001", {}, { timeout: 5000 });

    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Device 50000")).toBeVisible();
    await expect(canvas.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort", "descending");
    await expect(log.textContent?.match(/GET \\/count/g)).toHaveLength(1);

    await checkInFilter(canvas, userEvent, "Model", "Model 1");
    await waitFor(() => expect(log).toHaveTextContent("GET ?modelsIds[0]=1&sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count?modelsIds[0]=1: 25000"), { timeout: 5000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "25001"));
    await expect(await canvas.findByText("Device 49999")).toBeVisible();
  }
}`,...(It=(Ot=be.parameters)==null?void 0:Ot.docs)==null?void 0:It.source}}};var Ut,Pt,jt;Be.parameters={...Be.parameters,docs:{...(Ut=Be.parameters)==null?void 0:Ut.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Slow server (3 s)" }));
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 50,000 devices by blocks" }));
    // La recherche part pendant que les premières lignes et le total de l'ouverture sont en route.
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=0&take=200: waiting"), { timeout: 5000 });
    const table = canvas.getByRole("table");

    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 50000"), { timeout: 8000 });
    await expect(table).not.toHaveAttribute("aria-rowcount", "50001");

    await waitFor(() => expect(log).toHaveTextContent("GET /count?search=Device+12: 1111"), { timeout: 12000 });
    await waitFor(() => expect(table).toHaveAttribute("aria-rowcount", "1112"));
  }
}`,...(jt=(Pt=Be.parameters)==null?void 0:Pt.docs)==null?void 0:jt.source}}};var Kt,Wt,Jt;ge.parameters={...ge.parameters,docs:{...(Kt=ge.parameters)==null?void 0:Kt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(canvas.getByText("Selected: 0")).toBeVisible();
    await userEvent.hover(selectAllCheckbox(canvas));
    await waitFor(() => expect(screen.getByText("Select all is limited to 500 elements")).toBeVisible());

    await userEvent.type(canvas.getByRole("textbox"), "Device 12");
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "112"));
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(await canvas.findByText("Selected: 111")).toBeVisible();
    await expect(canvas.getByText(/all elements are selected/)).toBeVisible();
    await expect(checkboxState(selectAllCheckbox(canvas))).toBe("checked");
  }
}`,...(Jt=(Wt=ge.parameters)==null?void 0:Wt.docs)==null?void 0:Jt.source}}};var Xt,Yt,zt;xe.parameters={...xe.parameters,docs:{...(Xt=xe.parameters)==null?void 0:Xt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 300 devices by blocks" }));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });

    await userEvent.click(selectAllCheckbox(canvas));
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=200&take=100: 100 rows"), { timeout: 5000 });
    await expect(await canvas.findByText("Selected: 300")).toBeVisible();
    await expect(canvas.getByText(/all elements are selected/)).toBeVisible();
    await expect(checkboxState(selectAllCheckbox(canvas))).toBe("checked");

    // Avec 50 000 lignes, la case ne fait rien.
    await openServerMode(canvas, userEvent);
    await userEvent.click(selectAllCheckbox(canvas));
    await expect(canvas.getByText("Selected: 0")).toBeVisible();
    await expect(canvas.getByText("Requests: 3")).toBeVisible();
  }
}`,...(zt=(Yt=xe.parameters)==null?void 0:Yt.docs)==null?void 0:zt.source}}};var Qt,Zt,_t;Te.parameters={...Te.parameters,docs:{...(Qt=Te.parameters)==null?void 0:Qt.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    const selectedRow = (await canvas.findByText("Device 1003")).closest("[role=row]")!;
    await userEvent.click(checkboxOf(selectedRow));
    await expect(canvas.getByText("Selected: 1")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Rename the middle row" }));
    await expect(await canvas.findByText("Device 1001 (renamed)")).toBeVisible();
    await expect(canvas.getByText("Notification: Device 1001 renamed")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Remove the row after the middle" }));
    await waitFor(() => expect(canvas.queryByText("Device 1002")).toBeNull());
    await expect(canvas.getByText("Notification: Device 1002 removed")).toBeVisible();

    await expect(canvas.queryByText("Device 1")).toBeNull();
    await expect(canvas.getByText("Device 1001 (renamed)")).toBeVisible();
    await expect(checkboxState(checkboxOf(canvas.getByText("Device 1003").closest("[role=row]")!))).toBe("checked");
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(_t=(Zt=Te.parameters)==null?void 0:Zt.docs)==null?void 0:_t.source}}};var ea,ta,aa;fe.parameters={...fe.parameters,docs:{...(ea=fe.parameters)==null?void 0:ea.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await userEvent.click(canvas.getByRole("button", { name: "Server mode: 300 devices by blocks" }));
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });
    await userEvent.click(canvas.getByRole("button", { name: "Go to the middle" }));
    const selectedRow = (await canvas.findByText("Device 153", {}, { timeout: 5000 })).closest("[role=row]")!;
    await waitFor(() => expect(log).toHaveTextContent("GET ?skip=200&take=100: 100 rows"), { timeout: 5000 });
    await userEvent.click(checkboxOf(selectedRow));
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    const requests = canvas.getByText(/^Requests: /).textContent;

    await userEvent.click(canvas.getByRole("button", { name: "Rename the middle row" }));
    await expect(await canvas.findByText("Device 151 (renamed)")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Remove the row after the middle" }));
    await waitFor(() => expect(canvas.queryByText("Device 152")).toBeNull());
    await expect(canvas.getByText("Notification: Device 152 removed")).toBeVisible();
    // 299 équipements, et l'en-tête : la table du mode serveur est une autre que celle de l'ouverture.
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "300");

    // Un équipement créé apparaît une fois, rangé parmi les lignes reçues.
    await userEvent.click(canvas.getByRole("button", { name: "Create a device" }));
    await expect(canvas.getByText("Notification: New device 1 created")).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "301"));

    await expect(canvas.queryByText("Device 1")).toBeNull();
    await expect(checkboxState(checkboxOf(canvas.getByText("Device 153").closest("[role=row]")!))).toBe("checked");
    await expect(canvas.getByText("Selected: 1")).toBeVisible();
    await expect(canvas.getByText(/^Requests: /)).toHaveTextContent(requests!);
  }
}`,...(aa=(ta=fe.parameters)==null?void 0:ta.docs)==null?void 0:aa.source}}};var oa,ia,na;ke.parameters={...ke.parameters,docs:{...(oa=ke.parameters)==null?void 0:oa.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await expect(await canvas.findByText("Device 2000")).toBeVisible();

    await clickOn(canvas, userEvent, "Leave the list and come back");
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(columnHeader(canvas, "Label")).toHaveAttribute("aria-sort", "descending");

    // Le mode serveur attend les réglages : sa première demande porte déjà le tri.
    const log = canvas.getByRole("log");
    await clickOn(canvas, userEvent, "Server mode: 300 devices by blocks");
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=label&sortDesc[0]=true&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await expect(log).not.toHaveTextContent("GET ?skip=0&take=200");
    await expect(await canvas.findByText("Device 300")).toBeVisible();
  }
}`,...(na=(ia=ke.parameters)==null?void 0:ia.docs)==null?void 0:na.source}}};var la,ra,sa;Re.parameters={...Re.parameters,docs:{...(la=Re.parameters)==null?void 0:la.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    const rowCount = () => Number(table.getAttribute("aria-rowcount"));
    await canvas.findByText("Device 1");
    await checkInFilter(canvas, userEvent, "Manufacturer", "DCorp");
    await waitFor(() => expect(rowCount()).toBeLessThan(2001));
    await expect(canvas.getByRole("button", { name: "Filter Manufacturer" })).toHaveTextContent("1");
    await expect(canvas.queryByRole("button", { name: "Remove DCorp" })).toBeNull();

    // En tuiles : le rappel, puis le bouton « Filter », les colonnes, puis les valeurs de l'une d'elles.
    await clickOn(canvas, userEvent, "Tiles");
    await expect(await canvas.findByRole("button", { name: "Remove DCorp" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: /^Filter( \\d+)?$/ }));
    await userEvent.click(await untilClickable(await within(await screen.findByRole("dialog", { name: "Filter the content" })).findByRole("button", { name: /^Model/ })));
    await userEvent.click(await untilClickable(await screen.findByRole("menuitemcheckbox", { name: "Model 1" })));
    await userEvent.keyboard("{Escape}");
    await expect(await canvas.findByRole("button", { name: "Remove Model 1" })).toBeVisible();

    await clickOn(canvas, userEvent, "Remove DCorp");
    await clickOn(canvas, userEvent, "Clear filters");
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Clear filters" })).toBeNull());
    await clickOn(canvas, userEvent, "Table");
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "2001"));
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(sa=(ra=Re.parameters)==null?void 0:ra.docs)==null?void 0:sa.source}}};var ca,ua,wa;he.parameters={...he.parameters,docs:{...(ca=he.parameters)==null?void 0:ca.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const table = await canvas.findByRole("table");
    await canvas.findByText("Device 1");
    await clickOn(canvas, userEvent, "Group by model");
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1", "Device 3"]));
    // Deux séparateurs de plus, et l'en-tête.
    await expect(table).toHaveAttribute("aria-rowcount", "2003");

    // Le tri de l'utilisateur s'applique dans chaque groupe.
    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1999", "Device 1997"]));

    await userEvent.click(checkboxOf(canvas.getAllByRole("row")[1]));
    await expect(await canvas.findByText("Selected: 1000")).toBeVisible();

    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 2")).toBeVisible();
    await expect(firstCells(canvas)).toContain("Device 2");
    await expect(canvas.getByText("Requests: 1")).toBeVisible();
  }
}`,...(wa=(ua=he.parameters)==null?void 0:ua.docs)==null?void 0:wa.source}}};var da,ma,pa;De.parameters={...De.parameters,docs:{...(da=De.parameters)==null?void 0:da.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    const log = canvas.getByRole("log");
    await clickOn(canvas, userEvent, "Server mode: 300 devices by blocks");
    await waitFor(() => expect(log).toHaveTextContent("GET /count: 300"), { timeout: 5000 });

    await clickOn(canvas, userEvent, "Group by model");
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortDesc[0]=false&skip=0&take=200: 200 rows"), { timeout: 5000 });
    await waitFor(() => expect(firstCells(canvas).slice(0, 3)).toEqual(["Model 1", "Device 1", "Device 3"]));
    await expect(canvas.getAllByRole("row")[1].querySelector(".fs-checkbox")).toBeNull();

    const sortByLabel = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortByLabel);
    await waitFor(() => expect(log).toHaveTextContent("GET ?sortBy[0]=modelLabel&sortBy[1]=label&sortDesc[0]=false&sortDesc[1]=false&skip=0&take=200: 200 rows"), { timeout: 5000 });

    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 300", {}, { timeout: 5000 })).toBeVisible();
    await waitFor(() => expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "303"));
  }
}`,...(pa=(ma=De.parameters)==null?void 0:ma.docs)==null?void 0:pa.source}}};var va,ya,ba;Se.parameters={...Se.parameters,docs:{...(va=Se.parameters)==null?void 0:va.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await clickOn(canvas, userEvent, "Tiles");
    await expect(canvas.queryByRole("table")).toBeNull();
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await clickOn(canvas, userEvent, "Go to the last row");
    await expect(await canvas.findByText("Device 2000")).toBeVisible();
    await expect(canvas.queryByText("Device 1")).toBeNull();

    // Le mode est enregistré : la liste du mode serveur s'ouvre en tuiles.
    const log = canvas.getByRole("log");
    await openServerMode(canvas, userEvent);
    await expect(await canvas.findByText("Device 1", {}, { timeout: 5000 })).toBeVisible();
    await expect(canvas.queryByRole("table")).toBeNull();
    await clickOn(canvas, userEvent, "Go to the middle");
    await expect(await canvas.findByText("Device 25001", {}, { timeout: 5000 })).toBeVisible();
    await expect(log).toHaveTextContent(/GET \\?skip=24\\d+&take=\\d+: \\d+ rows/);
  }
}`,...(ba=(ya=Se.parameters)==null?void 0:ya.docs)==null?void 0:ba.source}}};export{Re as FilterMenus,he as FrontGroups,ne as FrontMode,Te as FrontNotifications,pe as FrontSearchSortAndFilters,ge as FrontSelectAll,ke as SavedConfiguration,we as ServerDown,se as ServerDrag,me as ServerEmpty,De as ServerGroups,Be as ServerIgnoresFormerResponses,ue as ServerIrregular,de as ServerListChanges,le as ServerMode,fe as ServerNotifications,re as ServerReading,ve as ServerSearch,ye as ServerSearchWithoutResult,xe as ServerSelectAll,ce as ServerSlow,be as ServerSortAndFilters,ie as Simulator,Se as Tiles,cn as __namedExportsOrder,sn as default};
