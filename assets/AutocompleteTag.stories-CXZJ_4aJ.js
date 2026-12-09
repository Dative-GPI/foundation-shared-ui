import{ag as T,U as B,r as V,c as v,R as D,ax as P,ah as w,ai as F,aj as _,aw as K,m as q,ao as y,ak as k,at as I,au as N,av as M,b as f,B as R}from"./iframe-CpDIKE2Z.js";import{_ as U}from"./FSAutocompleteField-CLJnN_Ec.js";import{F as W}from"./FSCol-DM-J39u1.js";import{_ as j}from"./FSDivider-BHc_RW7x.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BPic2_yk.js";import"./FSTextField-DEzcnsux.js";import"./FSBaseField-BBLEgP6r.js";import"./FSSpan-BxheYAw6.js";import"./useBreakpoints-DKl2tYbW.js";import"./useSlots-DX8zQT0g.js";import"./FSRow-D5S1YHua.js";import"./css-jWT5Crki.js";import"./useRules-Br0PdBxG.js";import"./useColors-XCLOboem.js";import"./VInput-DIv0MFvC.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./index-DKawZ-AP.js";import"./transition-BWXIfkkm.js";import"./density-mEOx1O6m.js";import"./FSButton-BBG0Vx0J.js";import"./FSRouterLink-Dks8Xst3.js";import"./FSText-BYQC3Ic2.js";import"./FSIcon-Cv5b5_mw.js";import"./FSCard-Ds5lcq4K.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./anchor-uh2kJOsq.js";import"./rounded-Bk_lWwAF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D8nFqSiv.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-TnD9Fu3j.js";import"./VDialog-DVDVuzKx.js";import"./VOverlay-BbSDkhdW.js";import"./lazy-C2Ebb5Qb.js";import"./router-CtJoThph.js";import"./scopeId-DyA9QDIL.js";import"./dialog-transition-asC3KTIY.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./VSlideGroup-B0ZZC1ea.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSToggleSet-CyGP23wJ.js";import"./FSWrapGroup-BfNYhfLG.js";import"./FSCheckbox-EH6KnLE1.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./index-wFYRIKRa.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./FSRadio-CYJjJZsj.js";import"./VSelect-XmCefNUN.js";import"./VList-BNtbePWE.js";import"./border-D4RMkb9B.js";import"./variant-D6nKxsqG.js";import"./VImg-B9p2f7Ku.js";import"./VMenu-D8AKSLLQ.js";import"./filter-DOEP_z0U.js";const z=T({name:"FSAutocompleteTag",components:{FSAutocompleteField:U},props:{placeholder:{type:String,required:!1,default:null},items:{type:Array,required:!1,default:()=>[]},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:modelValue"],setup(e,{emit:o}){const{$tr:l}=B(),r=V([]),i=v(()=>e.items.concat(r.value)),d=v(()=>{var t;return!e.modelValue||e.modelValue.length===0?null:e.placeholder??l("autocomplete.tag.selecteds","{0} item(s) selected",((t=e.modelValue)==null?void 0:t.length)??0)}),a=t=>{o("update:modelValue",t==null?void 0:t.map(s=>i.value.find(c=>c.id===s)))},m=t=>{o("update:modelValue",[...e.modelValue??[],{id:P(),label:t,isCustom:!0}])},n=t=>{t.key==="Backspace"&&o("update:modelValue",[...e.modelValue??[]])};return D(()=>e.modelValue,t=>{var s;t&&(r.value=((s=e.modelValue)==null?void 0:s.filter(c=>c.isCustom))??[])},{immediate:!0}),{selectionPlaceholder:d,itemsWithTags:i,onUpdateModelValue:a,onAddItem:m,onKeydown:n}}});function E(e,o,l,r,i,d){var a;return y(),F(U,q({placeholder:e.selectionPlaceholder,items:e.itemsWithTags,showSearch:!0,multiple:!0,modelValue:(a=e.modelValue)==null?void 0:a.map(m=>m.id),"onUpdate:modelValue":e.onUpdateModelValue,"onAdd:item":e.onAddItem,onKeydown:e.onKeydown},e.$attrs),_({_:2},[K(e.$slots,(m,n)=>({name:n,fn:k(t=>[I(e.$slots,n,N(M(t)))])}))]),1040,["placeholder","items","modelValue","onUpdate:modelValue","onAdd:item","onKeydown"])}const g=w(z,[["render",E]]),L=T({name:"AutocompleteTagVariations",setup(){const e=[{id:"1",label:"Alpha",isCustom:!1},{id:"2",label:"Beta",isCustom:!1},{id:"3",label:"Charly",isCustom:!1}],o=V(null),l=V(null);return{items:e,value1:o,value2:l}}});function O(e,o,l,r,i,d){return y(),F(W,null,{default:k(()=>[f(g,{label:e.$tr("ui.examples.default-items-and-new-value","Default items and new value"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a)},null,8,["label","items","modelValue"]),f(j),f(g,{label:e.$tr("ui.examples.new-value","New value"),modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a)},null,8,["label","modelValue"])]),_:1})}const G=w(L,[["render",O]]),H=`<template>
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
`,pt={title:"Shared/Components/Input fields/AutocompleteTag",component:g,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},u={args:{label:"Tags"}},p={render:()=>R(G),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},dt=["Default","Variations"];var b,A,C;u.parameters={...u.parameters,docs:{...(b=u.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Tags"
  }
}`,...(C=(A=u.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var h,S,$;p.parameters={...p.parameters,docs:{...(h=p.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(AutocompleteTagVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTagVariationsSource } } }
}`,...($=(S=p.parameters)==null?void 0:S.docs)==null?void 0:$.source}}};export{u as Default,p as Variations,dt as __namedExportsOrder,pt as default};
