import{aa as w,S as U,r as V,c as v,Q as B,av as I,af as T,ag as F,ah as P,au as _,m as K,am as y,ai as k,ar as q,as as N,at as M,b as f,A as z}from"./iframe-D-Lm1ZSB.js";import{_ as D}from"./FSAutocompleteField-DWgGU1cf.js";import{F as E}from"./FSCol-Dhfbj6jn.js";import{_ as L}from"./FSDivider-DH1eAgzW.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-f0DrDrBd.js";import"./FSTextField-CQnVw9ug.js";import"./FSBaseField-C7ATNmjV.js";import"./FSSpan-D1Gg2fZl.js";import"./useBreakpoints-BDWaL2c-.js";import"./useSlots-CGiAkX1m.js";import"./FSRow-BbuXmPKh.js";import"./css-WAlZBjis.js";import"./useColors-7DlMpR-s.js";import"./FSButton-BP_GE6yv.js";import"./FSRouterLink-fvZvQwqw.js";import"./FSText-KUhZRMY_.js";import"./FSIcon-3DroAcs3.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./FSCard-BGN562bP.js";import"./VProgressCircular-2GgbkSvj.js";import"./intersectionObserver-Dh3z5og5.js";import"./attrs-MHE5gvkP.js";import"./useRules-DstKq576.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./index-DTDTfZix.js";import"./transition-oDenVfbm.js";import"./VLabel-VnTgF_Sj.js";import"./VInput-C-cFOsq3.js";import"./density-CLLpncyX.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./anchor-RG79y_xj.js";import"./rounded-CtzIO5kl.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DmbtDRSw.js";import"./FSDialogMenu-DdjDGhd8.js";import"./VDialog-CEjfRRMV.js";import"./VOverlay-BrYByvNc.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./dialog-transition--9x4uNxZ.js";import"./FSSlideGroup-B3k4r1Oq.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./VSlideGroup-DX8KDi6W.js";import"./group-D50vDqz0.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSToggleSet-Bn7tDTTW.js";import"./FSWrapGroup-CxBGpwUu.js";import"./FSCheckbox--XRAklh5.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./VSelectionControl-DU6nfXYt.js";import"./index-5TXHSCBV.js";import"./FSFadeOut-C3KIs8RU.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./FSRadio-BPtFY5Uf.js";import"./VSelect-Bm3KSsNd.js";import"./VList-B-h5USn-.js";import"./border-_jP9IVAV.js";import"./variant-Ce_A6UMl.js";import"./VImg-iUNtCste.js";import"./VMenu-BIT6Xmha.js";import"./filter-7snlkHr5.js";const O=w({name:"FSAutocompleteTag",components:{FSAutocompleteField:D},props:{placeholder:{type:String,required:!1,default:null},items:{type:Array,required:!1,default:()=>[]},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:modelValue"],setup(e,{emit:o}){const{$tr:l}=U(),r=V([]),n=v(()=>e.items.concat(r.value)),d=v(()=>{var t;return!e.modelValue||e.modelValue.length===0?null:e.placeholder??l("autocomplete.tag.selecteds","{0} item(s) selected",((t=e.modelValue)==null?void 0:t.length)??0)}),a=t=>{o("update:modelValue",t==null?void 0:t.map(s=>n.value.find(c=>c.id===s)))},m=t=>{o("update:modelValue",[...e.modelValue??[],{id:I(),label:t,isCustom:!0}])},i=t=>{t.key==="Backspace"&&o("update:modelValue",[...e.modelValue??[]])};return B(()=>e.modelValue,t=>{var s;t&&(r.value=((s=e.modelValue)==null?void 0:s.filter(c=>c.isCustom))??[])},{immediate:!0}),{innerPlaceholder:d,innerItems:n,onUpdateModelValue:a,onAddItem:m,onKeydown:i}}});function Q(e,o,l,r,n,d){var a;return y(),F(D,K({placeholder:e.innerPlaceholder,items:e.innerItems,showSearch:!0,multiple:!0,modelValue:(a=e.modelValue)==null?void 0:a.map(m=>m.id),"onUpdate:modelValue":e.onUpdateModelValue,"onAdd:item":e.onAddItem,onKeydown:e.onKeydown},e.$attrs),P({_:2},[_(e.$slots,(m,i)=>({name:i,fn:k(t=>[q(e.$slots,i,N(M(t)))])}))]),1040,["placeholder","items","modelValue","onUpdate:modelValue","onAdd:item","onKeydown"])}const g=T(O,[["render",Q]]),R=w({name:"AutocompleteTagVariations",setup(){const e=[{id:"1",label:"Alpha",isCustom:!1},{id:"2",label:"Beta",isCustom:!1},{id:"3",label:"Charly",isCustom:!1}],o=V(null),l=V(null);return{items:e,value1:o,value2:l}}});function j(e,o,l,r,n,d){return y(),F(E,null,{default:k(()=>[f(g,{label:e.$tr("ui.examples.default-items-and-new-value","Default items and new value"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a)},null,8,["label","items","modelValue"]),f(L),f(g,{label:e.$tr("ui.examples.new-value","New value"),modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a)},null,8,["label","modelValue"])]),_:1})}const G=T(R,[["render",j]]),H=`<template>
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
`,ut={title:"Shared/Components/Input fields/AutocompleteTag",component:g,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},u={args:{label:"Tags"}},p={render:()=>z(G),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},pt=["Default","Variations"];var b,A,C;u.parameters={...u.parameters,docs:{...(b=u.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Tags"
  }
}`,...(C=(A=u.parameters)==null?void 0:A.docs)==null?void 0:C.source}}};var S,h,$;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(AutocompleteTagVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTagVariationsSource } } }
}`,...($=(h=p.parameters)==null?void 0:h.docs)==null?void 0:$.source}}};export{u as Default,p as Variations,pt as __namedExportsOrder,ut as default};
