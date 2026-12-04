import{aa as T,a4 as j,ag as _,ah as S,aj as l,an as C,ao as y,b as u,ap as v,aq as M,a6 as A,c as f,al as k,F as $,ay as N,am as J,at as W,m as L,r as b}from"./iframe-o7GgpNdu.js";import{F as g}from"./FSCol-CBBt1YBe.js";import{F as p}from"./FSRow-DM2IM-Hj.js";import{F as Y}from"./FSButton-CLru_L5p.js";import{_ as w}from"./FSSpan-Cp8O4g9-.js";import{F as E}from"./FSColor-BKt3asml.js";import{a as R,F as U}from"./FSButtonNextIcon-Cbh3apXY.js";import{C as V}from"./useColors-BNi1wxOe.js";import{M as d}from"./dates-DFP4a3ym.js";import{t as h,s as Z,a as z}from"./startOfWeek-uXTpkxA4.js";import{s as x}from"./startOfDay-C4pDH4rb.js";import{d as G}from"./timeRangeTools-CzOkUka-.js";import{F as K}from"./FSCard-Ddd0yIaT.js";import"./preload-helper-Dp1pzeXC.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSRouterLink-BG_A7DIL.js";import"./FSText-D0dKs_t9.js";import"./useSlots-CjW_5Cz9.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";function F(e,t){const a=x(e),o=x(t);return+a==+o}function Q(e){const t=h(e),a=t.getMonth();return t.setFullYear(t.getFullYear(),a+1,0),t.setHours(23,59,59,999),t}function X(e,t){const a=t==null?void 0:t.weekStartsOn,o=h(e),i=o.getDay(),c=(i<a?-7:0)+6-(i-a);return o.setDate(o.getDate()+c),o.setHours(23,59,59,999),o}function O(e,t){const a=h(e),o=h(t);return a.getTime()>o.getTime()}function P(e,t){const a=h(e),o=h(t);return+a<+o}function ee(e,t){const a=h(e),o=h(t);return a.getFullYear()===o.getFullYear()&&a.getMonth()===o.getMonth()}const te=T({name:"FSSimpleMonthSelector",components:{FSRow:p,FSSpan:w,FSColor:E,FSButtonNextIcon:U,FSButtonPreviousIcon:R},props:{color:{type:String,required:!1,default:V.Primary},month:{type:Number,required:!0},year:{type:Number,required:!0}},emits:["update:month","update:year","update"],setup(e,{emit:t}){const{$tr:a}=j();return{props:e,monthToString:s=>{switch(s){case d.January:return a("ui.common.january","January");case d.February:return a("ui.common.february","February");case d.March:return a("ui.common.march","March");case d.April:return a("ui.common.april","April");case d.May:return a("ui.common.may","May");case d.June:return a("ui.common.june","June");case d.July:return a("ui.common.july","July");case d.August:return a("ui.common.august","August");case d.September:return a("ui.common.september","September");case d.October:return a("ui.common.october","October");case d.November:return a("ui.common.november","November");case d.December:return a("ui.common.december","December")}},onNext:()=>{t("update:month",e.month===12?1:e.month+1),t("update:year",e.month===12?e.year+1:e.year),t("update",{month:e.month===12?1:e.month+1,year:e.month===12?e.year+1:e.year})},onPrevious:()=>{t("update:month",e.month===1?12:e.month-1),t("update:year",e.month===1?e.year-1:e.year),t("update",{month:e.month===1?12:e.month-1,year:e.month===1?e.year-1:e.year})}}}});function ae(e,t,a,o,i,c){const s=C("FSButtonPreviousIcon"),r=C("FSColor"),n=C("FSButtonNextIcon");return y(),S(p,{align:"center-center"},{default:l(()=>[u(s,{onClick:e.onPrevious},null,8,["onClick"]),u(p,null,{default:l(()=>[u(r,{border:!1,padding:"0px 30px",color:e.props.color,width:"100%",height:[40,36],style:{"min-width":"210px"}},{default:l(()=>[u(p,{width:"100%",height:"100%",align:"center-center"},{default:l(()=>[u(w,{font:"text-h3"},{default:l(()=>[v(M(e.monthToString(e.props.month)),1)]),_:1}),u(w,{font:"text-h3"},{default:l(()=>[v(M(e.props.year),1)]),_:1})]),_:1})]),_:1},8,["color"])]),_:1}),u(n,{onClick:e.onNext},null,8,["onClick"])]),_:1})}const ne=_(te,[["render",ae]]),oe=T({name:"FSSimpleCalendarHeader",components:{FSRow:p,FSButton:Y,FSSimpleMonthSelector:ne},props:{year:{type:Number,required:!0},month:{type:Number,required:!0}},emits:["update","update:month","update:year"],setup(e,{emit:t}){return{props:e,onToday:()=>{const o=new Date;t("update:year",o.getFullYear()),t("update:month",o.getMonth()+1),t("update",{year:o.getFullYear(),month:o.getMonth()+1})}}}});function re(e,t,a,o,i,c){const s=C("FSSimpleMonthSelector");return y(),S(p,null,{default:l(()=>[u(s,{width:"hug",year:e.props.year,month:e.props.month,"onUpdate:year":t[0]||(t[0]=r=>e.$emit("update:year",r)),"onUpdate:month":t[1]||(t[1]=r=>e.$emit("update:month",r)),onUpdate:t[2]||(t[2]=r=>e.$emit("update",r))},null,8,["year","month"]),u(Y,{label:e.$tr("ui.common.today","Today"),icon:"mdi-calendar-today",onClick:e.onToday},null,8,["label","onClick"])]),_:1})}const I=_(oe,[["render",re]]),se=T({name:"FSSimpleCalendar",components:{FSRow:p,FSCol:g},props:{year:{type:Number,required:!0},month:{type:Number,required:!0},showHeader:{type:Boolean,default:!0}},setup(e){const{getMachineOffset:t}=A(),a=f(()=>{const r=new Date(e.year,e.month-1,1),n=t(r.getTime());return r.setTime(r.getTime()+n),r}),o=f(()=>{const r=new Date(a.value),n=Z(r,{weekStartsOn:1}),m=t(n.getTime());return n.setTime(n.getTime()+m),n}),i=f(()=>{const r=new Date(a.value),n=Q(r),m=t(n.getTime());return n.setTime(n.getTime()+m),n}),c=f(()=>{const r=new Date(i.value),n=X(r,{weekStartsOn:1}),m=t(n.getTime());return n.setTime(n.getTime()+m),n}),s=f(()=>{const r=[];let n=new Date(o.value);const m=new Date;for(;n<=c.value;)r.push({date:new Date(n),isToday:F(n,m),isPast:P(n,m)&&!F(n,m),isFutur:O(n,m)&&!F(n,m),isPreviousMonth:P(n,a.value),isNextMonth:O(n,i.value),isCurrentMonth:ee(n,a.value)}),n=z(n,1);return r});return{props:e,dayLabel:G,days:s}}});function de(e,t,a,o,i,c){return y(),S(g,null,{default:l(()=>[e.props.showHeader?(y(),S(p,{key:0,wrap:!1},{default:l(()=>[(y(),k($,null,N(7,s=>u(g,{key:s,style:{minWidth:"calc((100% - 8px * 7) / 7)",maxWidth:"calc((100% - 8px * 7) / 7)"},align:"center-center"},{default:l(()=>[v(M(e.dayLabel(s-1)),1)]),_:2},1024)),64))]),_:1})):J("",!0),u(p,null,{default:l(()=>[(y(!0),k($,null,N(e.days,s=>(y(),S(g,{key:e.props.month+e.props.year+s.date.toISOString(),style:{minWidth:"calc((100% - 8px * 7) / 7)",maxWidth:"calc((100% - 8px * 7) / 7)"},align:"center-center",height:"hug"},{default:l(()=>[W(e.$slots,"day",L({ref_for:!0},s))]),_:2},1024))),128))]),_:3})]),_:3})}const le=_(se,[["render",de]]),He={title:"Shared/Components/Calendar",component:I,tags:["autodocs"]},D={args:{},render:e=>({components:{FSCol:g,FSSimpleCalendarHeader:I,FSSimpleCalendar:le,FSCard:K},props:Object.keys(e),setup(){const t=b([]),a=s=>t.value.some(r=>F(r,s)),o=s=>{a(s)?t.value=t.value.filter(r=>!F(r,s)):t.value=[...t.value,s]},i=b(new Date().getMonth()+1),c=b(new Date().getFullYear());return{month:i,year:c,isDisabled:a,toggleDate:o,disabledDates:t}},template:`
      <FSCol gap="20px">
        <FSSimpleCalendarHeader v-model:month="month" v-model:year="year" width="500px" />
        <FSSimpleCalendar v-model:month="month" v-model:year="year">
          <template #day="{ date, isToday, isPast, isFutur, isNextMonth, isPreviousMonth, isCurrentMonth }">
            <FSCard
              height="100px"
              width="100%"
              :disabled="isPast"
              padding="8px"
              :variant="!isCurrentMonth ? 'full' : 'standard'"
              :color="isDisabled(date) ? 'error' : 'light'"
              @click="toggleDate(date)"
            >
              <FSCard v-if="isToday" color="primary" padding="0 4px" variant="full">{{ date.getDate() }}</FSCard>
              <template v-else>{{ date.getDate() }}</template>
            </FSCard>
          </template>
        </FSSimpleCalendar>

        {{ disabledDates }}
      </FSCol>    
    `})},qe=["Default"];var B,H,q;D.parameters={...D.parameters,docs:{...(B=D.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
  },
  render: (args) => ({
    components: { FSCol, FSSimpleCalendarHeader, FSSimpleCalendar, FSCard },
    props: Object.keys(args),
    setup() {
      const disabledDates = ref<Date[]>([]);

      const isDisabled = (date: Date) => {
        return disabledDates.value.some((d) => isSameDay(d, date));
      }

      const toggleDate = (date: Date) => {
        if (isDisabled(date)) {
          disabledDates.value = disabledDates.value.filter((d) => !isSameDay(d, date));
        } else {
          disabledDates.value = [...disabledDates.value, date];
        }
      }

      const month = ref(new Date().getMonth() + 1);
      const year = ref(new Date().getFullYear());

      return { month, year, isDisabled, toggleDate, disabledDates };
    },
    template: \`
      <FSCol gap="20px">
        <FSSimpleCalendarHeader v-model:month="month" v-model:year="year" width="500px" />
        <FSSimpleCalendar v-model:month="month" v-model:year="year">
          <template #day="{ date, isToday, isPast, isFutur, isNextMonth, isPreviousMonth, isCurrentMonth }">
            <FSCard
              height="100px"
              width="100%"
              :disabled="isPast"
              padding="8px"
              :variant="!isCurrentMonth ? 'full' : 'standard'"
              :color="isDisabled(date) ? 'error' : 'light'"
              @click="toggleDate(date)"
            >
              <FSCard v-if="isToday" color="primary" padding="0 4px" variant="full">{{ date.getDate() }}</FSCard>
              <template v-else>{{ date.getDate() }}</template>
            </FSCard>
          </template>
        </FSSimpleCalendar>

        {{ disabledDates }}
      </FSCol>    
    \`
  })
}`,...(q=(H=D.parameters)==null?void 0:H.docs)==null?void 0:q.source}}};export{D as Default,qe as __namedExportsOrder,He as default};
