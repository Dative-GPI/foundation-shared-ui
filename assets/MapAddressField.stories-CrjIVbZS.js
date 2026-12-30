import{ag as V,r as S,c as k,al as R,as as M,am as T,ao as u,b as c,at as C,au as E,B as h,s as _}from"./iframe-CkBeCRg1.js";import{a as $}from"./properties-BMq2UD_t.js";import{F as d}from"./FSMapAddressField-DMtdT7d8.js";import{_ as D}from"./FSRow-pvQOH7xM.js";import{A}from"./address-CE2z3AEI.js";import{_ as P}from"./FSButton-DibsBrvU.js";import{F as O}from"./FSCol-DuxGvjN4.js";import{_ as U}from"./FSText-CyKReT4f.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-CaQJJS76.js";import"./FSAutocompleteField-C1RegpxZ.js";import"./FSSearchField-BD719pDb.js";import"./FSTextField-Bvg3PDbf.js";import"./FSBaseField-CP8PArWt.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./useBreakpoints-BTX2vj2k.js";import"./useRules-C3IZK6GJ.js";import"./useColors-DXDGzb1e.js";import"./VInput-CStiaVpG.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./index-CDns08Hh.js";import"./transition-DIJeF4Y_.js";import"./density-CmXovJGs.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./VLabel-fAt9ms3k.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./intersectionObserver-CbgPjvW6.js";import"./anchor-CeiV1w57.js";import"./rounded-5pa_Yr3u.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dc-Krd6_.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-3J56CBo6.js";import"./FSCard-B4zJhfCb.js";import"./FSRouterLink-CsvEWju6.js";import"./css-BsKJOKfv.js";import"./VProgressCircular-BU66BvjH.js";import"./VDialog-CRXiEEZ-.js";import"./VOverlay-Ci3oKc1-.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./dialog-transition-UweVePck.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./VSlideGroup-CY3ob_ic.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSToggleSet-DQrYcJUh.js";import"./FSWrapGroup-C6MTPZwp.js";import"./FSCheckbox-C3rMB51p.js";import"./FSIcon-rdcTBtW6.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./index-CnZgQ0jw.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./FSRadio-B-4Kg8fs.js";import"./VSelect-Dr2SkROj.js";import"./VList-CahlOJM2.js";import"./border-BXlwZ-YJ.js";import"./variant-DgP50nPh.js";import"./VImg-iqPmkQz6.js";import"./VMenu-CGYtmB1Y.js";import"./filter-DjJHCnPl.js";import"./useAutocomplete-BfYa03CZ.js";import"./FSNumberField-CnGApnt3.js";import"./useCompositeValue-D_T11gPv.js";import"./FSMap-DWJs8hRm.js";import"./FSDialog-B5F077Ri.js";import"./map-CThdx-VU.js";import"./rules-kSexWawe.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-UwKkIkY8.js";import"./times-CqUFey1a.js";import"./useDateFormat-Bcmp5pMr.js";import"./startOfDay-C4pDH4rb.js";const q=V({name:"MapAddressFieldEmptiedPart",setup(){const e=S(new A({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=k(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function N(e,t,a,p,m,r){return M(),T(O,null,{default:u(()=>[c(d,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=o=>e.address=o)},null,8,["label","modelValue"]),c(U,null,{default:u(()=>[C(E(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),c(P,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const H=R(q,[["render",N]]),Y=`<template>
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
`;_();const{expect:n,fn:I,screen:X,waitFor:K}=__STORYBOOK_MODULE_TEST__,kt={title:"Shared/Components/MapAddressField",component:d,tags:["autodocs"],args:{icon:"mdi-map-marker"},argTypes:{...$(d)}},i={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>V({components:{FSMapAddressField:d,FSRow:D},inheritAttrs:!1,setup(){return{args:e}},template:`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      `})},s={render:()=>h(H),parameters:{controls:{disable:!0},docs:{source:{code:Y}}},play:async({canvas:e,userEvent:t})=>{const a=await e.findByDisplayValue("45.75");await t.clear(a),await n(e.getByText("Value: null")).toBeVisible(),await n(e.getByDisplayValue("4.85")).toBeVisible(),await t.type(a,"45.7"),await n(await e.findByText("Value: 45.7, 4.85",{},{timeout:3e3})).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await n(await e.findByText("Value: null")).toBeVisible(),await n(a).toHaveValue(""),await n(e.queryByDisplayValue("4.85")).toBeNull()}},l={args:{label:"Address",modelValue:new A({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85}),"onUpdate:modelValue":I()},play:async({args:e,canvas:t,userEvent:a})=>{const p=await t.findByTitle("Address"),m=p.closest(".leaflet-container"),r=()=>p.getBoundingClientRect().left,o=r();await a.pointer([{keys:"[MouseLeft>]",target:m,coords:{clientX:300,clientY:100}},{target:m,coords:{clientX:400,clientY:100}},{keys:"[/MouseLeft]"}]),await a.click(t.getByRole("combobox"));const x=await X.findByText("Dative, Rue de Norvège, Colombier-Saugnieu, France");await n(r()).toBe(o+100),await n(e["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(x),await K(()=>n(Math.abs(r()-o)).toBeLessThanOrEqual(1))}},Rt=["MapAddressField","EmptiedPart","DraggedMap"];var y,f,g;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(g=(f=i.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var w,F,v;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(v=(F=s.parameters)==null?void 0:F.docs)==null?void 0:v.source}}};var B,b,L;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: "Address",
    modelValue: new Address({
      placeId: "1",
      placeLabel: "Lyon",
      formattedAddress: "Lyon, France",
      locality: "Lyon",
      country: "France",
      latitude: 45.75,
      longitude: 4.85
    }),
    "onUpdate:modelValue": fn()
  },
  play: async ({ args, canvas, userEvent }) => {
    // La carte s'ouvre centrée sur l'adresse : la position de départ du marqueur est le centre.
    const marker = await canvas.findByTitle("Address");
    const map = marker.closest(".leaflet-container") as HTMLElement;
    const markerLeft = () => marker.getBoundingClientRect().left;
    const centerLeft = markerLeft();

    // Un seul mouvement de souris, donc sans élan : la carte annonce son nouveau centre dès que le bouton est relâché.
    await userEvent.pointer([
      { keys: "[MouseLeft>]", target: map, coords: { clientX: 300, clientY: 100 } },
      { target: map, coords: { clientX: 400, clientY: 100 } },
      { keys: "[/MouseLeft]" }
    ]);
    await userEvent.click(canvas.getByRole("combobox"));
    const place = await screen.findByText("Dative, Rue de Norvège, Colombier-Saugnieu, France");
    await expect(markerLeft()).toBe(centerLeft + 100);
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();

    await userEvent.click(place);
    await waitFor(() => expect(Math.abs(markerLeft() - centerLeft)).toBeLessThanOrEqual(1));
  }
}`,...(L=(b=l.parameters)==null?void 0:b.docs)==null?void 0:L.source}}};export{l as DraggedMap,s as EmptiedPart,i as MapAddressField,Rt as __namedExportsOrder,kt as default};
