import{ag as $,a7 as L,r as T,c as d,ah as R,ao as P,ai as U,ak as o,b as n,ap as i,aq as s,B as Z,s as k}from"./iframe-DbScePhi.js";import{a as O}from"./properties-Bh9z9y1n.js";import{F as c}from"./FSTermField-BP1B1CUY.js";import{u as N}from"./useDateExpression-BPL9292H.js";import{u as z}from"./useDateFormat-Dndz8Bor.js";import{F as u}from"./FSCol-CKZq2EvR.js";import{_ as q}from"./FSDivider-0BHQj8cp.js";import{_ as E}from"./FSRow-KxCttluq.js";import{_ as p}from"./FSText-DzRySWY-.js";import{_ as H}from"./FSAutocompleteTimeZone-B6GDQxqY.js";import{_ as J}from"./FSButton-NYV3j1zR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-DiR200h-.js";import"./FSDialogMenu-DVmLqF-5.js";import"./FSCard-BBWKVJLI.js";import"./FSRouterLink-TpoWe-yy.js";import"./useColors-DZetX1di.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./VProgressCircular-CAc1zZbz.js";import"./color-C3mQ4Jzq.js";import"./intersectionObserver-ze4CBjuC.js";import"./size-Dkp-BpgF.js";import"./VDialog-BGeWwdJM.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./anchor-C1eEl0Tq.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./transition-DsZ9EWaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./VDefaultsProvider-DsF6priO.js";import"./FSSlideGroup-C3N-weAx.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./useSlots-B0rU1NU8.js";import"./VSlideGroup-D93dHD5J.js";import"./index-BdAzZl9u.js";import"./group-DKKhCp81.js";import"./VIcon-De6Wyq1X.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./FSToggleSet-Bnv2wZQl.js";import"./FSWrapGroup-BiDnmmt1.js";import"./VInput-DVgxgI8E.js";import"./density-DMBPOIZc.js";import"./FSBaseField-DzYnv8zZ.js";import"./FSSpan-BessVZtE.js";import"./useRules-Cw6e8bKE.js";import"./FSTextField-DAhXrncv.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CwsUju1E.js";import"./VField-Oo4CAk2V.js";import"./VLabel-DrK9rMMS.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./rounded-lfFEd5Ga.js";import"./index-BZ2Mj75K.js";import"./FSCheckbox-BSVS-zvf.js";import"./FSIcon-wxqPtTHy.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./index-loGY-G00.js";import"./FSFadeOut-B6BfkPSn.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./FSRadio-CElRSnBQ.js";import"./VSelect-DzmVQVhG.js";import"./VList-DcI0WT_M.js";import"./border-Cf6HGaa6.js";import"./variant-CB4J1Ndf.js";import"./VImg-DyQAr-SV.js";import"./VMenu-WJAo7GY6.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-B3l5r5UG.js";import"./FSDialogSubmit-DF1P1_4t.js";import"./FSDialog-CUnJcWj_.js";import"./FSForm-5COpHD18.js";import"./FSCalendarTwin-BYr7fqb3.js";import"./VLocaleProvider-8YjQinGJ.js";import"./VBtn-BKDzlutA.js";import"./position-51JjL6OW.js";import"./FSClock-B9IveU6I.js";import"./FSSlider-Bu7rghlW.js";import"./VSlider-CA7JjDEW.js";import"./VSliderTrack-7qA4KhtK.js";import"./useConfirmEdit-CDqm7Kl9.js";import"./FSNumberField-Bn7AF5uY.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-ofRAbK0t.js";import"./rules-Bf0pp-qp.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DEkBnwBe.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-D6EiwdkD.js";import"./FSSearchField-CtgYz-8J.js";import"./filter-NGZk1QP9.js";import"./FSChip-BNOxsJri.js";import"./composableFactory-P9GjfhWc.js";import"./base-CmdGny12.js";import"./useAutocomplete-CUHwkXz6.js";const I=$({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:t}=L(),{convert:a}=N(),{epochToLongTimeFormat:l}=z(),D=T("now - 1d"),v=T("now"),r=d(()=>a(D.value)),x=d(()=>a(v.value)),A=d(()=>l(r.value));return{convertedEndDate:d(()=>l(x.value)),convertedEndEpoch:x,convertedStartDate:A,convertedStartEpoch:r,endDate:v,startDate:D,timeZone:t,setAppTimeZone:e}}});function K(e,t,a,l,D,v){return P(),U(u,{gap:"20px"},{default:o(()=>[n(c,{startDate:e.startDate,"onUpdate:startDate":t[0]||(t[0]=r=>e.startDate=r),endDate:e.endDate,"onUpdate:endDate":t[1]||(t[1]=r=>e.endDate=r)},null,8,["startDate","endDate"]),n(q),n(u,{gap:"24px"},{default:o(()=>[n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),n(H,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.startDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedStartDate)+" ("+s(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.endDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedEndDate)+" ("+s(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const M=R(I,[["render",K]]),Y=`<template>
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
`,j=$({name:"TermFieldEmptiedPart",setup(){const e=T("now - 3d"),t=T("now"),a=d(()=>JSON.stringify([e.value,t.value]));return{startDate:e,endDate:t,valueLabel:a,onReset:()=>{e.value=null,t.value=null}}}});function G(e,t,a,l,D,v){return P(),U(u,null,{default:o(()=>[n(c,{label:e.$tr("ui.examples.period","Period"),startDate:e.startDate,"onUpdate:startDate":t[0]||(t[0]=r=>e.startDate=r),endDate:e.endDate,"onUpdate:endDate":t[1]||(t[1]=r=>e.endDate=r)},null,8,["label","startDate","endDate"]),n(p,null,{default:o(()=>[i(s(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),n(J,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const Q=R(j,[["render",G]]),W=`<template>
  <FSCol>
    <FSTermField
      :label="$tr('ui.examples.period', 'Period')"
      v-model:startDate="startDate"
      v-model:endDate="endDate"
    />
    <FSText>
      {{ $tr("ui.examples.value", "Value: {0}", valueLabel) }}
    </FSText>
    <FSButton
      :label="$tr('ui.examples.reset', 'Reset')"
      @click="onReset"
    />
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

// Champ composé : le nombre de « Past x days » vidé donne une période absente (\`null\` pour les deux dates), le réglage
// reste affiché ; « Reset » (\`null\` venu du parent) vide tout le champ.
export default defineComponent({
  name: "TermFieldEmptiedPart",
  setup() {
    const startDate = ref<string | null>("now - 3d");
    const endDate = ref<string | null>("now");

    const valueLabel = computed((): string => JSON.stringify([startDate.value, endDate.value]));

    const onReset = (): void => {
      startDate.value = null;
      endDate.value = null;
    };

    return {
      startDate,
      endDate,
      valueLabel,
      onReset
    };
  }
});
<\/script>
`;k();const{expect:m}=__STORYBOOK_MODULE_TEST__,jt={title:"Shared/Components/Input fields/TermField",component:c,args:{startDate:"now - 1d",endDate:"now"},tags:["autodocs"],argTypes:{...O(c),variant:{control:{type:"select"},options:["default","before-after"]}}},f={args:{variant:"default"},render:e=>({components:{FSTermField:c},setup(){return{args:e}},template:`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    `})},F={render:()=>Z(M),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},S={render:()=>Z(Q),parameters:{controls:{disable:!0},docs:{source:{code:W}}},play:async({canvas:e,userEvent:t})=>{const a=await e.findByDisplayValue("3");await t.clear(a),await m(await e.findByText("Value: [null,null]")).toBeVisible(),await m(e.getByText("Past x days")).toBeVisible(),await m(a).toHaveValue(""),await t.type(a,"5"),await m(await e.findByText('Value: ["now - 5d","now"]')).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await m(await e.findByText("Value: [null,null]")).toBeVisible(),await m(e.queryByText("Past x days")).toBeNull()}},Gt=["Default","UseDateExpression","EmptiedPart"];var w,g,b;f.parameters={...f.parameters,docs:{...(w=f.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(b=(g=f.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var y,B,V;F.parameters={...F.parameters,docs:{...(y=F.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(TermFieldUseDateExpression),
  parameters: { controls: { disable: true }, docs: { source: { code: TermFieldUseDateExpressionSource } } }
}`,...(V=(B=F.parameters)==null?void 0:B.docs)==null?void 0:V.source}}};var h,C,_;S.parameters={...S.parameters,docs:{...(h=S.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(TermFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: TermFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const count = await canvas.findByDisplayValue("3");
    await userEvent.clear(count);
    await expect(await canvas.findByText("Value: [null,null]")).toBeVisible();
    await expect(canvas.getByText("Past x days")).toBeVisible();
    await expect(count).toHaveValue("");
    await userEvent.type(count, "5");
    await expect(await canvas.findByText('Value: ["now - 5d","now"]')).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: [null,null]")).toBeVisible();
    await expect(canvas.queryByText("Past x days")).toBeNull();
  }
}`,...(_=(C=S.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};export{f as Default,S as EmptiedPart,F as UseDateExpression,Gt as __namedExportsOrder,jt as default};
