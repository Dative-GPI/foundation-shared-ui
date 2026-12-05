import{ag as Z,a6 as A,r as f,c as s,ah as w,ao as U,ai as V,ak as o,b as t,ap as p,aq as n,A as $}from"./iframe-oAv8dEFM.js";import{a as y}from"./properties-Bh9z9y1n.js";import{F as u}from"./FSTermField-B4v8Ff7G.js";import{u as R}from"./useDateExpression-BPepnmTn.js";import{u as z}from"./useDateFormat-ZPkpVwm_.js";import{F as i}from"./FSCol-Fo5HCwXK.js";import{_ as L}from"./FSDivider-CeT9rKyS.js";import{_ as T}from"./FSRow-CRUcO92-.js";import{_ as m}from"./FSText-t5kZgSLR.js";import{_ as k}from"./FSAutocompleteTimeZone-VfImoSrw.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-CF0TUW8t.js";import"./FSDialogMenu-CP2Uy8pp.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./useColors-eGSZYKOI.js";import"./css-igWhbTIH.js";import"./useBreakpoints-6lQKgfvh.js";import"./VProgressCircular-DNtaXojr.js";import"./color-LjPVRfow.js";import"./intersectionObserver-BX5KGs6d.js";import"./size-U9D4Kv4N.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./easing-DY7PVvcf.js";import"./anchor-k5doXiBg.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./transition-COAzpLhB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-pIioGp8Z.js";import"./VDefaultsProvider-De9HNF_A.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./FSButton-DaV9d4P0.js";import"./FSSpan-CYzsXPBG.js";import"./useSlots-ouNS1fsA.js";import"./FSIcon-BK3rZzTK.js";import"./VIcon-BJBJIl9v.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Du0sy0sA.js";import"./index-CAsRS_M4.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSToggleSet-DpFwrKpP.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./VInput-CsYHE2C6.js";import"./density-DpSC4mCc.js";import"./FSBaseField-BPmuipAs.js";import"./FSTextField-Dl6qw9d_.js";import"./useRules-E1O2eHb7.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./VLabel-DExzdbov.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./rounded-BiragKcv.js";import"./index-BOvjl7Xe.js";import"./FSCheckbox-BsnONK3X.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./index-DsnIUS7s.js";import"./FSFadeOut-BXXfyasS.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./FSRadio-DdKMLyh7.js";import"./VSelect-CL9jcazU.js";import"./VList-B5Y98ti5.js";import"./border-Cyp14hOr.js";import"./variant-84WWR8Mc.js";import"./VImg-C-KWeV-r.js";import"./VMenu-Zz7coeTt.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BePiiYuG.js";import"./FSDialogSubmit-CngfgfiR.js";import"./FSDialog-CnZF7QQ0.js";import"./FSCalendarTwin-qT8xh64-.js";import"./VLocaleProvider-C9BweYQL.js";import"./VBtn-BueX1EAf.js";import"./position-Du7vFPXD.js";import"./FSClock-Cn9Mw0Kf.js";import"./FSSlider-7Ti6rrjf.js";import"./VSlider-C3Mv_8b1.js";import"./VSliderTrack-CNHxlCa5.js";import"./FSNumberField-C1qzD7Px.js";import"./props-CkbQL5BV.js";import"./FSForm-7A2cEX_t.js";import"./rules-BNiP-M58.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DUUq_6gG.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-B1WecCfZ.js";import"./FSSearchField-DTVTWQN5.js";import"./filter-Bg__fOxl.js";import"./FSChip-C4Y_C0Zl.js";import"./composableFactory-Db6-qJ2Z.js";import"./base-CmdGny12.js";import"./useAutocomplete-BCMXLyL7.js";const B=Z({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:r}=A(),{convert:c}=R(),{epochToLongTimeFormat:D}=z(),F=f("now - 1d"),v=f("now"),a=s(()=>c(F.value)),S=s(()=>c(v.value)),C=s(()=>D(a.value));return{convertedEndDate:s(()=>D(S.value)),convertedEndEpoch:S,convertedStartDate:C,convertedStartEpoch:a,endDate:v,startDate:F,timeZone:r,setAppTimeZone:e}}});function N(e,r,c,D,F,v){return U(),V(i,{gap:"20px"},{default:o(()=>[t(u,{startDate:e.startDate,"onUpdate:startDate":r[0]||(r[0]=a=>e.startDate=a),endDate:e.endDate,"onUpdate:endDate":r[1]||(r[1]=a=>e.endDate=a)},null,8,["startDate","endDate"]),t(L),t(i,{gap:"24px"},{default:o(()=>[t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),t(k,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.startDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedStartDate)+" ("+n(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.endDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedEndDate)+" ("+n(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const q=w(B,[["render",N]]),I=`<template>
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
