var M=Object.defineProperty;var T=(e,t,l)=>t in e?M(e,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):e[t]=l;var r=(e,t,l)=>T(e,typeof t!="symbol"?t+"":t,l);import{a$ as E,ag as A,U as I,c as S,ah as y,ai as c,ak as f,m as O,ao as b,ap as R,aq as j,an as P,r as m,b as o,B as W}from"./iframe-Duwswhw1.js";import{_ as w}from"./FSAutocompleteField-Dw8Xp6ZY.js";import{_ as D}from"./FSIcon-BQceSjse.js";import{C as Y}from"./composableFactory-BqeNWlJv.js";import{G as z}from"./base-CmdGny12.js";import{u as H}from"./useAutocomplete-EPfMb_qF.js";import{F as J}from"./FSCol-BiSBu27b.js";import{_ as d}from"./FSDivider-CYTn-9Y4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-CfaVm4xW.js";import"./FSTextField-Bt1M9K3Q.js";import"./FSBaseField-BIvkxBA2.js";import"./FSSpan-CqXvgxxs.js";import"./useBreakpoints-BpDNi2Pm.js";import"./useSlots-vaak-Ik_.js";import"./FSRow-CyEp6LcL.js";import"./css-CLUuspLV.js";import"./useRules-CDOpGWQI.js";import"./useColors-DsH6avu4.js";import"./VInput-D4JaZ_2l.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./index-Cg95I4zE.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./FSButton-D0nSQksc.js";import"./FSRouterLink-BGcZDD54.js";import"./FSText-DXWjq02O.js";import"./FSCard-Q5nX02Yp.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./anchor-rHcz60c2.js";import"./rounded-DVdwWEfm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B4tgowIR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BMb19Gtn.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-pcvLyZOV.js";import"./VDialog-YRIODhHo.js";import"./VOverlay-Da1hgl5G.js";import"./lazy-C_TQXWYJ.js";import"./router-C0fN-AED.js";import"./scopeId-Ii0jzBE6.js";import"./dialog-transition-Dxerd7dw.js";import"./FSSlideGroup-UxsJGZ7L.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./VSlideGroup-SuY598zY.js";import"./group-BSMTx46e.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSToggleSet-8NnOeMxZ.js";import"./FSWrapGroup-CeDj17yL.js";import"./FSCheckbox-uHHks2Mg.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./index-SRdjOBjP.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./FSRadio-D4PCjjlv.js";import"./VSelect-CvZ0-Wyu.js";import"./VList-BDJkS8Ko.js";import"./border-CmqdsQQ4.js";import"./variant-DLNamOWj.js";import"./VImg-rfkyEeN7.js";import"./VMenu-BAiEAXQJ.js";import"./filter-B0XVDhBO.js";class C{constructor(t){r(this,"id");r(this,"icon");r(this,"code");r(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class K extends C{constructor(t){super(t)}}const Q=()=>`${z()}/languages`,X=new E("language",K).create(e=>e.build(e.addGetMany(Q,C),e.addNotify())),Z=Y.getMany(X),_=A({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:w,FSIcon:D},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:l,fetching:n,entities:u}=Z(),{$tr:g}=I(),a=S(()=>B.value&&n.value),U=S(()=>e.multiple&&e.modelValue?g("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),k=N=>l({...e.languageFilters,search:N??void 0}),{toggleSet:q,init:B,onUpdate:G}=H(u,[()=>e.languageFilters],t,k);return{props:e,placeholder:U,languages:u,toggleSet:q,loading:a,onUpdate:G}}});function x(e,t,l,n,u,g){return b(),c(w,O({label:e.$tr("ui.common.language","Language"),toggleSet:!e.props.toggleSetDisabled&&e.toggleSet,multiple:e.props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":f(({item:a})=>[a.icon?(b(),c(D,{key:0},{default:f(()=>[R(j(a.icon),1)]),_:2},1024)):P("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const i=y(_,[["render",x]]),ee=A({name:"AutocompleteLanguageVariations",setup(){const e=m(null),t=m(null),l=m([]),n=m([]);return{value1:e,value2:t,value3:l,value4:n}}});function te(e,t,l,n,u,g){return b(),c(J,null,{default:f(()=>[o(i,{label:e.$tr("ui.examples.language","Language"),modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=a=>e.value1=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-toggleset-disabled","Language with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=a=>e.value2=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple","Language with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=a=>e.value3=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple-and-toggleset-disabled","Language with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":t[3]||(t[3]=a=>e.value4=a)},null,8,["label","modelValue"])]),_:1})}const ae=y(ee,[["render",te]]),le=`<template>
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
