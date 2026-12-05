import{aa as Z,a6 as w,r as S,c as s,af as A,am as U,ag as V,ai as o,b as t,an as p,ao as n,A as $}from"./iframe-D-Lm1ZSB.js";import{a as y}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTermField-LOStFHjK.js";import{u as R}from"./useDateExpression-B-z9a7E0.js";import{u as z}from"./useDateFormat-CYbT-Fsp.js";import{F as i}from"./FSCol-Dhfbj6jn.js";import{_ as L}from"./FSDivider-DH1eAgzW.js";import{_ as T}from"./FSRow-BbuXmPKh.js";import{_ as m}from"./FSText-KUhZRMY_.js";import{_ as k}from"./FSAutocompleteTimeZone-zZsP2sG3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-ChJ5_Uu_.js";import"./FSDialogMenu-DdjDGhd8.js";import"./FSCard-BGN562bP.js";import"./FSRouterLink-fvZvQwqw.js";import"./useColors-7DlMpR-s.js";import"./css-WAlZBjis.js";import"./useBreakpoints-BDWaL2c-.js";import"./VProgressCircular-2GgbkSvj.js";import"./color-Dn05MXIw.js";import"./intersectionObserver-Dh3z5og5.js";import"./size-DpIwAbtt.js";import"./VDialog-CEjfRRMV.js";import"./VOverlay-BrYByvNc.js";import"./easing-DY7PVvcf.js";import"./anchor-RG79y_xj.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./transition-oDenVfbm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition--9x4uNxZ.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./FSSlideGroup-B3k4r1Oq.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./FSButton-BP_GE6yv.js";import"./FSSpan-D1Gg2fZl.js";import"./useSlots-CGiAkX1m.js";import"./FSIcon-3DroAcs3.js";import"./VIcon-Ni5f6OF3.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DX8KDi6W.js";import"./index-DTDTfZix.js";import"./group-D50vDqz0.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSToggleSet-Bn7tDTTW.js";import"./FSWrapGroup-CxBGpwUu.js";import"./VInput-C-cFOsq3.js";import"./density-CLLpncyX.js";import"./FSBaseField-C7ATNmjV.js";import"./FSTextField-CQnVw9ug.js";import"./useRules-DstKq576.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./VLabel-VnTgF_Sj.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./rounded-CtzIO5kl.js";import"./index-DmbtDRSw.js";import"./FSCheckbox--XRAklh5.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./VSelectionControl-DU6nfXYt.js";import"./index-5TXHSCBV.js";import"./FSFadeOut-C3KIs8RU.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./FSRadio-BPtFY5Uf.js";import"./VSelect-Bm3KSsNd.js";import"./VList-B-h5USn-.js";import"./border-_jP9IVAV.js";import"./variant-Ce_A6UMl.js";import"./VImg-iUNtCste.js";import"./VMenu-BIT6Xmha.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BhGfTb4L.js";import"./FSDialogSubmit-CSoJNCcp.js";import"./FSDialog-fhYbE_oE.js";import"./FSCalendarTwin-CqvC9gEY.js";import"./VLocaleProvider-C6Qv8gDj.js";import"./VBtn-Dz3g9vOj.js";import"./position-y70WVV6i.js";import"./FSClock-CYXl5B1u.js";import"./FSSlider-BI--AYyN.js";import"./VSlider-DgUcxyjY.js";import"./VSliderTrack-DLkbdSDc.js";import"./FSNumberField-BFln1h1K.js";import"./FSForm-DiA52jG4.js";import"./rules-CZA8-NFA.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CfALTlqk.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-DWgGU1cf.js";import"./FSSearchField-f0DrDrBd.js";import"./filter-7snlkHr5.js";import"./FSChip-DlmMPXku.js";import"./composableFactory-C89SsoeB.js";import"./base-CmdGny12.js";import"./useAutocomplete-B4WxvdnP.js";const B=Z({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:r}=w(),{convert:c}=R(),{epochToLongTimeFormat:D}=z(),F=S("now - 1d"),f=S("now"),a=s(()=>c(F.value)),v=s(()=>c(f.value)),C=s(()=>D(a.value));return{convertedEndDate:s(()=>D(v.value)),convertedEndEpoch:v,convertedStartDate:C,convertedStartEpoch:a,endDate:f,startDate:F,timeZone:r,setAppTimeZone:e}}});function N(e,r,c,D,F,f){return U(),V(i,{gap:"20px"},{default:o(()=>[t(u,{startDate:e.startDate,"onUpdate:startDate":r[0]||(r[0]=a=>e.startDate=a),endDate:e.endDate,"onUpdate:endDate":r[1]||(r[1]=a=>e.endDate=a)},null,8,["startDate","endDate"]),t(L),t(i,{gap:"24px"},{default:o(()=>[t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),t(k,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),t(i,null,{default:o(()=>[t(m,{font:"text-h3"},{default:o(()=>[p(n(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.startDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedStartDate)+" ("+n(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),t(T,null,{default:o(()=>[t(m,{font:"text-button"},{default:o(()=>[p(n(e.endDate),1)]),_:1}),t(m,null,{default:o(()=>[p(n(e.convertedEndDate)+" ("+n(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const I=A(B,[["render",N]]),O=`<template>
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
