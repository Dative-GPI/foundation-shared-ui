import{aa as M,c as y,ag as W,al as $,aL as L,ao as s,ah as g,aj as a,am as A,ak as Te,F as I,an as F,at as U,b as n,ay as H,ap as T,aq as N,az as Ne,a4 as Ve,m as ze,r as ee,Q as re,R as Ue,ax as Pe,a7 as Ye}from"./iframe-BaLUPea1.js";import{u as P,C as R}from"./useColors-DQuKylj3.js";import{F as z}from"./FSCard-DghSOp7A.js";import{u as Y}from"./useDateFormat-flvU9vn1.js";import{F as de}from"./FSText-D9E-gXV9.js";import{F as b}from"./FSRow-DEtD5hfe.js";import{_ as D}from"./FSSpan-BXGPCEyL.js";import{F as S}from"./FSCol-dFQJg_tX.js";import{u as Me}from"./useBreakpoints-mHBqkfQZ.js";import{F as se}from"./FSLoader-BCE0Ug7E.js";import{F as O}from"./FSIcon-DaXlGfLM.js";import{F as q}from"./FSButton-4CHE5SBg.js";import{F as Xe}from"./FSSelectField-CfTWLSJ_.js";import{F as je}from"./FSCalendar-C5fgYw8a.js";import{F as Ke}from"./FSDialog-ryBx4XMO.js";import{_ as We}from"./FSWindow-DS8l8V0L.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-5eAAfS-F.js";import"./css-C8MPQhzd.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./useSlots-PshumQhB.js";import"./elevation-C_ATaTfY.js";import"./VIcon-Cf7iXit6.js";import"./attrs-MHE5gvkP.js";import"./FSDialogMenu-D0CMFxGE.js";import"./VDialog-DJ-nbMSG.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./anchor-B2pFNVeY.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./transition-BGx4dyRK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./VDefaultsProvider-hogOzKZg.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./VSlideGroup-BvBP9dxP.js";import"./index-Bvdor4wQ.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSToggleSet-DPE67ExO.js";import"./FSWrapGroup-JYrtVcLu.js";import"./VInput-DT7spkfJ.js";import"./density-BO_3Fu6Z.js";import"./FSBaseField-B3auIiMI.js";import"./FSTextField-IaYCJNe9.js";import"./useRules-CcH8zU3k.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./VLabel-BPHFbvxB.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./rounded-BmqS52hG.js";import"./index-5jHbMU5G.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSRadio-j6SnXYAZ.js";import"./VSelect-BP5XsrlR.js";import"./VList-4MCYppF9.js";import"./border-C5_7ChDw.js";import"./variant-DrXXqKVK.js";import"./VImg-CDlrZXeL.js";import"./VDivider-Dhg9JtTj.js";import"./VMenu-sZm-xXtX.js";import"./VLocaleProvider-CL7okqWB.js";import"./VBtn-BlajxceP.js";import"./position-ucbMbeRD.js";import"./VWindowItem-B1S0xxtA.js";var v=(e=>(e[e.None=0]="None",e[e.Day=1]="Day",e[e.Week=2]="Week",e[e.Month=3]="Month",e))(v||{});const Qe=M({name:"FSAgendaVerticalTimeLineMarker",props:{modelValue:{type:Number,required:!0}},setup(e){const{getColors:t}=P(),m=t(R.Primary),u=y(()=>new Date(e.modelValue)),c=y(()=>u.value.getHours()*100/24+u.value.getMinutes()*100/24/60);return{style:y(()=>({"--fs-agenda-vertical-time-line-marker-top":`${c.value}%`,"--fs-agenda-vertical-time-line-marker-color":m.base}))}}});function Ge(e,t,m,u,c,f){return s(),$("div",{class:"fs-agenda-vertical-time-line-marker",style:L(e.style)},null,4)}const Je=W(Qe,[["render",Ge]]),Ze=M({name:"FSAgendaHorizontalEvent",components:{FSCard:z},emits:["click"],props:{variant:{type:String,default:"future"},label:{type:String,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},icon:{type:String,required:!1},iconBis:{type:String,required:!1},id:{type:String,required:!0},color:{type:String,required:!0},dayStart:{type:Number,required:!0},now:{type:Number,required:!0}},setup(e){const{dayToMillisecond:t,epochToShortTimeOnlyFormat:m,millisecondToDay:u}=Y(),c=y(()=>new Date(e.dayStart).setHours(23,59,59,999)),f=y(()=>c.value-e.dayStart),i=y(()=>e.start>=e.dayStart),d=y(()=>e.end<=c.value),l=y(()=>f.value-t(1)),p=y(()=>i.value?u(e.start-e.dayStart-l.value)*100:0),h=y(()=>{let o=e.start-l.value,k=e.end-l.value;e.variant==="current"&&c.value>e.now?k=e.now:d.value||(k=c.value-l.value),i.value||(o=e.dayStart);const w=u(k-o);return w>0?w*100:0}),r=y(()=>({"--fs-agenda-event-left":`${p.value}%`,"--fs-agenda-event-border-width":i.value?"3px":"0px"}));return{props:e,style:r,width:h,endToday:d,epochToShortTimeOnlyFormat:m}}});function _e(e,t,m,u,c,f){const i=F("FSAgendaHorizontalEvent",!0),d=F("FSCard");return s(),$(I,null,[e.props.variant==="current"?(s(),g(i,{key:e.props.id,variant:"future",now:e.props.now,dayStart:e.props.dayStart,label:e.props.label,start:e.props.start,end:e.props.end,icon:e.props.icon,iconBis:e.props.iconBis,id:e.props.id,color:e.props.color,onClick:t[0]||(t[0]=l=>e.$emit("click",e.props.id))},{default:a(({label:l,icon:p,timeStart:h,timeEnd:r,iconBis:o,variant:k,width:w})=>[U(e.$slots,"default",{label:l,icon:p,iconBis:o,timeStart:h,timeEnd:r,variant:k,width:w})]),_:3},8,["now","dayStart","label","start","end","icon","iconBis","id","color"])):A("",!0),e.props.variant!=="current"||e.props.dayStart<e.props.now?(s(),g(d,{key:1,class:Te(`fs-agenda-event fs-agenda-event-${e.props.variant}`),variant:e.props.variant==="current"?"full":"standard",style:L(e.style),color:e.props.color,width:`${e.width}%`,height:"calc(100% - 4px)",border:!1,onClick:t[1]||(t[1]=l=>e.$emit("click",e.props.id))},{default:a(()=>[U(e.$slots,"default",{label:e.props.label,icon:e.props.icon,iconBis:e.endToday?e.props.iconBis:null,timeStart:e.epochToShortTimeOnlyFormat(e.props.start),timeEnd:e.epochToShortTimeOnlyFormat(e.props.end),variant:e.props.variant,width:e.width})]),_:3},8,["class","variant","style","color","width"])):A("",!0)],64)}const le=W(Ze,[["render",_e]]),xe=M({name:"FSAgendaHoursRow",components:{FSCard:z,FSCol:S,FSSpan:D,FSText:de,FSRow:b},props:{modelValue:{type:Number,required:!0},displayNow:{type:Boolean,required:!1,default:!1},firstColumnWidth:{type:String,required:!0}},setup(e){const{getColors:t}=P(),{isMobileSized:m}=Me(),u=t(R.Light),c=t(R.Primary),f=u.dark,i=y(()=>m.value?12:24),d=y(()=>Array.from({length:i.value},(w,V)=>V*(24/i.value))),l=y(()=>`calc(${e.firstColumnWidth} - 0.5 * ((100% - ${e.firstColumnWidth}) / ${i.value}))`),p=y(()=>`calc(0.5 * ((100% - ${e.firstColumnWidth}) / ${i.value}))`),h=y(()=>`calc(${e.firstColumnWidth} - 0.5 * ((100% - ${e.firstColumnWidth}) / 24))`),r=y(()=>`calc(0.5 * ((100% - ${e.firstColumnWidth}) / 24))`);return{props:e,hours:d,fontColor:f,hoursToShow:i,paddingLeftHours:l,paddingRightHours:p,paddingLeftMarkers:h,paddingRightMarkers:r,getMarkerStyle:w=>w?{"--fs-agenda-hours-row-marker-color":c.base}:{"--fs-agenda-hours-row-marker-color":u.base},to2Digits:w=>w.toString().padStart(2,"0")}}});function et(e,t,m,u,c,f){const i=F("FSCard"),d=F("FSText");return s(),g(S,{gap:"0"},{default:a(()=>[n(b,{padding:`0 ${e.paddingRightHours} 0 ${e.paddingLeftHours}`,class:"fs-agenda-hours-row",wrap:!1,gap:"0",align:"center-center"},{default:a(()=>[(s(!0),$(I,null,H(e.hours,l=>(s(),g(b,{key:l,width:"100%",align:"center-center"},{default:a(()=>[e.displayNow&&l===e.modelValue?(s(),g(i,{key:0,class:"fs-agenda-hours-row-now",color:"primary",variant:"full"},{default:a(()=>[n(D,{class:"fs-agenda-hours-row-text fs-agenda-hours-row-text-now"},{default:a(()=>[T(N(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(l))),1)]),_:2},1024)]),_:2},1024)):(s(),g(d,{key:1,class:"fs-agenda-hours-row-text",color:e.fontColor},{default:a(()=>[T(N(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(l))),1)]),_:2},1032,["color"]))]),_:2},1024))),128))]),_:1},8,["padding"]),n(b,{padding:`0 ${e.paddingRightMarkers} 0 ${e.paddingLeftMarkers}`,class:"fs-agenda-hours-row-markers",wrap:!1,gap:"0"},{default:a(()=>[(s(),$(I,null,H(24,l=>n(b,{key:l-1,style:L(e.getMarkerStyle(e.props.displayNow&&l-1===e.props.modelValue)),width:"100%",height:"0",align:"center-center"},{default:a(()=>[...t[0]||(t[0]=[Ne("span",{class:"fs-agenda-hours-row-marker"},null,-1)])]),_:1},8,["style"])),64))]),_:1},8,["padding"])]),_:1})}const ie=W(xe,[["render",et]]),tt=M({name:"FSMonthAgenda",components:{FSAgendaHorizontalEvent:le,FSAgendaHoursRow:ie,FSCard:z,FSCol:S,FSIcon:O,FSLoader:se,FSRow:b,FSSpan:D},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},nowIsInSelectedRange:{type:Boolean,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]}},emits:["update:start","update:end","click:eventId"],setup(e){const{getColors:t}=P(),m=t(R.Primary),u=t(R.Light),c=y(()=>new Date(e.now).getHours()),f=y(()=>{const p=[],h=new Date(e.now);let r=new Date(e.start);const o=new Date(e.end);for(;r<=o;)p.push({dayNumber:r.getDate(),dayStartEpoch:r.getTime(),isNowDay:r.toDateString()===h.toDateString()}),r.setDate(r.getDate()+1);return p}),i=y(()=>({"--fs-agenda-row-day-border-bottom-color":u.base}));return{props:e,nowHour:c,monthDays:f,style:i,getDayEvents:p=>e.events.filter(h=>{const r=p+864e5;return h.start<r&&h.end>p}),getDayLabelStyle:(p=!1)=>p?{"--fs-agenda-label-day-border-bottom-color":m.base,"--fs-agenda-label-day-border-right-color":u.base}:{"--fs-agenda-label-day-border-bottom-color":u.base,"--fs-agenda-label-day-border-right-color":u.base}}}});function at(e,t,m,u,c,f){const i=F("FSAgendaHoursRow"),d=F("FSCard"),l=F("FSLoader"),p=F("FSAgendaHorizontalEvent");return s(),g(S,{class:"fs-agenda-month-container",height:"100%",width:"100%",gap:"0"},{default:a(()=>[n(b,{gap:"0",wrap:!1},{default:a(()=>[n(i,{firstColumnWidth:e.props.firstColumnWidth,displayNow:e.props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["firstColumnWidth","displayNow","modelValue"])]),_:1}),n(b,{class:"fs-agenda-month",style:L(e.style),height:"100%",wrap:!1,gap:"0px"},{default:a(()=>[n(S,{class:"fs-agenda-label-day-container",height:"100%",gap:"0",width:e.props.firstColumnWidth},{default:a(()=>[(s(!0),$(I,null,H(e.monthDays,h=>(s(),g(S,{class:"fs-agenda-label-day",style:L(e.getDayLabelStyle(h.isNowDay)),key:h.dayNumber,height:"100%",width:"100%",align:"center-center"},{default:a(()=>[n(d,{height:"100%",width:"100%",borderRadius:0,border:!1,variant:"standard",color:h.isNowDay?"primary":"background"},{default:a(()=>[n(S,{align:"center-center"},{default:a(()=>[n(D,{color:h.isNowDay?"primary":"dark",font:"text-overline"},{default:a(()=>[T(N(h.dayNumber),1)]),_:2},1032,["color"])]),_:2},1024)]),_:2},1032,["color"])]),_:2},1032,["style"]))),128))]),_:1},8,["width"]),n(S,{class:"fs-agenda-body",gap:"0",height:"100%",width:"100%"},{default:a(()=>[U(e.$slots,"default"),e.loading?(s(),g(l,{key:0,height:"100%",width:"100%",padding:"2px"})):(s(!0),$(I,{key:1},H(e.monthDays,h=>(s(),g(b,{key:h.dayNumber,class:"fs-agenda-row-day",height:"100%",width:"fill",align:"center-left"},{default:a(()=>[(s(!0),$(I,null,H(e.getDayEvents(h.dayStartEpoch),r=>(s(),g(p,{key:r.id,now:e.props.now,variant:r.end<e.props.now?"past":r.start>e.props.now?"future":"current",dayStart:h.dayStartEpoch,label:r.label,start:r.start,end:r.end,icon:r.icon,id:r.id,color:r.color,onClick:()=>e.$emit("click:eventId",r.id)},{default:a(({label:o,icon:k})=>[n(b,{align:"center-left",wrap:!1,padding:"0 0 0 4px",gap:"4px"},{default:a(()=>[k?(s(),g(O,{key:0,icon:k,size:"16px"},null,8,["icon"])):A("",!0),n(D,{font:"text-overline"},{default:a(()=>[T(N(o),1)]),_:2},1024)]),_:2},1024)]),_:1},8,["now","variant","dayStart","label","start","end","icon","id","color","onClick"]))),128))]),_:2},1024))),128))]),_:3})]),_:3},8,["style"])]),_:3})}const nt=W(tt,[["render",at]]),ot=M({name:"FSWeekAgenda",components:{FSAgendaHorizontalEvent:le,FSAgendaHoursRow:ie,FSCard:z,FSCol:S,FSIcon:O,FSLoader:se,FSRow:b,FSSpan:D,FSText:de},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},nowIsInSelectedRange:{type:Boolean,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]}},emits:["click:eventId"],setup(e){const{$tr:t}=Ve(),{getColors:m}=P(),{epochToWeekNumber:u}=Y(),c=m(R.Primary),f=m(R.Light),i=f.dark,d=y(()=>new Date(e.now).getHours()),l=y(()=>{const k=[t("ui.common.sunday-short","SUN"),t("ui.common.monday-short","MON"),t("ui.common.tuesday-short","TUE"),t("ui.common.wednesday-short","WED"),t("ui.common.thursday-short","THU"),t("ui.common.friday-short","FRI"),t("ui.common.saturday-short","SAT")],w=[],V=new Date(e.now);let B=new Date(e.start);const K=new Date(e.end);for(;B<=K;)w.push({dayNumber:B.getDate(),dayName:k[B.getDay()],dayStartEpoch:B.getTime(),weekNumber:u(B.getTime()),isNowDay:B.toDateString()===V.toDateString()}),B.setDate(B.getDate()+1);return w}),p=y(()=>({"--fs-agenda-row-day-border-bottom-color":f.base}));return{props:e,style:p,nowHour:d,weekDays:l,weekTextColor:i,getDayEvents:k=>e.events.filter(w=>{const V=k+864e5;return w.start<V&&w.end>k}),getDayLabelStyle:(k=!1)=>k?{"--fs-agenda-label-day-border-bottom-color":c.base,"--fs-agenda-label-day-border-right-color":f.base}:{"--fs-agenda-label-day-border-bottom-color":f.base,"--fs-agenda-label-day-border-right-color":f.base},to2Digits:k=>k.toString().padStart(2,"0")}}});function rt(e,t,m,u,c,f){const i=F("FSAgendaHoursRow"),d=F("FSText"),l=F("FSCard"),p=F("FSLoader"),h=F("FSAgendaHorizontalEvent");return s(),g(S,{class:"fs-agenda-month-container",height:"100%",width:"100%",gap:"0"},{default:a(()=>[n(b,{gap:"0",wrap:!1},{default:a(()=>[n(i,{firstColumnWidth:e.props.firstColumnWidth,displayNow:e.props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["firstColumnWidth","displayNow","modelValue"])]),_:1}),n(b,{class:"fs-agenda-month",height:"100%",style:L(e.style),wrap:!1,gap:"0px"},{default:a(()=>[n(S,{class:"fs-agenda-label-day-container",height:"100%",gap:"0",width:e.props.firstColumnWidth},{default:a(()=>[(s(!0),$(I,null,H(e.weekDays,r=>(s(),g(S,{class:"fs-agenda-label-day",style:L(e.getDayLabelStyle(r.isNowDay)),key:r.dayNumber,height:"100%",width:"100%"},{default:a(()=>[n(l,{height:"100%",width:"100%",borderRadius:0,border:!1,variant:"standard",color:r.isNowDay?"primary":"background"},{default:a(()=>[n(S,{padding:"6px",height:"100%",width:"100%",gap:"2px",align:"center-left"},{default:a(()=>[n(S,{gap:"0px"},{default:a(()=>[n(D,{font:"text-overline"},{default:a(()=>[T(N(r.dayName),1)]),_:2},1024),n(D,{font:"text-h3"},{default:a(()=>[T(N(e.to2Digits(r.dayNumber)),1)]),_:2},1024)]),_:2},1024),n(d,{font:"text-overline",class:"fs-agenda-week-number-label",color:e.weekTextColor},{default:a(()=>[T(N(e.$tr("ui.common.week-short","W{0}",r.weekNumber)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:2},1032,["color"])]),_:2},1032,["style"]))),128))]),_:1},8,["width"]),n(S,{class:"fs-agenda-body",gap:"0",height:"100%",width:"100%"},{default:a(()=>[U(e.$slots,"default"),e.loading?(s(),g(p,{key:0,height:"100%",width:"100%",padding:"2px"})):(s(!0),$(I,{key:1},H(e.weekDays,r=>(s(),g(b,{key:r.dayNumber,class:"fs-agenda-row-day",height:"100%",width:"fill",align:"center-left"},{default:a(()=>[(s(!0),$(I,null,H(e.getDayEvents(r.dayStartEpoch),o=>(s(),g(h,{key:o.id,variant:o.end<e.props.now?"past":o.start>e.props.now?"future":"current",now:e.props.now,dayStart:r.dayStartEpoch,label:o.label,start:o.start,end:o.end,icon:o.icon,iconBis:o.iconBis,id:o.id,color:o.color,onClick:()=>e.$emit("click:eventId",o.id)},{default:a(({label:k,icon:w,timeStart:V,timeEnd:B,iconBis:K,variant:Re,width:Oe})=>[n(b,{align:"center-left",gap:"4px",wrap:!1},{default:a(()=>[n(S,{height:"100%",width:"fill",align:"center-left",padding:"8px 0 8px 8px"},{default:a(()=>[n(D,null,{default:a(()=>[T(N(`${V} - ${B}`),1)]),_:2},1024),n(b,{align:"center-left",wrap:!1},{default:a(()=>[w?(s(),g(O,{key:0,icon:w,size:"24px"},null,8,["icon"])):A("",!0),n(D,{font:"text-button"},{default:a(()=>[T(N(k),1)]),_:2},1024)]),_:2},1024)]),_:2},1024),K&&Re!=="current"&&Oe>13?(s(),g(S,{key:0,align:"center-right",padding:"8px 8px 8px 0",width:"hug"},{default:a(()=>[n(O,{icon:K,size:"20px"},null,8,["icon"])]),_:2},1024)):A("",!0)]),_:2},1024)]),_:1},8,["variant","now","dayStart","label","start","end","icon","iconBis","id","color","onClick"]))),128))]),_:2},1024))),128))]),_:3})]),_:3},8,["style"])]),_:3})}const dt=W(ot,[["render",rt]]),st=M({name:"FSAgendaHoursCol",components:{FSCard:z,FSCol:S,FSSpan:D,FSText:de,FSRow:b},props:{modelValue:{type:Number,required:!0},displayNow:{type:Boolean,required:!1,default:!1}},setup(){const{getColors:e}=P(),m=e(R.Light).dark,u=y(()=>Array.from({length:24},(f,i)=>i));return{fontColor:m,hours:u,to2Digits:f=>f.toString().padStart(2,"0")}}});function lt(e,t,m,u,c,f){const i=F("FSCard"),d=F("FSText");return s(),g(b,{padding:"0 0 0 4px",gap:"0",width:"hug",height:"100%"},{default:a(()=>[n(S,{class:"fs-agenda-hours-col",wrap:!1,gap:"0",height:"100%",align:"center-center"},{default:a(()=>[(s(!0),$(I,null,H(e.hours,l=>(s(),g(b,{key:l,width:"100%",height:"100%",align:"center-center"},{default:a(()=>[e.displayNow&&l===e.modelValue?(s(),g(i,{key:0,class:"fs-agenda-hours-col-now",color:"primary",variant:"full",width:"100%"},{default:a(()=>[n(S,{align:"center-center"},{default:a(()=>[n(D,{class:"fs-agenda-hours-col-text fs-agenda-hours-col-text-now"},{default:a(()=>[T(N(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(l))),1)]),_:2},1024)]),_:2},1024)]),_:2},1024)):(s(),g(d,{key:1,class:"fs-agenda-hours-col-text",color:e.fontColor},{default:a(()=>[T(N(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(l))),1)]),_:2},1032,["color"]))]),_:2},1024))),128))]),_:1})]),_:1})}const Ee=W(st,[["render",lt]]),it=M({name:"FSAgendaVerticalEvent",components:{FSCard:z},emits:["click"],props:{variant:{type:String,default:"future"},label:{type:String,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},icon:{type:String,required:!1},iconBis:{type:String,required:!1},id:{type:String,required:!0},color:{type:String,required:!0},dayStart:{type:Number,required:!0},now:{type:Number,required:!0}},setup(e){const{dayToMillisecond:t,epochToShortTimeOnlyFormat:m,millisecondToDay:u}=Y(),c=y(()=>new Date(e.dayStart).setHours(23,59,59,999)),f=y(()=>c.value-e.dayStart),i=y(()=>f.value-t(1)),d=y(()=>e.start<e.dayStart?0:u(e.start-e.dayStart-i.value)*100),l=y(()=>{let h=e.start-i.value,r=e.end-i.value;e.variant==="current"&&c.value>e.now?r=e.now:e.end>c.value&&(r=c.value-i.value),e.start<e.dayStart&&(h=e.dayStart);const o=u(r-h);return o>0?o*100:0}),p=y(()=>({"--fs-agenda-event-top":`${d.value}%`}));return{props:e,style:p,height:l,epochToShortTimeOnlyFormat:m}}});function ut(e,t,m,u,c,f){const i=F("FSAgendaVerticalEvent",!0),d=F("FSCard");return s(),$(I,null,[e.props.variant==="current"?(s(),g(i,{key:e.props.id,variant:"future",now:e.props.now,dayStart:e.props.dayStart,label:e.props.label,start:e.props.start,end:e.props.end,icon:e.props.icon,iconBis:e.props.iconBis,id:e.props.id,color:e.props.color,onClick:t[0]||(t[0]=l=>e.$emit("click",e.props.id))},{default:a(({label:l,icon:p,timeStart:h,timeEnd:r,iconBis:o,variant:k})=>[U(e.$slots,"default",{label:l,icon:p,iconBis:o,timeStart:h,timeEnd:r,variant:k})]),_:3},8,["now","dayStart","label","start","end","icon","iconBis","id","color"])):A("",!0),e.props.variant!=="current"||e.props.dayStart<e.props.now?(s(),g(d,{key:1,class:Te(`fs-agenda-event fs-agenda-vertical-event fs-agenda-event-${e.props.variant}`),variant:e.props.variant==="current"?"full":"standard",style:L(e.style),color:e.props.color,height:`${e.height}%`,width:"100%",border:!1,onClick:t[1]||(t[1]=l=>e.$emit("click",e.props.id))},{default:a(()=>[U(e.$slots,"default",{label:e.props.label,icon:e.props.icon,iconBis:e.props.iconBis,timeStart:e.epochToShortTimeOnlyFormat(e.props.start),timeEnd:e.epochToShortTimeOnlyFormat(e.props.end),variant:e.props.variant})]),_:3},8,["class","variant","style","color","height"])):A("",!0)],64)}const qe=W(it,[["render",ut]]),pt=M({name:"FSDayAgenda",components:{FSAgendaHoursCol:Ee,FSAgendaVerticalEvent:qe,FSCol:S,FSIcon:O,FSLoader:se,FSRow:b,FSSpan:D},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]},nowIsInSelectedRange:{type:Boolean,required:!0}},emits:["click:eventId"],setup(e){const{getColors:t}=P(),m=t(R.Light),u=y(()=>new Date(e.now).getHours()),c=y(()=>e.events.filter(i=>i.start<e.end&&i.end>e.start)),f=y(()=>({"--fs-day-agenda-hour-line-color":m.light}));return{props:e,dayEvents:c,nowHour:u,style:f}}});function mt(e,t,m,u,c,f){const i=F("FSLoader"),d=F("FSAgendaHoursCol"),l=F("FSAgendaVerticalEvent");return s(),g(b,{class:"fs-day-agenda",height:"100%",wrap:!1,gap:"0px",style:L(e.style)},{default:a(()=>[e.props.loading?(s(),g(i,{key:0,width:"100%",height:"100%"})):(s(),g(b,{key:1,height:"100%",gap:"0",wrap:!1},{default:a(()=>[n(d,{displayNow:e.props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["displayNow","modelValue"]),n(S,{height:"100%",width:"fill",class:"fs-agenda-body",gap:"0"},{default:a(()=>[(s(),$(I,null,H(24,p=>Ne("span",{class:"fs-day-agenda-hour-line",key:p})),64)),n(S,{style:{position:"absolute"},height:"100%",padding:"0 0 0 3px",width:"calc(100% - 32px)"},{default:a(()=>[U(e.$slots,"default"),n(S,{style:{position:"relative"},height:"100%"},{default:a(()=>[(s(!0),$(I,null,H(e.dayEvents,p=>(s(),g(l,{key:p.id,variant:p.end<e.props.now?"past":p.start>e.props.now?"future":"current",now:e.props.now,dayStart:e.props.start,label:p.label,start:p.start,end:p.end,icon:p.icon,iconBis:p.iconBis,id:p.id,color:p.color,onClick:()=>e.$emit("click:eventId",p.id)},{default:a(({label:h,icon:r,timeStart:o,timeEnd:k,iconBis:w})=>[n(S,null,{default:a(()=>[n(b,{class:"fs-agenda-event-day-label-container",align:"center-left",gap:"4px",wrap:!1},{default:a(()=>[n(S,{height:"hug",width:"fill",align:"center-left",padding:"8px 8px 0 8px"},{default:a(()=>[n(D,null,{default:a(()=>[T(N(`${o} - ${k}`),1)]),_:2},1024),n(b,{align:"center-left",wrap:!1},{default:a(()=>[r?(s(),g(O,{key:0,icon:r},null,8,["icon"])):A("",!0),n(D,{font:"text-button"},{default:a(()=>[T(N(h),1)]),_:2},1024)]),_:2},1024)]),_:2},1024),w?(s(),g(S,{key:0,align:"center-right",padding:"8px 8px 8px 0",width:"hug"},{default:a(()=>[w?(s(),g(O,{key:0,icon:w},null,8,["icon"])):A("",!0)]),_:2},1024)):A("",!0)]),_:2},1024)]),_:2},1024)]),_:1},8,["variant","now","dayStart","label","start","end","icon","iconBis","id","color","onClick"]))),128))]),_:1})]),_:3})]),_:3})]),_:3}))]),_:3},8,["style"])}const ct=W(pt,[["render",mt]]),gt=M({name:"FSAgendaHorizontalTimeLineMarker",props:{modelValue:{type:Number,required:!0}},setup(e){const{getColors:t}=P(),m=t(R.Primary),u=y(()=>new Date(e.modelValue)),c=y(()=>u.value.getHours()*100/24+u.value.getMinutes()*100/24/60);return{style:y(()=>({"--fs-agenda-horizontal-time-line-marker-left":`${c.value}%`,"--fs-agenda-horizontal-time-line-marker-color":m.base}))}}});function ft(e,t,m,u,c,f){return s(),$("div",{class:"fs-agenda-horizontal-time-line-marker",style:L(e.style)},null,4)}const yt=W(gt,[["render",ft]]),ht=M({name:"FSSelectAgendaMode",components:{FSIcon:O,FSSelectField:Xe},props:{modelValue:{type:Number,default:v.Week}},emits:["update:modelValue"],setup(e){const{$tr:t}=Ve(),m=[{id:v.Week,label:t("ui.common.week","Week"),icon:"mdi-calendar-week"},{id:v.Month,label:t("ui.common.month","Month"),icon:"mdi-calendar-month"}];return{props:e,items:m}}});function St(e,t,m,u,c,f){const i=F("FSSelectField");return s(),g(i,ze({items:e.items,modelValue:e.props.modelValue,clearable:!1},e.$attrs,{"onUpdate:modelValue":t[0]||(t[0]=d=>e.$emit("update:modelValue",d))}),{"item-prepend":a(({item:d})=>[n(O,{icon:d.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const He=W(ht,[["render",St]]),wt=M({name:"FSAgendaDialogCalendar",components:{FSCalendar:je,FSButton:q,FSCard:z,FSCol:S,FSDialog:Ke},props:{dialog:{type:Boolean,required:!0},modelValue:{type:Number,required:!0}},emits:["update:modelValue","update:dialog"],setup(e,{emit:t}){const m=ee(e.modelValue),u=()=>{t("update:modelValue",m.value),t("update:dialog",!1)};return re(()=>e.modelValue,c=>{c&&(m.value=c)},{immediate:!0}),{props:e,calendarValue:m,onSubmit:u}}});function vt(e,t,m,u,c,f){const i=F("FSCalendar"),d=F("FSCard"),l=F("FSDialog");return s(),g(l,{modelValue:e.props.dialog,"onUpdate:modelValue":t[1]||(t[1]=p=>e.$emit("update:dialog",p))},{default:a(()=>[n(d,{elevation:!0},{default:a(()=>[n(S,{padding:"16px",gap:"12px"},{default:a(()=>[n(i,{modelValue:e.calendarValue,"onUpdate:modelValue":t[0]||(t[0]=p=>e.calendarValue=p)},null,8,["modelValue"]),n(q,{color:"primary",width:"100%",label:e.$tr("ui.common.submit","Validate"),onClick:e.onSubmit},null,8,["label","onClick"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const Be=W(wt,[["render",vt]]),kt=M({name:"FSAgendaHeader",components:{FSAgendaDialogCalendar:Be,FSSelectAgendaMode:He,FSCol:S,FSButton:q,FSSpan:D,FSRow:b},props:{mode:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},now:{type:Number,required:!0}},emits:["update","update:start","update:end","update:mode"],setup(e,{emit:t}){const{epochToMonthYearOnlyFormat:m,epochToDayMonthLongOnly:u,epochToLocalDayStart:c,epochToLocalDayEnd:f}=Y(),i=ee(!1),d=r=>{const o=c(r);if(e.mode===v.Week){const w=f(o+(7-new Date(o).getDay())*24*60*60*1e3);t("update:start",o),t("update:end",w),t("update",{start:o,end:w,mode:e.mode});return}if(e.mode===v.Month){t("update:start",o);const w=new Date(new Date(o).getFullYear(),new Date(o).getMonth()+1,0),V=f(w.getTime());t("update:end",V),t("update",{start:o,end:V,mode:e.mode});return}const k=f(o);t("update:start",o),t("update:end",k),t("update",{start:o,end:k,mode:e.mode})},l=()=>{d(e.end+1e3*60)},p=()=>{e.mode===v.Week?d(e.start-10080*60*1e3):e.mode===v.Month?d(new Date(e.start).setMonth(new Date(e.start).getMonth()-1)):e.mode===v.Day&&d(e.start-1440*60*1e3)},h=()=>{e.mode===v.Week?d(e.now-(new Date(e.now).getDay()-1)*24*60*60*1e3):e.mode===v.Month?d(new Date(e.now).setDate(1)):e.mode===v.Day&&d(e.now)};return re(()=>e.mode,r=>{const o=e.start+(e.end-e.start)/2;r===v.Week?d(o-(new Date(o).getDay()-1)*24*60*60*1e3):r===v.Month?d(new Date(o).setDate(1)):r===v.Day&&d(o)}),{props:e,AgendaMode:v,showCalendarDialog:i,epochToDayMonthLongOnly:u,epochToMonthYearOnlyFormat:m,onNext:l,onPrevious:p,onToday:h,updateDateRange:d}}});function Ft(e,t,m,u,c,f){const i=F("FSSelectAgendaMode"),d=F("FSAgendaDialogCalendar");return s(),$(I,null,[n(b,{align:"center-center"},{default:a(()=>[e.props.mode!==e.AgendaMode.Day?(s(),$(I,{key:0},[n(b,{align:"center-left",wrap:!1,width:"hug"},{default:a(()=>[n(q,{variant:"icon",icon:"mdi-chevron-left",onClick:e.onPrevious},null,8,["onClick"]),n(q,{width:"220px",color:"primary",border:!1,onClick:t[0]||(t[0]=l=>e.showCalendarDialog=!0)},{default:a(()=>[n(D,{class:"fs-agenda-header-text",font:"text-button"},{default:a(()=>[T(N(e.epochToMonthYearOnlyFormat(e.props.start)),1)]),_:1})]),_:1}),n(q,{variant:"icon",icon:"mdi-chevron-right",onClick:e.onNext},null,8,["onClick"])]),_:1}),n(b,{align:"center-right"},{default:a(()=>[n(b,{width:"hug"},{default:a(()=>[n(i,{modelValue:e.props.mode,hideHeader:!0,"onUpdate:modelValue":t[1]||(t[1]=l=>e.$emit("update:mode",l))},null,8,["modelValue"]),n(q,{prependIcon:"mdi-calendar-today-outline",label:e.$tr("ui.common.today","Today"),onClick:e.onToday},null,8,["label","onClick"])]),_:1})]),_:1})],64)):(s(),g(S,{key:1},{default:a(()=>[n(q,{prependIcon:"mdi-calendar-today-outline",label:e.$tr("ui.common.today","Today"),width:"100%",onClick:e.onToday},null,8,["label","onClick"]),n(b,{wrap:!1,align:"center-center",padding:"0 4px"},{default:a(()=>[n(q,{variant:"icon",icon:"mdi-chevron-left",onClick:e.onPrevious},null,8,["onClick"]),n(q,{width:"100%",color:"primary",border:!1,label:e.epochToDayMonthLongOnly(e.props.start),onClick:t[2]||(t[2]=l=>e.showCalendarDialog=!0)},null,8,["label"]),n(q,{variant:"icon",icon:"mdi-chevron-right",onClick:e.onNext},null,8,["onClick"])]),_:1})]),_:1}))]),_:1}),n(d,{dialog:e.showCalendarDialog,"onUpdate:dialog":t[3]||(t[3]=l=>e.showCalendarDialog=l),modelValue:e.props.start,"onUpdate:modelValue":t[4]||(t[4]=l=>e.updateDateRange(l))},null,8,["dialog","modelValue"])],64)}const bt=W(kt,[["render",Ft]]),Ct=M({name:"FSAgenda",components:{FSAgendaHeader:bt,FSAgendaHorizontalTimeLineMarker:yt,FSAgendaVerticalTimeLineMarker:Je,FSCol:S,FSDayAgenda:ct,FSMonthAgenda:nt,FSWeekAgenda:dt,FSWindow:We},props:{mode:{type:Number,default:v.Week},height:{type:[Array,String,Number],required:!1,default:"100%"},width:{type:[Array,String,Number],required:!1,default:"100%"},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]},start:{type:Number,required:!1},end:{type:Number,required:!1}},emits:["update","update:mode","click:eventId","update:start","update:end"],setup(e,{emit:t}){const{todayToEpoch:m,epochToLocalDayStart:u,epochToLocalDayEnd:c}=Y(),{isExtraSmall:f}=Me(),i="46px",d=ee(m()),l=ee(e.mode),p=y(()=>!e.start||!e.end?!1:d.value>=e.start&&d.value<=e.end),h=setInterval(()=>{d.value=m()},1e4);return Ue(()=>{if(e.end&&e.start)return;if(e.mode===v.Week){const k=u(d.value-(new Date(d.value).getDay()-1)*24*60*60*1e3),w=c(d.value+(7-new Date(d.value).getDay())*24*60*60*1e3);t("update:start",k),t("update:end",w),t("update",{start:k,end:w,mode:e.mode});return}if(e.mode===v.Month){const k=new Date(new Date(d.value).getFullYear(),new Date(d.value).getMonth()+1,0),w=u(new Date(d.value).setDate(1)),V=c(k.getTime());t("update:start",w),t("update:end",V),t("update",{start:w,end:V,mode:e.mode});return}const r=u(d.value),o=c(d.value);t("update:start",r),t("update:end",o),t("update",{start:r,end:o,mode:e.mode})}),Pe(()=>{clearInterval(h)}),re(f,r=>{r&&e.mode!==v.Day?(t("update:mode",v.Day),t("update",{start:e.start,end:e.end,mode:v.Day})):!r&&l.value!==v.Day&&(t("update:mode",l.value),t("update",{start:e.start,end:e.end,mode:l.value}))}),{props:e,AgendaMode:v,dayColumnWidth:i,now:d,nowIsInSelectedRange:p}}});function Dt(e,t,m,u,c,f){const i=F("FSAgendaHeader"),d=F("FSAgendaVerticalTimeLineMarker"),l=F("FSDayAgenda"),p=F("FSAgendaHorizontalTimeLineMarker"),h=F("FSWeekAgenda"),r=F("FSMonthAgenda");return e.props.start&&e.props.end?(s(),g(S,{key:0,height:e.props.height,width:e.props.width,gap:"24px"},{default:a(()=>[n(i,{mode:e.props.mode,start:e.props.start,end:e.props.end,now:e.now,"onUpdate:start":t[0]||(t[0]=o=>e.$emit("update:start",o)),"onUpdate:end":t[1]||(t[1]=o=>e.$emit("update:end",o)),"onUpdate:mode":t[2]||(t[2]=o=>e.$emit("update:mode",o))},null,8,["mode","start","end","now"]),n(S,{class:"fs-agenda-view",height:"100%",gap:"0"},{default:a(()=>[e.props.mode?(s(),g(We,{key:0,modelValue:e.props.mode,width:"100%",height:"100%"},{default:a(()=>[n(l,{value:e.AgendaMode.Day,events:e.props.events,firstColumnWidth:e.dayColumnWidth,start:e.props.start,end:e.props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.props.loading,"onClick:eventId":t[3]||(t[3]=o=>e.$emit("click:eventId",o))},{default:a(()=>[e.nowIsInSelectedRange?(s(),g(d,{key:0,modelValue:e.now},null,8,["modelValue"])):A("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"]),n(h,{value:e.AgendaMode.Week,events:e.props.events,firstColumnWidth:e.dayColumnWidth,start:e.props.start,end:e.props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.props.loading,"onClick:eventId":t[4]||(t[4]=o=>e.$emit("click:eventId",o))},{default:a(()=>[e.nowIsInSelectedRange?(s(),g(p,{key:0,modelValue:e.now},null,8,["modelValue"])):A("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"]),n(r,{value:e.AgendaMode.Month,events:e.props.events,firstColumnWidth:e.dayColumnWidth,start:e.props.start,end:e.props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.props.loading,"onClick:eventId":t[5]||(t[5]=o=>e.$emit("click:eventId",o))},{default:a(()=>[e.nowIsInSelectedRange?(s(),g(p,{key:0,modelValue:e.now},null,8,["modelValue"])):A("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"])]),_:1},8,["modelValue"])):A("",!0)]),_:1})]),_:1},8,["height","width"])):A("",!0)}const Le=W(Ct,[["render",Dt]]);Ye();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,_a={title:"Shared/Components/Agenda",component:Le,subcomponents:{FSAgendaDialogCalendar:Be,FSAgendaHorizontalEvent:le,FSAgendaVerticalEvent:qe,FSAgendaHoursCol:Ee,FSAgendaHoursRow:ie,FSSelectAgendaMode:He},tags:["autodocs"],argTypes:{mode:{control:{type:"select"},options:[v.Day,v.Week,v.Month],description:"Mode of the agenda view"},eventsSet:{control:{type:"select"},options:["mountainChalet1","mountainChalet2"],description:"Set of events to display"},"update:mode":{action:"update:mode"},"click:eventId":{action:"click:eventId"}}},E=new Date(Y().todayToEpoch()).setHours(0,0,0,0),j=[],te=8,ae=16.5,ue=21;for(let e=0;e<200;e++)j.push({id:`open${e}`,label:"Chalet ouvert",icon:"mdi-home-outline",iconBis:"mdi-sync",color:"success",start:E+te*36e5+(e-100)*864e5,end:E+ae*36e5+(e-100)*864e5}),e%7===4?(j.push({id:`closed${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:E+ue*36e5+(e-100)*864e5,end:E+te*36e5+(e-100+1)*864e5}),j.push({id:`maintenance${e}`,label:"Maintenance",icon:"mdi-account-hard-hat-outline",iconBis:"mdi-gesture-tap",color:"warning",start:E+ae*36e5+(e-100)*864e5,end:E+ue*36e5+(e-100)*864e5})):j.push({id:`closedX${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:E+ae*36e5+(e-100)*864e5,end:E+te*36e5+(e-100+1)*864e5});const oe=[],ne=new Date().getFullYear();for(let e=-10;e<10;e++){const t=new Date(ne+e,3,1).getTime(),m=new Date(ne+e,12,1).getTime(),u=new Date(ne+e+1,3,1).getTime();oe.push({id:`closedX${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:t,end:m}),oe.push({id:`opendX${e}`,label:"Chalet en marche",icon:"mdi-snowflake",iconBis:"mdi-sync",color:"primary",start:m,end:u})}const $t={mountainChalet1:[...j],mountainChalet2:[...oe]},X={render:e=>({components:{FSAgenda:Le,FSCard:z,FSCol:S},setup(){return{events:$t,args:e}},template:`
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
    `})},Q={...X,args:{mode:v.Week,height:"800px",width:"100%",loading:!1,eventsSet:"mountainChalet1","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},G={...X,args:{mode:v.Day,width:"100%",height:"100%",eventsSet:"mountainChalet2","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},J={...X,args:{mode:v.Week,width:"100%",height:"100%",eventsSet:"mountainChalet1","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},Z={...X,args:{mode:v.Week,width:"100%",height:"1300px",start:E-864e5*7,end:E+864e5*7,eventsSet:"mountainChalet1","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},_={...X,args:{mode:v.Month,width:"100%",height:"100%",start:null,end:null,eventsSet:"mountainChalet1","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},x={...X,args:{mode:v.Month,width:"100%",height:"1900",start:E-864e5*31,end:E+864e5*31,eventsSet:"mountainChalet2","update:mode":C("update:mode"),"update:start":C("update:start"),"update:end":C("update:end"),"click:eventId":C("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},xa=["Default","DayView","WeekView","DoubleWeekView","MonthView","DoubleMonthView"];var pe,me,ce;Q.parameters={...Q.parameters,docs:{...(pe=Q.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Week,
    height: '800px',
    width: '100%',
    loading: false,
    eventsSet: 'mountainChalet1',
    'update:mode': action('update:mode'),
    'update:start': action('update:start'),
    'update:end': action('update:end'),
    'click:eventId': action('click:eventId'),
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
}`,...(ce=(me=Q.parameters)==null?void 0:me.docs)==null?void 0:ce.source}}};var ge,fe,ye;G.parameters={...G.parameters,docs:{...(ge=G.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Day,
    width: '100%',
    height: '100%',
    eventsSet: 'mountainChalet2',
    'update:mode': action('update:mode'),
    'update:start': action('update:start'),
    'update:end': action('update:end'),
    'click:eventId': action('click:eventId'),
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
}`,...(ye=(fe=G.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var he,Se,we;J.parameters={...J.parameters,docs:{...(he=J.parameters)==null?void 0:he.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Week,
    width: '100%',
    height: '100%',
    eventsSet: 'mountainChalet1',
    'update:mode': action('update:mode'),
    'update:start': action('update:start'),
    'update:end': action('update:end'),
    'click:eventId': action('click:eventId'),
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
}`,...(we=(Se=J.parameters)==null?void 0:Se.docs)==null?void 0:we.source}}};var ve,ke,Fe;Z.parameters={...Z.parameters,docs:{...(ve=Z.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Week,
    width: '100%',
    height: '1300px',
    start: todayStart - 86400000 * 7,
    end: todayStart + 86400000 * 7,
    eventsSet: 'mountainChalet1',
    'update:mode': action('update:mode'),
    'update:start': action('update:start'),
    'update:end': action('update:end'),
    'click:eventId': action('click:eventId'),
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
}`,...(Fe=(ke=Z.parameters)==null?void 0:ke.docs)==null?void 0:Fe.source}}};var be,Ce,De;_.parameters={..._.parameters,docs:{...(be=_.parameters)==null?void 0:be.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Month,
    width: '100%',
    height: '100%',
    start: null,
    end: null,
    eventsSet: 'mountainChalet1',
    'update:mode': action('update:mode'),
    'update:start': action('update:start'),
    'update:end': action('update:end'),
    'click:eventId': action('click:eventId'),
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
}`,...(De=(Ce=_.parameters)==null?void 0:Ce.docs)==null?void 0:De.source}}};var $e,Ae,Ie;x.parameters={...x.parameters,docs:{...($e=x.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  ...Template,
  args: {
    mode: AgendaMode.Month,
    width: '100%',
    height: '1900',
    start: todayStart - 86400000 * 31,
    end: todayStart + 86400000 * 31,
    eventsSet: 'mountainChalet2',
    'update:mode': action('update:mode'),
    'update:start': action('update:start'),
    'update:end': action('update:end'),
    'click:eventId': action('click:eventId'),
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
}`,...(Ie=(Ae=x.parameters)==null?void 0:Ae.docs)==null?void 0:Ie.source}}};export{G as DayView,Q as Default,x as DoubleMonthView,Z as DoubleWeekView,_ as MonthView,J as WeekView,xa as __namedExportsOrder,_a as default};
