var M=Object.defineProperty;var T=(e,t,l)=>t in e?M(e,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):e[t]=l;var r=(e,t,l)=>T(e,typeof t!="symbol"?t+"":t,l);import{a$ as E,ag as A,U as I,c as S,ah as y,ai as c,ak as f,m as O,ao as b,ap as R,aq as j,an as P,r as m,b as o,B as W}from"./iframe-DoguCnDT.js";import{_ as w}from"./FSAutocompleteField-CVowmfbO.js";import{_ as D}from"./FSIcon-nyFs8vn8.js";import{C as Y}from"./composableFactory-BIDma-qm.js";import{G as z}from"./base-CmdGny12.js";import{u as H}from"./useAutocomplete-BXKLaZOh.js";import{F as J}from"./FSCol-DuOouvE0.js";import{_ as d}from"./FSDivider-rgGCq4yW.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-B4XKb2q0.js";import"./FSTextField-C2LmLqAW.js";import"./FSBaseField-DlE3ee2P.js";import"./FSSpan-BeejNnHE.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./FSRow-Co8OG1sE.js";import"./css-BaKaIkvX.js";import"./useRules-Cke-WDiv.js";import"./useColors-Nn-Ebeul.js";import"./VInput-BGMwlsgs.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./density-N5OpSi91.js";import"./FSButton-mHowgoy2.js";import"./FSRouterLink-T9G6uijv.js";import"./FSText-D9OKyW96.js";import"./FSCard-rCJyisEe.js";import"./VProgressCircular-DCqkCBcB.js";import"./intersectionObserver-Cakl-7bM.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BZzRQgNb.js";import"./VField-D9hNDIgc.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./anchor-BME67w2n.js";import"./rounded-C3YCgItP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-XV_67NoA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bhxp-mXz.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-HG6FeJXi.js";import"./VDialog-DKZ8P4vX.js";import"./VOverlay-r0xMgYf7.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./dialog-transition-CrJtEv6t.js";import"./FSSlideGroup-CC8SFHpE.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./VSlideGroup-BUaxQa5H.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSToggleSet-DCPFJaNK.js";import"./FSWrapGroup-DkcWTcv6.js";import"./FSCheckbox-CWcqkxt7.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./index-D-C7L1PN.js";import"./FSFadeOut-BRnH96d_.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./FSRadio-CA96BLFK.js";import"./VSelect-BmmLgxQz.js";import"./VList-3M_3x_l7.js";import"./border-HU3yxSm8.js";import"./variant-B0t8jK5k.js";import"./VImg-CPW-KmJl.js";import"./VMenu-WYNra0jb.js";import"./filter-W0e9506g.js";class C{constructor(t){r(this,"id");r(this,"icon");r(this,"code");r(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class K extends C{constructor(t){super(t)}}const Q=()=>`${z()}/languages`,X=new E("language",K).create(e=>e.build(e.addGetMany(Q,C),e.addNotify())),Z=Y.getMany(X),_=A({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:w,FSIcon:D},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:l,fetching:n,entities:u}=Z(),{$tr:g}=I(),a=S(()=>B.value&&n.value),U=S(()=>e.multiple&&e.modelValue?g("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),k=N=>l({...e.languageFilters,search:N??void 0}),{toggleSet:q,init:B,onUpdate:G}=H(u,[()=>e.languageFilters],t,k);return{props:e,placeholder:U,languages:u,toggleSet:q,loading:a,onUpdate:G}}});function x(e,t,l,n,u,g){return b(),c(w,O({label:e.$tr("ui.common.language","Language"),toggleSet:!e.props.toggleSetDisabled&&e.toggleSet,multiple:e.props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":f(({item:a})=>[a.icon?(b(),c(D,{key:0},{default:f(()=>[R(j(a.icon),1)]),_:2},1024)):P("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const i=y(_,[["render",x]]),ee=A({name:"AutocompleteLanguageVariations",setup(){const e=m(null),t=m(null),l=m([]),n=m([]);return{value1:e,value2:t,value3:l,value4:n}}});function te(e,t,l,n,u,g){return b(),c(J,null,{default:f(()=>[o(i,{label:e.$tr("ui.examples.language","Language"),modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=a=>e.value1=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-toggleset-disabled","Language with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=a=>e.value2=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple","Language with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=a=>e.value3=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple-and-toggleset-disabled","Language with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":t[3]||(t[3]=a=>e.value4=a)},null,8,["label","modelValue"])]),_:1})}const ae=y(ee,[["render",te]]),le=`<template>
  <FSCol>
    <FSAutocompleteLanguage
      :label="$tr('ui.examples.language', 'Language')"
      v-model="value1"
    />
    <FSDivider />
    <FSAutocompleteLanguage
      :label="$tr('ui.examples.language-with-toggleset-disabled', 'Language with toggleset disabled')"
      :toggleSetDisabled="true"
      v-model="value2"
    />
    <FSDivider />
    <FSAutocompleteLanguage
      :label="$tr('ui.examples.language-with-multiple', 'Language with multiple')"
      :multiple="true"
      v-model="value3"
    />
    <FSDivider />
    <FSAutocompleteLanguage
      :label="$tr('ui.examples.language-with-multiple-and-toggleset-disabled', 'Language with multiple and toggleSet disabled')"
      :multiple="true"
      :toggleSetDisabled="true"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AutocompleteLanguageVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref<string[]>([]);
    const value4 = ref<string[]>([]);

    return {
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,yt={title:"Shared/Components/Autocompletes/AutocompleteLanguage",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={args:{label:"Language"}},p={render:()=>W(ae),parameters:{controls:{disable:!0},docs:{source:{code:le}}}},wt=["Default","Variations"];var v,L,V;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Language"
  }
}`,...(V=(L=s.parameters)==null?void 0:L.docs)==null?void 0:V.source}}};var F,h,$;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(AutocompleteLanguageVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteLanguageVariationsSource } } }
}`,...($=(h=p.parameters)==null?void 0:h.docs)==null?void 0:$.source}}};export{s as Default,p as Variations,wt as __namedExportsOrder,yt as default};
