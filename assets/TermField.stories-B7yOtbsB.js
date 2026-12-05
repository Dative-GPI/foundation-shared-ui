import{aa as Z,a6 as w,r as S,c as s,af as A,am as U,ag as V,ai as o,b as t,an as p,ao as n,A as $}from"./iframe-m08o5kpZ.js";import{a as y}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTermField-LrWGiU0_.js";import{u as R}from"./useDateExpression-Cb_6NbhZ.js";import{u as z}from"./useDateFormat-AyCVSn7-.js";import{F as i}from"./FSCol-DAjYLgeg.js";import{_ as L}from"./FSDivider-Dbd6Y9bt.js";import{_ as T}from"./FSRow-B-YPupWd.js";import{_ as m}from"./FSText-CgOKhj6k.js";import{_ as k}from"./FSAutocompleteTimeZone-CU_mQNrT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-sol0eaKP.js";import"./FSDialogMenu-B9HeTslu.js";import"./FSCard-DX_IczFk.js";import"./FSRouterLink-B5YKTMa9.js";import"./useColors-VFE5FEy3.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./VProgressCircular-Dez56JIs.js";import"./color-0cJ2hAOZ.js";import"./intersectionObserver-DKEwcNCo.js";import"./size-BGGIitHm.js";import"./VDialog-8uW94rY1.js";import"./VOverlay-BUTXUBx9.js";import"./easing-DY7PVvcf.js";import"./anchor-DFSB0mSO.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./transition-CFNV2pCy.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-De5zUlqo.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./FSSlideGroup-DhViSbW5.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./FSButton-h8Qpb26F.js";import"./FSSpan-DvAfbAg3.js";import"./useSlots-BVLtknpd.js";import"./FSIcon--LO4mLZP.js";import"./VIcon-D6xuc32a.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BexqpcJi.js";import"./index-CUJJFIT2.js";import"./group-B6tj1D2u.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSToggleSet-Cp4GWxvJ.js";import"./FSWrapGroup-CvBK7AfS.js";import"./VInput-CW1Ju9Ae.js";import"./density-ZsICmP2G.js";import"./FSBaseField-DRIwrBIo.js";import"./FSTextField-D2Ee3iEd.js";import"./useRules-BY99r-tG.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./VLabel-CZmQ-LkE.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./rounded-Cm2f7gqg.js";import"./index-gl0j5S3a.js";import"./FSCheckbox-B-WfJmRB.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./index-CT1GKIer.js";import"./FSFadeOut-BH871G6E.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./FSRadio-B0yucCAZ.js";import"./VSelect-COVOmyCC.js";import"./VList-9d069jEf.js";import"./border-BUoDaK1f.js";import"./variant-Dd6_Hvhf.js";import"./VImg-CzW4H3h-.js";import"./VMenu-D-sXyAKW.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BhaVndgd.js";import"./FSDialogSubmit-CLUcjEUv.js";import"./FSDialog-VpWKl6C7.js";import"./FSCalendarTwin-CXsWan3w.js";import"./VLocaleProvider-D1YYNShV.js";import"./VBtn-Dv01Sm9K.js";import"./position-CqAqlwdF.js";import"./FSClock-w4wjxuqE.js";import"./FSSlider-Cud3CMVd.js";import"./VSlider-KUP5RAHy.js";import"./VSliderTrack-D2_XP7Lq.js";import"./FSNumberField-DVeMyn8V.js";import"./FSForm-7tWzP2_y.js";import"./rules-CzNRaCTE.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-Dga7M6Ko.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-RGjqgn4P.js";import"./FSSearchField-W9lwc_FS.js";import"./filter-B3U5fa-p.js";import"./FSChip-CNaj_ph8.js";import"./composableFactory-Cbe67x2X.js";import"./base-CmdGny12.js";import"./useAutocomplete-DtMowyZ7.js";const B=Z({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:r}=w(),{convert:c}=R(),{epochToLongTimeFormat:D}=z(),F=S("now - 1d"),f=S("now"),a=s(()=>c(F.value)),v=s(()=>c(f.value)),C=s(()=>D(a.value));return{convertedEndDate:s(()=>D(v.value)),convertedEndEpoch:v,convertedStartDate:C,convertedStartEpoch:a,endDate:f,startDate:F,timeZone:r,setAppTimeZone:e}}});function N(e,r,c,D,F,f){return U(),V(i,{gap:"20px"},{default:o(()=>[t(u,{startDate:e.startDate,"onUpdate:startDate":r[0]||(r[0]=a=>e.startDate=a),endDate:e.endDate,"onUpdate:endDate":r[1]||(r[1]=a=>e.endDate=a)},null,8,["startDate","endDate"]),t(L),t(i,{gap:"24px"},{default:o(()=>[t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),t(k,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.startDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedStartDate)+" ("+n(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.endDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedEndDate)+" ("+n(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const I=A(B,[["render",N]]),O=`<template>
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
`,zt={title:"Shared/Components/Input fields/TermField",component:u,tags:["autodocs"],argTypes:{...y(u),variant:{control:{type:"select"},options:["default","before-after"]}}},d={args:{startDate:"now - 1d",endDate:"now",variant:"default"},render:e=>({components:{FSTermField:u},setup(){return{args:e}},template:`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    `})},l={render:()=>$(I),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},Lt=["Default","UseDateExpression"];var E,x,g;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 1d',
    endDate: 'now',
    variant: 'default',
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
