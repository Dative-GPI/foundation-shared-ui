import{aa as w,a4 as z,ag as M,ah as y,aj as s,an as p,b as d,ao as g,ap as S,r as T,a6 as G,c as D,al as $,F as k,av as _,am as K,as as Q,m as X,A as ee}from"./iframe-B-aTjdgU.js";import{F as f}from"./FSRow-CA_gLnG8.js";import{F as U}from"./FSButton-CnMC0QuD.js";import{_ as N}from"./FSSpan-C0hD_rtU.js";import{F as J}from"./FSColor-DFSmAlPn.js";import{a as W,_ as I}from"./FSButtonNextIcon-DwBXZQ2f.js";import{C as j}from"./useColors-CjhsT2PJ.js";import{M as c}from"./dates-DFP4a3ym.js";import{s as O}from"./startOfDay-C4pDH4rb.js";import{F as P}from"./FSCard-BZg6SCzt.js";import{F as C}from"./FSCol-CbFaK-Y1.js";import{t as h,s as te,a as ne}from"./startOfWeek-uXTpkxA4.js";import{d as ae}from"./timeRangeTools-C1rGIZcz.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";function b(e,t){const n=O(e),r=O(t);return+n==+r}function oe(e){const t=h(e),n=t.getMonth();return t.setFullYear(t.getFullYear(),n+1,0),t.setHours(23,59,59,999),t}function re(e,t){const n=t==null?void 0:t.weekStartsOn,r=h(e),l=r.getDay(),m=(l<n?-7:0)+6-(l-n);return r.setDate(r.getDate()+m),r.setHours(23,59,59,999),r}function E(e,t){const n=h(e),r=h(t);return n.getTime()>r.getTime()}function B(e,t){const n=h(e),r=h(t);return+n<+r}function se(e,t){const n=h(e),r=h(t);return n.getFullYear()===r.getFullYear()&&n.getMonth()===r.getMonth()}const ue=w({name:"FSSimpleMonthSelector",components:{FSRow:f,FSSpan:N,FSColor:J,FSButtonNextIcon:I,FSButtonPreviousIcon:W},props:{color:{type:String,required:!1,default:j.Primary},month:{type:Number,required:!0},year:{type:Number,required:!0}},emits:["update:month","update:year","update"],setup(e,{emit:t}){const{$tr:n}=z();return{props:e,monthToString:a=>{switch(a){case c.January:return n("ui.common.january","January");case c.February:return n("ui.common.february","February");case c.March:return n("ui.common.march","March");case c.April:return n("ui.common.april","April");case c.May:return n("ui.common.may","May");case c.June:return n("ui.common.june","June");case c.July:return n("ui.common.july","July");case c.August:return n("ui.common.august","August");case c.September:return n("ui.common.september","September");case c.October:return n("ui.common.october","October");case c.November:return n("ui.common.november","November");case c.December:return n("ui.common.december","December")}},onNext:()=>{t("update:month",e.month===12?1:e.month+1),t("update:year",e.month===12?e.year+1:e.year),t("update",{month:e.month===12?1:e.month+1,year:e.month===12?e.year+1:e.year})},onPrevious:()=>{t("update:month",e.month===1?12:e.month-1),t("update:year",e.month===1?e.year-1:e.year),t("update",{month:e.month===1?12:e.month-1,year:e.month===1?e.year-1:e.year})}}}});function me(e,t,n,r,l,m){return p(),y(f,{align:"center-center"},{default:s(()=>[d(W,{onClick:e.onPrevious},null,8,["onClick"]),d(f,null,{default:s(()=>[d(J,{border:!1,padding:"0px 30px",color:e.props.color,width:"100%",height:[40,36],style:{"min-width":"210px"}},{default:s(()=>[d(f,{width:"100%",height:"100%",align:"center-center"},{default:s(()=>[d(N,{font:"text-h3"},{default:s(()=>[g(S(e.monthToString(e.props.month)),1)]),_:1}),d(N,{font:"text-h3"},{default:s(()=>[g(S(e.props.year),1)]),_:1})]),_:1})]),_:1},8,["color"])]),_:1}),d(I,{onClick:e.onNext},null,8,["onClick"])]),_:1})}const R=M(ue,[["render",me]]),de=w({name:"FSSimpleCalendarHeader",components:{FSRow:f,FSButton:U,FSSimpleMonthSelector:R},props:{year:{type:Number,required:!0},month:{type:Number,required:!0}},emits:["update","update:month","update:year"],setup(e,{emit:t}){return{props:e,onToday:()=>{const r=new Date;t("update:year",r.getFullYear()),t("update:month",r.getMonth()+1),t("update",{year:r.getFullYear(),month:r.getMonth()+1})}}}});function le(e,t,n,r,l,m){return p(),y(f,null,{default:s(()=>[d(R,{width:"hug",year:e.props.year,month:e.props.month,"onUpdate:year":t[0]||(t[0]=a=>e.$emit("update:year",a)),"onUpdate:month":t[1]||(t[1]=a=>e.$emit("update:month",a)),onUpdate:t[2]||(t[2]=a=>e.$emit("update",a))},null,8,["year","month"]),d(U,{label:e.$tr("ui.common.today","Today"),icon:"mdi-calendar-today",onClick:e.onToday},null,8,["label","onClick"])]),_:1})}const V=M(de,[["render",le]]),ie=w({name:"CalendarDefault",setup(){const e=T([]),t=m=>e.value.some(a=>b(a,m)),n=m=>{t(m)?e.value=e.value.filter(a=>!b(a,m)):e.value=[...e.value,m]},r=T(new Date().getMonth()+1),l=T(new Date().getFullYear());return{ColorEnum:j,disabledDates:e,isDisabled:t,month:r,toggleDate:n,year:l}}}),ce=w({name:"FSSimpleCalendar",components:{FSRow:f,FSCol:C},props:{year:{type:Number,required:!0},month:{type:Number,required:!0},showHeader:{type:Boolean,default:!0}},setup(e){const{getMachineOffset:t}=G(),n=D(()=>{const u=new Date(e.year,e.month-1,1),o=t(u.getTime());return u.setTime(u.getTime()+o),u}),r=D(()=>{const u=new Date(n.value),o=te(u,{weekStartsOn:1}),i=t(o.getTime());return o.setTime(o.getTime()+i),o}),l=D(()=>{const u=new Date(n.value),o=oe(u),i=t(o.getTime());return o.setTime(o.getTime()+i),o}),m=D(()=>{const u=new Date(l.value),o=re(u,{weekStartsOn:1}),i=t(o.getTime());return o.setTime(o.getTime()+i),o}),a=D(()=>{const u=[];let o=new Date(r.value);const i=new Date;for(;o<=m.value;)u.push({date:new Date(o),isToday:b(o,i),isPast:B(o,i)&&!b(o,i),isFutur:E(o,i)&&!b(o,i),isPreviousMonth:B(o,n.value),isNextMonth:E(o,l.value),isCurrentMonth:se(o,n.value)}),o=ne(o,1);return u});return{props:e,dayLabel:ae,days:a}}});function pe(e,t,n,r,l,m){return p(),y(C,null,{default:s(()=>[e.props.showHeader?(p(),y(f,{key:0,wrap:!1},{default:s(()=>[(p(),$(k,null,_(7,a=>d(C,{key:a,style:{minWidth:"calc((100% - 8px * 7) / 7)",maxWidth:"calc((100% - 8px * 7) / 7)"},align:"center-center"},{default:s(()=>[g(S(e.dayLabel(a-1)),1)]),_:2},1024)),64))]),_:1})):K("",!0),d(f,null,{default:s(()=>[(p(!0),$(k,null,_(e.days,a=>(p(),y(C,{key:e.props.month+e.props.year+a.date.toISOString(),style:{minWidth:"calc((100% - 8px * 7) / 7)",maxWidth:"calc((100% - 8px * 7) / 7)"},align:"center-center",height:"hug"},{default:s(()=>[Q(e.$slots,"day",X({ref_for:!0},a))]),_:2},1024))),128))]),_:3})]),_:3})}const fe=M(ce,[["render",pe]]);function he(e,t,n,r,l,m){return p(),y(C,{gap:"20px"},{default:s(()=>[d(V,{month:e.month,"onUpdate:month":t[0]||(t[0]=a=>e.month=a),year:e.year,"onUpdate:year":t[1]||(t[1]=a=>e.year=a),width:"500px"},null,8,["month","year"]),d(fe,{month:e.month,"onUpdate:month":t[2]||(t[2]=a=>e.month=a),year:e.year,"onUpdate:year":t[3]||(t[3]=a=>e.year=a)},{day:s(({date:a,isToday:u,isPast:o,isFutur:i,isNextMonth:Se,isPreviousMonth:De,isCurrentMonth:Z})=>[d(P,{height:"100px",width:"100%",disabled:o,padding:"8px",variant:Z?"standard":"full",color:e.isDisabled(a)?e.ColorEnum.Error:e.ColorEnum.Light,onClick:Ce=>e.toggleDate(a)},{default:s(()=>[u?(p(),y(P,{key:0,color:e.ColorEnum.Primary,padding:"0 4px",variant:"full"},{default:s(()=>[g(S(a.getDate()),1)]),_:2},1032,["color"])):(p(),$(k,{key:1},[g(S(a.getDate()),1)],64))]),_:2},1032,["disabled","variant","color","onClick"])]),_:1},8,["month","year"]),g(" "+S(e.disabledDates),1)]),_:1})}const ye=M(ie,[["render",he]]),ge=`<template>
  <FSCol
    gap="20px"
  >
    <FSSimpleCalendarHeader
      v-model:month="month"
      v-model:year="year"
      width="500px"
    />
    <FSSimpleCalendar
      v-model:month="month"
      v-model:year="year"
    >
      <template
        #day="{ date, isToday, isPast, isFutur, isNextMonth, isPreviousMonth, isCurrentMonth }"
      >
        <FSCard
          height="100px"
          width="100%"
          :disabled="isPast"
          padding="8px"
          :variant="!isCurrentMonth ? 'full' : 'standard'"
          :color="isDisabled(date) ? ColorEnum.Error : ColorEnum.Light"
          @click="toggleDate(date)"
        >
          <FSCard
            v-if="isToday"
            :color="ColorEnum.Primary"
            padding="0 4px"
            variant="full"
          >
            {{ date.getDate() }}
          </FSCard>
          <template
            v-else
          >
            {{ date.getDate() }}
          </template>
        </FSCard>
      </template>
    </FSSimpleCalendar>
    {{ disabledDates }}
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { isSameDay } from "date-fns";

export default defineComponent({
  name: "CalendarDefault",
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

    return {
      ColorEnum,
      disabledDates,
      isDisabled,
      month,
      toggleDate,
      year
    };
  }
});
<\/script>
`,Ve={title:"Shared/Components/Calendar",component:V,tags:["autodocs"]},F={args:{width:"500px",month:12,year:2026}},v={render:()=>ee(ye),parameters:{controls:{disable:!0},docs:{source:{code:ge}}}},Ze=["Playground","Default"];var x,Y,q;F.parameters={...F.parameters,docs:{...(x=F.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    width: "500px",
    month: 12,
    year: 2026
  }
}`,...(q=(Y=F.parameters)==null?void 0:Y.docs)==null?void 0:q.source}}};var A,H,L;v.parameters={...v.parameters,docs:{...(A=v.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => h(CalendarDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: CalendarDefaultSource } } }
}`,...(L=(H=v.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};export{v as Default,F as Playground,Ze as __namedExportsOrder,Ve as default};
