import{aa as Z,a6 as w,r as S,c as s,af as A,am as U,ag as V,ai as o,b as t,an as p,ao as n,A as $}from"./iframe-B8YepOro.js";import{a as y}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTermField-Bq8KkGdJ.js";import{u as R}from"./useDateExpression-DnCemgxg.js";import{u as z}from"./useDateFormat-Bi66CRu_.js";import{F as i}from"./FSCol-BvyOe-yP.js";import{_ as L}from"./FSDivider-N4fsPtc5.js";import{_ as T}from"./FSRow-CiLrY2wG.js";import{_ as m}from"./FSText-Cn0lP3yO.js";import{_ as k}from"./FSAutocompleteTimeZone-DSnE_GUl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-CVMpxGxo.js";import"./FSDialogMenu-C_Elt5xH.js";import"./FSCard-CLFG7mfo.js";import"./FSRouterLink-DGi3i_jk.js";import"./useColors-B6TlYfGH.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";import"./VProgressCircular-DlpKDaJe.js";import"./color-CUj4VDfd.js";import"./intersectionObserver-A8LIiICj.js";import"./size-CamllrmH.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./easing-DY7PVvcf.js";import"./anchor-Cbs8B6hd.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./transition-ConSulZV.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BTiTQNJF.js";import"./VDefaultsProvider-DLTru_BU.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./FSButton-n08zyHoS.js";import"./FSSpan-CziVWfZl.js";import"./useSlots-CRV3_pPB.js";import"./FSIcon-DKZEoRu2.js";import"./VIcon-D-RiFyjn.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BvOfKodl.js";import"./index-D66PGx9_.js";import"./group-CxM5OJRx.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./VInput-CI6pL4Fs.js";import"./density--4t82qc_.js";import"./FSBaseField-C6KCvYAE.js";import"./FSTextField-BUn0FN5x.js";import"./useRules-BufYHsl4.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./VLabel-DfuMeJEv.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./rounded-CmagqhO7.js";import"./index-8DiCeQLw.js";import"./FSCheckbox-BcPMfl2P.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./index-DMotR1rk.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CTShPTl1.js";import"./FSDialogSubmit-B8RWdxuq.js";import"./FSDialog-BFISUG8i.js";import"./FSCalendarTwin-BBmw-sl9.js";import"./VLocaleProvider-WHq76ozO.js";import"./VBtn-D4-zC13p.js";import"./position-CmwinQ3l.js";import"./FSClock-4TwWfECB.js";import"./FSSlider-BQ5tlhlx.js";import"./VSlider-dsDDzhmF.js";import"./VSliderTrack-CWnJ4xky.js";import"./FSNumberField-XdZDe8GM.js";import"./FSForm-BZk2nJuw.js";import"./rules-DwLTMpdw.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-C4NBdiXF.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-zq_SeJgZ.js";import"./FSSearchField-CjFxRVwK.js";import"./filter-BP0cMEqf.js";import"./FSChip-B7eQfLt6.js";import"./composableFactory-CXBO47zd.js";import"./base-CmdGny12.js";import"./useAutocomplete-BahZjTrl.js";const B=Z({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:r}=w(),{convert:c}=R(),{epochToLongTimeFormat:D}=z(),F=S("now - 1d"),f=S("now"),a=s(()=>c(F.value)),v=s(()=>c(f.value)),C=s(()=>D(a.value));return{convertedEndDate:s(()=>D(v.value)),convertedEndEpoch:v,convertedStartDate:C,convertedStartEpoch:a,endDate:f,startDate:F,timeZone:r,setAppTimeZone:e}}});function N(e,r,c,D,F,f){return U(),V(i,{gap:"20px"},{default:o(()=>[t(u,{startDate:e.startDate,"onUpdate:startDate":r[0]||(r[0]=a=>e.startDate=a),endDate:e.endDate,"onUpdate:endDate":r[1]||(r[1]=a=>e.endDate=a)},null,8,["startDate","endDate"]),t(L),t(i,{gap:"24px"},{default:o(()=>[t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),t(k,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.startDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedStartDate)+" ("+n(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.endDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedEndDate)+" ("+n(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const I=A(B,[["render",N]]),O=`<template>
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
