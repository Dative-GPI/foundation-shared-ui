import{ah as $,a8 as L,r as T,c as d,am as R,at as P,an as U,ap as o,b as n,au as i,av as s,B as Z,s as k}from"./iframe-t61Uw_wq.js";import{a as O}from"./properties-BMq2UD_t.js";import{F as c}from"./FSTermField-BAi-dXh_.js";import{u as N}from"./useDateExpression-CgmIIpLG.js";import{u as z}from"./useDateFormat-gZuJcQ7F.js";import{F as u}from"./FSCol-Cd028VgW.js";import{_ as q}from"./FSDivider-Di3KAhkh.js";import{_ as E}from"./FSRow-COLt22nu.js";import{_ as p}from"./FSText-nVm17Fai.js";import{_ as H}from"./FSAutocompleteTimeZone-CZmAgLLX.js";import{_ as J}from"./FSButton-CuKpbHj0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-mxlFfx5S.js";import"./FSDialogMenu-DPrPbqCI.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./VDialog-CdXtXzxm.js";import"./VOverlay-D2rmqGIU.js";import"./easing-DY7PVvcf.js";import"./anchor-CTQBcaU-.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./transition-BL3NSQLF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Cy5oGBWX.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./useSlots-BDyDb83v.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VIcon-DVtzRvqD.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSToggleSet-CnzMR7h4.js";import"./FSWrapGroup-6_kgpUWQ.js";import"./VInput-DKV57nUl.js";import"./density-CJGqlnF4.js";import"./FSBaseField-DASBNasu.js";import"./FSSpan-USu0kJ9F.js";import"./useTextFonts-DIJATcgw.js";import"./useRules-DlGsDjNf.js";import"./FSTextField-Chtw2UzX.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./rounded-XVC80URW.js";import"./index-r4WpFvsW.js";import"./FSCheckbox-MPdFe-gI.js";import"./FSIcon-CIeoubGq.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./index-KQFaR_ET.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./FSRadio-CVplYC6Z.js";import"./VSelect-Bgff_SNk.js";import"./VList-BzD1KLdY.js";import"./border-DdhkMj8F.js";import"./variant-CG48M_xs.js";import"./VImg-Bc5hCEoO.js";import"./VMenu-B65fJ57W.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CBcGLzx9.js";import"./FSDialogSubmit-rDCEsJpb.js";import"./FSDialog-CAPIwmsP.js";import"./FSForm-CG8beifa.js";import"./FSCalendarTwin-B5_Vqper.js";import"./VLocaleProvider-CxJDSBPs.js";import"./VBtn-x_HabsqW.js";import"./position-BDEi7PiC.js";import"./FSClock-C3-n0IhZ.js";import"./FSSlider-BlgNHx4Z.js";import"./VSlider-BV43k5G3.js";import"./VSliderTrack-t9FyPqX_.js";import"./useConfirmEdit-C4pmD471.js";import"./FSNumberField-D0gNHWBg.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-B2PsxiaQ.js";import"./rules-BdbSMQKd.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-v0RIL9d2.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-DmNGlH9X.js";import"./FSSearchField-C5wJ3yoM.js";import"./filter-B7O8XgbZ.js";import"./FSChip-G8ZJsiq2.js";import"./composableFactory-BtcDWE_P.js";import"./base-CmdGny12.js";import"./useAutocomplete-D-1X6i5D.js";const I=$({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:t}=L(),{convert:a}=N(),{epochToLongTimeFormat:l}=z(),D=T("now - 1d"),v=T("now"),r=d(()=>a(D.value)),x=d(()=>a(v.value)),A=d(()=>l(r.value));return{convertedEndDate:d(()=>l(x.value)),convertedEndEpoch:x,convertedStartDate:A,convertedStartEpoch:r,endDate:v,startDate:D,timeZone:t,setAppTimeZone:e}}});function K(e,t,a,l,D,v){return P(),U(u,{gap:"20px"},{default:o(()=>[n(c,{startDate:e.startDate,"onUpdate:startDate":t[0]||(t[0]=r=>e.startDate=r),endDate:e.endDate,"onUpdate:endDate":t[1]||(t[1]=r=>e.endDate=r)},null,8,["startDate","endDate"]),n(q),n(u,{gap:"24px"},{default:o(()=>[n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),n(H,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.startDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedStartDate)+" ("+s(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.endDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedEndDate)+" ("+s(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const M=R(I,[["render",K]]),Y=`<template>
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
`;k();const{expect:m}=__STORYBOOK_MODULE_TEST__,Gt={title:"Shared/Components/Input fields/TermField",component:c,args:{startDate:"now - 1d",endDate:"now"},tags:["autodocs"],argTypes:{...O(c),variant:{control:{type:"select"},options:["default","before-after"]}}},f={args:{variant:"default"},render:e=>({components:{FSTermField:c},setup(){return{args:e}},template:`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    `})},F={render:()=>Z(M),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},S={render:()=>Z(Q),parameters:{controls:{disable:!0},docs:{source:{code:W}}},play:async({canvas:e,userEvent:t})=>{const a=await e.findByDisplayValue("3");await t.clear(a),await m(await e.findByText("Value: [null,null]")).toBeVisible(),await m(e.getByText("Past x days")).toBeVisible(),await m(a).toHaveValue(""),await t.type(a,"5"),await m(await e.findByText('Value: ["now - 5d","now"]')).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await m(await e.findByText("Value: [null,null]")).toBeVisible(),await m(e.queryByText("Past x days")).toBeNull()}},Qt=["Default","UseDateExpression","EmptiedPart"];var w,g,b;f.parameters={...f.parameters,docs:{...(w=f.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    variant: "default"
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
}`,...(_=(C=S.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};export{f as Default,S as EmptiedPart,F as UseDateExpression,Qt as __namedExportsOrder,Gt as default};
