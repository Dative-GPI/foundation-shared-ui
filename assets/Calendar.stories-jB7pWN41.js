import{aa as w,a4 as I,ag as T,ah as S,aj as l,an as y,b as u,ao as b,ap as v,a6 as L,c as f,al as _,F as k,av as $,am as E,as as R,m as U,r as C}from"./iframe-D8phHAxG.js";import{F as g}from"./FSCol-BbYZQNrG.js";import{F as p}from"./FSRow-DNEYkt72.js";import{F as Y}from"./FSButton-DWPN6ylZ.js";import{_ as M}from"./FSSpan-5deBeXaD.js";import{F as q}from"./FSColor-DzmZQXTj.js";import{a as j,_ as A}from"./FSButtonNextIcon-ChvM0kXs.js";import{C as V}from"./useColors-DVdtQ7FF.js";import{M as d}from"./dates-DFP4a3ym.js";import{t as h,s as Z,a as z}from"./startOfWeek-uXTpkxA4.js";import{s as N}from"./startOfDay-C4pDH4rb.js";import{d as G}from"./timeRangeTools-CrrI3JyN.js";import{F as K}from"./FSCard-D6zrEzCn.js";import"./preload-helper-Dp1pzeXC.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./useSlots-BbVg3zx4.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";function F(e,t){const a=N(e),r=N(t);return+a==+r}function Q(e){const t=h(e),a=t.getMonth();return t.setFullYear(t.getFullYear(),a+1,0),t.setHours(23,59,59,999),t}function X(e,t){const a=t==null?void 0:t.weekStartsOn,r=h(e),i=r.getDay(),c=(i<a?-7:0)+6-(i-a);return r.setDate(r.getDate()+c),r.setHours(23,59,59,999),r}function O(e,t){const a=h(e),r=h(t);return a.getTime()>r.getTime()}function x(e,t){const a=h(e),r=h(t);return+a<+r}function ee(e,t){const a=h(e),r=h(t);return a.getFullYear()===r.getFullYear()&&a.getMonth()===r.getMonth()}const te=w({name:"FSSimpleMonthSelector",components:{FSRow:p,FSSpan:M,FSColor:q,FSButtonNextIcon:A,FSButtonPreviousIcon:j},props:{color:{type:String,required:!1,default:V.Primary},month:{type:Number,required:!0},year:{type:Number,required:!0}},emits:["update:month","update:year","update"],setup(e,{emit:t}){const{$tr:a}=I();return{props:e,monthToString:o=>{switch(o){case d.January:return a("ui.common.january","January");case d.February:return a("ui.common.february","February");case d.March:return a("ui.common.march","March");case d.April:return a("ui.common.april","April");case d.May:return a("ui.common.may","May");case d.June:return a("ui.common.june","June");case d.July:return a("ui.common.july","July");case d.August:return a("ui.common.august","August");case d.September:return a("ui.common.september","September");case d.October:return a("ui.common.october","October");case d.November:return a("ui.common.november","November");case d.December:return a("ui.common.december","December")}},onNext:()=>{t("update:month",e.month===12?1:e.month+1),t("update:year",e.month===12?e.year+1:e.year),t("update",{month:e.month===12?1:e.month+1,year:e.month===12?e.year+1:e.year})},onPrevious:()=>{t("update:month",e.month===1?12:e.month-1),t("update:year",e.month===1?e.year-1:e.year),t("update",{month:e.month===1?12:e.month-1,year:e.month===1?e.year-1:e.year})}}}});function ae(e,t,a,r,i,c){return y(),S(p,{align:"center-center"},{default:l(()=>[u(j,{onClick:e.onPrevious},null,8,["onClick"]),u(p,null,{default:l(()=>[u(q,{border:!1,padding:"0px 30px",color:e.props.color,width:"100%",height:[40,36],style:{"min-width":"210px"}},{default:l(()=>[u(p,{width:"100%",height:"100%",align:"center-center"},{default:l(()=>[u(M,{font:"text-h3"},{default:l(()=>[b(v(e.monthToString(e.props.month)),1)]),_:1}),u(M,{font:"text-h3"},{default:l(()=>[b(v(e.props.year),1)]),_:1})]),_:1})]),_:1},8,["color"])]),_:1}),u(A,{onClick:e.onNext},null,8,["onClick"])]),_:1})}const J=T(te,[["render",ae]]),ne=w({name:"FSSimpleCalendarHeader",components:{FSRow:p,FSButton:Y,FSSimpleMonthSelector:J},props:{year:{type:Number,required:!0},month:{type:Number,required:!0}},emits:["update","update:month","update:year"],setup(e,{emit:t}){return{props:e,onToday:()=>{const r=new Date;t("update:year",r.getFullYear()),t("update:month",r.getMonth()+1),t("update",{year:r.getFullYear(),month:r.getMonth()+1})}}}});function re(e,t,a,r,i,c){return y(),S(p,null,{default:l(()=>[u(J,{width:"hug",year:e.props.year,month:e.props.month,"onUpdate:year":t[0]||(t[0]=o=>e.$emit("update:year",o)),"onUpdate:month":t[1]||(t[1]=o=>e.$emit("update:month",o)),onUpdate:t[2]||(t[2]=o=>e.$emit("update",o))},null,8,["year","month"]),u(Y,{label:e.$tr("ui.common.today","Today"),icon:"mdi-calendar-today",onClick:e.onToday},null,8,["label","onClick"])]),_:1})}const W=T(ne,[["render",re]]),oe=w({name:"FSSimpleCalendar",components:{FSRow:p,FSCol:g},props:{year:{type:Number,required:!0},month:{type:Number,required:!0},showHeader:{type:Boolean,default:!0}},setup(e){const{getMachineOffset:t}=L(),a=f(()=>{const s=new Date(e.year,e.month-1,1),n=t(s.getTime());return s.setTime(s.getTime()+n),s}),r=f(()=>{const s=new Date(a.value),n=Z(s,{weekStartsOn:1}),m=t(n.getTime());return n.setTime(n.getTime()+m),n}),i=f(()=>{const s=new Date(a.value),n=Q(s),m=t(n.getTime());return n.setTime(n.getTime()+m),n}),c=f(()=>{const s=new Date(i.value),n=X(s,{weekStartsOn:1}),m=t(n.getTime());return n.setTime(n.getTime()+m),n}),o=f(()=>{const s=[];let n=new Date(r.value);const m=new Date;for(;n<=c.value;)s.push({date:new Date(n),isToday:F(n,m),isPast:x(n,m)&&!F(n,m),isFutur:O(n,m)&&!F(n,m),isPreviousMonth:x(n,a.value),isNextMonth:O(n,i.value),isCurrentMonth:ee(n,a.value)}),n=z(n,1);return s});return{props:e,dayLabel:G,days:o}}});function se(e,t,a,r,i,c){return y(),S(g,null,{default:l(()=>[e.props.showHeader?(y(),S(p,{key:0,wrap:!1},{default:l(()=>[(y(),_(k,null,$(7,o=>u(g,{key:o,style:{minWidth:"calc((100% - 8px * 7) / 7)",maxWidth:"calc((100% - 8px * 7) / 7)"},align:"center-center"},{default:l(()=>[b(v(e.dayLabel(o-1)),1)]),_:2},1024)),64))]),_:1})):E("",!0),u(p,null,{default:l(()=>[(y(!0),_(k,null,$(e.days,o=>(y(),S(g,{key:e.props.month+e.props.year+o.date.toISOString(),style:{minWidth:"calc((100% - 8px * 7) / 7)",maxWidth:"calc((100% - 8px * 7) / 7)"},align:"center-center",height:"hug"},{default:l(()=>[R(e.$slots,"day",U({ref_for:!0},o))]),_:2},1024))),128))]),_:3})]),_:3})}const de=T(oe,[["render",se]]),Be={title:"Shared/Components/Calendar",component:W,tags:["autodocs"]},D={args:{},render:e=>({components:{FSCol:g,FSSimpleCalendarHeader:W,FSSimpleCalendar:de,FSCard:K},props:Object.keys(e),setup(){const t=C([]),a=o=>t.value.some(s=>F(s,o)),r=o=>{a(o)?t.value=t.value.filter(s=>!F(s,o)):t.value=[...t.value,o]},i=C(new Date().getMonth()+1),c=C(new Date().getFullYear());return{month:i,year:c,isDisabled:a,toggleDate:r,disabledDates:t}},template:`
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
    `})},He=["Default"];var P,B,H;D.parameters={...D.parameters,docs:{...(P=D.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(H=(B=D.parameters)==null?void 0:B.docs)==null?void 0:H.source}}};export{D as Default,He as __namedExportsOrder,Be as default};
