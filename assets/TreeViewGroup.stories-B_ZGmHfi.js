import{ag as $,c as k,ah as h,ai as d,ak as c,m as q,ao as f,ap as D,aq as B,an as x,r as s,b as i,B as N}from"./iframe-Duwswhw1.js";import{F as T}from"./FSTreeViewField-C0F_EH8v.js";import{_ as y}from"./FSIcon-BQceSjse.js";import{u as I}from"./useTreeView-kGMbFF18.js";import{u as M}from"./useGroups-FN--Yas3.js";import{F as O}from"./FSCol-BiSBu27b.js";import{_ as g}from"./FSDivider-CYTn-9Y4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-pcvLyZOV.js";import"./FSCard-Q5nX02Yp.js";import"./FSRow-CyEp6LcL.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./FSRouterLink-BGcZDD54.js";import"./useColors-DsH6avu4.js";import"./VProgressCircular-Q6l0bLoG.js";import"./color-BQIPoXNI.js";import"./intersectionObserver-Cz50ouP1.js";import"./size-Bhstv1GU.js";import"./VDialog-YRIODhHo.js";import"./VOverlay-Da1hgl5G.js";import"./easing-DY7PVvcf.js";import"./anchor-rHcz60c2.js";import"./lazy-C_TQXWYJ.js";import"./router-C0fN-AED.js";import"./scopeId-Ii0jzBE6.js";import"./transition-v4NxO7R3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Dxerd7dw.js";import"./VDefaultsProvider-B4tgowIR.js";import"./FSTextField-Bt1M9K3Q.js";import"./FSBaseField-BIvkxBA2.js";import"./FSSpan-CqXvgxxs.js";import"./useSlots-vaak-Ik_.js";import"./useRules-CDOpGWQI.js";import"./VInput-D4JaZ_2l.js";import"./VIcon-9wuBKOGH.js";import"./index-Cg95I4zE.js";import"./density-CNnMn6h2.js";import"./FSButton-D0nSQksc.js";import"./FSText-DXWjq02O.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./rounded-DVdwWEfm.js";import"./index-BMb19Gtn.js";import"./FSCheckbox-uHHks2Mg.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./index-SRdjOBjP.js";import"./FSTreeView-DXu3f5s_.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./VList-BDJkS8Ko.js";import"./border-CmqdsQQ4.js";import"./variant-DLNamOWj.js";import"./VImg-rfkyEeN7.js";import"./VBtn-HwK00jf9.js";import"./group-BSMTx46e.js";import"./position-CdBOdUB1.js";import"./filter-B0XVDhBO.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSRadio-D4PCjjlv.js";import"./FSMenu-CmaDsRk9.js";import"./VMenu-BAiEAXQJ.js";import"./composableFactory-BqeNWlJv.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DedxH9DQ.js";const _=$({name:"FSTreeViewGroup",components:{FSTreeViewField:T,FSIcon:y},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=M(),a=k(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(U=>U.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:C}=I(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:C}}});function j(e,r,t,m,l,a){return f(),d(T,q({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[D(B(o.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=h(_,[["render",j]]),A=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function E(e,r,t,m,l,a){return f(),d(O,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const P=h(A,[["render",E]]),z=`<template>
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
