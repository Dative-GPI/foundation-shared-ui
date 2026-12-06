import{ag as T,c as D,ah as $,ai as d,ak as c,m as q,ao as f,ap as x,aq as B,an as _,r as u,b as l,B as N}from"./iframe-DbScePhi.js";import{F as C}from"./FSTreeViewField-BEIMF_i7.js";import{_ as y}from"./FSIcon-wxqPtTHy.js";import{u as I}from"./useTreeView-COdjb3n2.js";import{u as M}from"./useFolders-Bfv-3KvY.js";import{F as O}from"./FSCol-CKZq2EvR.js";import{_ as V}from"./FSDivider-0BHQj8cp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DVmLqF-5.js";import"./FSCard-BBWKVJLI.js";import"./FSRow-KxCttluq.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./FSRouterLink-TpoWe-yy.js";import"./useColors-DZetX1di.js";import"./VProgressCircular-CAc1zZbz.js";import"./color-C3mQ4Jzq.js";import"./intersectionObserver-ze4CBjuC.js";import"./size-Dkp-BpgF.js";import"./VDialog-BGeWwdJM.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./anchor-C1eEl0Tq.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./transition-DsZ9EWaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./VDefaultsProvider-DsF6priO.js";import"./FSTextField-DAhXrncv.js";import"./FSBaseField-DzYnv8zZ.js";import"./FSSpan-BessVZtE.js";import"./useSlots-B0rU1NU8.js";import"./useRules-Cw6e8bKE.js";import"./VInput-DVgxgI8E.js";import"./VIcon-De6Wyq1X.js";import"./index-BdAzZl9u.js";import"./density-DMBPOIZc.js";import"./FSButton-NYV3j1zR.js";import"./FSText-DzRySWY-.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CwsUju1E.js";import"./VField-Oo4CAk2V.js";import"./VLabel-DrK9rMMS.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./rounded-lfFEd5Ga.js";import"./index-BZ2Mj75K.js";import"./FSCheckbox-BSVS-zvf.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./index-loGY-G00.js";import"./FSTreeView-D4ufyGlr.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./VList-DcI0WT_M.js";import"./border-Cf6HGaa6.js";import"./variant-CB4J1Ndf.js";import"./VImg-DyQAr-SV.js";import"./VBtn-BKDzlutA.js";import"./group-DKKhCp81.js";import"./position-51JjL6OW.js";import"./filter-NGZk1QP9.js";import"./FSFadeOut-B6BfkPSn.js";import"./FSRadio-CElRSnBQ.js";import"./FSMenu-B9kr3fTe.js";import"./VMenu-WJAo7GY6.js";import"./composableFactory-P9GjfhWc.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Bhl0EBuN.js";const j=T({name:"FSTreeViewFolder",components:{FSTreeViewField:C,FSIcon:y},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:s,entities:i}=M(),a=D(()=>e.exclude?i.value.filter(F=>F.id!==e.exclude&&!F.path.some(k=>k.id===e.exclude)):i.value),o=()=>t({...e.folderFilters}),{onUpdate:U}=I(a,[()=>e.folderFilters],r,o);return{props:e,fetchingFolders:s,folders:a,onUpdate:U}}});function A(e,r,t,s,i,a){return f(),d(C,q({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[x(B(o.icon),1)]),_:2},1024)):_("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const p=$(j,[["render",A]]),E=T({name:"TreeViewFolderVariations",setup(){const e=u(null),r=u([]),t=u(null);return{value1:e,value2:r,value3:t}}});function P(e,r,t,s,i,a){return f(),d(O,null,{default:c(()=>[l(p,{label:e.$tr("ui.examples.folder","Folder"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-multiple-selection","Folder with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-sawn-branch","Folder with sawn branch"),exclude:"1",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const z=$(E,[["render",P]]),G=`<template>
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
