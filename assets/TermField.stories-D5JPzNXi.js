import{ag as $,a7 as L,r as T,c as d,ah as R,ao as P,ai as U,ak as o,b as n,ap as i,aq as s,B as Z,s as k}from"./iframe-Dq1Ehh4q.js";import{a as O}from"./properties-BMq2UD_t.js";import{F as c}from"./FSTermField-0JbPT6TZ.js";import{u as N}from"./useDateExpression-Dns3CVPa.js";import{u as z}from"./useDateFormat-DJYqxELY.js";import{F as u}from"./FSCol-DCvxQM3q.js";import{_ as q}from"./FSDivider-CJ76Yo4I.js";import{_ as E}from"./FSRow-DCXGlgzb.js";import{_ as p}from"./FSText-LAMX95Ai.js";import{_ as H}from"./FSAutocompleteTimeZone-DGihC_Te.js";import{_ as J}from"./FSButton-D-jQhIIy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-DmA2Z7jU.js";import"./FSDialogMenu-CSBj9yLI.js";import"./FSCard-Clo5ybFh.js";import"./FSRouterLink-D8AawwqJ.js";import"./useColors-DxKxWZRM.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./VProgressCircular-inKIda1-.js";import"./color-C6JC4OL3.js";import"./intersectionObserver-BG2eFXjj.js";import"./size-Drv_KcCh.js";import"./VDialog-C1C1bFjM.js";import"./VOverlay-DRGfGomS.js";import"./easing-DY7PVvcf.js";import"./anchor-Blcq0h28.js";import"./lazy-CWGSIwL6.js";import"./router-C2bVSAjt.js";import"./scopeId-eRyiOSUB.js";import"./transition-CRPs7TJ0.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-__XE_iwA.js";import"./VDefaultsProvider-3hTfohez.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./useSlots-BgZlUOGR.js";import"./VSlideGroup-Bwy46KNo.js";import"./index-Bnthc0We.js";import"./group-D1avFdnx.js";import"./VIcon-aOXE7672.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./VInput-Df3DLbaP.js";import"./density-RscNfGJd.js";import"./FSBaseField-SQ7FYpq6.js";import"./FSSpan-Cl21WZfD.js";import"./useRules-TualVcx4.js";import"./FSTextField-BY01MaMW.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./rounded-BXJJwnBn.js";import"./index-DR_ZhA5S.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./FSIcon-BmVDCr68.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./FSRadio-2HCPmXVZ.js";import"./VSelect-CR9gJ2Wc.js";import"./VList-rGPN1D6f.js";import"./border-DAHdZIq2.js";import"./variant-BMOsf8k7.js";import"./VImg-B1d_uma7.js";import"./VMenu-BqdMWdC_.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DwJEl9sN.js";import"./FSDialogSubmit-BQguFI3b.js";import"./FSDialog-48eoMXP3.js";import"./FSForm-BtbkIiYM.js";import"./FSCalendarTwin-DTOtXg_H.js";import"./VLocaleProvider-BcuxNGDC.js";import"./VBtn-CreCWYX8.js";import"./position-D4ew7KAM.js";import"./FSClock-B85YkFd1.js";import"./FSSlider-Deqf5UaG.js";import"./vuetify-CTP8_15k.js";import"./VSlider-CiVqTAWM.js";import"./VSliderTrack-0-w48KTx.js";import"./useConfirmEdit-3mvW__rp.js";import"./FSNumberField-BNQ-L8Vp.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-B0oUM5uh.js";import"./rules-Dvv51j3n.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CMS03Z1L.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";import"./FSAutocompleteField-Br7IIE82.js";import"./FSSearchField-QolVaZ3r.js";import"./filter-BrUIOryu.js";import"./FSChip-DoBuqXjo.js";import"./composableFactory-Dx2oMZtY.js";import"./base-CmdGny12.js";import"./useAutocomplete-DDQyCJC9.js";const I=$({name:"TermFieldUseDateExpression",setup(){const{setAppTimeZone:e,timeZone:t}=L(),{convert:a}=N(),{epochToLongTimeFormat:l}=z(),D=T("now - 1d"),v=T("now"),r=d(()=>a(D.value)),x=d(()=>a(v.value)),A=d(()=>l(r.value));return{convertedEndDate:d(()=>l(x.value)),convertedEndEpoch:x,convertedStartDate:A,convertedStartEpoch:r,endDate:v,startDate:D,timeZone:t,setAppTimeZone:e}}});function K(e,t,a,l,D,v){return P(),U(u,{gap:"20px"},{default:o(()=>[n(c,{startDate:e.startDate,"onUpdate:startDate":t[0]||(t[0]=r=>e.startDate=r),endDate:e.endDate,"onUpdate:endDate":t[1]||(t[1]=r=>e.endDate=r)},null,8,["startDate","endDate"]),n(q),n(u,{gap:"24px"},{default:o(()=>[n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.app-time-zone","App time zone")),1)]),_:1}),n(H,{modelValue:e.timeZone,"onUpdate:modelValue":e.setAppTimeZone},null,8,["modelValue","onUpdate:modelValue"])]),_:1}),n(u,null,{default:o(()=>[n(p,{font:"text-h3"},{default:o(()=>[i(s(e.$tr("ui.examples.evaluated-dates","Start and end dates evaluated by useDateExpression")),1)]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.startDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedStartDate)+" ("+s(e.convertedStartEpoch)+") ",1)]),_:1})]),_:1}),n(E,null,{default:o(()=>[n(p,{font:"text-button"},{default:o(()=>[i(s(e.endDate),1)]),_:1}),n(p,null,{default:o(()=>[i(s(e.convertedEndDate)+" ("+s(e.convertedEndEpoch)+") ",1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const M=R(I,[["render",K]]),Y=`<template>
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
