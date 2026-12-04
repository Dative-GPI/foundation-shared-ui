import{ad as M,c as y,ae as W,aj as D,aJ as L,am as s,af as g,ah as a,ak as A,ai as Te,F as I,al as k,ar as U,b as n,aw as H,an as T,ao as N,ax as Ne,a3 as Ve,m as ze,r as ee,Q as re,R as Ue,av as Pe,a6 as Ye}from"./iframe-DXtIDDGi.js";import{u as P,C as R}from"./useColors-DbidNPa-.js";import{F as z}from"./FSCard-C4Y7iaLs.js";import{u as Y}from"./useDateFormat-TEzOQ1Eo.js";import{F as de}from"./FSText-CvrXZ9l8.js";import{F}from"./FSRow-BXvpFw5b.js";import{_ as C}from"./FSSpan-Bp9Bjgpc.js";import{F as S}from"./FSCol-Xbj7V-5e.js";import{u as Me}from"./useBreakpoints-NU2m1vFX.js";import{F as se}from"./FSLoader-BTXtLmr3.js";import{F as O}from"./FSIcon-DgFNltrl.js";import{F as q}from"./FSButton-k88LjDrh.js";import{F as Xe}from"./FSSelectField-CznRtfGL.js";import{F as je}from"./FSCalendar-CVF_Ygdh.js";import{F as Je}from"./FSDialog-DFRzElhV.js";import{_ as We}from"./FSWindow-LANMmFA9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CJmS8FXl.js";import"./css-J5INed-7.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./useSlots-DAYNJ7Da.js";import"./elevation-BvyDh-WW.js";import"./VIcon-CWz0YBAd.js";import"./FSDialogMenu-DKbIWEV3.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./anchor-DI7QqZxQ.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./transition-9tt8Ko_E.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./VSlideGroup-D9-qW5T3.js";import"./index-KqrmgjWc.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./VInput-B-gvObcH.js";import"./density-DjRrwrpK.js";import"./FSBaseField-CicpQd_5.js";import"./FSTextField-ucnxP3l7.js";import"./useRules-A47m6nC8.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./VLabel-rvESlPiW.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./rounded-CS5t-qw8.js";import"./index-Cb9y5HRs.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./VLocaleProvider-CP7j-DJe.js";import"./VBtn-DLe-xWoa.js";import"./position-sG3bcYow.js";import"./VWindowItem-CgDLno-U.js";var v=(e=>(e[e.None=0]="None",e[e.Day=1]="Day",e[e.Week=2]="Week",e[e.Month=3]="Month",e))(v||{});const Ke=M({name:"FSAgendaVerticalTimeLineMarker",props:{modelValue:{type:Number,required:!0}},setup(e){const{getColors:t}=P(),c=t(R.Primary),u=y(()=>new Date(e.modelValue)),p=y(()=>u.value.getHours()*100/24+u.value.getMinutes()*100/24/60);return{style:y(()=>({"--fs-agenda-vertical-time-line-marker-top":`${p.value}%`,"--fs-agenda-vertical-time-line-marker-color":c.base}))}}});function Qe(e,t,c,u,p,f){return s(),D("div",{class:"fs-agenda-vertical-time-line-marker",style:L(e.style)},null,4)}const Ge=W(Ke,[["render",Qe]]),Ze=M({name:"FSAgendaHorizontalEvent",components:{FSCard:z},emits:["click"],props:{variant:{type:String,default:"future"},label:{type:String,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},icon:{type:String,required:!1},iconBis:{type:String,required:!1},id:{type:String,required:!0},color:{type:String,required:!0},dayStart:{type:Number,required:!0},now:{type:Number,required:!0}},setup(e){const{dayToMillisecond:t,epochToShortTimeOnlyFormat:c,millisecondToDay:u}=Y(),p=y(()=>new Date(e.dayStart).setHours(23,59,59,999)),f=y(()=>p.value-e.dayStart),i=y(()=>e.start>=e.dayStart),r=y(()=>e.end<=p.value),l=y(()=>f.value-t(1)),m=y(()=>i.value?u(e.start-e.dayStart-l.value)*100:0),h=y(()=>{let o=e.start-l.value,$=e.end-l.value;e.variant==="current"&&p.value>e.now?$=e.now:r.value||($=p.value-l.value),i.value||(o=e.dayStart);const w=u($-o);return w>0?w*100:0});return{style:y(()=>({"--fs-agenda-event-left":`${m.value}%`,"--fs-agenda-event-border-width":i.value?"3px":"0px"})),width:h,endToday:r,epochToShortTimeOnlyFormat:c}}});function _e(e,t,c,u,p,f){const i=k("FSAgendaHorizontalEvent",!0),r=k("FSCard");return s(),D(I,null,[e.$props.variant==="current"?(s(),g(i,{key:e.$props.id,variant:"future",now:e.$props.now,dayStart:e.$props.dayStart,label:e.$props.label,start:e.$props.start,end:e.$props.end,icon:e.$props.icon,iconBis:e.$props.iconBis,id:e.$props.id,color:e.$props.color,onClick:t[0]||(t[0]=l=>e.$emit("click",e.$props.id))},{default:a(({label:l,icon:m,timeStart:h,timeEnd:d,iconBis:o,variant:$,width:w})=>[U(e.$slots,"default",{label:l,icon:m,iconBis:o,timeStart:h,timeEnd:d,variant:$,width:w})]),_:3},8,["now","dayStart","label","start","end","icon","iconBis","id","color"])):A("",!0),e.$props.variant!=="current"||e.$props.dayStart<e.$props.now?(s(),g(r,{key:1,class:Te(`fs-agenda-event fs-agenda-event-${e.$props.variant}`),variant:e.$props.variant==="current"?"full":"standard",style:L(e.style),color:e.$props.color,width:`${e.width}%`,height:"calc(100% - 4px)",border:!1,onClick:t[1]||(t[1]=l=>e.$emit("click",e.$props.id))},{default:a(()=>[U(e.$slots,"default",{label:e.label,icon:e.icon,iconBis:e.endToday?e.iconBis:null,timeStart:e.epochToShortTimeOnlyFormat(e.$props.start),timeEnd:e.epochToShortTimeOnlyFormat(e.$props.end),variant:e.$props.variant,width:e.width})]),_:3},8,["class","variant","style","color","width"])):A("",!0)],64)}const le=W(Ze,[["render",_e]]),xe=M({name:"FSAgendaHoursRow",components:{FSCard:z,FSCol:S,FSSpan:C,FSText:de,FSRow:F},props:{modelValue:{type:Number,required:!0},displayNow:{type:Boolean,required:!1,default:!1},firstColumnWidth:{type:String,required:!0}},setup(e){const{getColors:t}=P(),{isMobileSized:c}=Me(),u=t(R.Light),p=t(R.Primary),f=u.dark,i=y(()=>c.value?12:24),r=y(()=>Array.from({length:i.value},(w,V)=>V*(24/i.value))),l=y(()=>`calc(${e.firstColumnWidth} - 0.5 * ((100% - ${e.firstColumnWidth}) / ${i.value}))`),m=y(()=>`calc(0.5 * ((100% - ${e.firstColumnWidth}) / ${i.value}))`),h=y(()=>`calc(${e.firstColumnWidth} - 0.5 * ((100% - ${e.firstColumnWidth}) / 24))`),d=y(()=>`calc(0.5 * ((100% - ${e.firstColumnWidth}) / 24))`);return{hours:r,fontColor:f,hoursToShow:i,paddingLeftHours:l,paddingRightHours:m,paddingLeftMarkers:h,paddingRightMarkers:d,getMarkerStyle:w=>w?{"--fs-agenda-hours-row-marker-color":p.base}:{"--fs-agenda-hours-row-marker-color":u.base},to2Digits:w=>w.toString().padStart(2,"0")}}});function et(e,t,c,u,p,f){const i=k("FSCard"),r=k("FSText");return s(),g(S,{gap:"0"},{default:a(()=>[n(F,{padding:`0 ${e.paddingRightHours} 0 ${e.paddingLeftHours}`,class:"fs-agenda-hours-row",wrap:!1,gap:"0",align:"center-center"},{default:a(()=>[(s(!0),D(I,null,H(e.hours,l=>(s(),g(F,{key:l,width:"100%",align:"center-center"},{default:a(()=>[e.displayNow&&l===e.modelValue?(s(),g(i,{key:0,class:"fs-agenda-hours-row-now",color:"primary",variant:"full"},{default:a(()=>[n(C,{class:"fs-agenda-hours-row-text fs-agenda-hours-row-text-now"},{default:a(()=>[T(N(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(l))),1)]),_:2},1024)]),_:2},1024)):(s(),g(r,{key:1,class:"fs-agenda-hours-row-text",color:e.fontColor},{default:a(()=>[T(N(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(l))),1)]),_:2},1032,["color"]))]),_:2},1024))),128))]),_:1},8,["padding"]),n(F,{padding:`0 ${e.paddingRightMarkers} 0 ${e.paddingLeftMarkers}`,class:"fs-agenda-hours-row-markers",wrap:!1,gap:"0"},{default:a(()=>[(s(),D(I,null,H(24,l=>n(F,{key:l-1,style:L(e.getMarkerStyle(e.displayNow&&l-1===e.modelValue)),width:"100%",height:"0",align:"center-center"},{default:a(()=>[...t[0]||(t[0]=[Ne("span",{class:"fs-agenda-hours-row-marker"},null,-1)])]),_:1},8,["style"])),64))]),_:1},8,["padding"])]),_:1})}const ie=W(xe,[["render",et]]),tt=M({name:"FSMonthAgenda",components:{FSAgendaHorizontalEvent:le,FSAgendaHoursRow:ie,FSCard:z,FSCol:S,FSIcon:O,FSLoader:se,FSRow:F,FSSpan:C},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},nowIsInSelectedRange:{type:Boolean,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]}},emits:["update:start","update:end","click:eventId"],setup(e){const{getColors:t}=P(),c=t(R.Primary),u=t(R.Light),p=y(()=>new Date(e.now).getHours()),f=y(()=>{const m=[],h=new Date(e.now);let d=new Date(e.start);const o=new Date(e.end);for(;d<=o;)m.push({dayNumber:d.getDate(),dayStartEpoch:d.getTime(),isNowDay:d.toDateString()===h.toDateString()}),d.setDate(d.getDate()+1);return m}),i=y(()=>({"--fs-agenda-row-day-border-bottom-color":u.base}));return{nowHour:p,monthDays:f,style:i,getDayEvents:m=>e.events.filter(h=>{const d=m+864e5;return h.start<d&&h.end>m}),getDayLabelStyle:(m=!1)=>m?{"--fs-agenda-label-day-border-bottom-color":c.base,"--fs-agenda-label-day-border-right-color":u.base}:{"--fs-agenda-label-day-border-bottom-color":u.base,"--fs-agenda-label-day-border-right-color":u.base}}}});function at(e,t,c,u,p,f){const i=k("FSAgendaHoursRow"),r=k("FSCard"),l=k("FSLoader"),m=k("FSAgendaHorizontalEvent");return s(),g(S,{class:"fs-agenda-month-container",height:"100%",width:"100%",gap:"0"},{default:a(()=>[n(F,{gap:"0",wrap:!1},{default:a(()=>[n(i,{firstColumnWidth:e.$props.firstColumnWidth,displayNow:e.$props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["firstColumnWidth","displayNow","modelValue"])]),_:1}),n(F,{class:"fs-agenda-month",style:L(e.style),height:"100%",wrap:!1,gap:"0px"},{default:a(()=>[n(S,{class:"fs-agenda-label-day-container",height:"100%",gap:"0",width:e.$props.firstColumnWidth},{default:a(()=>[(s(!0),D(I,null,H(e.monthDays,h=>(s(),g(S,{class:"fs-agenda-label-day",style:L(e.getDayLabelStyle(h.isNowDay)),key:h.dayNumber,height:"100%",width:"100%",align:"center-center"},{default:a(()=>[n(r,{height:"100%",width:"100%",borderRadius:0,border:!1,variant:"standard",color:h.isNowDay?"primary":"background"},{default:a(()=>[n(S,{align:"center-center"},{default:a(()=>[n(C,{color:h.isNowDay?"primary":"dark",font:"text-overline"},{default:a(()=>[T(N(h.dayNumber),1)]),_:2},1032,["color"])]),_:2},1024)]),_:2},1032,["color"])]),_:2},1032,["style"]))),128))]),_:1},8,["width"]),n(S,{class:"fs-agenda-body",gap:"0",height:"100%",width:"100%"},{default:a(()=>[U(e.$slots,"default"),e.loading?(s(),g(l,{key:0,height:"100%",width:"100%",padding:"2px"})):(s(!0),D(I,{key:1},H(e.monthDays,h=>(s(),g(F,{key:h.dayNumber,class:"fs-agenda-row-day",height:"100%",width:"fill",align:"center-left"},{default:a(()=>[(s(!0),D(I,null,H(e.getDayEvents(h.dayStartEpoch),d=>(s(),g(m,{key:d.id,now:e.$props.now,variant:d.end<e.now?"past":d.start>e.now?"future":"current",dayStart:h.dayStartEpoch,label:d.label,start:d.start,end:d.end,icon:d.icon,id:d.id,color:d.color,onClick:()=>e.$emit("click:eventId",d.id)},{default:a(({label:o,icon:$})=>[n(F,{align:"center-left",wrap:!1,padding:"0 0 0 4px",gap:"4px"},{default:a(()=>[$?(s(),g(O,{key:0,icon:$,size:"16px"},null,8,["icon"])):A("",!0),n(C,{font:"text-overline"},{default:a(()=>[T(N(o),1)]),_:2},1024)]),_:2},1024)]),_:1},8,["now","variant","dayStart","label","start","end","icon","id","color","onClick"]))),128))]),_:2},1024))),128))]),_:3})]),_:3},8,["style"])]),_:3})}const nt=W(tt,[["render",at]]),ot=M({name:"FSWeekAgenda",components:{FSAgendaHorizontalEvent:le,FSAgendaHoursRow:ie,FSCard:z,FSCol:S,FSIcon:O,FSLoader:se,FSRow:F,FSSpan:C,FSText:de},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},nowIsInSelectedRange:{type:Boolean,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]}},emits:["click:eventId"],setup(e){const{$tr:t}=Ve(),{getColors:c}=P(),{epochToWeekNumber:u}=Y(),p=c(R.Primary),f=c(R.Light),i=f.dark,r=y(()=>new Date(e.now).getHours()),l=y(()=>{const $=[t("ui.common.sunday-short","SUN"),t("ui.common.monday-short","MON"),t("ui.common.tuesday-short","TUE"),t("ui.common.wednesday-short","WED"),t("ui.common.thursday-short","THU"),t("ui.common.friday-short","FRI"),t("ui.common.saturday-short","SAT")],w=[],V=new Date(e.now);let B=new Date(e.start);const J=new Date(e.end);for(;B<=J;)w.push({dayNumber:B.getDate(),dayName:$[B.getDay()],dayStartEpoch:B.getTime(),weekNumber:u(B.getTime()),isNowDay:B.toDateString()===V.toDateString()}),B.setDate(B.getDate()+1);return w});return{style:y(()=>({"--fs-agenda-row-day-border-bottom-color":f.base})),nowHour:r,weekDays:l,weekTextColor:i,getDayEvents:$=>e.events.filter(w=>{const V=$+864e5;return w.start<V&&w.end>$}),getDayLabelStyle:($=!1)=>$?{"--fs-agenda-label-day-border-bottom-color":p.base,"--fs-agenda-label-day-border-right-color":f.base}:{"--fs-agenda-label-day-border-bottom-color":f.base,"--fs-agenda-label-day-border-right-color":f.base},to2Digits:$=>$.toString().padStart(2,"0")}}});function rt(e,t,c,u,p,f){const i=k("FSAgendaHoursRow"),r=k("FSText"),l=k("FSCard"),m=k("FSLoader"),h=k("FSAgendaHorizontalEvent");return s(),g(S,{class:"fs-agenda-month-container",height:"100%",width:"100%",gap:"0"},{default:a(()=>[n(F,{gap:"0",wrap:!1},{default:a(()=>[n(i,{firstColumnWidth:e.$props.firstColumnWidth,displayNow:e.$props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["firstColumnWidth","displayNow","modelValue"])]),_:1}),n(F,{class:"fs-agenda-month",height:"100%",style:L(e.style),wrap:!1,gap:"0px"},{default:a(()=>[n(S,{class:"fs-agenda-label-day-container",height:"100%",gap:"0",width:e.$props.firstColumnWidth},{default:a(()=>[(s(!0),D(I,null,H(e.weekDays,d=>(s(),g(S,{class:"fs-agenda-label-day",style:L(e.getDayLabelStyle(d.isNowDay)),key:d.dayNumber,height:"100%",width:"100%"},{default:a(()=>[n(l,{height:"100%",width:"100%",borderRadius:0,border:!1,variant:"standard",color:d.isNowDay?"primary":"background"},{default:a(()=>[n(S,{padding:"6px",height:"100%",width:"100%",gap:"2px",align:"center-left"},{default:a(()=>[n(S,{gap:"0px"},{default:a(()=>[n(C,{font:"text-overline"},{default:a(()=>[T(N(d.dayName),1)]),_:2},1024),n(C,{font:"text-h3"},{default:a(()=>[T(N(e.to2Digits(d.dayNumber)),1)]),_:2},1024)]),_:2},1024),n(r,{font:"text-overline",class:"fs-agenda-week-number-label",color:e.weekTextColor},{default:a(()=>[T(N(e.$tr("ui.common.week-short","W{0}",d.weekNumber)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:2},1032,["color"])]),_:2},1032,["style"]))),128))]),_:1},8,["width"]),n(S,{class:"fs-agenda-body",gap:"0",height:"100%",width:"100%"},{default:a(()=>[U(e.$slots,"default"),e.loading?(s(),g(m,{key:0,height:"100%",width:"100%",padding:"2px"})):(s(!0),D(I,{key:1},H(e.weekDays,d=>(s(),g(F,{key:d.dayNumber,class:"fs-agenda-row-day",height:"100%",width:"fill",align:"center-left"},{default:a(()=>[(s(!0),D(I,null,H(e.getDayEvents(d.dayStartEpoch),o=>(s(),g(h,{key:o.id,variant:o.end<e.now?"past":o.start>e.now?"future":"current",now:e.now,dayStart:d.dayStartEpoch,label:o.label,start:o.start,end:o.end,icon:o.icon,iconBis:o.iconBis,id:o.id,color:o.color,onClick:()=>e.$emit("click:eventId",o.id)},{default:a(({label:$,icon:w,timeStart:V,timeEnd:B,iconBis:J,variant:Re,width:Oe})=>[n(F,{align:"center-left",gap:"4px",wrap:!1},{default:a(()=>[n(S,{height:"100%",width:"fill",align:"center-left",padding:"8px 0 8px 8px"},{default:a(()=>[n(C,null,{default:a(()=>[T(N(`${V} - ${B}`),1)]),_:2},1024),n(F,{align:"center-left",wrap:!1},{default:a(()=>[w?(s(),g(O,{key:0,icon:w,size:"24px"},null,8,["icon"])):A("",!0),n(C,{font:"text-button"},{default:a(()=>[T(N($),1)]),_:2},1024)]),_:2},1024)]),_:2},1024),J&&Re!=="current"&&Oe>13?(s(),g(S,{key:0,align:"center-right",padding:"8px 8px 8px 0",width:"hug"},{default:a(()=>[n(O,{icon:J,size:"20px"},null,8,["icon"])]),_:2},1024)):A("",!0)]),_:2},1024)]),_:1},8,["variant","now","dayStart","label","start","end","icon","iconBis","id","color","onClick"]))),128))]),_:2},1024))),128))]),_:3})]),_:3},8,["style"])]),_:3})}const dt=W(ot,[["render",rt]]),st=M({name:"FSAgendaHoursCol",components:{FSCard:z,FSCol:S,FSSpan:C,FSText:de,FSRow:F},props:{modelValue:{type:Number,required:!0},displayNow:{type:Boolean,required:!1,default:!1}},setup(){const{getColors:e}=P(),c=e(R.Light).dark,u=y(()=>Array.from({length:24},(f,i)=>i));return{fontColor:c,hours:u,to2Digits:f=>f.toString().padStart(2,"0")}}});function lt(e,t,c,u,p,f){const i=k("FSCard"),r=k("FSText");return s(),g(F,{padding:"0 0 0 4px",gap:"0",width:"hug",height:"100%"},{default:a(()=>[n(S,{class:"fs-agenda-hours-col",wrap:!1,gap:"0",height:"100%",align:"center-center"},{default:a(()=>[(s(!0),D(I,null,H(e.hours,l=>(s(),g(F,{key:l,width:"100%",height:"100%",align:"center-center"},{default:a(()=>[e.displayNow&&l===e.modelValue?(s(),g(i,{key:0,class:"fs-agenda-hours-col-now",color:"primary",variant:"full",width:"100%"},{default:a(()=>[n(S,{align:"center-center"},{default:a(()=>[n(C,{class:"fs-agenda-hours-col-text fs-agenda-hours-col-text-now"},{default:a(()=>[T(N(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(l))),1)]),_:2},1024)]),_:2},1024)]),_:2},1024)):(s(),g(r,{key:1,class:"fs-agenda-hours-col-text",color:e.fontColor},{default:a(()=>[T(N(e.$tr("ui.common.hours-only","{0}h",e.to2Digits(l))),1)]),_:2},1032,["color"]))]),_:2},1024))),128))]),_:1})]),_:1})}const Ee=W(st,[["render",lt]]),it=M({name:"FSAgendaVerticalEvent",components:{FSCard:z},emits:["click"],props:{variant:{type:String,default:"future"},label:{type:String,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},icon:{type:String,required:!1},iconBis:{type:String,required:!1},id:{type:String,required:!0},color:{type:String,required:!0},dayStart:{type:Number,required:!0},now:{type:Number,required:!0}},setup(e){const{dayToMillisecond:t,epochToShortTimeOnlyFormat:c,millisecondToDay:u}=Y(),p=y(()=>new Date(e.dayStart).setHours(23,59,59,999)),f=y(()=>p.value-e.dayStart),i=y(()=>f.value-t(1)),r=y(()=>e.start<e.dayStart?0:u(e.start-e.dayStart-i.value)*100),l=y(()=>{let h=e.start-i.value,d=e.end-i.value;e.variant==="current"&&p.value>e.now?d=e.now:e.end>p.value&&(d=p.value-i.value),e.start<e.dayStart&&(h=e.dayStart);const o=u(d-h);return o>0?o*100:0});return{style:y(()=>({"--fs-agenda-event-top":`${r.value}%`})),height:l,epochToShortTimeOnlyFormat:c}}});function ut(e,t,c,u,p,f){const i=k("FSAgendaVerticalEvent",!0),r=k("FSCard");return s(),D(I,null,[e.$props.variant==="current"?(s(),g(i,{key:e.$props.id,variant:"future",now:e.$props.now,dayStart:e.$props.dayStart,label:e.$props.label,start:e.$props.start,end:e.$props.end,icon:e.$props.icon,iconBis:e.$props.iconBis,id:e.$props.id,color:e.$props.color,onClick:t[0]||(t[0]=l=>e.$emit("click",e.$props.id))},{default:a(({label:l,icon:m,timeStart:h,timeEnd:d,iconBis:o,variant:$})=>[U(e.$slots,"default",{label:l,icon:m,iconBis:o,timeStart:h,timeEnd:d,variant:$})]),_:3},8,["now","dayStart","label","start","end","icon","iconBis","id","color"])):A("",!0),e.$props.variant!=="current"||e.$props.dayStart<e.$props.now?(s(),g(r,{key:1,class:Te(`fs-agenda-event fs-agenda-vertical-event fs-agenda-event-${e.$props.variant}`),variant:e.$props.variant==="current"?"full":"standard",style:L(e.style),color:e.$props.color,height:`${e.height}%`,width:"100%",border:!1,onClick:t[1]||(t[1]=l=>e.$emit("click",e.$props.id))},{default:a(()=>[U(e.$slots,"default",{label:e.label,icon:e.icon,iconBis:e.iconBis,timeStart:e.epochToShortTimeOnlyFormat(e.$props.start),timeEnd:e.epochToShortTimeOnlyFormat(e.$props.end),variant:e.$props.variant})]),_:3},8,["class","variant","style","color","height"])):A("",!0)],64)}const qe=W(it,[["render",ut]]),mt=M({name:"FSDayAgenda",components:{FSAgendaHoursCol:Ee,FSAgendaVerticalEvent:qe,FSCol:S,FSIcon:O,FSLoader:se,FSRow:F,FSSpan:C},props:{now:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},firstColumnWidth:{type:String,required:!0},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]},nowIsInSelectedRange:{type:Boolean,required:!0}},emits:["click:eventId"],setup(e){const{getColors:t}=P(),c=t(R.Light),u=y(()=>new Date(e.now).getHours()),p=y(()=>e.events.filter(i=>i.start<e.end&&i.end>e.start)),f=y(()=>({"--fs-day-agenda-hour-line-color":c.light}));return{dayEvents:p,nowHour:u,style:f}}});function pt(e,t,c,u,p,f){const i=k("FSLoader"),r=k("FSAgendaHoursCol"),l=k("FSAgendaVerticalEvent");return s(),g(F,{class:"fs-day-agenda",height:"100%",wrap:!1,gap:"0px",style:L(e.style)},{default:a(()=>[e.$props.loading?(s(),g(i,{key:0,width:"100%",height:"100%"})):(s(),g(F,{key:1,height:"100%",gap:"0",wrap:!1},{default:a(()=>[n(r,{displayNow:e.$props.nowIsInSelectedRange,modelValue:e.nowHour},null,8,["displayNow","modelValue"]),n(S,{height:"100%",width:"fill",class:"fs-agenda-body",gap:"0"},{default:a(()=>[(s(),D(I,null,H(24,m=>Ne("span",{class:"fs-day-agenda-hour-line",key:m})),64)),n(S,{style:{position:"absolute"},height:"100%",padding:"0 0 0 3px",width:"calc(100% - 32px)"},{default:a(()=>[U(e.$slots,"default"),n(S,{style:{position:"relative"},height:"100%"},{default:a(()=>[(s(!0),D(I,null,H(e.dayEvents,m=>(s(),g(l,{key:m.id,variant:m.end<e.now?"past":m.start>e.now?"future":"current",now:e.now,dayStart:e.$props.start,label:m.label,start:m.start,end:m.end,icon:m.icon,iconBis:m.iconBis,id:m.id,color:m.color,onClick:()=>e.$emit("click:eventId",m.id)},{default:a(({label:h,icon:d,timeStart:o,timeEnd:$,iconBis:w})=>[n(S,null,{default:a(()=>[n(F,{class:"fs-agenda-event-day-label-container",align:"center-left",gap:"4px",wrap:!1},{default:a(()=>[n(S,{height:"hug",width:"fill",align:"center-left",padding:"8px 8px 0 8px"},{default:a(()=>[n(C,null,{default:a(()=>[T(N(`${o} - ${$}`),1)]),_:2},1024),n(F,{align:"center-left",wrap:!1},{default:a(()=>[d?(s(),g(O,{key:0,icon:d},null,8,["icon"])):A("",!0),n(C,{font:"text-button"},{default:a(()=>[T(N(h),1)]),_:2},1024)]),_:2},1024)]),_:2},1024),w?(s(),g(S,{key:0,align:"center-right",padding:"8px 8px 8px 0",width:"hug"},{default:a(()=>[w?(s(),g(O,{key:0,icon:w},null,8,["icon"])):A("",!0)]),_:2},1024)):A("",!0)]),_:2},1024)]),_:2},1024)]),_:1},8,["variant","now","dayStart","label","start","end","icon","iconBis","id","color","onClick"]))),128))]),_:1})]),_:3})]),_:3})]),_:3}))]),_:3},8,["style"])}const ct=W(mt,[["render",pt]]),gt=M({name:"FSAgendaHorizontalTimeLineMarker",props:{modelValue:{type:Number,required:!0}},setup(e){const{getColors:t}=P(),c=t(R.Primary),u=y(()=>new Date(e.modelValue)),p=y(()=>u.value.getHours()*100/24+u.value.getMinutes()*100/24/60);return{style:y(()=>({"--fs-agenda-horizontal-time-line-marker-left":`${p.value}%`,"--fs-agenda-horizontal-time-line-marker-color":c.base}))}}});function ft(e,t,c,u,p,f){return s(),D("div",{class:"fs-agenda-horizontal-time-line-marker",style:L(e.style)},null,4)}const yt=W(gt,[["render",ft]]),ht=M({name:"FSSelectAgendaMode",components:{FSIcon:O,FSSelectField:Xe},props:{modelValue:{type:Number,default:v.Week}},emits:["update:modelValue"],setup(){const{$tr:e}=Ve();return{items:[{id:v.Week,label:e("ui.common.week","Week"),icon:"mdi-calendar-week"},{id:v.Month,label:e("ui.common.month","Month"),icon:"mdi-calendar-month"}]}}});function St(e,t,c,u,p,f){const i=k("FSSelectField");return s(),g(i,ze({items:e.items,modelValue:e.$props.modelValue,clearable:!1},e.$attrs,{"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))}),{"item-prepend":a(({item:r})=>[n(O,{icon:r.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const He=W(ht,[["render",St]]),wt=M({name:"FSAgendaDialogCalendar",components:{FSCalendar:je,FSButton:q,FSCard:z,FSCol:S,FSDialog:Je},props:{dialog:{type:Boolean,required:!0},modelValue:{type:Number,required:!0}},emits:["update:modelValue","update:dialog"],setup(e,{emit:t}){const c=ee(e.modelValue),u=()=>{t("update:modelValue",c.value),t("update:dialog",!1)};return re(()=>e.modelValue,p=>{p&&(c.value=p)},{immediate:!0}),{calendarValue:c,onSubmit:u}}});function vt(e,t,c,u,p,f){const i=k("FSCalendar"),r=k("FSCard"),l=k("FSDialog");return s(),g(l,{modelValue:e.$props.dialog,"onUpdate:modelValue":t[1]||(t[1]=m=>e.$emit("update:dialog",m))},{default:a(()=>[n(r,{elevation:!0},{default:a(()=>[n(S,{padding:"16px",gap:"12px"},{default:a(()=>[n(i,{modelValue:e.calendarValue,"onUpdate:modelValue":t[0]||(t[0]=m=>e.calendarValue=m)},null,8,["modelValue"]),n(q,{color:"primary",width:"100%",label:e.$tr("ui.common.submit","Validate"),onClick:e.onSubmit},null,8,["label","onClick"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const Be=W(wt,[["render",vt]]),$t=M({name:"FSAgendaHeader",components:{FSAgendaDialogCalendar:Be,FSSelectAgendaMode:He,FSCol:S,FSButton:q,FSSpan:C,FSRow:F},props:{mode:{type:Number,required:!0},start:{type:Number,required:!0},end:{type:Number,required:!0},now:{type:Number,required:!0}},emits:["update","update:start","update:end","update:mode"],setup(e,{emit:t}){const{epochToMonthYearOnlyFormat:c,epochToDayMonthLongOnly:u,epochToLocalDayStart:p,epochToLocalDayEnd:f}=Y(),i=ee(!1),r=d=>{const o=p(d);if(e.mode===v.Week){const w=f(o+(7-new Date(o).getDay())*24*60*60*1e3);t("update:start",o),t("update:end",w),t("update",{start:o,end:w,mode:e.mode});return}if(e.mode===v.Month){t("update:start",o);const w=new Date(new Date(o).getFullYear(),new Date(o).getMonth()+1,0),V=f(w.getTime());t("update:end",V),t("update",{start:o,end:V,mode:e.mode});return}const $=f(o);t("update:start",o),t("update:end",$),t("update",{start:o,end:$,mode:e.mode})},l=()=>{r(e.end+1e3*60)},m=()=>{e.mode===v.Week?r(e.start-10080*60*1e3):e.mode===v.Month?r(new Date(e.start).setMonth(new Date(e.start).getMonth()-1)):e.mode===v.Day&&r(e.start-1440*60*1e3)},h=()=>{e.mode===v.Week?r(e.now-(new Date(e.now).getDay()-1)*24*60*60*1e3):e.mode===v.Month?r(new Date(e.now).setDate(1)):e.mode===v.Day&&r(e.now)};return re(()=>e.mode,d=>{const o=e.start+(e.end-e.start)/2;d===v.Week?r(o-(new Date(o).getDay()-1)*24*60*60*1e3):d===v.Month?r(new Date(o).setDate(1)):d===v.Day&&r(o)}),{AgendaMode:v,showCalendarDialog:i,epochToDayMonthLongOnly:u,epochToMonthYearOnlyFormat:c,onNext:l,onPrevious:m,onToday:h,updateDateRange:r}}});function kt(e,t,c,u,p,f){const i=k("FSSelectAgendaMode"),r=k("FSAgendaDialogCalendar");return s(),D(I,null,[n(F,{align:"center-center"},{default:a(()=>[e.$props.mode!==e.AgendaMode.Day?(s(),D(I,{key:0},[n(F,{align:"center-left",wrap:!1,width:"hug"},{default:a(()=>[n(q,{variant:"icon",icon:"mdi-chevron-left",onClick:e.onPrevious},null,8,["onClick"]),n(q,{width:"220px",color:"primary",border:!1,onClick:t[0]||(t[0]=l=>e.showCalendarDialog=!0)},{default:a(()=>[n(C,{class:"fs-agenda-header-text",font:"text-button"},{default:a(()=>[T(N(e.epochToMonthYearOnlyFormat(e.$props.start)),1)]),_:1})]),_:1}),n(q,{variant:"icon",icon:"mdi-chevron-right",onClick:e.onNext},null,8,["onClick"])]),_:1}),n(F,{align:"center-right"},{default:a(()=>[n(F,{width:"hug"},{default:a(()=>[n(i,{modelValue:e.$props.mode,hideHeader:!0,"onUpdate:modelValue":t[1]||(t[1]=l=>e.$emit("update:mode",l))},null,8,["modelValue"]),n(q,{prependIcon:"mdi-calendar-today-outline",label:e.$tr("ui.common.today","Today"),onClick:e.onToday},null,8,["label","onClick"])]),_:1})]),_:1})],64)):(s(),g(S,{key:1},{default:a(()=>[n(q,{prependIcon:"mdi-calendar-today-outline",label:e.$tr("ui.common.today","Today"),width:"100%",onClick:e.onToday},null,8,["label","onClick"]),n(F,{wrap:!1,align:"center-center",padding:"0 4px"},{default:a(()=>[n(q,{variant:"icon",icon:"mdi-chevron-left",onClick:e.onPrevious},null,8,["onClick"]),n(q,{width:"100%",color:"primary",border:!1,label:e.epochToDayMonthLongOnly(e.$props.start),onClick:t[2]||(t[2]=l=>e.showCalendarDialog=!0)},null,8,["label"]),n(q,{variant:"icon",icon:"mdi-chevron-right",onClick:e.onNext},null,8,["onClick"])]),_:1})]),_:1}))]),_:1}),n(r,{dialog:e.showCalendarDialog,"onUpdate:dialog":t[3]||(t[3]=l=>e.showCalendarDialog=l),modelValue:e.$props.start,"onUpdate:modelValue":t[4]||(t[4]=l=>e.updateDateRange(l))},null,8,["dialog","modelValue"])],64)}const Ft=W($t,[["render",kt]]),bt=M({name:"FSAgenda",components:{FSAgendaHeader:Ft,FSAgendaHorizontalTimeLineMarker:yt,FSAgendaVerticalTimeLineMarker:Ge,FSCol:S,FSDayAgenda:ct,FSMonthAgenda:nt,FSWeekAgenda:dt,FSWindow:We},props:{mode:{type:Number,default:v.Week},height:{type:[Array,String,Number],required:!1,default:"100%"},width:{type:[Array,String,Number],required:!1,default:"100%"},loading:{type:Boolean,default:!1},events:{type:Array,default:()=>[]},start:{type:Number,required:!1},end:{type:Number,required:!1}},emits:["update","update:mode","click:eventId","update:start","update:end"],setup(e,{emit:t}){const{todayToEpoch:c,epochToLocalDayStart:u,epochToLocalDayEnd:p}=Y(),{isExtraSmall:f}=Me(),i="46px",r=ee(c()),l=ee(e.mode),m=y(()=>!e.start||!e.end?!1:r.value>=e.start&&r.value<=e.end),h=setInterval(()=>{r.value=c()},1e4);return Ue(()=>{if(e.end&&e.start)return;if(e.mode===v.Week){const $=u(r.value-(new Date(r.value).getDay()-1)*24*60*60*1e3),w=p(r.value+(7-new Date(r.value).getDay())*24*60*60*1e3);t("update:start",$),t("update:end",w),t("update",{start:$,end:w,mode:e.mode});return}if(e.mode===v.Month){const $=new Date(new Date(r.value).getFullYear(),new Date(r.value).getMonth()+1,0),w=u(new Date(r.value).setDate(1)),V=p($.getTime());t("update:start",w),t("update:end",V),t("update",{start:w,end:V,mode:e.mode});return}const d=u(r.value),o=p(r.value);t("update:start",d),t("update:end",o),t("update",{start:d,end:o,mode:e.mode})}),Pe(()=>{clearInterval(h)}),re(f,d=>{d&&e.mode!==v.Day?(t("update:mode",v.Day),t("update",{start:e.start,end:e.end,mode:v.Day})):!d&&l.value!==v.Day&&(t("update:mode",l.value),t("update",{start:e.start,end:e.end,mode:l.value}))}),{AgendaMode:v,dayColumnWidth:i,now:r,nowIsInSelectedRange:m}}});function Ct(e,t,c,u,p,f){const i=k("FSAgendaHeader"),r=k("FSAgendaVerticalTimeLineMarker"),l=k("FSDayAgenda"),m=k("FSAgendaHorizontalTimeLineMarker"),h=k("FSWeekAgenda"),d=k("FSMonthAgenda");return e.$props.start&&e.$props.end?(s(),g(S,{key:0,height:e.$props.height,width:e.$props.width,gap:"24px"},{default:a(()=>[n(i,{mode:e.$props.mode,start:e.$props.start,end:e.$props.end,now:e.now,"onUpdate:start":t[0]||(t[0]=o=>e.$emit("update:start",o)),"onUpdate:end":t[1]||(t[1]=o=>e.$emit("update:end",o)),"onUpdate:mode":t[2]||(t[2]=o=>e.$emit("update:mode",o))},null,8,["mode","start","end","now"]),n(S,{class:"fs-agenda-view",height:"100%",gap:"0"},{default:a(()=>[e.$props.mode?(s(),g(We,{key:0,modelValue:e.$props.mode,width:"100%",height:"100%"},{default:a(()=>[n(l,{value:e.AgendaMode.Day,events:e.$props.events,firstColumnWidth:e.dayColumnWidth,start:e.$props.start,end:e.$props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.$props.loading,"onClick:eventId":t[3]||(t[3]=o=>e.$emit("click:eventId",o))},{default:a(()=>[e.nowIsInSelectedRange?(s(),g(r,{key:0,modelValue:e.now},null,8,["modelValue"])):A("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"]),n(h,{value:e.AgendaMode.Week,events:e.$props.events,firstColumnWidth:e.dayColumnWidth,start:e.$props.start,end:e.$props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.$props.loading,"onClick:eventId":t[4]||(t[4]=o=>e.$emit("click:eventId",o))},{default:a(()=>[e.nowIsInSelectedRange?(s(),g(m,{key:0,modelValue:e.now},null,8,["modelValue"])):A("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"]),n(d,{value:e.AgendaMode.Month,events:e.$props.events,firstColumnWidth:e.dayColumnWidth,start:e.$props.start,end:e.$props.end,now:e.now,nowIsInSelectedRange:e.nowIsInSelectedRange,loading:e.$props.loading,"onClick:eventId":t[5]||(t[5]=o=>e.$emit("click:eventId",o))},{default:a(()=>[e.nowIsInSelectedRange?(s(),g(m,{key:0,modelValue:e.now},null,8,["modelValue"])):A("",!0)]),_:1},8,["value","events","firstColumnWidth","start","end","now","nowIsInSelectedRange","loading"])]),_:1},8,["modelValue"])):A("",!0)]),_:1})]),_:1},8,["height","width"])):A("",!0)}const Le=W(bt,[["render",Ct]]);Ye();const{action:b}=__STORYBOOK_MODULE_ACTIONS__,Za={title:"Shared/Components/Agenda",component:Le,subcomponents:{FSAgendaDialogCalendar:Be,FSAgendaHorizontalEvent:le,FSAgendaVerticalEvent:qe,FSAgendaHoursCol:Ee,FSAgendaHoursRow:ie,FSSelectAgendaMode:He},tags:["autodocs"],argTypes:{mode:{control:{type:"select"},options:[v.Day,v.Week,v.Month],description:"Mode of the agenda view"},eventsSet:{control:{type:"select"},options:["mountainChalet1","mountainChalet2"],description:"Set of events to display"},"update:mode":{action:"update:mode"},"click:eventId":{action:"click:eventId"}}},E=new Date(Y().todayToEpoch()).setHours(0,0,0,0),j=[],te=8,ae=16.5,ue=21;for(let e=0;e<200;e++)j.push({id:`open${e}`,label:"Chalet ouvert",icon:"mdi-home-outline",iconBis:"mdi-sync",color:"success",start:E+te*36e5+(e-100)*864e5,end:E+ae*36e5+(e-100)*864e5}),e%7===4?(j.push({id:`closed${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:E+ue*36e5+(e-100)*864e5,end:E+te*36e5+(e-100+1)*864e5}),j.push({id:`maintenance${e}`,label:"Maintenance",icon:"mdi-account-hard-hat-outline",iconBis:"mdi-gesture-tap",color:"warning",start:E+ae*36e5+(e-100)*864e5,end:E+ue*36e5+(e-100)*864e5})):j.push({id:`closedX${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:E+ae*36e5+(e-100)*864e5,end:E+te*36e5+(e-100+1)*864e5});const oe=[],ne=new Date().getFullYear();for(let e=-10;e<10;e++){const t=new Date(ne+e,3,1).getTime(),c=new Date(ne+e,12,1).getTime(),u=new Date(ne+e+1,3,1).getTime();oe.push({id:`closedX${e}`,label:"Chalet fermé",icon:"mdi-home-remove-outline",iconBis:"mdi-sync",color:"error",start:t,end:c}),oe.push({id:`opendX${e}`,label:"Chalet en marche",icon:"mdi-snowflake",iconBis:"mdi-sync",color:"primary",start:c,end:u})}const Dt={mountainChalet1:[...j],mountainChalet2:[...oe]},X={render:e=>({components:{FSAgenda:Le,FSCard:z,FSCol:S},setup(){return{events:Dt,args:e}},template:`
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
    `})},K={...X,args:{mode:v.Week,height:"800px",width:"100%",loading:!1,eventsSet:"mountainChalet1","update:mode":b("update:mode"),"update:start":b("update:start"),"update:end":b("update:end"),"click:eventId":b("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},Q={...X,args:{mode:v.Day,width:"100%",height:"100%",eventsSet:"mountainChalet2","update:mode":b("update:mode"),"update:start":b("update:start"),"update:end":b("update:end"),"click:eventId":b("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},G={...X,args:{mode:v.Week,width:"100%",height:"100%",eventsSet:"mountainChalet1","update:mode":b("update:mode"),"update:start":b("update:start"),"update:end":b("update:end"),"click:eventId":b("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},Z={...X,args:{mode:v.Week,width:"100%",height:"1300px",start:E-864e5*7,end:E+864e5*7,eventsSet:"mountainChalet1","update:mode":b("update:mode"),"update:start":b("update:start"),"update:end":b("update:end"),"click:eventId":b("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},_={...X,args:{mode:v.Month,width:"100%",height:"100%",start:null,end:null,eventsSet:"mountainChalet1","update:mode":b("update:mode"),"update:start":b("update:start"),"update:end":b("update:end"),"click:eventId":b("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},x={...X,args:{mode:v.Month,width:"100%",height:"1900",start:E-864e5*31,end:E+864e5*31,eventsSet:"mountainChalet2","update:mode":b("update:mode"),"update:start":b("update:start"),"update:end":b("update:end"),"click:eventId":b("click:eventId")},parameters:{docs:{source:{code:`
<FSCol>
  <FSAgenda 
    v-bind="args"
    v-model:mode="args.mode"
    v-model:start="args.start"
    v-model:end="args.end"
  />
</FSCol>`}}}},_a=["Default","DayView","WeekView","DoubleWeekView","MonthView","DoubleMonthView"];var me,pe,ce;K.parameters={...K.parameters,docs:{...(me=K.parameters)==null?void 0:me.docs,source:{originalSource:`{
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
}`,...(ce=(pe=K.parameters)==null?void 0:pe.docs)==null?void 0:ce.source}}};var ge,fe,ye;Q.parameters={...Q.parameters,docs:{...(ge=Q.parameters)==null?void 0:ge.docs,source:{originalSource:`{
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
}`,...(ye=(fe=Q.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var he,Se,we;G.parameters={...G.parameters,docs:{...(he=G.parameters)==null?void 0:he.docs,source:{originalSource:`{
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
}`,...(we=(Se=G.parameters)==null?void 0:Se.docs)==null?void 0:we.source}}};var ve,$e,ke;Z.parameters={...Z.parameters,docs:{...(ve=Z.parameters)==null?void 0:ve.docs,source:{originalSource:`{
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
}`,...(ke=($e=Z.parameters)==null?void 0:$e.docs)==null?void 0:ke.source}}};var Fe,be,Ce;_.parameters={..._.parameters,docs:{...(Fe=_.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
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
}`,...(Ce=(be=_.parameters)==null?void 0:be.docs)==null?void 0:Ce.source}}};var De,Ae,Ie;x.parameters={...x.parameters,docs:{...(De=x.parameters)==null?void 0:De.docs,source:{originalSource:`{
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
}`,...(Ie=(Ae=x.parameters)==null?void 0:Ae.docs)==null?void 0:Ie.source}}};export{Q as DayView,K as Default,x as DoubleMonthView,Z as DoubleWeekView,_ as MonthView,G as WeekView,_a as __namedExportsOrder,Za as default};
