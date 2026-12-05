import{aa as $,c as D,af as T,ag as d,ai as c,m as k,am as f,an as q,ao as x,al as B,r as s,b as i,A as N}from"./iframe-BEjr9Jrn.js";import{F as h}from"./FSTreeViewField-YJU4ZMf3.js";import{_ as y}from"./FSIcon-CsSYTmlT.js";import{u as A}from"./useTreeView-B5TAY10w.js";import{u as I}from"./useGroups-W1GiUNPb.js";import{F as M}from"./FSCol-MXFGcN6y.js";import{_ as g}from"./FSDivider-_JD-fSq4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-ZRYAyBEz.js";import"./FSCard-BqR5Ikmn.js";import"./FSRow-CidnvX9G.js";import"./css-9XU4WNqn.js";import"./useBreakpoints-B1Speyhg.js";import"./FSRouterLink-BHz7LGRE.js";import"./useColors-DF2cp--9.js";import"./VProgressCircular-CjyVkpo2.js";import"./color-DkzM4BZK.js";import"./intersectionObserver-ChXYUXMg.js";import"./size-BgQefr7L.js";import"./VDialog-Bdxnjaox.js";import"./VOverlay-Bt2V94JK.js";import"./easing-DY7PVvcf.js";import"./anchor-C-uNoFhf.js";import"./lazy-BJ59rguB.js";import"./router-PYtsBSFe.js";import"./scopeId-J_GceeaT.js";import"./transition-D5tC_p1s.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DXSdA-11.js";import"./VDefaultsProvider-CrejH4xE.js";import"./FSTextField-DMUzqt8O.js";import"./FSBaseField-D1HAAoFt.js";import"./FSSpan-bth_NFrE.js";import"./useSlots-CjlgMs9k.js";import"./FSButton-Et_c61wd.js";import"./FSText-Dbmnhgod.js";import"./attrs-MHE5gvkP.js";import"./useRules-ChP5bpfu.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./index-DjJH9mRB.js";import"./VLabel-zgAdmLbW.js";import"./VInput-CUHRP9Kg.js";import"./VIcon-C5DkFJ4b.js";import"./density-B6Tx7dh6.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./rounded-kbkWuFJ2.js";import"./index-IKzGsZbb.js";import"./FSCheckbox-1S03vbaH.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./index-CUDh5PNa.js";import"./FSTreeView-BOTtipX6.js";import"./FSLoader-DWQaxJ45.js";import"./elevation-EwNqkIlJ.js";import"./VList-CUWKxkby.js";import"./border-C7iYXTwq.js";import"./variant-ttMihVZ3.js";import"./VImg-5iBLpJQd.js";import"./VBtn-B4aY8RWN.js";import"./group-byemQkqw.js";import"./position-iviV8G1n.js";import"./filter-DSaED21p.js";import"./FSFadeOut-CK84LcnF.js";import"./FSRadio-CDVo0AKc.js";import"./FSMenu-De6i55_Z.js";import"./VMenu-DZTQPc5k.js";import"./composableFactory-C0v9t0oI.js";import"./pathCrumb-Db-cq5HI.js";import"./base-BSGOteAu.js";const O=$({name:"FSTreeViewGroup",components:{FSTreeViewField:h,FSIcon:y},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=I(),a=D(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(U=>U.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:C}=A(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:C}}});function _(e,r,t,m,l,a){return f(),d(h,k({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[q(x(o.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=T(O,[["render",_]]),j=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function E(e,r,t,m,l,a){return f(),d(M,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const P=T(j,[["render",E]]),z=`<template>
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
