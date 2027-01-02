import{ai as T,V as k,r as V,c as v,K as U,aD as K,an as w,ao as F,ap as P,aC as _,m as q,au as y,aq as B,az as I,aA as N,aB as z,b as f,B as M}from"./iframe-BZsqeLBb.js";import{_ as D}from"./FSAutocompleteField-BjB65kqN.js";import{F as W}from"./FSCol-8MuK0pJp.js";import{_ as E}from"./FSDivider-B2NNN02R.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-YGR9fB_t.js";import"./FSTextField-Bt2jfAa6.js";import"./FSBaseField-DwKxgV5T.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSRow-vPS4VLa_.js";import"./css-BAeeQ7f6.js";import"./useRules-plm0XYDq.js";import"./useColors-DeJ_VLVt.js";import"./VInput-BjY9aN0e.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./index-CcIoK1Hz.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./FSButton-2XzYpCLq.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSText-DdvOEDfn.js";import"./FSIcon-DWZ01_in.js";import"./FSCard-CncrDUIk.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./attrs-MHE5gvkP.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D4zO_1do.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CZwCX5d2.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-_9trcx1E.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./dialog-transition-7uW1tzuc.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./FSCheckbox-DMLQo9QW.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./FSRadio-B7lLCQMS.js";import"./VSelect-gyWdEDZn.js";import"./VList-CxKEJCWT.js";import"./border-BlNtXuF2.js";import"./variant-C0drAuqY.js";import"./VImg-BIJCW5vd.js";import"./VMenu-BwHkPzxJ.js";import"./filter-Br4YL1b9.js";const L=T({name:"FSAutocompleteTag",components:{FSAutocompleteField:D},props:{placeholder:{type:String,required:!1,default:null},items:{type:Array,required:!1,default:()=>[]},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:modelValue"],setup(e,{emit:o}){const{$tr:l}=k(),r=V([]),i=v(()=>e.items.concat(r.value)),d=v(()=>{var t;return!e.modelValue||e.modelValue.length===0?null:e.placeholder??l("autocomplete.tag.selecteds","{0} item(s) selected",((t=e.modelValue)==null?void 0:t.length)??0)}),a=t=>{o("update:modelValue",t==null?void 0:t.map(s=>i.value.find(c=>c.id===s)))},m=t=>{o("update:modelValue",[...e.modelValue??[],{id:K(),label:t,isCustom:!0}])},n=t=>{t.key==="Backspace"&&o("update:modelValue",[...e.modelValue??[]])};return U(()=>e.modelValue,t=>{var s;t&&(r.value=((s=e.modelValue)==null?void 0:s.filter(c=>c.isCustom))??[])},{immediate:!0}),{selectionPlaceholder:d,itemsWithTags:i,onUpdateModelValue:a,onAddItem:m,onKeydown:n}}});function O(e,o,l,r,i,d){var a;return y(),F(D,q({placeholder:e.selectionPlaceholder,items:e.itemsWithTags,showSearch:!0,multiple:!0,modelValue:(a=e.modelValue)==null?void 0:a.map(m=>m.id),"onUpdate:modelValue":e.onUpdateModelValue,"onAdd:item":e.onAddItem,onKeydown:e.onKeydown},e.$attrs),P({_:2},[_(e.$slots,(m,n)=>({name:n,fn:B(t=>[I(e.$slots,n,N(z(t)))])}))]),1040,["placeholder","items","modelValue","onUpdate:modelValue","onAdd:item","onKeydown"])}const g=w(L,[["render",O]]),R=T({name:"AutocompleteTagVariations",setup(){const e=[{id:"1",label:"Alpha",isCustom:!1},{id:"2",label:"Beta",isCustom:!1},{id:"3",label:"Charly",isCustom:!1}],o=V(null),l=V(null);return{items:e,value1:o,value2:l}}});function j(e,o,l,r,i,d){return y(),F(W,null,{default:B(()=>[f(g,{label:e.$tr("ui.examples.default-items-and-new-value","Default items and new value"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a)},null,8,["label","items","modelValue"]),f(E),f(g,{label:e.$tr("ui.examples.new-value","New value"),modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a)},null,8,["label","modelValue"])]),_:1})}const G=w(R,[["render",j]]),H=`<template>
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
`,ct={title:"Shared/Components/Input fields/AutocompleteTag",component:g,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},p={args:{label:"Tags"}},u={render:()=>M(G),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},ft=["Default","Variations"];var b,A,C;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Tags"
  }
}`,...(C=(A=p.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var S,h,$;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(AutocompleteTagVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTagVariationsSource } } }
}`,...($=(h=u.parameters)==null?void 0:h.docs)==null?void 0:$.source}}};export{p as Default,u as Variations,ft as __namedExportsOrder,ct as default};
