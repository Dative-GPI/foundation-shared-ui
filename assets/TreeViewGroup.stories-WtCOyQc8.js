import{aa as $,c as D,af as T,ag as d,ai as c,m as k,am as f,an as q,ao as x,al as B,r as s,b as i,A as N}from"./iframe-m08o5kpZ.js";import{F as h}from"./FSTreeViewField-CIsih8Rx.js";import{_ as y}from"./FSIcon--LO4mLZP.js";import{u as A}from"./useTreeView-CMjWFQiK.js";import{u as I}from"./useGroups-Bbi2Bd3z.js";import{F as M}from"./FSCol-DAjYLgeg.js";import{_ as g}from"./FSDivider-Dbd6Y9bt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-B9HeTslu.js";import"./FSCard-DX_IczFk.js";import"./FSRow-B-YPupWd.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./FSRouterLink-B5YKTMa9.js";import"./useColors-VFE5FEy3.js";import"./VProgressCircular-Dez56JIs.js";import"./color-0cJ2hAOZ.js";import"./intersectionObserver-DKEwcNCo.js";import"./size-BGGIitHm.js";import"./VDialog-8uW94rY1.js";import"./VOverlay-BUTXUBx9.js";import"./easing-DY7PVvcf.js";import"./anchor-DFSB0mSO.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./transition-CFNV2pCy.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-De5zUlqo.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./FSTextField-D2Ee3iEd.js";import"./FSBaseField-DRIwrBIo.js";import"./FSSpan-DvAfbAg3.js";import"./useSlots-BVLtknpd.js";import"./FSButton-h8Qpb26F.js";import"./FSText-CgOKhj6k.js";import"./attrs-MHE5gvkP.js";import"./useRules-BY99r-tG.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./index-CUJJFIT2.js";import"./VLabel-CZmQ-LkE.js";import"./VInput-CW1Ju9Ae.js";import"./VIcon-D6xuc32a.js";import"./density-ZsICmP2G.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./rounded-Cm2f7gqg.js";import"./index-gl0j5S3a.js";import"./FSCheckbox-B-WfJmRB.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./index-CT1GKIer.js";import"./FSTreeView-dIk1p-Q_.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./VList-9d069jEf.js";import"./border-BUoDaK1f.js";import"./variant-Dd6_Hvhf.js";import"./VImg-CzW4H3h-.js";import"./VBtn-Dv01Sm9K.js";import"./group-B6tj1D2u.js";import"./position-CqAqlwdF.js";import"./filter-B3U5fa-p.js";import"./FSFadeOut-BH871G6E.js";import"./FSRadio-B0yucCAZ.js";import"./FSMenu-2-Mjh7Fd.js";import"./VMenu-D-sXyAKW.js";import"./composableFactory-Cbe67x2X.js";import"./pathCrumb-Db-cq5HI.js";import"./base-brxmq45a.js";const O=$({name:"FSTreeViewGroup",components:{FSTreeViewField:h,FSIcon:y},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=I(),a=D(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(U=>U.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:C}=A(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:C}}});function _(e,r,t,m,l,a){return f(),d(h,k({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[q(x(o.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=T(O,[["render",_]]),j=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function E(e,r,t,m,l,a){return f(),d(M,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const P=T(j,[["render",E]]),z=`<template>
  <FSCol>
    <FSTreeViewGroup
      :label="$tr('ui.examples.group', 'Group')"
      v-model="value1"
    />
    <FSDivider />
    <FSTreeViewGroup
      :label="$tr('ui.examples.group-with-multiple-selection', 'Group with multiple selection')"
      :multiple="true"
      v-model="value2"
    />
    <FSDivider />
    <FSTreeViewGroup
      :label="$tr('ui.examples.group-with-sawn-branch', 'Group with sawn branch')"
      exclude="12"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TreeViewGroupVariations",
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
`,nr={title:"Core/Components/TreeViews/TreeViewGroup",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Group"}},p={render:()=>N(P),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},pr=["Default","Variations"];var w,v,G;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Group"
  }
}`,...(G=(v=n.parameters)==null?void 0:v.docs)==null?void 0:G.source}}};var b,S,F;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TreeViewGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewGroupVariationsSource } } }
}`,...(F=(S=p.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};export{n as Default,p as Variations,pr as __namedExportsOrder,nr as default};
