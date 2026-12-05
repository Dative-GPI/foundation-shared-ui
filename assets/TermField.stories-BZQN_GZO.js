import{ag as Z,a6 as A,r as f,c as s,ah as w,ao as U,ai as V,ak as o,b as t,ap as p,aq as n,A as $}from"./iframe-CTGJ999y.js";import{a as y}from"./properties-Bh9z9y1n.js";import{F as u}from"./FSTermField-BdJSbiDR.js";import{u as R}from"./useDateExpression-DWt7PqGI.js";import{u as z}from"./useDateFormat-BI5kR4Zi.js";import{F as i}from"./FSCol-CyzNIZtc.js";import{_ as L}from"./FSDivider-BTo-OxiR.js";import{_ as T}from"./FSRow-CLxBRoty.js";import{_ as m}from"./FSText-DyHD-Cuu.js";import{_ as k}from"./FSAutocompleteTimeZone-CRxnVUih.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-Cy9BkzD9.js";import"./FSDialogMenu-CsDV6v7V.js";import"./FSCard-hSklYW75.js";import"./FSRouterLink-BCp2XJD5.js";import"./useColors-DMbWQhWE.js";import"./css-IlWIxs4w.js";import"./useBreakpoints-D8HUYyiC.js";import"./VProgressCircular-CNqPFnao.js";import"./color-CrtKpKh_.js";import"./intersectionObserver-CRRJyIGA.js";import"./size-EMVy5Yhj.js";import"./VDialog-jcMHEpwC.js";import"./VOverlay-CfVoqppg.js";import"./easing-DY7PVvcf.js";import"./anchor-DfzNPNkh.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./transition-tS_9Udhu.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DKwObtlr.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./FSButton-D-Lpw9Qj.js";import"./FSSpan-DjgYHPTN.js";import"./useSlots-Ddz-sUtT.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Co-hwGYY.js";import"./index-BI76OI2z.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./VInput-OrlgBXV-.js";import"./density-DuAIjBIs.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSTextField-seKhnypE.js";import"./useRules-CErDn-1w.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./VLabel-mndI3ltD.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./rounded-D3Z7T7lV.js";import"./index-C1DMMsgz.js";import"./FSCheckbox-C_wQJrZ5.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./index-B-ZQox0K.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./FSRadio-BY_rwNXz.js";import"./VSelect-QwCruI6O.js";import"./VList-D8MowK1t.js";import"./border-CrIG6yb7.js";import"./variant-DVY32myd.js";import"./VImg-BhO_DhkL.js";import"./VMenu-DNPCrgL-.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-zHdhV0hV.js";import"./FSDialogSubmit-BocSl-88.js";import"./FSDialog-DbvnPVLM.js";import"./FSCalendarTwin-7MD0Ih15.js";import"./VLocaleProvider-CuxQpCNU.js";import"./VBtn-BfXk30cC.js";import"./position-Bb-wFA7S.js";import"./FSClock-7LDR2cPJ.js";import"./FSSlider-CRET31HA.js";import"./VSlider-DQ1q0pVr.js";import"./VSliderTrack-C89g-OYW.js";import"./FSNumberField-BUy21iI5.js";import"./props-CkbQL5BV.js";import"./FSForm-CNMCdMcU.js";import"./rules-C9HHJbyX.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BrMuWCC_.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-qMRBIEg8.js";import"./FSSearchField-CYopNG-l.js";import"./filter-Djvxy2sR.js";import"./FSChip-CLzilrP2.js";import"./composableFactory-BKJ4MQ5N.js";import"./base-CmdGny12.js";import"./useAutocomplete-DtrGSg-V.js";const B=Z({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:r}=A(),{convert:c}=R(),{epochToLongTimeFormat:D}=z(),F=f("now - 1d"),v=f("now"),a=s(()=>c(F.value)),S=s(()=>c(v.value)),C=s(()=>D(a.value));return{convertedEndDate:s(()=>D(S.value)),convertedEndEpoch:S,convertedStartDate:C,convertedStartEpoch:a,endDate:v,startDate:F,timeZone:r,setAppTimeZone:e}}});function N(e,r,c,D,F,v){return U(),V(i,{gap:"20px"},{default:o(()=>[t(u,{startDate:e.startDate,"onUpdate:startDate":r[0]||(r[0]=a=>e.startDate=a),endDate:e.endDate,"onUpdate:endDate":r[1]||(r[1]=a=>e.endDate=a)},null,8,["startDate","endDate"]),t(L),t(i,{gap:"24px"},{default:o(()=>[t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),t(k,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.startDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedStartDate)+" ("+n(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.endDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedEndDate)+" ("+n(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const q=w(B,[["render",N]]),I=`<template>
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
`,Lt={title:"Shared/Components/Input fields/TermField",component:u,args:{startDate:"now - 1d",endDate:"now"},tags:["autodocs"],argTypes:{...y(u),variant:{control:{type:"select"},options:["default","before-after"]}}},d={args:{variant:"default"},render:e=>({components:{FSTermField:u},setup(){return{args:e}},template:`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    `})},l={render:()=>$(q),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},kt=["Default","UseDateExpression"];var E,x,g;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(b=(_=l.parameters)==null?void 0:_.docs)==null?void 0:b.source}}};export{d as Default,l as UseDateExpression,kt as __namedExportsOrder,Lt as default};
