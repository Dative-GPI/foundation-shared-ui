import{ah as T,V as D,r as V,c as v,K as U,aC as K,am as w,an as y,ao as P,aB as _,m as q,at as F,ap as B,ay as I,az as N,aA as z,b as f,B as M}from"./iframe-CBSP965r.js";import{_ as k}from"./FSAutocompleteField-CoqQ-U1L.js";import{F as W}from"./FSCol-C6hAAl5_.js";import{_ as E}from"./FSDivider-PeXeu37P.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-C2-W5Czl.js";import"./FSTextField-bvyGMNxG.js";import"./FSBaseField-iElY2A4s.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSRow-BKKDkAVt.js";import"./css-CZjRhrIJ.js";import"./useRules-DHEvbS3S.js";import"./useColors-B9Ga33B2.js";import"./VInput-BVzWMLQy.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./FSButton-CYG9BlzJ.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSText-al-eTlJz.js";import"./FSIcon-BX4CHYfq.js";import"./FSCard-Du7tz7Zp.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";import"./attrs-MHE5gvkP.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CtBmc7AS.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-hwPkcA2U.js";import"./VDialog-B7LUOe3Y.js";import"./VOverlay-HjrGNQ60.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./dialog-transition-zJH15o0d.js";import"./FSSlideGroup-CfR2b6Zk.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./VSlideGroup-BHwcKWNJ.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./FSToggleSet-LhM5myRm.js";import"./FSWrapGroup-DAG8KBSw.js";import"./FSCheckbox-Bzy5CU0a.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./index-ALzfwDaQ.js";import"./FSFadeOut-YGyWmHQL.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./FSRadio-BFgghQEm.js";import"./VSelect-wYGUmG8B.js";import"./VList-BAgZ15fx.js";import"./border-Dy1r9YLN.js";import"./variant-DDZTu_MN.js";import"./VImg-CfkcXqpR.js";import"./VMenu-bmi8pWVg.js";import"./filter-DVvxZtTd.js";const L=T({name:"FSAutocompleteTag",components:{FSAutocompleteField:k},props:{placeholder:{type:String,required:!1,default:null},items:{type:Array,required:!1,default:()=>[]},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:modelValue"],setup(e,{emit:o}){const{$tr:l}=D(),r=V([]),m=v(()=>e.items.concat(r.value)),d=v(()=>{var t;return!e.modelValue||e.modelValue.length===0?null:e.placeholder??l("autocomplete.tag.selecteds","{0} item(s) selected",((t=e.modelValue)==null?void 0:t.length)??0)}),a=t=>{o("update:modelValue",t==null?void 0:t.map(s=>m.value.find(c=>c.id===s)))},i=t=>{o("update:modelValue",[...e.modelValue??[],{id:K(),label:t,isCustom:!0}])},n=t=>{t.key==="Backspace"&&o("update:modelValue",[...e.modelValue??[]])};return U(()=>e.modelValue,t=>{var s;t&&(r.value=((s=e.modelValue)==null?void 0:s.filter(c=>c.isCustom))??[])},{immediate:!0}),{selectionPlaceholder:d,itemsWithTags:m,onUpdateModelValue:a,onAddItem:i,onKeydown:n}}});function O(e,o,l,r,m,d){var a;return F(),y(k,q({placeholder:e.selectionPlaceholder,items:e.itemsWithTags,showSearch:!0,multiple:!0,modelValue:(a=e.modelValue)==null?void 0:a.map(i=>i.id),"onUpdate:modelValue":e.onUpdateModelValue,"onAdd:item":e.onAddItem,onKeydown:e.onKeydown},e.$attrs),P({_:2},[_(e.$slots,(i,n)=>({name:n,fn:B(t=>[I(e.$slots,n,N(z(t)))])}))]),1040,["placeholder","items","modelValue","onUpdate:modelValue","onAdd:item","onKeydown"])}const g=w(L,[["render",O]]),R=T({name:"AutocompleteTagVariations",setup(){const e=[{id:"1",label:"Alpha",isCustom:!1},{id:"2",label:"Beta",isCustom:!1},{id:"3",label:"Charly",isCustom:!1}],o=V(null),l=V(null);return{items:e,value1:o,value2:l}}});function j(e,o,l,r,m,d){return F(),y(W,null,{default:B(()=>[f(g,{label:e.$tr("ui.examples.default-items-and-new-value","Default items and new value"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a)},null,8,["label","items","modelValue"]),f(E),f(g,{label:e.$tr("ui.examples.new-value","New value"),modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a)},null,8,["label","modelValue"])]),_:1})}const G=w(R,[["render",j]]),H=`<template>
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
`,dt={title:"Shared/Components/Input fields/AutocompleteTag",component:g,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},p={args:{label:"Tags"}},u={render:()=>M(G),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},ct=["Default","Variations"];var b,A,C;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Tags"
  }
}`,...(C=(A=p.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var h,S,$;u.parameters={...u.parameters,docs:{...(h=u.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(AutocompleteTagVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTagVariationsSource } } }
}`,...($=(S=u.parameters)==null?void 0:S.docs)==null?void 0:$.source}}};export{p as Default,u as Variations,ct as __namedExportsOrder,dt as default};
