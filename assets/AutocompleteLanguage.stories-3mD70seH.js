var M=Object.defineProperty;var T=(e,t,l)=>t in e?M(e,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):e[t]=l;var r=(e,t,l)=>T(e,typeof t!="symbol"?t+"":t,l);import{aZ as E,aa as $,S as I,c as b,af as y,ag as c,ai as f,m as O,am as S,an as R,ao as j,al as P,r as m,b as o,A as W}from"./iframe-B8YepOro.js";import{_ as w}from"./FSAutocompleteField-zq_SeJgZ.js";import{_ as D}from"./FSIcon-DKZEoRu2.js";import{C as Y}from"./composableFactory-CXBO47zd.js";import{G as Z}from"./base-CmdGny12.js";import{u as z}from"./useAutocomplete-BahZjTrl.js";import{F as H}from"./FSCol-BvyOe-yP.js";import{_ as d}from"./FSDivider-N4fsPtc5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-CjFxRVwK.js";import"./FSTextField-BUn0FN5x.js";import"./FSBaseField-C6KCvYAE.js";import"./FSSpan-CziVWfZl.js";import"./useBreakpoints-XKpBvjrG.js";import"./useSlots-CRV3_pPB.js";import"./FSRow-CiLrY2wG.js";import"./css-BnW3eQ5r.js";import"./useColors-B6TlYfGH.js";import"./FSButton-n08zyHoS.js";import"./FSRouterLink-DGi3i_jk.js";import"./FSText-Cn0lP3yO.js";import"./FSCard-CLFG7mfo.js";import"./VProgressCircular-DlpKDaJe.js";import"./color-CUj4VDfd.js";import"./intersectionObserver-A8LIiICj.js";import"./size-CamllrmH.js";import"./attrs-MHE5gvkP.js";import"./useRules-BufYHsl4.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./index-D66PGx9_.js";import"./transition-ConSulZV.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./VIcon-D-RiFyjn.js";import"./density--4t82qc_.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./anchor-Cbs8B6hd.js";import"./rounded-CmagqhO7.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DLTru_BU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-8DiCeQLw.js";import"./FSDialogMenu-C_Elt5xH.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./dialog-transition-BTiTQNJF.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./VSlideGroup-BvOfKodl.js";import"./group-CxM5OJRx.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./FSCheckbox-BcPMfl2P.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./index-DMotR1rk.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";import"./filter-BP0cMEqf.js";class C{constructor(t){r(this,"id");r(this,"icon");r(this,"code");r(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class J extends C{constructor(t){super(t)}}const K=()=>`${Z()}/languages`,Q=new E("language",J).create(e=>e.build(e.addGetMany(K,C),e.addNotify())),X=Y.getMany(Q),_=$({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:w,FSIcon:D},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:l,fetching:n,entities:u}=X(),{$tr:g}=I(),a=b(()=>G.value&&n.value),U=b(()=>e.multiple&&e.modelValue?g("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),k=B=>l({...e.languageFilters,search:B??void 0}),{toggleSet:q,init:G,onUpdate:N}=z(u,[()=>e.languageFilters],t,k);return{props:e,placeholder:U,languages:u,toggleSet:q,loading:a,onUpdate:N}}});function x(e,t,l,n,u,g){return S(),c(w,O({label:e.$tr("ui.common.language","Language"),toggleSet:!e.props.toggleSetDisabled&&e.toggleSet,multiple:e.props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":f(({item:a})=>[a.icon?(S(),c(D,{key:0},{default:f(()=>[R(j(a.icon),1)]),_:2},1024)):P("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const i=y(_,[["render",x]]),ee=$({name:"AutocompleteLanguageVariations",setup(){const e=m(null),t=m(null),l=m([]),n=m([]);return{value1:e,value2:t,value3:l,value4:n}}});function te(e,t,l,n,u,g){return S(),c(H,null,{default:f(()=>[o(i,{label:e.$tr("ui.examples.language","Language"),modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=a=>e.value1=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-toggleset-disabled","Language with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=a=>e.value2=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple","Language with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=a=>e.value3=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple-and-toggleset-disabled","Language with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":t[3]||(t[3]=a=>e.value4=a)},null,8,["label","modelValue"])]),_:1})}const ae=y(ee,[["render",te]]),le=`<template>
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
`,$t={title:"Shared/Components/Autocompletes/AutocompleteLanguage",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={args:{label:"Language"}},p={render:()=>W(ae),parameters:{controls:{disable:!0},docs:{source:{code:le}}}},yt=["Default","Variations"];var v,L,V;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Language"
  }
}`,...(V=(L=s.parameters)==null?void 0:L.docs)==null?void 0:V.source}}};var F,h,A;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(AutocompleteLanguageVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteLanguageVariationsSource } } }
}`,...(A=(h=p.parameters)==null?void 0:h.docs)==null?void 0:A.source}}};export{s as Default,p as Variations,yt as __namedExportsOrder,$t as default};
