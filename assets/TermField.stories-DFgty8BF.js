import{ac as Z,a6 as A,r as f,c as s,ah as w,ao as U,ai as V,ak as o,b as t,ap as p,aq as n,A as $}from"./iframe-ExwPJFd7.js";import{a as y}from"./properties-Qw-O9fbT.js";import{F as c}from"./FSTermField-NQBYR96L.js";import{u as R}from"./useDateExpression-tMDzL_x-.js";import{u as z}from"./useDateFormat-D4EsCDs-.js";import{F as i}from"./FSCol-OvhJ4lbn.js";import{_ as L}from"./FSDivider-DjtfVboC.js";import{_ as T}from"./FSRow-BDUIMMGj.js";import{_ as m}from"./FSText-XDVhCmI3.js";import{_ as k}from"./FSAutocompleteTimeZone-B_O74bV7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-DZvqv2JA.js";import"./FSDialogMenu-CnwfhcFI.js";import"./FSCard-Bl0ku44n.js";import"./FSRouterLink-BeiiLHHl.js";import"./useColors-Chewymdx.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./VProgressCircular-B7p8wHzs.js";import"./color-BTrFAm3n.js";import"./intersectionObserver-CkC2d8G6.js";import"./size-Cb5ANOj1.js";import"./VDialog-DIhpYXl_.js";import"./VOverlay--zt9pzRu.js";import"./easing-DY7PVvcf.js";import"./anchor-BoHI9Jfw.js";import"./lazy-D17r2uDX.js";import"./router-DJoTXiF7.js";import"./scopeId-w18mlMsq.js";import"./transition-1lzuOnyA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DrmTGRWT.js";import"./VDefaultsProvider-FPpERqd3.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./FSButton-CrfX37jn.js";import"./FSSpan-DbrC5Ip0.js";import"./useSlots-fL82tTrx.js";import"./FSIcon-DO5Y-l8O.js";import"./VIcon-CxQ2aFm1.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BY65HxHy.js";import"./index-2AM6l_Cl.js";import"./group-CFhWssG4.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./VInput-BlUYXqLm.js";import"./density-U1A_NptW.js";import"./FSBaseField-CVvc-bdr.js";import"./FSTextField-YHYXlvvx.js";import"./useRules-C2TFlXxS.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./VLabel-WTQkzZ0o.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./rounded-DnMIT-T1.js";import"./index-BbazAI_w.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./FSRadio-DN_vwAWj.js";import"./VSelect-CDCnz6jz.js";import"./VList-aC76crJG.js";import"./border-D3tAwtOc.js";import"./variant-DqoLRABs.js";import"./VImg-BIfO0Exd.js";import"./VMenu-DpG4wFM-.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Sq_Od88S.js";import"./FSDialogSubmit-ZCNgVJjP.js";import"./FSDialog-BJRpr8az.js";import"./FSCalendarTwin-CitzHMx1.js";import"./VLocaleProvider-_LZmbZPJ.js";import"./VBtn-CGFAd0SI.js";import"./position-DYGBLLUi.js";import"./FSClock-DvLkZJhU.js";import"./FSSlider-BVcQ6dF_.js";import"./VSlider-CF8iIYbo.js";import"./VSliderTrack-BbyJjCz5.js";import"./FSNumberField-UKTROSa1.js";import"./FSForm-Dpwya1p2.js";import"./rules-BlgYJ94M.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DF7WFymb.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-C1XS07ld.js";import"./FSSearchField-CC6iJC7p.js";import"./filter-GkEHI6CL.js";import"./FSChip-CV9gpu6U.js";import"./composableFactory-AS1QxYzf.js";import"./base-CmdGny12.js";import"./useAutocomplete-8rVv53mX.js";const B=Z({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:r}=A(),{convert:u}=R(),{epochToLongTimeFormat:D}=z(),F=f("now - 1d"),v=f("now"),a=s(()=>u(F.value)),S=s(()=>u(v.value)),C=s(()=>D(a.value));return{convertedEndDate:s(()=>D(S.value)),convertedEndEpoch:S,convertedStartDate:C,convertedStartEpoch:a,endDate:v,startDate:F,timeZone:r,setAppTimeZone:e}}});function N(e,r,u,D,F,v){return U(),V(i,{gap:"20px"},{default:o(()=>[t(c,{startDate:e.startDate,"onUpdate:startDate":r[0]||(r[0]=a=>e.startDate=a),endDate:e.endDate,"onUpdate:endDate":r[1]||(r[1]=a=>e.endDate=a)},null,8,["startDate","endDate"]),t(L),t(i,{gap:"24px"},{default:o(()=>[t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),t(k,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.startDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedStartDate)+" ("+n(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.endDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedEndDate)+" ("+n(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const q=w(B,[["render",N]]),I=`<template>
  <FSCol
    gap="20px"
  >
    <FSTermField
      v-model:startDate="startDate"
      v-model:endDate="endDate"
    />
    <FSDivider />
    <FSCol
      gap="24px"
    >
      <FSCol>
        <FSText
          font="text-h3"
        >
          {{ $tr("ui.examples.app-time-zone", "App time zone") }}
        </FSText>
        <FSAutocompleteTimeZone
          :modelValue="timeZone"
          @update:modelValue="setAppTimeZone"
        />
      </FSCol>
      <FSCol>
        <FSText
          font="text-h3"
        >
          {{ $tr("ui.examples.evaluated-dates", "Start and end dates evaluated by useDateExpression") }}
        </FSText>
        <FSRow>
          <FSText
            font="text-button"
          >
            {{ startDate }}
          </FSText>
          <FSText>
            {{ convertedStartDate }} ({{ convertedStartEpoch }})
          </FSText>
        </FSRow>
        <FSRow>
          <FSText
            font="text-button"
          >
            {{ endDate }}
          </FSText>
          <FSText>
            {{ convertedEndDate }} ({{ convertedEndEpoch }})
          </FSText>
        </FSRow>
      </FSCol>
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import { useAppTimeZone, useDateExpression, useDateFormat } from "@dative-gpi/foundation-shared-services/composables";

export default defineComponent({
  name: "TermFieldUseDateExpression",
  setup() {
    const { setAppTimeZone, timeZone } = useAppTimeZone();
    const { convert } = useDateExpression();
    const { epochToLongTimeFormat } = useDateFormat();

    const startDate = ref("now - 1d");
    const endDate = ref("now");

    const convertedStartEpoch = computed((): number => convert(startDate.value));
    const convertedEndEpoch = computed((): number => convert(endDate.value));
    const convertedStartDate = computed((): string => epochToLongTimeFormat(convertedStartEpoch.value));
    const convertedEndDate = computed((): string => epochToLongTimeFormat(convertedEndEpoch.value));

    return {
      convertedEndDate,
      convertedEndEpoch,
      convertedStartDate,
      convertedStartEpoch,
      endDate,
      startDate,
      timeZone,
      setAppTimeZone
    };
  }
});
<\/script>
`,zt={title:"Shared/Components/Input fields/TermField",component:c,args:{startDate:"now - 1d",endDate:"now"},tags:["autodocs"],argTypes:{...y(c),variant:{control:{type:"select"},options:["default","before-after"]}}},d={args:{variant:"default"},render:e=>({components:{FSTermField:c},setup(){return{args:e}},template:`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    `})},l={render:()=>$(q),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},Lt=["Default","UseDateExpression"];var E,x,g;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    variant: 'default'
  },
  render: (args) => ({
    components: {
      FSTermField
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    \`
  }),
}`,...(g=(x=d.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var h,_,b;l.parameters={...l.parameters,docs:{...(h=l.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(TermFieldUseDateExpression),
  parameters: { controls: { disable: true }, docs: { source: { code: TermFieldUseDateExpressionSource } } }
}`,...(b=(_=l.parameters)==null?void 0:_.docs)==null?void 0:b.source}}};export{d as Default,l as UseDateExpression,Lt as __namedExportsOrder,zt as default};
