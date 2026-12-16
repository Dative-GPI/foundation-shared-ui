import{af as $,c as D,ak as h,al as d,an as c,m as q,ar as f,as as x,at as B,aq as _,r as u,b as l,B as N}from"./iframe-N_eZX91G.js";import{F as C}from"./FSTreeViewField-BZRXOi_o.js";import{_ as y}from"./FSIcon-CWXYB0Ys.js";import{u as I}from"./useTreeView-CT25GI5f.js";import{u as M}from"./useFolders-BLArE384.js";import{F as O}from"./FSCol-Bs5xjseE.js";import{_ as V}from"./FSDivider-ByHA7SN3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DbR0BLEy.js";import"./FSCard-Ci3-P-3B.js";import"./FSRow-Cr7N7pe6.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./FSRouterLink-DAiQaDKM.js";import"./useColors-DCqw6_4O.js";import"./VProgressCircular-CFEaSesD.js";import"./color-CcxwSv-O.js";import"./intersectionObserver-BiGmHNAq.js";import"./size-t5A3ubR6.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./easing-DY7PVvcf.js";import"./anchor-D411j8ez.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./transition-CSCRBuTx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-QRyaR1iR.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./FSTextField-e7WXZuTj.js";import"./FSBaseField-DuRXDtZI.js";import"./FSSpan-CxZdmX1U.js";import"./useSlots-BQMmUBEX.js";import"./useRules-D7ZJnK71.js";import"./VInput-D5Ac0r-T.js";import"./VIcon-D9X-vKoW.js";import"./index-D7R-gjYM.js";import"./density-CGzq8DKi.js";import"./FSButton-Bwbj26pX.js";import"./FSText-BdWKA7sD.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./rounded-sbOa14q5.js";import"./index-B9wc0nUu.js";import"./FSCheckbox-CiqnKaCk.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./index-BxcPz0vl.js";import"./FSTreeView-DQeDlrU0.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VBtn-B0R88T3D.js";import"./group-DGuShm_D.js";import"./position-DiOTyEgo.js";import"./filter-DBFYps9W.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSRadio-DnEPaRAg.js";import"./FSMenu-C6z6gl4R.js";import"./vuetify-CTP8_15k.js";import"./VMenu-DH1VE8XG.js";import"./composableFactory-BWuivuWL.js";import"./pathCrumb-Db-cq5HI.js";import"./base-CHNTGjx2.js";const j=$({name:"FSTreeViewFolder",components:{FSTreeViewField:C,FSIcon:y},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:s,entities:i}=M(),a=D(()=>e.exclude?i.value.filter(F=>F.id!==e.exclude&&!F.path.some(k=>k.id===e.exclude)):i.value),o=()=>t({...e.folderFilters}),{onUpdate:U}=I(a,[()=>e.folderFilters],r,o);return{props:e,fetchingFolders:s,folders:a,onUpdate:U}}});function A(e,r,t,s,i,a){return f(),d(C,q({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[x(B(o.icon),1)]),_:2},1024)):_("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const p=h(j,[["render",A]]),E=$({name:"TreeViewFolderVariations",setup(){const e=u(null),r=u([]),t=u(null);return{value1:e,value2:r,value3:t}}});function P(e,r,t,s,i,a){return f(),d(O,null,{default:c(()=>[l(p,{label:e.$tr("ui.examples.folder","Folder"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-multiple-selection","Folder with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-sawn-branch","Folder with sawn branch"),exclude:"1",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const z=h(E,[["render",P]]),G=`<template>
  <FSCol>
    <FSTreeViewFolder
      :label="$tr('ui.examples.folder', 'Folder')"
      v-model="value1"
    />
    <FSDivider />
    <FSTreeViewFolder
      :label="$tr('ui.examples.folder-with-multiple-selection', 'Folder with multiple selection')"
      :multiple="true"
      v-model="value2"
    />
    <FSDivider />
    <FSTreeViewFolder
      :label="$tr('ui.examples.folder-with-sawn-branch', 'Folder with sawn branch')"
      exclude="1"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TreeViewFolderVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string[]>([]);
    const value3 = ref<string | null>(null);

    return {
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,mr={title:"Core/Components/TreeViews/TreeViewFolder",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Folder"}},m={render:()=>N(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},pr=["Default","Variations"];var w,v,S;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Folder"
  }
}`,...(S=(v=n.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var g,b,T;m.parameters={...m.parameters,docs:{...(g=m.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(TreeViewFolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFolderVariationsSource } } }
}`,...(T=(b=m.parameters)==null?void 0:b.docs)==null?void 0:T.source}}};export{n as Default,m as Variations,pr as __namedExportsOrder,mr as default};
