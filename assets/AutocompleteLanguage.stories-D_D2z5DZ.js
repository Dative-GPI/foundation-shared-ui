var M=Object.defineProperty;var T=(e,t,l)=>t in e?M(e,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):e[t]=l;var r=(e,t,l)=>T(e,typeof t!="symbol"?t+"":t,l);import{aZ as E,aa as $,S as I,c as b,af as y,ag as c,ai as f,m as O,am as S,an as R,ao as j,al as P,r as m,b as o,A as W}from"./iframe-BEjr9Jrn.js";import{_ as w}from"./FSAutocompleteField-CIToxo8f.js";import{_ as D}from"./FSIcon-CsSYTmlT.js";import{C as Y}from"./composableFactory-C0v9t0oI.js";import{G as Z}from"./base-CmdGny12.js";import{u as z}from"./useAutocomplete-DvMbCdi1.js";import{F as H}from"./FSCol-MXFGcN6y.js";import{_ as d}from"./FSDivider-_JD-fSq4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-D0cvsTY4.js";import"./FSTextField-DMUzqt8O.js";import"./FSBaseField-D1HAAoFt.js";import"./FSSpan-bth_NFrE.js";import"./useBreakpoints-B1Speyhg.js";import"./useSlots-CjlgMs9k.js";import"./FSRow-CidnvX9G.js";import"./css-9XU4WNqn.js";import"./useColors-DF2cp--9.js";import"./FSButton-Et_c61wd.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSText-Dbmnhgod.js";import"./FSCard-BqR5Ikmn.js";import"./VProgressCircular-CjyVkpo2.js";import"./color-DkzM4BZK.js";import"./intersectionObserver-ChXYUXMg.js";import"./size-BgQefr7L.js";import"./attrs-MHE5gvkP.js";import"./useRules-ChP5bpfu.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./index-DjJH9mRB.js";import"./transition-D5tC_p1s.js";import"./VLabel-zgAdmLbW.js";import"./VInput-CUHRP9Kg.js";import"./VIcon-C5DkFJ4b.js";import"./density-B6Tx7dh6.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./anchor-C-uNoFhf.js";import"./rounded-kbkWuFJ2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CrejH4xE.js";import"./forwardRefs-C-GTDzx5.js";import"./index-IKzGsZbb.js";import"./FSDialogMenu-ZRYAyBEz.js";import"./VDialog-Bdxnjaox.js";import"./VOverlay-Bt2V94JK.js";import"./lazy-BJ59rguB.js";import"./router-PYtsBSFe.js";import"./scopeId-J_GceeaT.js";import"./dialog-transition-DXSdA-11.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./VSlideGroup-CnRGMFk-.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSToggleSet-C-N-2YUJ.js";import"./FSWrapGroup-D0DIrwAo.js";import"./FSCheckbox-1S03vbaH.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./index-CUDh5PNa.js";import"./FSFadeOut-CK84LcnF.js";import"./FSLoader-DWQaxJ45.js";import"./elevation-EwNqkIlJ.js";import"./FSRadio-CDVo0AKc.js";import"./VSelect-BsplnJyD.js";import"./VList-CUWKxkby.js";import"./border-C7iYXTwq.js";import"./variant-ttMihVZ3.js";import"./VImg-5iBLpJQd.js";import"./VMenu-DZTQPc5k.js";import"./filter-DSaED21p.js";class C{constructor(t){r(this,"id");r(this,"icon");r(this,"code");r(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class J extends C{constructor(t){super(t)}}const K=()=>`${Z()}/languages`,Q=new E("language",J).create(e=>e.build(e.addGetMany(K,C),e.addNotify())),X=Y.getMany(Q),_=$({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:w,FSIcon:D},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:l,fetching:n,entities:u}=X(),{$tr:g}=I(),a=b(()=>G.value&&n.value),U=b(()=>e.multiple&&e.modelValue?g("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),k=B=>l({...e.languageFilters,search:B??void 0}),{toggleSet:q,init:G,onUpdate:N}=z(u,[()=>e.languageFilters],t,k);return{props:e,placeholder:U,languages:u,toggleSet:q,loading:a,onUpdate:N}}});function x(e,t,l,n,u,g){return S(),c(w,O({label:e.$tr("ui.common.language","Language"),toggleSet:!e.props.toggleSetDisabled&&e.toggleSet,multiple:e.props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":f(({item:a})=>[a.icon?(S(),c(D,{key:0},{default:f(()=>[R(j(a.icon),1)]),_:2},1024)):P("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const i=y(_,[["render",x]]),ee=$({name:"AutocompleteLanguageVariations",setup(){const e=m(null),t=m(null),l=m([]),n=m([]);return{value1:e,value2:t,value3:l,value4:n}}});function te(e,t,l,n,u,g){return S(),c(H,null,{default:f(()=>[o(i,{label:e.$tr("ui.examples.language","Language"),modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=a=>e.value1=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-toggleset-disabled","Language with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=a=>e.value2=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple","Language with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=a=>e.value3=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple-and-toggleset-disabled","Language with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":t[3]||(t[3]=a=>e.value4=a)},null,8,["label","modelValue"])]),_:1})}const ae=y(ee,[["render",te]]),le=`<template>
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
