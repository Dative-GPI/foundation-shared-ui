import{ah as V,r as S,c as k,am as R,at as M,an as T,ap as u,b as c,au as h,av as C,B as E,s as _}from"./iframe-DMYeYGUI.js";import{a as $}from"./properties-BMq2UD_t.js";import{F as d}from"./FSMapAddressField-DKYDgzjx.js";import{_ as D}from"./FSRow-C_o03QhH.js";import{A}from"./address-CE2z3AEI.js";import{_ as P}from"./FSButton-ByS4w4re.js";import{F as O}from"./FSCol-BAoOJJGY.js";import{_ as U}from"./FSText-DtkbyUf5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-BV4cF9sX.js";import"./FSAutocompleteField-rygul7K9.js";import"./FSSearchField-l5YQYjLe.js";import"./FSTextField-BtIgteeK.js";import"./FSBaseField-B_yJFUU3.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./useBreakpoints-BF_J-0dC.js";import"./useRules-C1gKk26w.js";import"./useColors-DPZe6YlA.js";import"./VInput-DZksS4DW.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./index-CpWU_abl.js";import"./transition-DgG61vSp.js";import"./density-bXHmPrqM.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./VLabel-A79vZljK.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./intersectionObserver-CPraYNp9.js";import"./anchor-BY-X7c2p.js";import"./rounded-BH-_3Qwa.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./forwardRefs-C-GTDzx5.js";import"./index-ChzSqQ1s.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CEwevAbt.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./css-BLbJ5VdS.js";import"./VProgressCircular-tUgnyFMv.js";import"./VDialog-DGvQS_6q.js";import"./VOverlay-BU23YekE.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./dialog-transition-BwFOtVkb.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./VSlideGroup-trmmPi5N.js";import"./group-wHAUaqiu.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSToggleSet-C0Aunw5S.js";import"./FSWrapGroup-DaM_tMpK.js";import"./FSCheckbox-YALrUOol.js";import"./FSIcon-BOJAtHr8.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./index-BSYlTBKE.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./FSRadio--Zbjwd4D.js";import"./VSelect-D1_2wJq0.js";import"./VList-FIqIgGLx.js";import"./border-BD0_9vYZ.js";import"./variant-B6DrS7vZ.js";import"./VImg-DJXOUpAT.js";import"./VMenu-DfmMXha7.js";import"./filter-DTMpn49F.js";import"./useAutocomplete-CEV5DwBh.js";import"./FSNumberField-Diw_qVkF.js";import"./useCompositeValue-yre2O-YH.js";import"./FSMap-DlNi_2aB.js";import"./FSDialog-BQj-A4NX.js";import"./map-Z0N346y9.js";import"./rules-BL1-4wYM.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-fh2McBJh.js";import"./times-CqUFey1a.js";import"./useDateFormat-Co9FU49c.js";import"./startOfDay-C4pDH4rb.js";const q=V({name:"MapAddressFieldEmptiedPart",setup(){const e=S(new A({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=k(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function N(e,t,a,p,m,r){return M(),T(O,null,{default:u(()=>[c(d,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=o=>e.address=o)},null,8,["label","modelValue"]),c(U,null,{default:u(()=>[h(C(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),c(P,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const H=R(q,[["render",N]]),Y=`<template>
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
      `})},s={render:()=>E(H),parameters:{controls:{disable:!0},docs:{source:{code:Y}}},play:async({canvas:e,userEvent:t})=>{const a=await e.findByDisplayValue("45.75");await t.clear(a),await n(e.getByText("Value: null")).toBeVisible(),await n(e.getByDisplayValue("4.85")).toBeVisible(),await t.type(a,"45.7"),await n(await e.findByText("Value: 45.7, 4.85",{},{timeout:3e3})).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await n(await e.findByText("Value: null")).toBeVisible(),await n(a).toHaveValue(""),await n(e.queryByDisplayValue("4.85")).toBeNull()}},l={args:{label:"Address",modelValue:new A({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85}),"onUpdate:modelValue":I()},play:async({args:e,canvas:t,userEvent:a})=>{const p=await t.findByTitle("Address"),m=p.closest(".leaflet-container"),r=()=>p.getBoundingClientRect().left,o=r();await a.pointer([{keys:"[MouseLeft>]",target:m,coords:{clientX:300,clientY:100}},{target:m,coords:{clientX:400,clientY:100}},{keys:"[/MouseLeft]"}]),await a.click(t.getByRole("combobox"));const x=await X.findByText("Dative, Rue de Norvège, Colombier-Saugnieu, France");await n(r()).toBe(o+100),await n(e["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(x),await K(()=>n(Math.abs(r()-o)).toBeLessThanOrEqual(1))}},Rt=["MapAddressField","EmptiedPart","DraggedMap"];var y,f,g;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
