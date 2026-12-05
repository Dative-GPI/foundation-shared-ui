var M=Object.defineProperty;var T=(e,t,l)=>t in e?M(e,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):e[t]=l;var r=(e,t,l)=>T(e,typeof t!="symbol"?t+"":t,l);import{a$ as E,ag as A,U as I,c as S,ah as y,ai as c,ak as f,m as O,ao as b,ap as R,aq as j,an as P,r as m,b as o,B as W}from"./iframe-BjKqRKjf.js";import{_ as w}from"./FSAutocompleteField-B3KOdSOy.js";import{_ as D}from"./FSIcon-DiTzNv1a.js";import{C as Y}from"./composableFactory-Ej_dOVWv.js";import{G as z}from"./base-CmdGny12.js";import{u as H}from"./useAutocomplete-EWjgsl8C.js";import{F as J}from"./FSCol-CCdNWctZ.js";import{_ as d}from"./FSDivider-IUdOQRX6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BSh1OvWk.js";import"./FSTextField-pnRmGB5F.js";import"./FSBaseField-DhCOOgo7.js";import"./FSSpan-CptWd6s3.js";import"./useBreakpoints-DAjHR5jx.js";import"./useSlots-_VsQYTYt.js";import"./FSRow-db5Savue.js";import"./css-CxSVYPaV.js";import"./useColors-8Q79w0Aq.js";import"./FSButton-C7hepGYw.js";import"./FSRouterLink-DR1lI0mp.js";import"./FSText-59EQn7HA.js";import"./FSCard-QsgI82m7.js";import"./VProgressCircular-BM9FaBBs.js";import"./color-DQV-D7Li.js";import"./intersectionObserver-CnXGshdi.js";import"./size-Dz1OuoDj.js";import"./attrs-MHE5gvkP.js";import"./useRules-DJ48aKeo.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./index-DLxzKD-b.js";import"./transition-DYJ_HvHG.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./VIcon-BFBF-o8D.js";import"./density-DFlYXXFG.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./anchor-yCZ_Od4W.js";import"./rounded-ClhruRe4.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p-48zu_S.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dx9YzAaq.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-0RgV_d43.js";import"./VDialog-BLv1Vj66.js";import"./VOverlay-hGfTeV9J.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./dialog-transition-C2nmxwe8.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./VSlideGroup-gFlpt_9Z.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSToggleSet-OnPsv24d.js";import"./FSWrapGroup-ygtgCwxo.js";import"./FSCheckbox-Dpwr0o8F.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./index-7YoCBqbs.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSLoader-DTUki_Gf.js";import"./elevation-hXkfG4lr.js";import"./FSRadio-aKFkhZan.js";import"./VSelect-5dwQB3qd.js";import"./VList-BbIEK9ZW.js";import"./border-DpMXtjfv.js";import"./variant-KYUdknnb.js";import"./VImg-C0lXfi3g.js";import"./VMenu-DdrBH4Pw.js";import"./filter-B9bwBNhR.js";class C{constructor(t){r(this,"id");r(this,"icon");r(this,"code");r(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class K extends C{constructor(t){super(t)}}const Q=()=>`${z()}/languages`,X=new E("language",K).create(e=>e.build(e.addGetMany(Q,C),e.addNotify())),Z=Y.getMany(X),_=A({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:w,FSIcon:D},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:l,fetching:n,entities:u}=Z(),{$tr:g}=I(),a=S(()=>B.value&&n.value),U=S(()=>e.multiple&&e.modelValue?g("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),k=N=>l({...e.languageFilters,search:N??void 0}),{toggleSet:q,init:B,onUpdate:G}=H(u,[()=>e.languageFilters],t,k);return{props:e,placeholder:U,languages:u,toggleSet:q,loading:a,onUpdate:G}}});function x(e,t,l,n,u,g){return b(),c(w,O({label:e.$tr("ui.common.language","Language"),toggleSet:!e.props.toggleSetDisabled&&e.toggleSet,multiple:e.props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":f(({item:a})=>[a.icon?(b(),c(D,{key:0},{default:f(()=>[R(j(a.icon),1)]),_:2},1024)):P("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const i=y(_,[["render",x]]),ee=A({name:"AutocompleteLanguageVariations",setup(){const e=m(null),t=m(null),l=m([]),n=m([]);return{value1:e,value2:t,value3:l,value4:n}}});function te(e,t,l,n,u,g){return b(),c(J,null,{default:f(()=>[o(i,{label:e.$tr("ui.examples.language","Language"),modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=a=>e.value1=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-toggleset-disabled","Language with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=a=>e.value2=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple","Language with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=a=>e.value3=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple-and-toggleset-disabled","Language with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":t[3]||(t[3]=a=>e.value4=a)},null,8,["label","modelValue"])]),_:1})}const ae=y(ee,[["render",te]]),le=`<template>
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
