import{ah as V,r as S,c as k,am as R,at as M,an as T,ap as u,b as c,au as h,av as C,B as E,s as _}from"./iframe-CBSP965r.js";import{a as $}from"./properties-BMq2UD_t.js";import{F as d}from"./FSMapAddressField-DK68Pop6.js";import{_ as D}from"./FSRow-BKKDkAVt.js";import{A}from"./address-CE2z3AEI.js";import{_ as P}from"./FSButton-CYG9BlzJ.js";import{F as O}from"./FSCol-C6hAAl5_.js";import{_ as U}from"./FSText-al-eTlJz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-kCNj7g4g.js";import"./FSAutocompleteField-CoqQ-U1L.js";import"./FSSearchField-C2-W5Czl.js";import"./FSTextField-bvyGMNxG.js";import"./FSBaseField-iElY2A4s.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./useRules-DHEvbS3S.js";import"./useColors-B9Ga33B2.js";import"./VInput-BVzWMLQy.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./attrs-MHE5gvkP.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./intersectionObserver-C9Rszfpe.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CtBmc7AS.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-hwPkcA2U.js";import"./FSCard-Du7tz7Zp.js";import"./FSRouterLink-BSvu3ADS.js";import"./css-CZjRhrIJ.js";import"./VProgressCircular-PvWtt3gy.js";import"./VDialog-B7LUOe3Y.js";import"./VOverlay-HjrGNQ60.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./dialog-transition-zJH15o0d.js";import"./FSSlideGroup-CfR2b6Zk.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./VSlideGroup-BHwcKWNJ.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./FSToggleSet-LhM5myRm.js";import"./FSWrapGroup-DAG8KBSw.js";import"./FSCheckbox-Bzy5CU0a.js";import"./FSIcon-BX4CHYfq.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./index-ALzfwDaQ.js";import"./FSFadeOut-YGyWmHQL.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./FSRadio-BFgghQEm.js";import"./VSelect-wYGUmG8B.js";import"./VList-BAgZ15fx.js";import"./border-Dy1r9YLN.js";import"./variant-DDZTu_MN.js";import"./VImg-CfkcXqpR.js";import"./VMenu-bmi8pWVg.js";import"./filter-DVvxZtTd.js";import"./useAutocomplete-DtvQAgcc.js";import"./FSNumberField-DVUcXYdq.js";import"./useCompositeValue-Bja54LDy.js";import"./FSMap-DTvckHBc.js";import"./FSDialog-BymzCjYf.js";import"./map-DhCYA_yA.js";import"./rules-COZPApQQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BeW6KA-g.js";import"./times-CqUFey1a.js";import"./useDateFormat-BlSuDAB4.js";import"./startOfDay-C4pDH4rb.js";const q=V({name:"MapAddressFieldEmptiedPart",setup(){const e=S(new A({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=k(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function N(e,t,a,p,m,r){return M(),T(O,null,{default:u(()=>[c(d,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=o=>e.address=o)},null,8,["label","modelValue"]),c(U,null,{default:u(()=>[h(C(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),c(P,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const H=R(q,[["render",N]]),Y=`<template>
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
