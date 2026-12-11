import{ac as F,r as w,c as V,ah as v,ao as b,ai as g,ak as l,b as s,ap as B,aq as S,B as A,s as x}from"./iframe-DYrOfB0-.js";import{a as R}from"./properties-BMq2UD_t.js";import{F as n}from"./FSMapAddressField-BlvPdd0D.js";import{_}from"./FSRow-CngEgrH8.js";import{A as M}from"./address-CE2z3AEI.js";import{_ as h}from"./FSButton-DTKiSQgP.js";import{F as E}from"./FSCol-DmvFj65y.js";import{_ as L}from"./FSText-MVCHgY9z.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-CE2MfV2-.js";import"./FSAutocompleteField-Dybfa9cB.js";import"./FSSearchField-BSjEX7qz.js";import"./FSTextField-Dw2lc1iA.js";import"./FSBaseField-DMMkpiF2.js";import"./FSSpan-De6pWvYa.js";import"./useBreakpoints-By5wChpW.js";import"./useSlots-rzjKwVv1.js";import"./useRules-CeVomHsU.js";import"./useColors-Da6DB1f5.js";import"./VInput-B-4dh-n6.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./index-BZmU3gUN.js";import"./transition-BBC3DTGV.js";import"./density-B5-Jnt1p.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./VLabel-Dz5LA2CW.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./intersectionObserver-DA1T39dV.js";import"./anchor-CohdFJn6.js";import"./rounded-CH54MlZ8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B55PBrFR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BAgk6rcu.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-Bk76Bq4s.js";import"./FSCard-2vAhYZlM.js";import"./FSRouterLink-UhHVjO7M.js";import"./css-DgSz3KQb.js";import"./VProgressCircular-B-ztZj6o.js";import"./VDialog-pX8sYBrv.js";import"./VOverlay-3qQCghCn.js";import"./lazy-B1THSnbk.js";import"./router-J_LcR9uA.js";import"./scopeId-CYpU7zqZ.js";import"./dialog-transition-BR_t5EYr.js";import"./FSSlideGroup-DmwH1h3C.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./VSlideGroup-CKm7I6_N.js";import"./group-Cjp5G90B.js";import"./VSlideGroupItem-7n3N_k3E.js";import"./FSToggleSet-00Jtmav4.js";import"./FSWrapGroup-BZZ-PWLQ.js";import"./FSCheckbox-DepDDl28.js";import"./FSIcon-DBU9YXSn.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./index-Qb3EliSM.js";import"./FSFadeOut-B8XsoSHY.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./FSRadio-6psmSuXA.js";import"./VSelect-BROpFTIM.js";import"./VList-B3TUcUEW.js";import"./border-BdGu89EY.js";import"./variant-DJNjMTiY.js";import"./VImg-DWjBSeFs.js";import"./VMenu-BZwURk7r.js";import"./filter-BLJ77kqS.js";import"./useAutocomplete-DJPJQK2C.js";import"./FSNumberField-BeOLz4Bq.js";import"./useCompositeValue-BtvQJ-Nw.js";import"./FSMap-ChpQJDSt.js";import"./FSDialog-Cq1WS-3l.js";import"./map-BgytlKK4.js";import"./rules-CAjrJp_G.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CKvAB1hw.js";import"./times-CqUFey1a.js";import"./useDateFormat-XUJC3DPm.js";import"./startOfDay-C4pDH4rb.js";const T=F({name:"MapAddressFieldEmptiedPart",setup(){const e=w(new M({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=V(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function $(e,t,r,D,P,O){return b(),g(E,null,{default:l(()=>[s(n,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=f=>e.address=f)},null,8,["label","modelValue"]),s(L,null,{default:l(()=>[B(S(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),s(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const k=v(T,[["render",$]]),C=`<template>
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
`;x();const{expect:a}=__STORYBOOK_MODULE_TEST__,Vt={title:"Shared/Components/MapAddressField",component:n,tags:["autodocs"],args:{icon:"mdi-map-marker"},argTypes:{...R(n)}},o={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>F({components:{FSMapAddressField:n,FSRow:_},inheritAttrs:!1,setup(){return{args:e}},template:`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      `})},i={render:()=>A(k),parameters:{controls:{disable:!0},docs:{source:{code:C}}},play:async({canvas:e,userEvent:t})=>{const r=await e.findByDisplayValue("45.75");await t.clear(r),await a(e.getByText("Value: null")).toBeVisible(),await a(e.getByDisplayValue("4.85")).toBeVisible(),await t.type(r,"45.7"),await a(await e.findByText("Value: 45.7, 4.85",{},{timeout:3e3})).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await a(await e.findByText("Value: null")).toBeVisible(),await a(r).toHaveValue(""),await a(e.queryByDisplayValue("4.85")).toBeNull()}},vt=["MapAddressField","EmptiedPart"];var p,m,d;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(y=(c=i.parameters)==null?void 0:c.docs)==null?void 0:y.source}}};export{i as EmptiedPart,o as MapAddressField,vt as __namedExportsOrder,Vt as default};
