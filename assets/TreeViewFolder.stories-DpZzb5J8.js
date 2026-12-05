import{ac as T,c as D,ah as $,ai as d,ak as c,m as q,ao as f,ap as x,aq as _,an as B,r as u,b as l,A as N}from"./iframe-gJb_tfno.js";import{F as C}from"./FSTreeViewField-DwTtgzmi.js";import{_ as y}from"./FSIcon-B3gFqD9v.js";import{u as A}from"./useTreeView-Cg3C_1my.js";import{u as I}from"./useFolders-B2IqZxnz.js";import{F as M}from"./FSCol-CRfJNEao.js";import{_ as V}from"./FSDivider-CbuUWkMU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DFPBTODd.js";import"./FSCard-BptRxQKu.js";import"./FSRow-INmIKFdh.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./FSRouterLink-CFF_QY12.js";import"./useColors-Vs2IEe9j.js";import"./VProgressCircular-Cb6PuPBj.js";import"./color-BISg-wJ0.js";import"./intersectionObserver-84nt5_EF.js";import"./size-DClJ0Y2o.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./easing-DY7PVvcf.js";import"./anchor-CHd9m5zH.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./transition-Cn4y-kzG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKExEw-m.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./FSSpan-aX1ONj3t.js";import"./useSlots-CBOFDV7Z.js";import"./FSButton-DnvorPLM.js";import"./FSText-BnJiFy9S.js";import"./attrs-MHE5gvkP.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./index-CDgzm9bu.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./VIcon-C4B1HlwY.js";import"./density-idTtANSd.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./rounded-NYfqmRVi.js";import"./index-B3ZgTeAF.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./FSTreeView-YfHXJtbN.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VBtn-CKpCxvMr.js";import"./group-BiQ6MY7f.js";import"./position-DE4W2-UM.js";import"./filter-DEUA9sgD.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSRadio-CoWa8G-T.js";import"./FSMenu-rn-yDUnn.js";import"./VMenu-C7fjdsCe.js";import"./composableFactory-DEM1qMGh.js";import"./pathCrumb-Db-cq5HI.js";import"./base-0_LGUNaf.js";const O=T({name:"FSTreeViewFolder",components:{FSTreeViewField:C,FSIcon:y},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:s,entities:i}=I(),a=D(()=>e.exclude?i.value.filter(F=>F.id!==e.exclude&&!F.path.some(k=>k.id===e.exclude)):i.value),o=()=>t({...e.folderFilters}),{onUpdate:U}=A(a,[()=>e.folderFilters],r,o);return{props:e,fetchingFolders:s,folders:a,onUpdate:U}}});function j(e,r,t,s,i,a){return f(),d(C,q({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[x(_(o.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const p=$(O,[["render",j]]),E=T({name:"TreeViewFolderVariations",setup(){const e=u(null),r=u([]),t=u(null);return{value1:e,value2:r,value3:t}}});function P(e,r,t,s,i,a){return f(),d(M,null,{default:c(()=>[l(p,{label:e.$tr("ui.examples.folder","Folder"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-multiple-selection","Folder with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-sawn-branch","Folder with sawn branch"),exclude:"1",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const z=$(E,[["render",P]]),G=`<template>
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
`,nr={title:"Core/Components/TreeViews/TreeViewFolder",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Folder"}},m={render:()=>N(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},mr=["Default","Variations"];var w,v,S;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Folder"
  }
}`,...(S=(v=n.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var g,b,h;m.parameters={...m.parameters,docs:{...(g=m.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(TreeViewFolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFolderVariationsSource } } }
}`,...(h=(b=m.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};export{n as Default,m as Variations,mr as __namedExportsOrder,nr as default};
