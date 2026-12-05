import{ag as F,r as w,c as V,ah as v,ao as g,ai as b,ak as l,b as s,ap as B,aq as S,A,a9 as x}from"./iframe-oAv8dEFM.js";import{a as R}from"./properties-Bh9z9y1n.js";import{F as n}from"./FSMapAddressField-Coj53Snj.js";import{_}from"./FSRow-CRUcO92-.js";import{A as M}from"./address-CE2z3AEI.js";import{_ as h}from"./FSButton-DaV9d4P0.js";import{F as E}from"./FSCol-Fo5HCwXK.js";import{_ as L}from"./FSText-t5kZgSLR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-Cl30hBKu.js";import"./FSAutocompleteField-B1WecCfZ.js";import"./FSSearchField-DTVTWQN5.js";import"./FSTextField-Dl6qw9d_.js";import"./FSBaseField-BPmuipAs.js";import"./FSSpan-CYzsXPBG.js";import"./useBreakpoints-6lQKgfvh.js";import"./useSlots-ouNS1fsA.js";import"./useColors-eGSZYKOI.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./index-CAsRS_M4.js";import"./transition-COAzpLhB.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./density-DpSC4mCc.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./intersectionObserver-BX5KGs6d.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-De9HNF_A.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BOvjl7Xe.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CP2Uy8pp.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./css-igWhbTIH.js";import"./VProgressCircular-DNtaXojr.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./dialog-transition-pIioGp8Z.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./VSlideGroup-Du0sy0sA.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSToggleSet-DpFwrKpP.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./FSCheckbox-BsnONK3X.js";import"./FSIcon-BK3rZzTK.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./index-DsnIUS7s.js";import"./FSFadeOut-BXXfyasS.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./FSRadio-DdKMLyh7.js";import"./VSelect-CL9jcazU.js";import"./VList-B5Y98ti5.js";import"./border-Cyp14hOr.js";import"./variant-84WWR8Mc.js";import"./VImg-C-KWeV-r.js";import"./VMenu-Zz7coeTt.js";import"./filter-Bg__fOxl.js";import"./useAutocomplete-BCMXLyL7.js";import"./FSNumberField-C1qzD7Px.js";import"./FSMap-CdLqmlCe.js";import"./FSDialog-CnZF7QQ0.js";import"./map-CByULXJv.js";import"./rules-BNiP-M58.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DUUq_6gG.js";import"./times-CqUFey1a.js";import"./useDateFormat-ZPkpVwm_.js";import"./startOfDay-C4pDH4rb.js";const T=F({name:"MapAddressFieldEmptiedPart",setup(){const e=w(new M({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=V(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function $(e,t,r,D,P,O){return g(),b(E,null,{default:l(()=>[s(n,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=f=>e.address=f)},null,8,["label","modelValue"]),s(L,null,{default:l(()=>[B(S(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),s(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const k=v(T,[["render",$]]),C=`<template>
  <FSCol>
    <FSMapAddressField
      :label="$tr('ui.examples.address', 'Address')"
      icon="mdi-map-marker"
      v-model="address"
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

import { Address } from "@dative-gpi/foundation-shared-domain/models";

// Champ composé : vider une partie émet \`null\` et garde les autres affichées ; « Reset » (\`null\` venu du parent) vide
// tout le champ.
export default defineComponent({
  name: "MapAddressFieldEmptiedPart",
  setup() {
    const address = ref<Address | null>(new Address({
      placeId: "1",
      placeLabel: "Lyon",
      formattedAddress: "Lyon, France",
      locality: "Lyon",
      country: "France",
      latitude: 45.75,
      longitude: 4.85
    }));

    const valueLabel = computed((): string => address.value == null ? "null" : \`\${address.value.latitude}, \${address.value.longitude}\`);

    const onReset = (): void => {
      address.value = null;
    };

    return {
      address,
      valueLabel,
      onReset
    };
  }
});
<\/script>
`;x();const{expect:a}=__STORYBOOK_MODULE_TEST__,wt={title:"Shared/Components/MapAddressField",component:n,tags:["autodocs"],args:{icon:"mdi-map-marker"},argTypes:{...R(n)}},o={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>F({components:{FSMapAddressField:n,FSRow:_},inheritAttrs:!1,setup(){return{args:e}},template:`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      `})},i={render:()=>A(k),parameters:{controls:{disable:!0},docs:{source:{code:C}}},play:async({canvas:e,userEvent:t})=>{const r=await e.findByDisplayValue("45.75");await t.clear(r),await a(e.getByText("Value: null")).toBeVisible(),await a(e.getByDisplayValue("4.85")).toBeVisible(),await t.type(r,"45.7"),await a(await e.findByText("Value: 45.7, 4.85",{},{timeout:3e3})).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await a(await e.findByText("Value: null")).toBeVisible(),await a(r).toHaveValue(""),await a(e.queryByDisplayValue("4.85")).toBeNull()}},Vt=["MapAddressField","EmptiedPart"];var p,m,d;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    label: "",
    icon: "mdi-map-marker",
    color: "primary",
    modelValue: null
  },
  render: (args) =>
    defineComponent({
      components: { 
        FSMapAddressField,
        FSRow
      },
      inheritAttrs: false,
      setup() {
        return { args };
      },
      template: \`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      \`,
    }),
}`,...(d=(m=o.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var u,c,y;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => h(MapAddressFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: MapAddressFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const latitude = await canvas.findByDisplayValue("45.75");
    await userEvent.clear(latitude);
    await expect(canvas.getByText("Value: null")).toBeVisible();
    await expect(canvas.getByDisplayValue("4.85")).toBeVisible();
    await userEvent.type(latitude, "45.7");
    await expect(await canvas.findByText("Value: 45.7, 4.85", {}, { timeout: 3000 })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(latitude).toHaveValue("");
    await expect(canvas.queryByDisplayValue("4.85")).toBeNull();
  }
}`,...(y=(c=i.parameters)==null?void 0:c.docs)==null?void 0:y.source}}};export{i as EmptiedPart,o as MapAddressField,Vt as __namedExportsOrder,wt as default};
