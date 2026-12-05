import{ag as T,c as D,ah as $,ai as d,ak as c,m as q,ao as f,ap as x,aq as _,an as B,r as u,b as l,A as N}from"./iframe-oAv8dEFM.js";import{F as C}from"./FSTreeViewField-BO4E0H5H.js";import{_ as y}from"./FSIcon-BK3rZzTK.js";import{u as A}from"./useTreeView-Dlx56Ew3.js";import{u as I}from"./useFolders-Uc_CKHPo.js";import{F as M}from"./FSCol-Fo5HCwXK.js";import{_ as V}from"./FSDivider-CeT9rKyS.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CP2Uy8pp.js";import"./FSCard-T9mqilgC.js";import"./FSRow-CRUcO92-.js";import"./css-igWhbTIH.js";import"./useBreakpoints-6lQKgfvh.js";import"./FSRouterLink-CI9owGAj.js";import"./useColors-eGSZYKOI.js";import"./VProgressCircular-DNtaXojr.js";import"./color-LjPVRfow.js";import"./intersectionObserver-BX5KGs6d.js";import"./size-U9D4Kv4N.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./easing-DY7PVvcf.js";import"./anchor-k5doXiBg.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./transition-COAzpLhB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-pIioGp8Z.js";import"./VDefaultsProvider-De9HNF_A.js";import"./FSTextField-Dl6qw9d_.js";import"./FSBaseField-BPmuipAs.js";import"./FSSpan-CYzsXPBG.js";import"./useSlots-ouNS1fsA.js";import"./FSButton-DaV9d4P0.js";import"./FSText-t5kZgSLR.js";import"./attrs-MHE5gvkP.js";import"./useRules-E1O2eHb7.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./index-CAsRS_M4.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./VIcon-BJBJIl9v.js";import"./density-DpSC4mCc.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./rounded-BiragKcv.js";import"./index-BOvjl7Xe.js";import"./FSCheckbox-BsnONK3X.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./index-DsnIUS7s.js";import"./FSTreeView-phT3mltA.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./VList-B5Y98ti5.js";import"./border-Cyp14hOr.js";import"./variant-84WWR8Mc.js";import"./VImg-C-KWeV-r.js";import"./VBtn-BueX1EAf.js";import"./group-BRDJEbRy.js";import"./position-Du7vFPXD.js";import"./filter-Bg__fOxl.js";import"./FSFadeOut-BXXfyasS.js";import"./FSRadio-DdKMLyh7.js";import"./FSMenu-DrhLr4TB.js";import"./VMenu-Zz7coeTt.js";import"./composableFactory-Db6-qJ2Z.js";import"./pathCrumb-Db-cq5HI.js";import"./base-NAFu9BGf.js";const O=T({name:"FSTreeViewFolder",components:{FSTreeViewField:C,FSIcon:y},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:s,entities:i}=I(),a=D(()=>e.exclude?i.value.filter(F=>F.id!==e.exclude&&!F.path.some(k=>k.id===e.exclude)):i.value),o=()=>t({...e.folderFilters}),{onUpdate:U}=A(a,[()=>e.folderFilters],r,o);return{props:e,fetchingFolders:s,folders:a,onUpdate:U}}});function j(e,r,t,s,i,a){return f(),d(C,q({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[x(_(o.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const p=$(O,[["render",j]]),E=T({name:"TreeViewFolderVariations",setup(){const e=u(null),r=u([]),t=u(null);return{value1:e,value2:r,value3:t}}});function P(e,r,t,s,i,a){return f(),d(M,null,{default:c(()=>[l(p,{label:e.$tr("ui.examples.folder","Folder"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-multiple-selection","Folder with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-sawn-branch","Folder with sawn branch"),exclude:"1",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const z=$(E,[["render",P]]),G=`<template>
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
