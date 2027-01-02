import{ai as A,c,an as W,as as $,aG as R,au as d,ao as u,aq as n,at as F,ar as We,F as I,b1 as Me,az as z,b as o,aC as B,av as V,aw as T,aF as qe,V as Ee,m as je,r as ae,K as le,U as Je,aE as Qe,s as Ze}from"./iframe-BZsqeLBb.js";import{u as U,C as H}from"./useColors-DeJ_VLVt.js";import{_ as N}from"./FSCard-CncrDUIk.js";import{u as P}from"./useDateFormat-CYsAyulJ.js";import{_ as Y}from"./FSText-DdvOEDfn.js";import{_ as w}from"./FSRow-vPS4VLa_.js";import{_ as D}from"./FSSpan-DTzyEGSz.js";import{F as f}from"./FSCol-8MuK0pJp.js";import{u as Be}from"./useBreakpoints-Bqv-NghI.js";import{F as X}from"./FSLoader-BpOhitlN.js";import{_ as L}from"./FSIcon-DWZ01_in.js";import{_ as E}from"./FSButton-2XzYpCLq.js";import{F as Re}from"./FSSelectField-CrDQ5Epx.js";import{_ as He}from"./FSCalendar-Ci0xY6S6.js";import{F as Le}from"./FSDialog-BDGLKYtN.js";import{_ as Oe}from"./FSWindow-DwfGz6tJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CMJTjIuI.js";import"./css-BAeeQ7f6.js";import"./VProgressCircular-D8NyXSEG.js";import"./color-BCnpn5Lp.js";import"./intersectionObserver-jHE1q2RO.js";import"./size-CEsXzqhL.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./elevation-Bw2bGvmO.js";import"./VIcon-Ca1xMDHy.js";import"./attrs-MHE5gvkP.js";import"./FSDialogMenu-_9trcx1E.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./easing-DY7PVvcf.js";import"./anchor-Pf-q7_ka.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./transition-C0CBrYGi.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-7uW1tzuc.js";import"./VDefaultsProvider-D4zO_1do.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./VInput-BjY9aN0e.js";import"./density-C-i1mD14.js";import"./FSBaseField-DwKxgV5T.js";import"./useRules-plm0XYDq.js";import"./FSTextField-Bt2jfAa6.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./location-BN9TxDKT.js";import"./rounded-CFzkBKl-.js";import"./index-CZwCX5d2.js";import"./FSCheckbox-DMLQo9QW.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSRadio-B7lLCQMS.js";import"./VSelect-gyWdEDZn.js";import"./VList-CxKEJCWT.js";import"./border-BlNtXuF2.js";import"./variant-C0drAuqY.js";import"./VImg-BIJCW5vd.js";import"./VMenu-BwHkPzxJ.js";import"./VLocaleProvider-BwCPixIs.js";import"./VBtn-USpZVull.js";import"./position-ot15ofnr.js";import"./VWindowItem-DlfXKA8X.js";var y=(e=>(e[e.None=0]="None",e[e.Day=1]="Day",e[e.Week=2]="Week",e[e.Month=3]="Month",e))(y||{});const _e=A({name:"FSAgendaVerticalTimeLineMarker",props:{modelValue:{type:Number,required:!0}},setup(e){const{getColors:t}=U(),l=t(H.Primary),s=c(()=>new Date(e.modelValue)),i=c(()=>s.value.getHours()*100/24+s.value.getMinutes()*100/24/60);return{style:c(()=>({"--fs-agenda-vertical-time-line-marker-top":`${i.value}%`,"--fs-agenda-vertical-time-line-marker-color":l.base}))}}});function xe(e,t,l,s,i,p){return d(),$("div",{class:"fs-agenda-vertical-time-line-marker",style:R(e.style)},null,4)}const ze=W(_e,[["render",xe]]),et=A({name:"FSAgendaHorizontalEvent",components:{FSCard:N},emits:["click"],props:{variant:{type:String,default:"future"},label:{type:String,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},icon:{type:String,required:!1},iconBis:{type:String,required:!1},id:{type:String,required:!0},color:{type:String,required:!0},dayStart:{type:Number,required:!0},now:{type:Number,required:!0}},setup(e){const{dayToMillisecond:t,epochToShortTimeOnlyFormat:l,millisecondToDay:s}=P(),i=c(()=>new Date(e.dayStart).setHours(23,59,59,999)),p=c(()=>i.value-e.dayStart),a=c(()=>e.start>=e.dayStart),r=c(()=>e.end<=i.value),S=c(()=>p.value-t(1)),h=c(()=>a.value?s(e.start-e.dayStart-S.value)*100:0),b=c(()=>{let g=e.start-S.value,k=e.end-S.value;e.variant==="current"&&i.value>e.now?k=e.now:r.value||(k=i.value-S.value),a.value||(g=e.dayStart);const v=s(k-g);return v>0?v*100:0}),m=c(()=>({"--fs-agenda-event-left":`${h.value}%`,"--fs-agenda-event-border-width":a.value?"3px":"0px"}));return{props:e,style:m,width:b,endToday:r,epochToShortTimeOnlyFormat:l}}});function tt(e,t,l,s,i,p){const a=Me("FSAgendaHorizontalEvent",!0);return d(),$(I,null,[e.props.variant==="current"?(d(),u(a,{key:e.props.id,variant:"future",now:e.props.now,dayStart:e.props.dayStart,label:e.props.label,start:e.props.start,end:e.props.end,icon:e.props.icon,iconBis:e.props.iconBis,id:e.props.id,color:e.props.color,onClick:t[0]||(t[0]=r=>e.$emit("click",e.props.id))},{default:n(({label:r,icon:S,timeStart:h,timeEnd:b,iconBis:m,variant:g,width:k})=>[z(e.$slots,"default",{label:r,icon:S,iconBis:m,timeStart:h,timeEnd:b,variant:g,width:k})]),_:3},8,["now","dayStart","label","start","end","icon","iconBis","id","color"])):F("",!0),e.props.variant!=="current"||e.props.dayStart<e.props.now?(d(),u(N,{key:1,class:We(`fs-agenda-event fs-agenda-event-${e.props.variant}`),variant:e.props.variant==="current"?"full":"standard",style:R(e.style),color:e.props.color,width:`${e.width}%`,height:"calc(100% - 4px)",border:!1,onClick:t[1]||(t[1]=r=>e.$emit("click",e.props.id))},{default:n(()=>[z(e.$slots,"default",{label:e.props.label,icon:e.props.icon,iconBis:e.endToday?e.props.iconBis:null,timeStart:e.epochToShortTimeOnlyFormat(e.props.start),timeEnd:e.epochToShortTimeOnlyFormat(e.props.end),variant:e.props.variant,width:e.width})]),_:3},8,["class","variant","style","color","width"])):F("",!0)],64)}const j=W(et,[["render",tt]]),at=A({name:"FSAgendaHoursRow",components:{FSCard:N,FSCol:f,FSSpan:D,FSText:Y,FSRow:w},props:{modelValue:{type:Number,required:!0},displayNow:{type:Boolean,required:!1,default:!1},firstColumnWidth:{type:String,required:!0}},setup(e){const{getColors:t}=U(),{isMobileSized:l}=Be(),s=t(H.Light),i=t(H.Primary),p=s.dark,a=c(()=>l.value?12:24),r=c(()=>Array.from({length:a.value},(v,q)=>q*(24/a.value))),S=c(()=>`calc(${e.firstColumnWidth} - 0.5 * ((100% - ${e.firstColumnWidth}) / ${a.value}))`),h=c(()=>`calc(0.5 * ((100% - ${e.firstColumnWidth}) / ${a.value}))`),b=c(()=>`calc(${e.firstColumnWidth} - 0.5 * ((100% - ${e.firstColumnWidth}) / 24))`),m=c(()=>`calc(0.5 * ((100% - ${e.firstColumnWidth}) / 24))`);return{props:e,hours:r,fontColor:p,hoursToShow:a,paddingLeftHours:S,paddingRightHours:h,paddingLeftMarkers:b,paddingRightMarkers:m,getMarkerStyle:v=>v?{"--fs-agenda-hours-row-marker-color":i.base}:{"--fs-agenda-hours-row-marker-color":s.base},to2Digits:v=>v.toString().padStart(2,"0")}}});function nt(e,t,l,s,i,p){return d(),u(f,{gap:"0"},{default:n(()=>[o(w,{padding:`0 ${e.paddingRightHours} 0 ${e.paddingLeftHours}`,class:"fs-agenda-hours-row",wrap:!1,gap:"0",align:"center-center"},{default:n(()=>[(d(!0),$(I,null,B(e.hours,a=>(d(),u(w,{key:a,width:"100%",align:"center-center"},{default:n(()=>[e.displayNow&&a===e.modelValue?(d(),u(N,{key:0,class:"fs-agenda-hours-row-now",color:"primary",variant:"full"},{default:n(()=>[o(D,{class:"fs-agenda-hours-row-text fs-agenda-hours-row-text-now"},{default:n(()=>[V(T(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(a))),1)]),_:2},1024)]),_:2},1024)):(d(),u(Y,{key:1,class:"fs-agenda-hours-row-text",color:e.fontColor},{default:n(()=>[V(T(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(a))),1)]),_:2},1032,["color"]))]),_:2},1024))),128))]),_:1},8,["padding"]),o(w,{padding:`0 ${e.paddingRightMarkers} 0 ${e.paddingLeftMarkers}`,class:"fs-agenda-hours-row-markers",wrap:!1,gap:"0"},{default:n(()=>[(d(),$(I,null,B(24,a=>o(w,{key:a-1,style:R(e.getMarkerStyle(e.props.displayNow&&a-1===e.props.modelValue)),width:"100%",height:"0",align:"center-center"},{default:n(()=>[...t[0]||(t[0]=[qe("span",{class:"fs-agenda-hours-row-marker"},null,-1)])]),_:1},8,["style"])),64))]),_:1},8,["padding"])]),_:1})}const J=W(at,[["render",nt]]),ot=A({name:"FSMonthAgenda",components:{FSAgendaHorizontalEvent:j,FSAgendaHoursRow:J,FSCard:N,FSCol:f,FSIcon:L,FSLoader:X,FSRow:w,FSSpan:D},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},nowIsInSelectedRange:{type:Boolean,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]}},emits:["update:start","update:end","click:eventId"],setup(e){const{getColors:t}=U(),l=t(H.Primary),s=t(H.Light),i=c(()=>new Date(e.now).getHours()),p=c(()=>{const h=[],b=new Date(e.now);let m=new Date(e.start);const g=new Date(e.end);for(;m<=g;)h.push({dayNumber:m.getDate(),dayStartEpoch:m.getTime(),isNowDay:m.toDateString()===b.toDateString()}),m.setDate(m.getDate()+1);return h}),a=c(()=>({"--fs-agenda-row-day-border-bottom-color":s.base}));return{props:e,nowHour:i,monthDays:p,style:a,getDayEvents:h=>e.events.filter(b=>{const m=h+864e5;return b.start<m&&b.end>h}),getDayLabelStyle:(h=!1)=>h?{"--fs-agenda-label-day-border-bottom-color":l.base,"--fs-agenda-label-day-border-right-color":s.base}:{"--fs-agenda-label-day-border-bottom-color":s.base,"--fs-agenda-label-day-border-right-color":s.base}}}});function rt(e,t,l,s,i,p){return d(),u(f,{class:"fs-agenda-month-container",height:"100%",width:"100%",gap:"0"},{default:n(()=>[o(w,{gap:"0",wrap:!1},{default:n(()=>[o(J,{firstColumnWidth:e.props.firstColumnWidth,displayNow:e.props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["firstColumnWidth","displayNow","modelValue"])]),_:1}),o(w,{class:"fs-agenda-month",style:R(e.style),height:"100%",wrap:!1,gap:"0px"},{default:n(()=>[o(f,{class:"fs-agenda-label-day-container",height:"100%",gap:"0",width:e.props.firstColumnWidth},{default:n(()=>[(d(!0),$(I,null,B(e.monthDays,a=>(d(),u(f,{class:"fs-agenda-label-day",style:R(e.getDayLabelStyle(a.isNowDay)),key:a.dayNumber,height:"100%",width:"100%",align:"center-center"},{default:n(()=>[o(N,{height:"100%",width:"100%",borderRadius:0,border:!1,variant:"standard",color:a.isNowDay?"primary":"background"},{default:n(()=>[o(f,{align:"center-center"},{default:n(()=>[o(D,{color:a.isNowDay?"primary":"dark",font:"text-overline"},{default:n(()=>[V(T(a.dayNumber),1)]),_:2},1032,["color"])]),_:2},1024)]),_:2},1032,["color"])]),_:2},1032,["style"]))),128))]),_:1},8,["width"]),o(f,{class:"fs-agenda-body",gap:"0",height:"100%",width:"100%"},{default:n(()=>[z(e.$slots,"default"),e.loading?(d(),u(X,{key:0,height:"100%",width:"100%",padding:"2px"})):(d(!0),$(I,{key:1},B(e.monthDays,a=>(d(),u(w,{key:a.dayNumber,class:"fs-agenda-row-day",height:"100%",width:"fill",align:"center-left"},{default:n(()=>[(d(!0),$(I,null,B(e.getDayEvents(a.dayStartEpoch),r=>(d(),u(j,{key:r.id,now:e.props.now,variant:r.end<e.props.now?"past":r.start>e.props.now?"future":"current",dayStart:a.dayStartEpoch,label:r.label,start:r.start,end:r.end,icon:r.icon,id:r.id,color:r.color,onClick:()=>e.$emit("click:eventId",r.id)},{default:n(({label:S,icon:h})=>[o(w,{align:"center-left",wrap:!1,padding:"0 0 0 4px",gap:"4px"},{default:n(()=>[h?(d(),u(L,{key:0,icon:h,size:"16px"},null,8,["icon"])):F("",!0),o(D,{font:"text-overline"},{default:n(()=>[V(T(S),1)]),_:2},1024)]),_:2},1024)]),_:1},8,["now","variant","dayStart","label","start","end","icon","id","color","onClick"]))),128))]),_:2},1024))),128))]),_:3})]),_:3},8,["style"])]),_:3})}const Ue=W(ot,[["render",rt]]),dt=A({name:"FSWeekAgenda",components:{FSAgendaHorizontalEvent:j,FSAgendaHoursRow:J,FSCard:N,FSCol:f,FSIcon:L,FSLoader:X,FSRow:w,FSSpan:D,FSText:Y},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},nowIsInSelectedRange:{type:Boolean,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]}},emits:["click:eventId"],setup(e){const{$tr:t}=Ee(),{getColors:l}=U(),{epochToWeekNumber:s}=P(),i=l(H.Primary),p=l(H.Light),a=p.dark,r=c(()=>new Date(e.now).getHours()),S=c(()=>{const k=[t("ui.common.sunday-short","SUN"),t("ui.common.monday-short","MON"),t("ui.common.tuesday-short","TUE"),t("ui.common.wednesday-short","WED"),t("ui.common.thursday-short","THU"),t("ui.common.friday-short","FRI"),t("ui.common.saturday-short","SAT")],v=[],q=new Date(e.now);let O=new Date(e.start);const Ge=new Date(e.end);for(;O<=Ge;)v.push({dayNumber:O.getDate(),dayName:k[O.getDay()],dayStartEpoch:O.getTime(),weekNumber:s(O.getTime()),isNowDay:O.toDateString()===q.toDateString()}),O.setDate(O.getDate()+1);return v}),h=c(()=>({"--fs-agenda-row-day-border-bottom-color":p.base}));return{props:e,style:h,nowHour:r,weekDays:S,weekTextColor:a,getDayEvents:k=>e.events.filter(v=>{const q=k+864e5;return v.start<q&&v.end>k}),getDayLabelStyle:(k=!1)=>k?{"--fs-agenda-label-day-border-bottom-color":i.base,"--fs-agenda-label-day-border-right-color":p.base}:{"--fs-agenda-label-day-border-bottom-color":p.base,"--fs-agenda-label-day-border-right-color":p.base},to2Digits:k=>k.toString().padStart(2,"0")}}});function st(e,t,l,s,i,p){return d(),u(f,{class:"fs-agenda-month-container",height:"100%",width:"100%",gap:"0"},{default:n(()=>[o(w,{gap:"0",wrap:!1},{default:n(()=>[o(J,{firstColumnWidth:e.props.firstColumnWidth,displayNow:e.props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["firstColumnWidth","displayNow","modelValue"])]),_:1}),o(w,{class:"fs-agenda-month",height:"100%",style:R(e.style),wrap:!1,gap:"0px"},{default:n(()=>[o(f,{class:"fs-agenda-label-day-container",height:"100%",gap:"0",width:e.props.firstColumnWidth},{default:n(()=>[(d(!0),$(I,null,B(e.weekDays,a=>(d(),u(f,{class:"fs-agenda-label-day",style:R(e.getDayLabelStyle(a.isNowDay)),key:a.dayNumber,height:"100%",width:"100%"},{default:n(()=>[o(N,{height:"100%",width:"100%",borderRadius:0,border:!1,variant:"standard",color:a.isNowDay?"primary":"background"},{default:n(()=>[o(f,{padding:"6px",height:"100%",width:"100%",gap:"2px",align:"center-left"},{default:n(()=>[o(f,{gap:"0px"},{default:n(()=>[o(D,{font:"text-overline"},{default:n(()=>[V(T(a.dayName),1)]),_:2},1024),o(D,{font:"text-h3"},{default:n(()=>[V(T(e.to2Digits(a.dayNumber)),1)]),_:2},1024)]),_:2},1024),o(Y,{font:"text-overline",class:"fs-agenda-week-number-label",color:e.weekTextColor},{default:n(()=>[V(T(e.$tr("ui.common.week-short","W{0}",a.weekNumber)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:2},1032,["color"])]),_:2},1032,["style"]))),128))]),_:1},8,["width"]),o(f,{class:"fs-agenda-body",gap:"0",height:"100%",width:"100%"},{default:n(()=>[z(e.$slots,"default"),e.loading?(d(),u(X,{key:0,height:"100%",width:"100%",padding:"2px"})):(d(!0),$(I,{key:1},B(e.weekDays,a=>(d(),u(w,{key:a.dayNumber,class:"fs-agenda-row-day",height:"100%",width:"fill",align:"center-left"},{default:n(()=>[(d(!0),$(I,null,B(e.getDayEvents(a.dayStartEpoch),r=>(d(),u(j,{key:r.id,variant:r.end<e.props.now?"past":r.start>e.props.now?"future":"current",now:e.props.now,dayStart:a.dayStartEpoch,label:r.label,start:r.start,end:r.end,icon:r.icon,iconBis:r.iconBis,id:r.id,color:r.color,onClick:()=>e.$emit("click:eventId",r.id)},{default:n(({label:S,icon:h,timeStart:b,timeEnd:m,iconBis:g,variant:k,width:v})=>[o(w,{align:"center-left",gap:"4px",wrap:!1},{default:n(()=>[o(f,{height:"100%",width:"fill",align:"center-left",padding:"8px 0 8px 8px"},{default:n(()=>[o(D,null,{default:n(()=>[V(T(`${b} - ${m}`),1)]),_:2},1024),o(w,{align:"center-left",wrap:!1},{default:n(()=>[h?(d(),u(L,{key:0,icon:h,size:"24px"},null,8,["icon"])):F("",!0),o(D,{font:"text-button"},{default:n(()=>[V(T(S),1)]),_:2},1024)]),_:2},1024)]),_:2},1024),g&&k!=="current"&&v>13?(d(),u(f,{key:0,align:"center-right",padding:"8px 8px 8px 0",width:"hug"},{default:n(()=>[o(L,{icon:g,size:"20px"},null,8,["icon"])]),_:2},1024)):F("",!0)]),_:2},1024)]),_:1},8,["variant","now","dayStart","label","start","end","icon","iconBis","id","color","onClick"]))),128))]),_:2},1024))),128))]),_:3})]),_:3},8,["style"])]),_:3})}const Pe=W(dt,[["render",st]]),lt=A({name:"FSAgendaHoursCol",components:{FSCard:N,FSCol:f,FSSpan:D,FSText:Y,FSRow:w},props:{modelValue:{type:Number,required:!0},displayNow:{type:Boolean,required:!1,default:!1}},setup(){const{getColors:e}=U(),l=e(H.Light).dark,s=c(()=>Array.from({length:24},(p,a)=>a));return{fontColor:l,hours:s,to2Digits:p=>p.toString().padStart(2,"0")}}});function it(e,t,l,s,i,p){return d(),u(w,{padding:"0 0 0 4px",gap:"0",width:"hug",height:"100%"},{default:n(()=>[o(f,{class:"fs-agenda-hours-col",wrap:!1,gap:"0",height:"100%",align:"center-center"},{default:n(()=>[(d(!0),$(I,null,B(e.hours,a=>(d(),u(w,{key:a,width:"100%",height:"100%",align:"center-center"},{default:n(()=>[e.displayNow&&a===e.modelValue?(d(),u(N,{key:0,class:"fs-agenda-hours-col-now",color:"primary",variant:"full",width:"100%"},{default:n(()=>[o(f,{align:"center-center"},{default:n(()=>[o(D,{class:"fs-agenda-hours-col-text fs-agenda-hours-col-text-now"},{default:n(()=>[V(T(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(a))),1)]),_:2},1024)]),_:2},1024)]),_:2},1024)):(d(),u(Y,{key:1,class:"fs-agenda-hours-col-text",color:e.fontColor},{default:n(()=>[V(T(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(a))),1)]),_:2},1032,["color"]))]),_:2},1024))),128))]),_:1})]),_:1})}const ie=W(lt,[["render",it]]),ut=A({name:"FSAgendaVerticalEvent",components:{FSCard:N},emits:["click"],props:{variant:{type:String,default:"future"},label:{type:String,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},icon:{type:String,required:!1},iconBis:{type:String,required:!1},id:{type:String,required:!0},color:{type:String,required:!0},dayStart:{type:Number,required:!0},now:{type:Number,required:!0}},setup(e){const{dayToMillisecond:t,epochToShortTimeOnlyFormat:l,millisecondToDay:s}=P(),i=c(()=>new Date(e.dayStart).setHours(23,59,59,999)),p=c(()=>i.value-e.dayStart),a=c(()=>p.value-t(1)),r=c(()=>e.start<e.dayStart?0:s(e.start-e.dayStart-a.value)*100),S=c(()=>{let b=e.start-a.value,m=e.end-a.value;e.variant==="current"&&i.value>e.now?m=e.now:e.end>i.value&&(m=i.value-a.value),e.start<e.dayStart&&(b=e.dayStart);const g=s(m-b);return g>0?g*100:0}),h=c(()=>({"--fs-agenda-event-top":`${r.value}%`}));return{props:e,style:h,height:S,epochToShortTimeOnlyFormat:l}}});function pt(e,t,l,s,i,p){const a=Me("FSAgendaVerticalEvent",!0);return d(),$(I,null,[e.props.variant==="current"?(d(),u(a,{key:e.props.id,variant:"future",now:e.props.now,dayStart:e.props.dayStart,label:e.props.label,start:e.props.start,end:e.props.end,icon:e.props.icon,iconBis:e.props.iconBis,id:e.props.id,color:e.props.color,onClick:t[0]||(t[0]=r=>e.$emit("click",e.props.id))},{default:n(({label:r,icon:S,timeStart:h,timeEnd:b,iconBis:m,variant:g})=>[z(e.$slots,"default",{label:r,icon:S,iconBis:m,timeStart:h,timeEnd:b,variant:g})]),_:3},8,["now","dayStart","label","start","end","icon","iconBis","id","color"])):F("",!0),e.props.variant!=="current"||e.props.dayStart<e.props.now?(d(),u(N,{key:1,class:We(`fs-agenda-event fs-agenda-vertical-event fs-agenda-event-${e.props.variant}`),variant:e.props.variant==="current"?"full":"standard",style:R(e.style),color:e.props.color,height:`${e.height}%`,width:"100%",border:!1,onClick:t[1]||(t[1]=r=>e.$emit("click",e.props.id))},{default:n(()=>[z(e.$slots,"default",{label:e.props.label,icon:e.props.icon,iconBis:e.props.iconBis,timeStart:e.epochToShortTimeOnlyFormat(e.props.start),timeEnd:e.epochToShortTimeOnlyFormat(e.props.end),variant:e.props.variant})]),_:3},8,["class","variant","style","color","height"])):F("",!0)],64)}const ue=W(ut,[["render",pt]]),mt=A({name:"FSDayAgenda",components:{FSAgendaHoursCol:ie,FSAgendaVerticalEvent:ue,FSCol:f,FSIcon:L,FSLoader:X,FSRow:w,FSSpan:D},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]},nowIsInSelectedRange:{type:Boolean,required:!0}},emits:["click:eventId"],setup(e){const{getColors:t}=U(),l=t(H.Light),s=c(()=>new Date(e.now).getHours()),i=c(()=>e.events.filter(a=>a.start<e.end&&a.end>e.start)),p=c(()=>({"--fs-day-agenda-hour-line-color":l.light}));return{props:e,dayEvents:i,nowHour:s,style:p}}});function ct(e,t,l,s,i,p){return d(),u(w,{class:"fs-day-agenda",height:"100%",wrap:!1,gap:"0px",style:R(e.style)},{default:n(()=>[e.props.loading?(d(),u(X,{key:0,width:"100%",height:"100%"})):(d(),u(w,{key:1,height:"100%",gap:"0",wrap:!1},{default:n(()=>[o(ie,{displayNow:e.props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["displayNow","modelValue"]),o(f,{height:"100%",width:"fill",class:"fs-agenda-body",gap:"0"},{default:n(()=>[(d(),$(I,null,B(24,a=>qe("span",{class:"fs-day-agenda-hour-line",key:a})),64)),o(f,{style:{position:"absolute"},height:"100%",padding:"0 0 0 3px",width:"calc(100% - 32px)"},{default:n(()=>[z(e.$slots,"default"),o(f,{style:{position:"relative"},height:"100%"},{default:n(()=>[(d(!0),$(I,null,B(e.dayEvents,a=>(d(),u(ue,{key:a.id,variant:a.end<e.props.now?"past":a.start>e.props.now?"future":"current",now:e.props.now,dayStart:e.props.start,label:a.label,start:a.start,end:a.end,icon:a.icon,iconBis:a.iconBis,id:a.id,color:a.color,onClick:()=>e.$emit("click:eventId",a.id)},{default:n(({label:r,icon:S,timeStart:h,timeEnd:b,iconBis:m})=>[o(f,null,{default:n(()=>[o(w,{class:"fs-agenda-event-day-label-container",align:"center-left",gap:"4px",wrap:!1},{default:n(()=>[o(f,{height:"hug",width:"fill",align:"center-left",padding:"8px 8px 0 8px"},{default:n(()=>[o(D,null,{default:n(()=>[V(T(`${h} - ${b}`),1)]),_:2},1024),o(w,{align:"center-left",wrap:!1},{default:n(()=>[S?(d(),u(L,{key:0,icon:S},null,8,["icon"])):F("",!0),o(D,{font:"text-button"},{default:n(()=>[V(T(r),1)]),_:2},1024)]),_:2},1024)]),_:2},1024),m?(d(),u(f,{key:0,align:"center-right",padding:"8px 8px 8px 0",width:"hug"},{default:n(()=>[m?(d(),u(L,{key:0,icon:m},null,8,["icon"])):F("",!0)]),_:2},1024)):F("",!0)]),_:2},1024)]),_:2},1024)]),_:1},8,["variant","now","dayStart","label","start","end","icon","iconBis","id","color","onClick"]))),128))]),_:1})]),_:3})]),_:3})]),_:3}))]),_:3},8,["style"])}const Ye=W(mt,[["render",ct]]),gt=A({name:"FSAgendaHorizontalTimeLineMarker",props:{modelValue:{type:Number,required:!0}},setup(e){const{getColors:t}=U(),l=t(H.Primary),s=c(()=>new Date(e.modelValue)),i=c(()=>s.value.getHours()*100/24+s.value.getMinutes()*100/24/60);return{style:c(()=>({"--fs-agenda-horizontal-time-line-marker-left":`${i.value}%`,"--fs-agenda-horizontal-time-line-marker-color":l.base}))}}});function ft(e,t,l,s,i,p){return d(),$("div",{class:"fs-agenda-horizontal-time-line-marker",style:R(e.style)},null,4)}const de=W(gt,[["render",ft]]),yt=A({name:"FSSelectAgendaMode",components:{FSIcon:L,FSSelectField:Re},props:{modelValue:{type:Number,default:y.Week}},emits:["update:modelValue"],setup(e){const{$tr:t}=Ee(),l=[{id:y.Week,label:t("ui.common.week","Week"),icon:"mdi-calendar-week"},{id:y.Month,label:t("ui.common.month","Month"),icon:"mdi-calendar-month"}];return{props:e,items:l}}});function ht(e,t,l,s,i,p){return d(),u(Re,je({items:e.items,modelValue:e.props.modelValue,clearable:!1},e.$attrs,{"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))}),{"item-prepend":n(({item:a})=>[o(L,{icon:a.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const pe=W(yt,[["render",ht]]),wt=A({name:"FSAgendaDialogCalendar",components:{FSCalendar:He,FSButton:E,FSCard:N,FSCol:f,FSDialog:Le},props:{dialog:{type:Boolean,required:!0},modelValue:{type:Number,required:!0}},emits:["update:modelValue","update:dialog"],setup(e,{emit:t}){const l=ae(e.modelValue),s=()=>{t("update:modelValue",l.value),t("update:dialog",!1)};return le(()=>e.modelValue,i=>{i&&(l.value=i)},{immediate:!0}),{props:e,calendarValue:l,onSubmit:s}}});function St(e,t,l,s,i,p){return d(),u(Le,{modelValue:e.props.dialog,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:dialog",a))},{default:n(()=>[o(N,{elevation:!0},{default:n(()=>[o(f,{padding:"16px",gap:"12px"},{default:n(()=>[o(He,{modelValue:e.calendarValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.calendarValue=a)},null,8,["modelValue"]),o(E,{color:"primary",width:"100%",label:e.$tr("ui.common.submit","Validate"),onClick:e.onSubmit},null,8,["label","onClick"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const me=W(wt,[["render",St]]),vt=A({name:"FSAgendaHeader",components:{FSAgendaDialogCalendar:me,FSSelectAgendaMode:pe,FSCol:f,FSButton:E,FSSpan:D,FSRow:w},props:{mode:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},now:{type:Number,required:!0}},emits:["update","update:start","update:end","update:mode"],setup(e,{emit:t}){const{epochToMonthYearOnlyFormat:l,epochToDayMonthLongOnly:s,epochToLocalDayStart:i,epochToLocalDayEnd:p}=P(),a=ae(!1),r=m=>{const g=i(m);if(e.mode===y.Week){const v=p(g+(7-new Date(g).getDay())*24*60*60*1e3);t("update:start",g),t("update:end",v),t("update",{start:g,end:v,mode:e.mode});return}if(e.mode===y.Month){t("update:start",g);const v=new Date(new Date(g).getFullYear(),new Date(g).getMonth()+1,0),q=p(v.getTime());t("update:end",q),t("update",{start:g,end:q,mode:e.mode});return}const k=p(g);t("update:start",g),t("update:end",k),t("update",{start:g,end:k,mode:e.mode})},S=()=>{r(e.end+1e3*60)},h=()=>{e.mode===y.Week?r(e.start-10080*60*1e3):e.mode===y.Month?r(new Date(e.start).setMonth(new Date(e.start).getMonth()-1)):e.mode===y.Day&&r(e.start-1440*60*1e3)},b=()=>{e.mode===y.Week?r(e.now-(new Date(e.now).getDay()-1)*24*60*60*1e3):e.mode===y.Month?r(new Date(e.now).setDate(1)):e.mode===y.Day&&r(e.now)};return le(()=>e.mode,m=>{const g=e.start+(e.end-e.start)/2;m===y.Week?r(g-(new Date(g).getDay()-1)*24*60*60*1e3):m===y.Month?r(new Date(g).setDate(1)):m===y.Day&&r(g)}),{props:e,AgendaMode:y,showCalendarDialog:a,epochToDayMonthLongOnly:s,epochToMonthYearOnlyFormat:l,onNext:S,onPrevious:h,onToday:b,updateDateRange:r}}});function kt(e,t,l,s,i,p){return d(),$(I,null,[o(w,{align:"center-center"},{default:n(()=>[e.props.mode!==e.AgendaMode.Day?(d(),$(I,{key:0},[o(w,{align:"center-left",wrap:!1,width:"hug"},{default:n(()=>[o(E,{variant:"icon",icon:"mdi-chevron-left",onClick:e.onPrevious},null,8,["onClick"]),o(E,{width:"220px",color:"primary",border:!1,onClick:t[0]||(t[0]=a=>e.showCalendarDialog=!0)},{default:n(()=>[o(D,{class:"fs-agenda-header-text",font:"text-button"},{default:n(()=>[V(T(e.epochToMonthYearOnlyFormat(e.props.start)),1)]),_:1})]),_:1}),o(E,{variant:"icon",icon:"mdi-chevron-right",onClick:e.onNext},null,8,["onClick"])]),_:1}),o(w,{align:"center-right"},{default:n(()=>[o(w,{width:"hug"},{default:n(()=>[o(pe,{modelValue:e.props.mode,hideHeader:!0,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:mode",a))},null,8,["modelValue"]),o(E,{prependIcon:"mdi-calendar-today-outline",label:e.$tr("ui.common.today","Today"),onClick:e.onToday},null,8,["label","onClick"])]),_:1})]),_:1})],64)):(d(),u(f,{key:1},{default:n(()=>[o(E,{prependIcon:"mdi-calendar-today-outline",label:e.$tr("ui.common.today","Today"),width:"100%",onClick:e.onToday},null,8,["label","onClick"]),o(w,{wrap:!1,align:"center-center",padding:"0 4px"},{default:n(()=>[o(E,{variant:"icon",icon:"mdi-chevron-left",onClick:e.onPrevious},null,8,["onClick"]),o(E,{width:"100%",color:"primary",border:!1,label:e.epochToDayMonthLongOnly(e.props.start),onClick:t[2]||(t[2]=a=>e.showCalendarDialog=!0)},null,8,["label"]),o(E,{variant:"icon",icon:"mdi-chevron-right",onClick:e.onNext},null,8,["onClick"])]),_:1})]),_:1}))]),_:1}),o(me,{dialog:e.showCalendarDialog,"onUpdate:dialog":t[3]||(t[3]=a=>e.showCalendarDialog=a),modelValue:e.props.start,"onUpdate:modelValue":t[4]||(t[4]=a=>e.updateDateRange(a))},null,8,["dialog","modelValue"])],64)}const Xe=W(vt,[["render",kt]]),bt=A({name:"FSAgenda",components:{FSAgendaHeader:Xe,FSAgendaHorizontalTimeLineMarker:de,FSAgendaVerticalTimeLineMarker:ze,FSCol:f,FSDayAgenda:Ye,FSMonthAgenda:Ue,FSWeekAgenda:Pe,FSWindow:Oe},props:{mode:{type:Number,default:y.Week},height:{type:[Array,String,Number],required:!1,default:"100%"},width:{type:[Array,String,Number],required:!1,default:"100%"},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]},start:{type:Number,required:!1},end:{type:Number,required:!1}},emits:["update","update:mode","click:eventId","update:start","update:end"],setup(e,{emit:t}){const{todayToEpoch:l,epochToLocalDayStart:s,epochToLocalDayEnd:i}=P(),{isExtraSmall:p}=Be(),a="46px",r=ae(l()),S=ae(e.mode),h=c(()=>!e.start||!e.end?!1:r.value>=e.start&&r.value<=e.end),b=setInterval(()=>{r.value=l()},1e4);return Je(()=>{if(e.end&&e.start)return;if(e.mode===y.Week){const k=s(r.value-(new Date(r.value).getDay()-1)*24*60*60*1e3),v=i(r.value+(7-new Date(r.value).getDay())*24*60*60*1e3);t("update:start",k),t("update:end",v),t("update",{start:k,end:v,mode:e.mode});return}if(e.mode===y.Month){const k=new Date(new Date(r.value).getFullYear(),new Date(r.value).getMonth()+1,0),v=s(new Date(r.value).setDate(1)),q=i(k.getTime());t("update:start",v),t("update:end",q),t("update",{start:v,end:q,mode:e.mode});return}const m=s(r.value),g=i(r.value);t("update:start",m),t("update:end",g),t("update",{start:m,end:g,mode:e.mode})}),Qe(()=>{clearInterval(b)}),le(p,m=>{m&&e.mode!==y.Day?(t("update:mode",y.Day),t("update",{start:e.start,end:e.end,mode:y.Day})):!m&&S.value!==y.Day&&(t("update:mode",S.value),t("update",{start:e.start,end:e.end,mode:S.value}))}),{props:e,AgendaMode:y,dayColumnWidth:a,now:r,nowIsInSelectedRange:h}}});function Ct(e,t,l,s,i,p){return e.props.start&&e.props.end?(d(),u(f,{key:0,height:e.props.height,width:e.props.width,gap:"24px"},{default:n(()=>[o(Xe,{mode:e.props.mode,start:e.props.start,end:e.props.end,now:e.now,"onUpdate:start":t[0]||(t[0]=a=>e.$emit("update:start",a)),"onUpdate:end":t[1]||(t[1]=a=>e.$emit("update:end",a)),"onUpdate:mode":t[2]||(t[2]=a=>e.$emit("update:mode",a))},null,8,["mode","start","end","now"]),o(f,{class:"fs-agenda-view",height:"100%",gap:"0"},{default:n(()=>[e.props.mode?(d(),u(Oe,{key:0,modelValue:e.props.mode,width:"100%",height:"100%"},{default:n(()=>[o(Ye,{value:e.AgendaMode.Day,events:e.props.events,firstColumnWidth:e.dayColumnWidth,start:e.props.start,end:e.props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.props.loading,"onClick:eventId":t[3]||(t[3]=a=>e.$emit("click:eventId",a))},{default:n(()=>[e.nowIsInSelectedRange?(d(),u(ze,{key:0,modelValue:e.now},null,8,["modelValue"])):F("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"]),o(Pe,{value:e.AgendaMode.Week,events:e.props.events,firstColumnWidth:e.dayColumnWidth,start:e.props.start,end:e.props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.props.loading,"onClick:eventId":t[4]||(t[4]=a=>e.$emit("click:eventId",a))},{default:n(()=>[e.nowIsInSelectedRange?(d(),u(de,{key:0,modelValue:e.now},null,8,["modelValue"])):F("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"]),o(Ue,{value:e.AgendaMode.Month,events:e.props.events,firstColumnWidth:e.dayColumnWidth,start:e.props.start,end:e.props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.props.loading,"onClick:eventId":t[5]||(t[5]=a=>e.$emit("click:eventId",a))},{default:n(()=>[e.nowIsInSelectedRange?(d(),u(de,{key:0,modelValue:e.now},null,8,["modelValue"])):F("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"])]),_:1},8,["modelValue"])):F("",!0)]),_:1})]),_:1},8,["height","width"])):F("",!0)}const Ke=W(bt,[["render",Ct]]);Ze();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,Za={title:"Shared/Components/Agenda",component:Ke,subcomponents:{FSAgendaDialogCalendar:me,FSAgendaHorizontalEvent:j,FSAgendaVerticalEvent:ue,FSAgendaHoursCol:ie,FSAgendaHoursRow:J,FSSelectAgendaMode:pe},tags:["autodocs"],argTypes:{mode:{control:{type:"select"},options:[y.Day,y.Week,y.Month],description:"Mode of the agenda view"},eventsSet:{control:{type:"select"},options:["mountainChalet1","mountainChalet2"],description:"Set of events to display"},"update:mode":{action:"update:mode"},"click:eventId":{action:"click:eventId"}}},M=new Date(P().todayToEpoch()).setHours(0,0,0,0),G=[],ne=8,oe=16.5,ce=21;for(let e=0;e<200;e++)G.push({id:`open${e}`,label:"Chalet ouvert",icon:"mdi-home-outline",iconBis:"mdi-sync",color:"success",start:M+ne*36e5+(e-100)*864e5,end:M+oe*36e5+(e-100)*864e5}),e%7===4?(G.push({id:`closed${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:M+ce*36e5+(e-100)*864e5,end:M+ne*36e5+(e-100+1)*864e5}),G.push({id:`maintenance${e}`,label:"Maintenance",icon:"mdi-account-hard-hat-outline",iconBis:"mdi-gesture-tap",color:"warning",start:M+oe*36e5+(e-100)*864e5,end:M+ce*36e5+(e-100)*864e5})):G.push({id:`closedX${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:M+oe*36e5+(e-100)*864e5,end:M+ne*36e5+(e-100+1)*864e5});const se=[],re=new Date().getFullYear();for(let e=-10;e<10;e++){const t=new Date(re+e,3,1).getTime(),l=new Date(re+e,12,1).getTime(),s=new Date(re+e+1,3,1).getTime();se.push({id:`closedX${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:t,end:l}),se.push({id:`opendX${e}`,label:"Chalet en marche",icon:"mdi-snowflake",iconBis:"mdi-sync",color:"primary",start:l,end:s})}const Dt={mountainChalet1:[...G],mountainChalet2:[...se]},K={render:e=>({components:{FSAgenda:Ke,FSCard:N,FSCol:f},setup(){return{events:Dt,args:e}},template:`
      <FSCol>
        <FSAgenda 
          v-bind="args"
          v-model:mode="args.mode"
          v-model:start="args.start"
          v-model:end="args.end"
          :events="events[args.eventsSet]"
          @update:mode="args['update:mode']"
          @update:start="args['update:start']"
          @update:end="args['update:end']"
          @click:eventId="args['click:eventId']"
        />
      </FSCol>
    `})},Q={...K,args:{mode:y.Week,height:"800px",width:"100%",loading:!1,eventsSet:"mountainChalet1","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},Z={...K,args:{mode:y.Day,width:"100%",height:"100%",eventsSet:"mountainChalet2","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},_={...K,args:{mode:y.Week,width:"100%",height:"100%",eventsSet:"mountainChalet1","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},x={...K,args:{mode:y.Week,width:"100%",height:"1300px",start:M-864e5*7,end:M+864e5*7,eventsSet:"mountainChalet1","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},ee={...K,args:{mode:y.Month,width:"100%",height:"100%",start:null,end:null,eventsSet:"mountainChalet1","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},te={...K,args:{mode:y.Month,width:"100%",height:"1900",start:M-864e5*31,end:M+864e5*31,eventsSet:"mountainChalet2","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},_a=["Default","DayView","WeekView","DoubleWeekView","MonthView","DoubleMonthView"];var ge,fe,ye;Q.parameters={...Q.parameters,docs:{...(ge=Q.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Week,
    height: "800px",
    width: "100%",
    loading: false,
    eventsSet: "mountainChalet1",
    "update:mode": action("update:mode"),
    "update:start": action("update:start"),
    "update:end": action("update:end"),
    "click:eventId": action("click:eventId"),
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>\`,
      },
    },
  },
}`,...(ye=(fe=Q.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var he,we,Se;Z.parameters={...Z.parameters,docs:{...(he=Z.parameters)==null?void 0:he.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Day,
    width: "100%",
    height: "100%",
    eventsSet: "mountainChalet2",
    "update:mode": action("update:mode"),
    "update:start": action("update:start"),
    "update:end": action("update:end"),
    "click:eventId": action("click:eventId"),
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>\`,
      },
    },
  },
}`,...(Se=(we=Z.parameters)==null?void 0:we.docs)==null?void 0:Se.source}}};var ve,ke,be;_.parameters={..._.parameters,docs:{...(ve=_.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Week,
    width: "100%",
    height: "100%",
    eventsSet: "mountainChalet1",
    "update:mode": action("update:mode"),
    "update:start": action("update:start"),
    "update:end": action("update:end"),
    "click:eventId": action("click:eventId"),
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>\`,
      },
    },
  },
}`,...(be=(ke=_.parameters)==null?void 0:ke.docs)==null?void 0:be.source}}};var Ce,De,$e;x.parameters={...x.parameters,docs:{...(Ce=x.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Week,
    width: "100%",
    height: "1300px",
    start: todayStart - 86400000 * 7,
    end: todayStart + 86400000 * 7,
    eventsSet: "mountainChalet1",
    "update:mode": action("update:mode"),
    "update:start": action("update:start"),
    "update:end": action("update:end"),
    "click:eventId": action("click:eventId"),
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>\`,
      },
    },
  },
}`,...($e=(De=x.parameters)==null?void 0:De.docs)==null?void 0:$e.source}}};var Fe,Ie,Ne;ee.parameters={...ee.parameters,docs:{...(Fe=ee.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Month,
    width: "100%",
    height: "100%",
    start: null,
    end: null,
    eventsSet: "mountainChalet1",
    "update:mode": action("update:mode"),
    "update:start": action("update:start"),
    "update:end": action("update:end"),
    "click:eventId": action("click:eventId"),
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>\`,
      },
    },
  },
}`,...(Ne=(Ie=ee.parameters)==null?void 0:Ie.docs)==null?void 0:Ne.source}}};var Ve,Te,Ae;te.parameters={...te.parameters,docs:{...(Ve=te.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Month,
    width: "100%",
    height: "1900",
    start: todayStart - 86400000 * 31,
    end: todayStart + 86400000 * 31,
    eventsSet: "mountainChalet2",
    "update:mode": action("update:mode"),
    "update:start": action("update:start"),
    "update:end": action("update:end"),
    "click:eventId": action("click:eventId"),
  },
  parameters: {
    docs: {
      source: {
        code: \`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>\`,
      },
    },
  },
}`,...(Ae=(Te=te.parameters)==null?void 0:Te.docs)==null?void 0:Ae.source}}};export{Z as DayView,Q as Default,te as DoubleMonthView,x as DoubleWeekView,ee as MonthView,_ as WeekView,_a as __namedExportsOrder,Za as default};
