import{ah as $,a8 as L,r as T,c as d,am as R,at as P,an as U,ap as o,b as n,au as i,av as s,B as Z,s as k}from"./iframe-QyqT_2C4.js";import{a as O}from"./properties-BMq2UD_t.js";import{F as c}from"./FSTermField-C-qpW5CU.js";import{u as N}from"./useDateExpression-BX0EwD-v.js";import{u as z}from"./useDateFormat-D2ofqUhJ.js";import{F as u}from"./FSCol-DMOCFiX8.js";import{_ as q}from"./FSDivider-7h8uJh5O.js";import{_ as E}from"./FSRow-xJ-qW8-Z.js";import{_ as p}from"./FSText-D3E8ajF9.js";import{_ as H}from"./FSAutocompleteTimeZone-NvF3L9oF.js";import{_ as J}from"./FSButton-YORmWKyJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-CdwTEbqX.js";import"./FSDialogMenu-Ddivi6QP.js";import"./FSCard-DScNKM0y.js";import"./FSRouterLink-5sxPwtsQ.js";import"./useColors-ZRmFGePm.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./VProgressCircular-BqwXfPEn.js";import"./color-D9QnzjdJ.js";import"./intersectionObserver-1kdTzm0k.js";import"./size-DIT7cU7l.js";import"./VDialog-BjoJluIG.js";import"./VOverlay-DccJRVLm.js";import"./easing-DY7PVvcf.js";import"./anchor-Dyu46PMu.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./transition-CjAUwc8X.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D20JI_Hb.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./useSlots-DXyfLvAW.js";import"./VSlideGroup-CLlwZa_P.js";import"./index-BJpyORQ1.js";import"./group-Cl8bIyWd.js";import"./VIcon-BxpqLi_P.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSToggleSet-C2104QPA.js";import"./FSWrapGroup-IlkWhtVJ.js";import"./VInput-CcJGcy18.js";import"./density-Dcin4X7K.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useTextFonts-BI8h0ufG.js";import"./useRules-DQKIhHe6.js";import"./FSTextField-BjafCj9E.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./rounded-DV--YyXZ.js";import"./index-7uazTp-I.js";import"./FSCheckbox-C4Hglay9.js";import"./FSIcon-DWFB6_mQ.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./FSFadeOut-DspUgE_n.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./FSRadio-CUa_SBQR.js";import"./VSelect-C1J3GYlS.js";import"./VList-BoHtmriz.js";import"./border-CWBXqozT.js";import"./variant-DnV325QX.js";import"./VImg-fqzqBs6j.js";import"./VMenu-BMC8dCZK.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BnOevMrK.js";import"./FSDialogSubmit-Cqi41LBJ.js";import"./FSDialog-CEz11sF7.js";import"./FSForm-Dh_rjLEa.js";import"./FSCalendarTwin-Cx_SgGFH.js";import"./VLocaleProvider-DGYxQv9e.js";import"./VBtn-BKA0HRFs.js";import"./position-BaCKu1Px.js";import"./FSClock-zFT-xg10.js";import"./FSSlider-Dx-IYCQA.js";import"./VSlider-C6NFSRDC.js";import"./VSliderTrack-J4E32usV.js";import"./useConfirmEdit-BOivMZZv.js";import"./FSNumberField-D1kynqJP.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-RJwDVFlA.js";import"./rules-T_AAHVU9.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CL-oOhFr.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-SI6XV_6U.js";import"./FSSearchField-BqdP2IoP.js";import"./filter-BZY3XmcU.js";import"./FSChip-Hguy_e8O.js";import"./composableFactory-C8FDmN3y.js";import"./base-CmdGny12.js";import"./useAutocomplete-DFe389kV.js";const I=$({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:t}=L(),{convert:a}=N(),{epochToLongTimeFormat:l}=z(),D=T("now - 1d"),v=T("now"),r=d(()=>a(D.value)),x=d(()=>a(v.value)),A=d(()=>l(r.value));return{convertedEndDate:d(()=>l(x.value)),convertedEndEpoch:x,convertedStartDate:A,convertedStartEpoch:r,endDate:v,startDate:D,timeZone:t,setAppTimeZone:e}}});function K(e,t,a,l,D,v){return P(),U(u,{gap:"20px"},{default:o(()=>[n(c,{startDate:e.startDate,"onUpdate:startDate":t[0]||(t[0]=r=>e.startDate=r),endDate:e.endDate,"onUpdate:endDate":t[1]||(t[1]=r=>e.endDate=r)},null,8,["startDate","endDate"]),n(q),n(u,{gap:"24px"},{default:o(()=>[n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),n(H,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.startDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedStartDate)+" ("+s(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.endDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedEndDate)+" ("+s(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const M=R(I,[["render",K]]),Y=`<template>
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
