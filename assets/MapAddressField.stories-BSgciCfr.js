import{ai as V,r as S,c as k,an as R,au as M,ao as T,aq as u,b as c,av as C,aw as E,B as h,s as _}from"./iframe-BZsqeLBb.js";import{a as $}from"./properties-BMq2UD_t.js";import{F as d}from"./FSMapAddressField-BKN6xveI.js";import{_ as D}from"./FSRow-vPS4VLa_.js";import{A}from"./address-CE2z3AEI.js";import{_ as P}from"./FSButton-2XzYpCLq.js";import{F as q}from"./FSCol-8MuK0pJp.js";import{_ as O}from"./FSText-DdvOEDfn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-DZF46htA.js";import"./FSAutocompleteField-BjB65kqN.js";import"./FSSearchField-YGR9fB_t.js";import"./FSTextField-Bt2jfAa6.js";import"./FSBaseField-DwKxgV5T.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./useBreakpoints-Bqv-NghI.js";import"./useRules-plm0XYDq.js";import"./useColors-DeJ_VLVt.js";import"./VInput-BjY9aN0e.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./index-CcIoK1Hz.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./attrs-MHE5gvkP.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./intersectionObserver-jHE1q2RO.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D4zO_1do.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CZwCX5d2.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-_9trcx1E.js";import"./FSCard-CncrDUIk.js";import"./FSRouterLink-CMJTjIuI.js";import"./css-BAeeQ7f6.js";import"./VProgressCircular-D8NyXSEG.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./dialog-transition-7uW1tzuc.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./FSCheckbox-DMLQo9QW.js";import"./FSIcon-DWZ01_in.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./FSRadio-B7lLCQMS.js";import"./VSelect-gyWdEDZn.js";import"./VList-CxKEJCWT.js";import"./border-BlNtXuF2.js";import"./variant-C0drAuqY.js";import"./VImg-BIJCW5vd.js";import"./VMenu-BwHkPzxJ.js";import"./filter-Br4YL1b9.js";import"./useAutocomplete-Bzjhk7Ej.js";import"./FSNumberField-DRXudQ-T.js";import"./useCompositeValue-DL22r6B2.js";import"./FSMap-CBxZtc9v.js";import"./FSDialog-BDGLKYtN.js";import"./map-D8VRbiq9.js";import"./rules-B4RtoUUa.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-C2drMeIx.js";import"./times-CqUFey1a.js";import"./useDateFormat-CYsAyulJ.js";import"./startOfDay-C4pDH4rb.js";const U=V({name:"MapAddressFieldEmptiedPart",setup(){const e=S(new A({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=k(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function N(e,t,a,p,m,r){return M(),T(q,null,{default:u(()=>[c(d,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=o=>e.address=o)},null,8,["label","modelValue"]),c(O,null,{default:u(()=>[C(E(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),c(P,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const H=R(U,[["render",N]]),Y=`<template>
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
`;_();const{expect:n,fn:I,screen:X,waitFor:K}=__STORYBOOK_MODULE_TEST__,Rt={title:"Shared/Components/MapAddressField",component:d,tags:["autodocs"],args:{icon:"mdi-map-marker"},argTypes:{...$(d)}},i={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>V({components:{FSMapAddressField:d,FSRow:D},inheritAttrs:!1,setup(){return{args:e}},template:`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      `})},s={render:()=>h(H),parameters:{controls:{disable:!0},docs:{source:{code:Y}}},play:async({canvas:e,userEvent:t})=>{const a=await e.findByDisplayValue("45.75");await t.clear(a),await n(e.getByText("Value: null")).toBeVisible(),await n(e.getByDisplayValue("4.85")).toBeVisible(),await t.type(a,"45.7"),await n(await e.findByText("Value: 45.7, 4.85",{},{timeout:3e3})).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await n(await e.findByText("Value: null")).toBeVisible(),await n(a).toHaveValue(""),await n(e.queryByDisplayValue("4.85")).toBeNull()}},l={args:{label:"Address",modelValue:new A({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85}),"onUpdate:modelValue":I()},play:async({args:e,canvas:t,userEvent:a})=>{const p=await t.findByTitle("Address"),m=p.closest(".leaflet-container"),r=()=>p.getBoundingClientRect().left,o=r();await a.pointer([{keys:"[MouseLeft>]",target:m,coords:{clientX:300,clientY:100}},{target:m,coords:{clientX:400,clientY:100}},{keys:"[/MouseLeft]"}]),await a.click(t.getByRole("combobox"));const x=await X.findByText("Dative, Rue de Norvège, Colombier-Saugnieu, France");await n(r()).toBe(o+100),await n(e["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(x),await K(()=>n(Math.abs(r()-o)).toBeLessThanOrEqual(1))}},Mt=["MapAddressField","EmptiedPart","DraggedMap"];var y,f,g;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(L=(b=l.parameters)==null?void 0:b.docs)==null?void 0:L.source}}};export{l as DraggedMap,s as EmptiedPart,i as MapAddressField,Mt as __namedExportsOrder,Rt as default};
