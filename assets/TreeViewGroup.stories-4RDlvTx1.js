import{ag as $,c as D,al as T,am as d,ao as c,m as k,as as f,at as q,au as B,ar as x,r as s,b as i,B as N}from"./iframe-CHdT1Dsh.js";import{F as h}from"./FSTreeViewField-iH68OE7o.js";import{_ as y}from"./FSIcon-CVpC2YIh.js";import{u as I}from"./useTreeView-CATjmakx.js";import{u as M}from"./useGroups-D0tXCApG.js";import{F as O}from"./FSCol-TykoByYv.js";import{_ as g}from"./FSDivider-Bm8htLy0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-BHCNP743.js";import"./FSCard-DR1Ecsgv.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSRouterLink-5wM8jwoh.js";import"./useColors-DcO9tLdB.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./transition-DigiY9AW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useRules-BvobiXJL.js";import"./VInput-mSPIOScr.js";import"./VIcon-B6j4Vz2Z.js";import"./index-CBbud8R4.js";import"./density-nJawhpsL.js";import"./FSButton-DE2717xg.js";import"./FSText-jkujOz3O.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./rounded-CgkkBhiK.js";import"./index-BK0plS3N.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./FSTreeView-4NouB40Q.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./VList-D899alZ5.js";import"./border-dd7fQwHN.js";import"./variant-CusdPm6l.js";import"./VImg-yNZvnhdu.js";import"./VBtn-fB5XO2VI.js";import"./group-BLl2H1a5.js";import"./position-C1zCGCsn.js";import"./filter-sc8W92y7.js";import"./FSFadeOut-CmTR45D5.js";import"./FSRadio-EnvGNsmy.js";import"./FSMenu-B840i9KW.js";import"./vuetify-CTP8_15k.js";import"./VMenu-BjTgnYuc.js";import"./composableFactory-CYU2rHlA.js";import"./pathCrumb-Db-cq5HI.js";import"./base-MBHtFBH9.js";const _=$({name:"FSTreeViewGroup",components:{FSTreeViewField:h,FSIcon:y},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=M(),a=D(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(U=>U.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:C}=I(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:C}}});function j(e,r,t,m,l,a){return f(),d(h,k({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[q(B(o.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=T(_,[["render",j]]),A=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function E(e,r,t,m,l,a){return f(),d(O,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const P=T(A,[["render",E]]),z=`<template>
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
`,ur={title:"Core/Components/TreeViews/TreeViewGroup",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Group"}},p={render:()=>N(P),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},mr=["Default","Variations"];var w,v,G;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Group"
  }
}`,...(G=(v=n.parameters)==null?void 0:v.docs)==null?void 0:G.source}}};var b,S,F;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TreeViewGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewGroupVariationsSource } } }
}`,...(F=(S=p.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};export{n as Default,p as Variations,mr as __namedExportsOrder,ur as default};
