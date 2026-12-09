var M=Object.defineProperty;var T=(e,t,l)=>t in e?M(e,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):e[t]=l;var r=(e,t,l)=>T(e,typeof t!="symbol"?t+"":t,l);import{a$ as E,ag as A,U as I,c as S,ah as y,ai as c,ak as f,m as O,ao as b,ap as R,aq as j,an as P,r as m,b as o,B as W}from"./iframe-CpDIKE2Z.js";import{_ as w}from"./FSAutocompleteField-CLJnN_Ec.js";import{_ as D}from"./FSIcon-Cv5b5_mw.js";import{C as Y}from"./composableFactory-C6CCQpHC.js";import{G as z}from"./base-CmdGny12.js";import{u as H}from"./useAutocomplete-Bk4XvuHq.js";import{F as J}from"./FSCol-DM-J39u1.js";import{_ as d}from"./FSDivider-BHc_RW7x.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BPic2_yk.js";import"./FSTextField-DEzcnsux.js";import"./FSBaseField-BBLEgP6r.js";import"./FSSpan-BxheYAw6.js";import"./useBreakpoints-DKl2tYbW.js";import"./useSlots-DX8zQT0g.js";import"./FSRow-D5S1YHua.js";import"./css-jWT5Crki.js";import"./useRules-Br0PdBxG.js";import"./useColors-XCLOboem.js";import"./VInput-DIv0MFvC.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./index-DKawZ-AP.js";import"./transition-BWXIfkkm.js";import"./density-mEOx1O6m.js";import"./FSButton-BBG0Vx0J.js";import"./FSRouterLink-Dks8Xst3.js";import"./FSText-BYQC3Ic2.js";import"./FSCard-Ds5lcq4K.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./anchor-uh2kJOsq.js";import"./rounded-Bk_lWwAF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D8nFqSiv.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-TnD9Fu3j.js";import"./VDialog-DVDVuzKx.js";import"./VOverlay-BbSDkhdW.js";import"./lazy-C2Ebb5Qb.js";import"./router-CtJoThph.js";import"./scopeId-DyA9QDIL.js";import"./dialog-transition-asC3KTIY.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./VSlideGroup-B0ZZC1ea.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSToggleSet-CyGP23wJ.js";import"./FSWrapGroup-BfNYhfLG.js";import"./FSCheckbox-EH6KnLE1.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./index-wFYRIKRa.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./FSRadio-CYJjJZsj.js";import"./VSelect-XmCefNUN.js";import"./VList-BNtbePWE.js";import"./border-D4RMkb9B.js";import"./variant-D6nKxsqG.js";import"./VImg-B9p2f7Ku.js";import"./VMenu-D8AKSLLQ.js";import"./filter-DOEP_z0U.js";class C{constructor(t){r(this,"id");r(this,"icon");r(this,"code");r(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class K extends C{constructor(t){super(t)}}const Q=()=>`${z()}/languages`,X=new E("language",K).create(e=>e.build(e.addGetMany(Q,C),e.addNotify())),Z=Y.getMany(X),_=A({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:w,FSIcon:D},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:l,fetching:n,entities:u}=Z(),{$tr:g}=I(),a=S(()=>B.value&&n.value),U=S(()=>e.multiple&&e.modelValue?g("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),k=N=>l({...e.languageFilters,search:N}),{toggleSet:q,init:B,onUpdate:G}=H(u,[()=>e.languageFilters],t,k);return{props:e,placeholder:U,languages:u,toggleSet:q,loading:a,onUpdate:G}}});function x(e,t,l,n,u,g){return b(),c(w,O({label:e.$tr("ui.common.language","Language"),toggleSet:!e.props.toggleSetDisabled&&e.toggleSet,multiple:e.props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":f(({item:a})=>[a.icon?(b(),c(D,{key:0},{default:f(()=>[R(j(a.icon),1)]),_:2},1024)):P("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const i=y(_,[["render",x]]),ee=A({name:"AutocompleteLanguageVariations",setup(){const e=m(null),t=m(null),l=m([]),n=m([]);return{value1:e,value2:t,value3:l,value4:n}}});function te(e,t,l,n,u,g){return b(),c(J,null,{default:f(()=>[o(i,{label:e.$tr("ui.examples.language","Language"),modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=a=>e.value1=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-toggleset-disabled","Language with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=a=>e.value2=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple","Language with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=a=>e.value3=a)},null,8,["label","modelValue"]),o(d),o(i,{label:e.$tr("ui.examples.language-with-multiple-and-toggleset-disabled","Language with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":t[3]||(t[3]=a=>e.value4=a)},null,8,["label","modelValue"])]),_:1})}const ae=y(ee,[["render",te]]),le=`<template>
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
