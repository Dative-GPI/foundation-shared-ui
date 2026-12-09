import{ag as $,a7 as L,r as T,c as d,ah as R,ao as P,ai as U,ak as o,b as n,ap as i,aq as s,B as Z,s as k}from"./iframe-CKilQI4c.js";import{a as O}from"./properties-BMq2UD_t.js";import{F as c}from"./FSTermField-DNaJdf55.js";import{u as N}from"./useDateExpression-BhGgix4L.js";import{u as z}from"./useDateFormat-DIbOiSOo.js";import{F as u}from"./FSCol-CZSh5uzs.js";import{_ as q}from"./FSDivider-CzEybi3i.js";import{_ as E}from"./FSRow-DCBHNBHG.js";import{_ as p}from"./FSText-CIoynTuL.js";import{_ as H}from"./FSAutocompleteTimeZone-DwyFEwIB.js";import{_ as J}from"./FSButton-AWeELm6Z.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-CeRK9hYM.js";import"./FSDialogMenu-C17A0evB.js";import"./FSCard-CRAiuq5y.js";import"./FSRouterLink-Cdem03Sr.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./VProgressCircular-KSA_5I51.js";import"./color-BRfzNRlU.js";import"./intersectionObserver-BEEqzo2X.js";import"./size-DO0hS7yA.js";import"./VDialog-DtFNQzF4.js";import"./VOverlay-BaF7pTPb.js";import"./easing-DY7PVvcf.js";import"./anchor-iU8-btvJ.js";import"./lazy-PnGfbgRm.js";import"./router-BfYA4_7P.js";import"./scopeId-CTwmbqMg.js";import"./transition-BdvIprwd.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C5CBb9rL.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./useSlots-D1QMvMfv.js";import"./VSlideGroup-DBM_t-_x.js";import"./index-BRZHt_Jf.js";import"./group-h-2EUSXq.js";import"./VIcon-D87a05-2.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSToggleSet-DeL0hF7H.js";import"./FSWrapGroup-0BU4zIcq.js";import"./VInput-DvrF___V.js";import"./density-D8Fs-fK0.js";import"./FSBaseField-yFApXu8A.js";import"./FSSpan-Cua4FIjD.js";import"./useRules-D-fbIG61.js";import"./FSTextField-DILkgZzN.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./VLabel-v9l0qirZ.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./rounded-BtzQ90Ch.js";import"./index-gWD5sSY8.js";import"./FSCheckbox-DYsg6zRO.js";import"./FSIcon-BRKRp60x.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./index-C9d3CDR-.js";import"./FSFadeOut-BJF8IKUS.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./FSRadio-CtbCitVH.js";import"./VSelect-CZtPld8N.js";import"./VList-bkjbazOO.js";import"./border-CeE1D1f8.js";import"./variant-rBWI3Fdk.js";import"./VImg-Bt9np9iF.js";import"./VMenu-CYj1x3sQ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-M-8jSqlr.js";import"./FSDialogSubmit-CjdCl9lk.js";import"./FSDialog-C75kb6XS.js";import"./FSForm-CXhwnLk7.js";import"./FSCalendarTwin-CsTkLQGv.js";import"./vuetify-CTP8_15k.js";import"./VLocaleProvider-D6Qr25Qj.js";import"./VBtn-DrNAqljT.js";import"./position-CdoTKsy7.js";import"./FSClock-BlC9kapE.js";import"./FSSlider-_fcakiFR.js";import"./VSlider-2oFE9g1I.js";import"./VSliderTrack-BS6J6m3d.js";import"./useConfirmEdit-ChpXPshW.js";import"./FSNumberField-CAKjNKkT.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BO4LNZd1.js";import"./rules-BuQPbQ0D.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-Bv4tNYsQ.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-DhIKCUCf.js";import"./FSSearchField-BXyyynRy.js";import"./filter-Cl6u8Jj_.js";import"./FSChip-Dsx99B5R.js";import"./composableFactory-DcW84YF-.js";import"./base-CmdGny12.js";import"./useAutocomplete-DbFaAwCP.js";const I=$({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:t}=L(),{convert:a}=N(),{epochToLongTimeFormat:l}=z(),D=T("now - 1d"),v=T("now"),r=d(()=>a(D.value)),x=d(()=>a(v.value)),A=d(()=>l(r.value));return{convertedEndDate:d(()=>l(x.value)),convertedEndEpoch:x,convertedStartDate:A,convertedStartEpoch:r,endDate:v,startDate:D,timeZone:t,setAppTimeZone:e}}});function K(e,t,a,l,D,v){return P(),U(u,{gap:"20px"},{default:o(()=>[n(c,{startDate:e.startDate,"onUpdate:startDate":t[0]||(t[0]=r=>e.startDate=r),endDate:e.endDate,"onUpdate:endDate":t[1]||(t[1]=r=>e.endDate=r)},null,8,["startDate","endDate"]),n(q),n(u,{gap:"24px"},{default:o(()=>[n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),n(H,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.startDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedStartDate)+" ("+s(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.endDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedEndDate)+" ("+s(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const M=R(I,[["render",K]]),Y=`<template>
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
}`,...(_=(C=S.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};export{f as Default,S as EmptiedPart,F as UseDateExpression,Qt as __namedExportsOrder,Gt as default};
