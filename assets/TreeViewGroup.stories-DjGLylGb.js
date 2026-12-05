import{aa as $,c as D,af as T,ag as d,ai as c,m as k,am as f,an as q,ao as x,al as B,r as s,b as i,A as N}from"./iframe-D-Lm1ZSB.js";import{F as h}from"./FSTreeViewField-Ccqrzimg.js";import{_ as y}from"./FSIcon-3DroAcs3.js";import{u as A}from"./useTreeView-MvvcFen5.js";import{u as I}from"./useGroups-B01KCf4S.js";import{F as M}from"./FSCol-Dhfbj6jn.js";import{_ as g}from"./FSDivider-DH1eAgzW.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DdjDGhd8.js";import"./FSCard-BGN562bP.js";import"./FSRow-BbuXmPKh.js";import"./css-WAlZBjis.js";import"./useBreakpoints-BDWaL2c-.js";import"./FSRouterLink-fvZvQwqw.js";import"./useColors-7DlMpR-s.js";import"./VProgressCircular-2GgbkSvj.js";import"./color-Dn05MXIw.js";import"./intersectionObserver-Dh3z5og5.js";import"./size-DpIwAbtt.js";import"./VDialog-CEjfRRMV.js";import"./VOverlay-BrYByvNc.js";import"./easing-DY7PVvcf.js";import"./anchor-RG79y_xj.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./transition-oDenVfbm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition--9x4uNxZ.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./FSTextField-CQnVw9ug.js";import"./FSBaseField-C7ATNmjV.js";import"./FSSpan-D1Gg2fZl.js";import"./useSlots-CGiAkX1m.js";import"./FSButton-BP_GE6yv.js";import"./FSText-KUhZRMY_.js";import"./attrs-MHE5gvkP.js";import"./useRules-DstKq576.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./index-DTDTfZix.js";import"./VLabel-VnTgF_Sj.js";import"./VInput-C-cFOsq3.js";import"./VIcon-Ni5f6OF3.js";import"./density-CLLpncyX.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./rounded-CtzIO5kl.js";import"./index-DmbtDRSw.js";import"./FSCheckbox--XRAklh5.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./VSelectionControl-DU6nfXYt.js";import"./index-5TXHSCBV.js";import"./FSTreeView-QvFtDRss.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./VList-B-h5USn-.js";import"./border-_jP9IVAV.js";import"./variant-Ce_A6UMl.js";import"./VImg-iUNtCste.js";import"./VBtn-Dz3g9vOj.js";import"./group-D50vDqz0.js";import"./position-y70WVV6i.js";import"./filter-7snlkHr5.js";import"./FSFadeOut-C3KIs8RU.js";import"./FSRadio-BPtFY5Uf.js";import"./FSMenu-Bx2pp_V2.js";import"./VMenu-BIT6Xmha.js";import"./composableFactory-C89SsoeB.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C_4oZ08e.js";const O=$({name:"FSTreeViewGroup",components:{FSTreeViewField:h,FSIcon:y},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=I(),a=D(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(U=>U.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:C}=A(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:C}}});function _(e,r,t,m,l,a){return f(),d(h,k({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[q(x(o.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=T(O,[["render",_]]),j=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function E(e,r,t,m,l,a){return f(),d(M,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const P=T(j,[["render",E]]),z=`<template>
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
