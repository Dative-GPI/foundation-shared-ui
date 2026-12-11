import{ac as T,c as D,ah as $,ai as d,ak as c,m as q,ao as f,ap as x,aq as B,an as _,r as u,b as l,B as N}from"./iframe-DYrOfB0-.js";import{F as C}from"./FSTreeViewField-BonMoSEt.js";import{_ as y}from"./FSIcon-DBU9YXSn.js";import{u as I}from"./useTreeView-DpSC4PmE.js";import{u as M}from"./useFolders-CQJpIufy.js";import{F as O}from"./FSCol-DmvFj65y.js";import{_ as V}from"./FSDivider-DnaPwTIY.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-Bk76Bq4s.js";import"./FSCard-2vAhYZlM.js";import"./FSRow-CngEgrH8.js";import"./css-DgSz3KQb.js";import"./useBreakpoints-By5wChpW.js";import"./FSRouterLink-UhHVjO7M.js";import"./useColors-Da6DB1f5.js";import"./VProgressCircular-B-ztZj6o.js";import"./color-CDLOe4ns.js";import"./intersectionObserver-DA1T39dV.js";import"./size-CwVR4NAN.js";import"./VDialog-pX8sYBrv.js";import"./VOverlay-3qQCghCn.js";import"./easing-DY7PVvcf.js";import"./anchor-CohdFJn6.js";import"./lazy-B1THSnbk.js";import"./router-J_LcR9uA.js";import"./scopeId-CYpU7zqZ.js";import"./transition-BBC3DTGV.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BR_t5EYr.js";import"./VDefaultsProvider-B55PBrFR.js";import"./FSTextField-Dw2lc1iA.js";import"./FSBaseField-DMMkpiF2.js";import"./FSSpan-De6pWvYa.js";import"./useSlots-rzjKwVv1.js";import"./useRules-CeVomHsU.js";import"./VInput-B-4dh-n6.js";import"./VIcon-By5JXaO3.js";import"./index-BZmU3gUN.js";import"./density-B5-Jnt1p.js";import"./FSButton-DTKiSQgP.js";import"./FSText-MVCHgY9z.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./VLabel-Dz5LA2CW.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./rounded-CH54MlZ8.js";import"./index-BAgk6rcu.js";import"./FSCheckbox-DepDDl28.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./index-Qb3EliSM.js";import"./FSTreeView-CDAbBFHS.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./VList-B3TUcUEW.js";import"./border-BdGu89EY.js";import"./variant-DJNjMTiY.js";import"./VImg-DWjBSeFs.js";import"./VBtn-DRvZMiqM.js";import"./group-Cjp5G90B.js";import"./position-sziRq5Dg.js";import"./filter-BLJ77kqS.js";import"./FSFadeOut-B8XsoSHY.js";import"./FSRadio-6psmSuXA.js";import"./FSMenu-DZ8efXHR.js";import"./vuetify-CTP8_15k.js";import"./VMenu-BZwURk7r.js";import"./composableFactory-lBWZPFt2.js";import"./pathCrumb-Db-cq5HI.js";import"./base-YnABMk0q.js";const j=T({name:"FSTreeViewFolder",components:{FSTreeViewField:C,FSIcon:y},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:s,entities:i}=M(),a=D(()=>e.exclude?i.value.filter(F=>F.id!==e.exclude&&!F.path.some(k=>k.id===e.exclude)):i.value),o=()=>t({...e.folderFilters}),{onUpdate:U}=I(a,[()=>e.folderFilters],r,o);return{props:e,fetchingFolders:s,folders:a,onUpdate:U}}});function A(e,r,t,s,i,a){return f(),d(C,q({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[x(B(o.icon),1)]),_:2},1024)):_("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const p=$(j,[["render",A]]),E=T({name:"TreeViewFolderVariations",setup(){const e=u(null),r=u([]),t=u(null);return{value1:e,value2:r,value3:t}}});function P(e,r,t,s,i,a){return f(),d(O,null,{default:c(()=>[l(p,{label:e.$tr("ui.examples.folder","Folder"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-multiple-selection","Folder with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-sawn-branch","Folder with sawn branch"),exclude:"1",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const z=$(E,[["render",P]]),G=`<template>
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
}`,...(S=(v=n.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var g,b,h;m.parameters={...m.parameters,docs:{...(g=m.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(TreeViewFolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFolderVariationsSource } } }
}`,...(h=(b=m.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};export{n as Default,m as Variations,pr as __namedExportsOrder,mr as default};
