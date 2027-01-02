import{bW as N,bX as f,ap as w,X,aw as T,ax as h,az as s,aD as p,b as d,aE as g,aF as S,r as $,am as Z,c as D,bY as z,bZ as G,aB as M,F as _,aL as O,aC as K,aI as Q,m as ee,B as te}from"./iframe-DE0PSNpF.js";import{_ as y}from"./FSRow-4-fufKzE.js";import{_ as W}from"./FSButton-C8y4Fd45.js";import{_ as k}from"./FSSpan-Dc3tA2yx.js";import{F as A}from"./FSColor-C4Zz93R7.js";import{a as I,_ as J}from"./FSButtonNextIcon-RW3dzcGt.js";import{C as R}from"./useColors-Fl1lmcuN.js";import{M as c}from"./dates-DFP4a3ym.js";import{_ as P}from"./FSCard-DTGX-Qok.js";import{F as C}from"./FSCol-SFln5q6S.js";import{d as ne}from"./timeRangeTools-pxhud5m1.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSText-BHJjQfdE.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";function b(e,t){const n=N(e),r=N(t);return+n==+r}function ae(e){const t=f(e),n=t.getMonth();return t.setFullYear(t.getFullYear(),n+1,0),t.setHours(23,59,59,999),t}function oe(e,t){const n=t==null?void 0:t.weekStartsOn,r=f(e),i=r.getDay(),m=(i<n?-7:0)+6-(i-n);return r.setDate(r.getDate()+m),r.setHours(23,59,59,999),r}function E(e,t){const n=f(e),r=f(t);return n.getTime()>r.getTime()}function B(e,t){const n=f(e),r=f(t);return+n<+r}function re(e,t){const n=f(e),r=f(t);return n.getFullYear()===r.getFullYear()&&n.getMonth()===r.getMonth()}const se=w({name:"FSSimpleMonthSelector",components:{FSRow:y,FSSpan:k,FSColor:A,FSButtonNextIcon:J,FSButtonPreviousIcon:I},props:{color:{type:String,required:!1,default:R.Primary},month:{type:Number,required:!0},year:{type:Number,required:!0}},emits:["update:month","update:year","update"],setup(e,{emit:t}){const{$tr:n}=X();return{props:e,monthToString:a=>{switch(a){case c.January:return n("ui.common.january","January");case c.February:return n("ui.common.february","February");case c.March:return n("ui.common.march","March");case c.April:return n("ui.common.april","April");case c.May:return n("ui.common.may","May");case c.June:return n("ui.common.june","June");case c.July:return n("ui.common.july","July");case c.August:return n("ui.common.august","August");case c.September:return n("ui.common.september","September");case c.October:return n("ui.common.october","October");case c.November:return n("ui.common.november","November");case c.December:return n("ui.common.december","December")}},onNext:()=>{t("update:month",e.month===12?1:e.month+1),t("update:year",e.month===12?e.year+1:e.year),t("update",{month:e.month===12?1:e.month+1,year:e.month===12?e.year+1:e.year})},onPrevious:()=>{t("update:month",e.month===1?12:e.month-1),t("update:year",e.month===1?e.year-1:e.year),t("update",{month:e.month===1?12:e.month-1,year:e.month===1?e.year-1:e.year})}}}});function ue(e,t,n,r,i,m){return p(),h(y,{align:"center-center"},{default:s(()=>[d(I,{onClick:e.onPrevious},null,8,["onClick"]),d(y,null,{default:s(()=>[d(A,{border:!1,padding:"0px 30px",color:e.props.color,width:"100%",height:[40,36],style:{"min-width":"210px"}},{default:s(()=>[d(y,{width:"100%",height:"100%",align:"center-center"},{default:s(()=>[d(k,{font:"text-h3"},{default:s(()=>[g(S(e.monthToString(e.props.month)),1)]),_:1}),d(k,{font:"text-h3"},{default:s(()=>[g(S(e.props.year),1)]),_:1})]),_:1})]),_:1},8,["color"])]),_:1}),d(J,{onClick:e.onNext},null,8,["onClick"])]),_:1})}const j=T(se,[["render",ue]]),me=w({name:"FSSimpleCalendarHeader",components:{FSRow:y,FSButton:W,FSSimpleMonthSelector:j},props:{year:{type:Number,required:!0},month:{type:Number,required:!0}},emits:["update","update:month","update:year"],setup(e,{emit:t}){return{props:e,onToday:()=>{const r=new Date;t("update:year",r.getFullYear()),t("update:month",r.getMonth()+1),t("update",{year:r.getFullYear(),month:r.getMonth()+1})}}}});function de(e,t,n,r,i,m){return p(),h(y,null,{default:s(()=>[d(j,{width:"hug",year:e.props.year,month:e.props.month,"onUpdate:year":t[0]||(t[0]=a=>e.$emit("update:year",a)),"onUpdate:month":t[1]||(t[1]=a=>e.$emit("update:month",a)),onUpdate:t[2]||(t[2]=a=>e.$emit("update",a))},null,8,["year","month"]),d(W,{label:e.$tr("ui.common.today","Today"),icon:"mdi-calendar-today",onClick:e.onToday},null,8,["label","onClick"])]),_:1})}const V=T(me,[["render",de]]),le=w({name:"CalendarDefault",setup(){const e=$([]),t=m=>e.value.some(a=>b(a,m)),n=m=>{t(m)?e.value=e.value.filter(a=>!b(a,m)):e.value=[...e.value,m]},r=$(new Date().getMonth()+1),i=$(new Date().getFullYear());return{ColorEnum:R,disabledDates:e,isDisabled:t,month:r,toggleDate:n,year:i}}}),ie=w({name:"FSSimpleCalendar",components:{FSRow:y,FSCol:C},props:{year:{type:Number,required:!0},month:{type:Number,required:!0},showHeader:{type:Boolean,default:!0}},setup(e){const{getMachineOffset:t}=Z(),n=D(()=>{const u=new Date(e.year,e.month-1,1),o=t(u.getTime());return u.setTime(u.getTime()+o),u}),r=D(()=>{const u=new Date(n.value),o=z(u,{weekStartsOn:1}),l=t(o.getTime());return o.setTime(o.getTime()+l),o}),i=D(()=>{const u=new Date(n.value),o=ae(u),l=t(o.getTime());return o.setTime(o.getTime()+l),o}),m=D(()=>{const u=new Date(i.value),o=oe(u,{weekStartsOn:1}),l=t(o.getTime());return o.setTime(o.getTime()+l),o}),a=D(()=>{const u=[];let o=new Date(r.value);const l=new Date;for(;o<=m.value;)u.push({date:new Date(o),isToday:b(o,l),isPast:B(o,l)&&!b(o,l),isFutur:E(o,l)&&!b(o,l),isPreviousMonth:B(o,n.value),isNextMonth:E(o,i.value),isCurrentMonth:re(o,n.value)}),o=G(o,1);return u});return{props:e,dayLabel:ne,days:a}}});function ce(e,t,n,r,i,m){return p(),h(C,null,{default:s(()=>[e.props.showHeader?(p(),h(y,{key:0,wrap:!1},{default:s(()=>[(p(),M(_,null,O(7,a=>d(C,{key:a,style:{minWidth:"calc((100% - 8px * 7) / 7)",maxWidth:"calc((100% - 8px * 7) / 7)"},align:"center-center"},{default:s(()=>[g(S(e.dayLabel(a-1)),1)]),_:2},1024)),64))]),_:1})):K("",!0),d(y,null,{default:s(()=>[(p(!0),M(_,null,O(e.days,a=>(p(),h(C,{key:e.props.month+e.props.year+a.date.toISOString(),style:{minWidth:"calc((100% - 8px * 7) / 7)",maxWidth:"calc((100% - 8px * 7) / 7)"},align:"center-center",height:"hug"},{default:s(()=>[Q(e.$slots,"day",ee({ref_for:!0},a))]),_:2},1024))),128))]),_:3})]),_:3})}const pe=T(ie,[["render",ce]]);function ye(e,t,n,r,i,m){return p(),h(C,{gap:"20px"},{default:s(()=>[d(V,{month:e.month,"onUpdate:month":t[0]||(t[0]=a=>e.month=a),year:e.year,"onUpdate:year":t[1]||(t[1]=a=>e.year=a),width:"500px"},null,8,["month","year"]),d(pe,{month:e.month,"onUpdate:month":t[2]||(t[2]=a=>e.month=a),year:e.year,"onUpdate:year":t[3]||(t[3]=a=>e.year=a)},{day:s(({date:a,isToday:u,isPast:o,isCurrentMonth:l})=>[d(P,{height:"100px",width:"100%",disabled:o,padding:"8px",variant:l?"standard":"full",color:e.isDisabled(a)?e.ColorEnum.Error:e.ColorEnum.Light,onClick:ge=>e.toggleDate(a)},{default:s(()=>[u?(p(),h(P,{key:0,color:e.ColorEnum.Primary,padding:"0 4px",variant:"full"},{default:s(()=>[g(S(a.getDate()),1)]),_:2},1032,["color"])):(p(),M(_,{key:1},[g(S(a.getDate()),1)],64))]),_:2},1032,["disabled","variant","color","onClick"])]),_:1},8,["month","year"]),g(" "+S(e.disabledDates),1)]),_:1})}const fe=T(le,[["render",ye]]),he=`<template>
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
        #day="{ date, isToday, isPast, isCurrentMonth }"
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
`,Ie={title:"Shared/Components/Calendar",component:V,args:{month:12,year:2026},tags:["autodocs"]},F={args:{width:"500px"}},v={render:()=>te(fe),parameters:{controls:{disable:!0},docs:{source:{code:he}}}},Je=["Playground","Default"];var Y,L,q;F.parameters={...F.parameters,docs:{...(Y=F.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    width: "500px"
  }
}`,...(q=(L=F.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var x,H,U;v.parameters={...v.parameters,docs:{...(x=v.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => h(CalendarDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: CalendarDefaultSource } } }
}`,...(U=(H=v.parameters)==null?void 0:H.docs)==null?void 0:U.source}}};export{v as Default,F as Playground,Je as __namedExportsOrder,Ie as default};
