var M=Object.defineProperty;var T=(e,t,l)=>t in e?M(e,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):e[t]=l;var r=(e,t,l)=>T(e,typeof t!="symbol"?t+"":t,l);import{a$ as E,ac as A,U as I,c as S,ah as y,ai as c,ak as f,m as O,ao as b,ap as R,aq as j,an as P,r as m,b as o,B as W}from"./iframe-CZvzSczF.js";import{_ as w}from"./FSAutocompleteField-BA8w8VGL.js";import{_ as D}from"./FSIcon-ohhqx6-S.js";import{C as Y}from"./composableFactory-OjQdHFCp.js";import{G as z}from"./base-CmdGny12.js";import{u as H}from"./useAutocomplete-D2mE0CCb.js";import{F as J}from"./FSCol-CLCV9I-L.js";import{_ as d}from"./FSDivider-DbhsKkiC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-DRvyaJde.js";import"./FSTextField-C2_GoINw.js";import"./FSBaseField-DIOmbNTi.js";import"./FSSpan-DFQUkiZb.js";import"./useBreakpoints-BcnbFaOV.js";import"./useSlots-BZcqdxTB.js";import"./FSRow-BiHuUjTd.js";import"./css-Cv83MFiy.js";import"./useRules-BpTpQiaU.js";import"./useColors-DzcpmsPr.js";import"./VInput-BmH2EQHT.js";import"./VIcon-5EbARBDh.js";import"./color-GuHiTvfA.js";import"./size-C6G_bHus.js";import"./index-mr02Il3N.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./FSButton-gCJcwfeu.js";import"./FSRouterLink-BnqjnATq.js";import"./FSText-B-7ceX49.js";import"./FSCard-DnwUEORs.js";import"./VProgressCircular-D893EAKF.js";import"./intersectionObserver-DO2P_26e.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./VLabel-C5WE9YmI.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./anchor-Bk8QdqYZ.js";import"./rounded-DFOzOPj2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CL09IEWS.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bfo5ZDnN.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CViPUcNY.js";import"./VDialog-BcslSSwD.js";import"./VOverlay-BX4pko_g.js";import"./lazy-sZCbLjvk.js";import"./router-Ds44hXap.js";import"./scopeId-DpJUrhj3.js";import"./dialog-transition-CWOoxflm.js";import"./FSSlideGroup-u5aTOqLa.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./VSlideGroup-BYECd1WJ.js";import"./group-DlhtRY7A.js";import"./VSlideGroupItem-D0WTiW--.js";import"./FSToggleSet-C6yTfCE-.js";import"./FSWrapGroup-C5aR7yHC.js";import"./FSCheckbox-5t9XETxu.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./index-BCbvzlH2.js";import"./FSFadeOut-C99ml-C2.js";import"./FSLoader-D0ChSUP8.js";import"./elevation-BYBJa_Vl.js";import"./FSRadio-tdQrG-9Q.js";import"./VSelect-Bg8fPIUz.js";import"./VList-CMDr74ac.js";import"./border-D4EBdGBo.js";import"./variant-BeoxDPGN.js";import"./VImg-COb_6i_p.js";import"./VMenu-CbGVBOPp.js";import"./filter-DTIW8oWr.js";class C{constructor(t){r(this,"id");r(this,"icon");r(this,"code");r(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class K extends C{constructor(t){super(t)}}const Q=()=>`${z()}/languages`,X=new E("language",K).create(e=>e.build(e.addGetMany(Q,C),e.addNotify())),Z=Y.getMany(X),_=A({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:w,FSIcon:D},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:l,fetching:n,entities:u}=Z(),{$tr:g}=I(),a=S(()=>B.value&&n.value),U=S(()=>e.multiple&&e.modelValue?g("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),k=N=>l({...e.languageFilters,search:N}),{toggleSet:q,init:B,onUpdate:G}=H(u,[()=>e.languageFilters],t,k);return{props:e,placeholder:U,languages:u,toggleSet:q,loading:a,onUpdate:G}}});function x(e,t,l,n,u,g){return b(),c(w,O({label:e.$tr("ui.common.language","Language"),toggleSet:!e.props.toggleSetDisabled&&e.toggleSet,multiple:e.props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":f(({item:a})=>[a.icon?(b(),c(D,{key:0},{default:f(()=>[R(j(a.icon),1)]),_:2},1024)):P("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const i=y(_,[["render",x]]),ee=A({name:"AutocompleteLanguageVariations",setup(){const e=m(null),t=m(null),l=m([]),n=m([]);return{value1:e,value2:t,value3:l,value4:n}}});function te(e,t,l,n,u,g){return b(),c(J,null,{default:f(()=>[o(i,{label:e.$tr("ui.examples.language","Language"),modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=a=>e.value1=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-toggleset-disabled","Language with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=a=>e.value2=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple","Language with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=a=>e.value3=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple-and-toggleset-disabled","Language with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":t[3]||(t[3]=a=>e.value4=a)},null,8,["label","modelValue"])]),_:1})}const ae=y(ee,[["render",te]]),le=`<template>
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
