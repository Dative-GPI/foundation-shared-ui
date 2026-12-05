import{ag as T,S as U,r as V,c as v,Q as B,ax as P,ah as w,ai as F,aj as _,aw as K,m as q,ao as y,ak as k,at as I,au as N,av as M,b as f,A as W}from"./iframe-ChWg1bO0.js";import{_ as D}from"./FSAutocompleteField-BTb3iX0_.js";import{F as j}from"./FSCol-COe1NFk4.js";import{_ as z}from"./FSDivider-Bmvk-BB1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-DC-5lJLz.js";import"./FSTextField-BGq8d6Ay.js";import"./FSBaseField-DFU7FU2i.js";import"./FSSpan-77fyAZvC.js";import"./useBreakpoints-CwUsbGmo.js";import"./useSlots-DBH3ABeW.js";import"./FSRow-BXp5ti0G.js";import"./css-COcwi08l.js";import"./useColors-is7B3m9j.js";import"./FSButton-BMjJkItZ.js";import"./FSRouterLink-CF3ryPgf.js";import"./FSText-jFLrOBk9.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./FSCard-B5u5-E6q.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";import"./attrs-MHE5gvkP.js";import"./useRules-BMprzCjs.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./index-rGAyaoUO.js";import"./transition-DD5wxsg9.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./density-OKRASUA3.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./anchor-CQZdfAWC.js";import"./rounded-BtWJHexY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C3GIxot4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DPanDaW9.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-u85pzc75.js";import"./VDialog-BIon7CHk.js";import"./VOverlay-BWkKAeCC.js";import"./lazy-BBSqAJOU.js";import"./router-3JlcL8q3.js";import"./scopeId-Dxhno8kZ.js";import"./dialog-transition-BGdvd8qK.js";import"./FSSlideGroup-DuOnX67f.js";import"./FSButtonNextIcon-BDvP7Ief.js";import"./VSlideGroup-DsiII2Cc.js";import"./group-DT13Ga8j.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./FSToggleSet-CG2c8TXw.js";import"./FSWrapGroup-B_k_hfdr.js";import"./FSCheckbox-CIwd1V_q.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./index-DhraZP1z.js";import"./FSFadeOut-DQpD8SKh.js";import"./FSLoader-g1qUD_xw.js";import"./elevation-DiSDk9It.js";import"./FSRadio-cYyte10Q.js";import"./VSelect-BCcQpbsa.js";import"./VList-D9kmvnW6.js";import"./border-aqeOBM0u.js";import"./variant-CLeNVKZN.js";import"./VImg-C0XMNFpw.js";import"./VMenu-Bxg0CHHZ.js";import"./filter-B5kx70Yo.js";const E=T({name:"FSAutocompleteTag",components:{FSAutocompleteField:D},props:{placeholder:{type:String,required:!1,default:null},items:{type:Array,required:!1,default:()=>[]},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:modelValue"],setup(e,{emit:o}){const{$tr:l}=U(),r=V([]),i=v(()=>e.items.concat(r.value)),d=v(()=>{var t;return!e.modelValue||e.modelValue.length===0?null:e.placeholder??l("autocomplete.tag.selecteds","{0} item(s) selected",((t=e.modelValue)==null?void 0:t.length)??0)}),a=t=>{o("update:modelValue",t==null?void 0:t.map(s=>i.value.find(c=>c.id===s)))},m=t=>{o("update:modelValue",[...e.modelValue??[],{id:P(),label:t,isCustom:!0}])},n=t=>{t.key==="Backspace"&&o("update:modelValue",[...e.modelValue??[]])};return B(()=>e.modelValue,t=>{var s;t&&(r.value=((s=e.modelValue)==null?void 0:s.filter(c=>c.isCustom))??[])},{immediate:!0}),{selectionPlaceholder:d,itemsWithTags:i,onUpdateModelValue:a,onAddItem:m,onKeydown:n}}});function L(e,o,l,r,i,d){var a;return y(),F(D,q({placeholder:e.selectionPlaceholder,items:e.itemsWithTags,showSearch:!0,multiple:!0,modelValue:(a=e.modelValue)==null?void 0:a.map(m=>m.id),"onUpdate:modelValue":e.onUpdateModelValue,"onAdd:item":e.onAddItem,onKeydown:e.onKeydown},e.$attrs),_({_:2},[K(e.$slots,(m,n)=>({name:n,fn:k(t=>[I(e.$slots,n,N(M(t)))])}))]),1040,["placeholder","items","modelValue","onUpdate:modelValue","onAdd:item","onKeydown"])}const g=w(E,[["render",L]]),O=T({name:"AutocompleteTagVariations",setup(){const e=[{id:"1",label:"Alpha",isCustom:!1},{id:"2",label:"Beta",isCustom:!1},{id:"3",label:"Charly",isCustom:!1}],o=V(null),l=V(null);return{items:e,value1:o,value2:l}}});function Q(e,o,l,r,i,d){return y(),F(j,null,{default:k(()=>[f(g,{label:e.$tr("ui.examples.default-items-and-new-value","Default items and new value"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a)},null,8,["label","items","modelValue"]),f(z),f(g,{label:e.$tr("ui.examples.new-value","New value"),modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a)},null,8,["label","modelValue"])]),_:1})}const R=w(O,[["render",Q]]),G=`<template>
  <FSCol>
    <FSAutocompleteTag
      :label="$tr('ui.examples.default-items-and-new-value', 'Default items and new value')"
      :items="items"
      v-model="value1"
    />
    <FSDivider />
    <FSAutocompleteTag
      :label="$tr('ui.examples.new-value', 'New value')"
      v-model="value2"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AutocompleteTagVariations",
  setup() {
    const items = [
      {id: "1", label: "Alpha" , isCustom: false},
      {id: "2", label: "Beta"  , isCustom: false},
      {id: "3", label: "Charly", isCustom: false}
    ];
    const value1 = ref<{ id: string; label: string; isCustom: boolean }[] | null>(null);
    const value2 = ref<{ id: string; label: string; isCustom: boolean }[] | null>(null);

    return {
      items,
      value1,
      value2
    };
  }
});
<\/script>
`,pt={title:"Shared/Components/Input fields/AutocompleteTag",component:g,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},u={args:{label:"Tags"}},p={render:()=>W(R),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},dt=["Default","Variations"];var b,A,C;u.parameters={...u.parameters,docs:{...(b=u.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Tags"
  }
}`,...(C=(A=u.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var S,h,$;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(AutocompleteTagVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTagVariationsSource } } }
}`,...($=(h=p.parameters)==null?void 0:h.docs)==null?void 0:$.source}}};export{u as Default,p as Variations,dt as __namedExportsOrder,pt as default};
