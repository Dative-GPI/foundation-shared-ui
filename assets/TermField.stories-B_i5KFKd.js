import{ac as Z,a6 as w,r as f,c as s,ah as A,ao as U,ai as V,ak as o,b as t,ap as p,aq as n,A as $}from"./iframe-BWkz3moe.js";import{a as y}from"./properties-Qw-O9fbT.js";import{F as c}from"./FSTermField-CzXi1sWD.js";import{u as R}from"./useDateExpression-wEqFwoER.js";import{u as z}from"./useDateFormat-8_gO0fd2.js";import{F as i}from"./FSCol-DNgwMTem.js";import{_ as L}from"./FSDivider-zmN1rgDI.js";import{_ as T}from"./FSRow-BVT90Aq6.js";import{_ as m}from"./FSText-C8cGhKZA.js";import{_ as k}from"./FSAutocompleteTimeZone-BdI4O8t9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-CE2XjqVU.js";import"./FSDialogMenu-CzsSacQ0.js";import"./FSCard-x9TF_mlB.js";import"./FSRouterLink-BKlGeId2.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./VProgressCircular-7Xm89zxN.js";import"./color-DNw7zZea.js";import"./intersectionObserver-C_gYZRgl.js";import"./size-MudPYcKk.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./easing-DY7PVvcf.js";import"./anchor-BGOO4Sn4.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./transition-Du38m7OC.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-S0c_ghjs.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./FSButton-BWu-75nM.js";import"./FSSpan-DNuaPEmR.js";import"./useSlots-fY0k5LI2.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CdRwRqKp.js";import"./index-CxnwP1z-.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./VInput-CQOh_CcD.js";import"./density-D00MT1Gd.js";import"./FSBaseField-N7mV4Iut.js";import"./FSTextField-Bu7t3PY8.js";import"./useRules-CQH34zgf.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./VLabel-DM1p1dGO.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./rounded-E0l9Ck73.js";import"./index-Bd-Te2RF.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./FSFadeOut-wvefsOxF.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./FSRadio-Bd9gLhbM.js";import"./VSelect-DBurz_rO.js";import"./VList-Bqf-FEKk.js";import"./border-5am16LL9.js";import"./variant-_rBHkymP.js";import"./VImg-l5EkgzGt.js";import"./VMenu-BrOJIzrE.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CjTURaMh.js";import"./FSDialogSubmit-DOgewYGC.js";import"./FSDialog-zD9xVelr.js";import"./FSCalendarTwin-BBntTF3u.js";import"./VLocaleProvider-BU08thlD.js";import"./VBtn-BrCbN3FO.js";import"./position-CbZ1pH02.js";import"./FSClock-bUs66tfx.js";import"./FSSlider-RILBICj_.js";import"./VSlider-C2tr8Qw_.js";import"./VSliderTrack-C2Uk_DD7.js";import"./FSNumberField-CURWtZJL.js";import"./FSForm-CDdtGDyN.js";import"./rules-ChfIfp38.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CJGUn6gZ.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-BijwgETZ.js";import"./FSSearchField-0fyPEmfD.js";import"./filter-DHS_4-1c.js";import"./FSChip-TW_tmcP7.js";import"./composableFactory-TiGgp6mQ.js";import"./base-CmdGny12.js";import"./useAutocomplete-BLp07Dvs.js";const B=Z({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:r}=w(),{convert:u}=R(),{epochToLongTimeFormat:D}=z(),F=f("now - 1d"),v=f("now"),a=s(()=>u(F.value)),S=s(()=>u(v.value)),C=s(()=>D(a.value));return{convertedEndDate:s(()=>D(S.value)),convertedEndEpoch:S,convertedStartDate:C,convertedStartEpoch:a,endDate:v,startDate:F,timeZone:r,setAppTimeZone:e}}});function N(e,r,u,D,F,v){return U(),V(i,{gap:"20px"},{default:o(()=>[t(c,{startDate:e.startDate,"onUpdate:startDate":r[0]||(r[0]=a=>e.startDate=a),endDate:e.endDate,"onUpdate:endDate":r[1]||(r[1]=a=>e.endDate=a)},null,8,["startDate","endDate"]),t(L),t(i,{gap:"24px"},{default:o(()=>[t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),t(k,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.startDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedStartDate)+" ("+n(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.endDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedEndDate)+" ("+n(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const q=A(B,[["render",N]]),I=`<template>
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
`,zt={title:"Shared/Components/Input fields/TermField",component:c,tags:["autodocs"],argTypes:{...y(c),variant:{control:{type:"select"},options:["default","before-after"]}}},d={args:{startDate:"now - 1d",endDate:"now",variant:"default"},render:e=>({components:{FSTermField:c},setup(){return{args:e}},template:`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    `})},l={render:()=>$(q),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},Lt=["Default","UseDateExpression"];var E,x,g;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
