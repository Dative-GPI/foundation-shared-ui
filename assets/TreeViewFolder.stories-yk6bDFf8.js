import{ag as T,c as D,ah as $,ai as d,ak as c,m as q,ao as f,ap as x,aq as B,an as _,r as u,b as l,B as N}from"./iframe-DoguCnDT.js";import{F as C}from"./FSTreeViewField-B5882q_k.js";import{_ as y}from"./FSIcon-nyFs8vn8.js";import{u as I}from"./useTreeView-BGgQqbSR.js";import{u as M}from"./useFolders-CHXHsqij.js";import{F as O}from"./FSCol-DuOouvE0.js";import{_ as V}from"./FSDivider-rgGCq4yW.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-HG6FeJXi.js";import"./FSCard-rCJyisEe.js";import"./FSRow-Co8OG1sE.js";import"./css-BaKaIkvX.js";import"./useBreakpoints-COo5Tgpo.js";import"./FSRouterLink-T9G6uijv.js";import"./useColors-Nn-Ebeul.js";import"./VProgressCircular-DCqkCBcB.js";import"./color-lOOmyu8T.js";import"./intersectionObserver-Cakl-7bM.js";import"./size-DSbP_aIf.js";import"./VDialog-DKZ8P4vX.js";import"./VOverlay-r0xMgYf7.js";import"./easing-DY7PVvcf.js";import"./anchor-BME67w2n.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./transition-C0LXpayv.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CrJtEv6t.js";import"./VDefaultsProvider-XV_67NoA.js";import"./FSTextField-C2LmLqAW.js";import"./FSBaseField-DlE3ee2P.js";import"./FSSpan-BeejNnHE.js";import"./useSlots-ByY0l9lo.js";import"./useRules-Cke-WDiv.js";import"./VInput-BGMwlsgs.js";import"./VIcon-CPT8_Anq.js";import"./index-cQ2iVleI.js";import"./density-N5OpSi91.js";import"./FSButton-mHowgoy2.js";import"./FSText-D9OKyW96.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BZzRQgNb.js";import"./VField-D9hNDIgc.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./rounded-C3YCgItP.js";import"./index-Bhxp-mXz.js";import"./FSCheckbox-CWcqkxt7.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./index-D-C7L1PN.js";import"./FSTreeView-DjYDVn9V.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./VList-3M_3x_l7.js";import"./border-HU3yxSm8.js";import"./variant-B0t8jK5k.js";import"./VImg-CPW-KmJl.js";import"./VBtn-D1GhN73Z.js";import"./group-Cc6IgI2Q.js";import"./position-DcuT7Kyo.js";import"./filter-W0e9506g.js";import"./FSFadeOut-BRnH96d_.js";import"./FSRadio-CA96BLFK.js";import"./FSMenu-B0GV84Kn.js";import"./VMenu-WYNra0jb.js";import"./composableFactory-BIDma-qm.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DDnHGEjP.js";const j=T({name:"FSTreeViewFolder",components:{FSTreeViewField:C,FSIcon:y},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:s,entities:i}=M(),a=D(()=>e.exclude?i.value.filter(F=>F.id!==e.exclude&&!F.path.some(k=>k.id===e.exclude)):i.value),o=()=>t({...e.folderFilters}),{onUpdate:U}=I(a,[()=>e.folderFilters],r,o);return{props:e,fetchingFolders:s,folders:a,onUpdate:U}}});function A(e,r,t,s,i,a){return f(),d(C,q({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[x(B(o.icon),1)]),_:2},1024)):_("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const p=$(j,[["render",A]]),E=T({name:"TreeViewFolderVariations",setup(){const e=u(null),r=u([]),t=u(null);return{value1:e,value2:r,value3:t}}});function P(e,r,t,s,i,a){return f(),d(O,null,{default:c(()=>[l(p,{label:e.$tr("ui.examples.folder","Folder"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-multiple-selection","Folder with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-sawn-branch","Folder with sawn branch"),exclude:"1",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const z=$(E,[["render",P]]),G=`<template>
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
`,nr={title:"Core/Components/TreeViews/TreeViewFolder",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Folder"}},m={render:()=>N(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},mr=["Default","Variations"];var w,v,g;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Folder"
  }
}`,...(g=(v=n.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};var S,b,h;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(TreeViewFolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFolderVariationsSource } } }
}`,...(h=(b=m.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};export{n as Default,m as Variations,mr as __namedExportsOrder,nr as default};
