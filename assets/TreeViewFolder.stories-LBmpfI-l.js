import{ah as T,c as k,am as $,an as d,ap as c,m as x,at as f,au as q,av as B,as as _,r as u,b as l,B as N}from"./iframe-DMYeYGUI.js";import{F as C}from"./FSTreeViewField-Bvzv0heA.js";import{_ as y}from"./FSIcon-BOJAtHr8.js";import{u as I}from"./useTreeView-B74LXr17.js";import{u as M}from"./useFolders-DfYndJ_X.js";import{F as O}from"./FSCol-BAoOJJGY.js";import{_ as V}from"./FSDivider-BhDXGxi3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CEwevAbt.js";import"./FSCard-BT4pBvj7.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSRouterLink-BAtKjC-j.js";import"./useColors-DPZe6YlA.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./VDialog-DGvQS_6q.js";import"./VOverlay-BU23YekE.js";import"./easing-DY7PVvcf.js";import"./anchor-BY-X7c2p.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./transition-DgG61vSp.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BwFOtVkb.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./FSTextField-BtIgteeK.js";import"./FSBaseField-B_yJFUU3.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./useRules-C1gKk26w.js";import"./VInput-DZksS4DW.js";import"./VIcon-BdErpwYE.js";import"./index-CpWU_abl.js";import"./density-bXHmPrqM.js";import"./FSButton-ByS4w4re.js";import"./FSText-DtkbyUf5.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./VLabel-A79vZljK.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./rounded-BH-_3Qwa.js";import"./index-ChzSqQ1s.js";import"./FSCheckbox-YALrUOol.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./index-BSYlTBKE.js";import"./FSTreeView-Iy-lpjzj.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./VList-FIqIgGLx.js";import"./border-BD0_9vYZ.js";import"./variant-B6DrS7vZ.js";import"./VImg-DJXOUpAT.js";import"./VBtn-CrDp_ciy.js";import"./group-wHAUaqiu.js";import"./position-DfA27yTV.js";import"./filter-DTMpn49F.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSRadio--Zbjwd4D.js";import"./FSMenu-CkDQzseP.js";import"./VMenu-DfmMXha7.js";import"./composableFactory-B00h1xWb.js";import"./pathCrumb-Db-cq5HI.js";import"./base-BOZbPj4p.js";const j=T({name:"FSTreeViewFolder",components:{FSTreeViewField:C,FSIcon:y},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:s,entities:i}=M(),a=k(()=>e.exclude?i.value.filter(F=>F.id!==e.exclude&&!F.path.some(D=>D.id===e.exclude)):i.value),o=()=>t({...e.folderFilters}),{onUpdate:U}=I(a,[()=>e.folderFilters],r,o);return{props:e,fetchingFolders:s,folders:a,onUpdate:U}}});function A(e,r,t,s,i,a){return f(),d(C,x({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[q(B(o.icon),1)]),_:2},1024)):_("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const p=$(j,[["render",A]]),E=T({name:"TreeViewFolderVariations",setup(){const e=u(null),r=u([]),t=u(null);return{value1:e,value2:r,value3:t}}});function P(e,r,t,s,i,a){return f(),d(O,null,{default:c(()=>[l(p,{label:e.$tr("ui.examples.folder","Folder"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-multiple-selection","Folder with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-sawn-branch","Folder with sawn branch"),exclude:"1",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const z=$(E,[["render",P]]),G=`<template>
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
`,mr={title:"Core/Components/TreeViews/TreeViewFolder",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Folder"}},m={render:()=>N(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},pr=["Default","Variations"];var v,w,S;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Folder"
  }
}`,...(S=(w=n.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var g,b,h;m.parameters={...m.parameters,docs:{...(g=m.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(TreeViewFolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFolderVariationsSource } } }
}`,...(h=(b=m.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};export{n as Default,m as Variations,pr as __namedExportsOrder,mr as default};
