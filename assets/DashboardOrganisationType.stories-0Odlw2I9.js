import{ap as I,L as B,aw as S,ax as d,m as F,aC as v,aD as r,r as E,az as _,aB as L,F as H,aL as R,B as q,s as W}from"./iframe-DE0PSNpF.js";import{f as z}from"./selection-DkrdnnHn.js";import{_ as C}from"./FSDashboardOrganisationTypeTileUI-CzcU1mXG.js";import{F as D}from"./FSLoadTile-hfcVt5oW.js";import{b as K}from"./useDashboardOrganisationTypes-DnvDzjZQ.js";import{_ as M}from"./FSRow-4-fufKzE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-5ChtUdJO.js";import"./FSIconCard-DgfnLEnJ.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./useColors-Fl1lmcuN.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./FSImage-BDLr84Hw.js";import"./FSImageUI-Cg1VHJX8.js";import"./useEagerImages-CInM4t1o.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./VImg-D_d_1EC7.js";import"./rounded-DdyJDo-i.js";import"./transition-CCN_XYGc.js";import"./index-BgljU0R7.js";import"./useImages-qBmENObf.js";import"./composableFactory-C5I9e1F_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CG3T0r92.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSTile-DN2Kw3Ip.js";import"./FSCheckbox-D7zG8xv_.js";import"./FSCol-SFln5q6S.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./density-D8tUBPLx.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./VInput-BsWhr38M.js";import"./index-MUeCrDeF.js";import"./FSChip-KV5fKH1L.js";import"./dashboardTranslation-CrBi_uX0.js";import"./base-DETXzOHY.js";const N=I({name:"FSDashboardOrganisationTypeTile",components:{FSDashboardOrganisationTypeTileUI:C,FSLoadTile:D},props:{dashboardOrganisationTypeId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:p}=K();return B(()=>e.dashboardOrganisationTypeId,()=>{a(e.dashboardOrganisationTypeId)},{immediate:!0}),{props:e,getting:o,entity:p}}});function P(e,a,o,p,k,U){return e.getting?(r(),d(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(C,F({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):v("",!0)}const w=S(N,[["render",P]]),m=["1","2","3"],Y=I({name:"DashboardOrganisationTypeVariations",setup(){const e=E(m.map(()=>!1));return{dashboardOrganisationTypeIds:m,selected:e}}});function j(e,a,o,p,k,U){return r(),d(M,{gap:"10px"},{default:_(()=>[(r(!0),L(H,null,R(e.dashboardOrganisationTypeIds,(t,l)=>(r(),d(w,{key:t,dashboardOrganisationTypeId:t,modelValue:e.selected[l],"onUpdate:modelValue":$=>e.selected[l]=$},null,8,["dashboardOrganisationTypeId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=S(Y,[["render",j]]),G=`<template>
  <FSRow
    gap="10px"
  >
    <FSDashboardOrganisationTypeTile
      v-for="(dashboardOrganisationTypeId, index) in dashboardOrganisationTypeIds"
      :key="dashboardOrganisationTypeId"
      :dashboardOrganisationTypeId="dashboardOrganisationTypeId"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const dashboardOrganisationTypeIds = ["1", "2", "3"];

export default defineComponent({
  name: "DashboardOrganisationTypeVariations",
  setup() {
    const selected = ref(dashboardOrganisationTypeIds.map(() => false));

    return {
      dashboardOrganisationTypeIds,
      selected
    };
  }
});
<\/script>
`;W();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Ae={title:"Core/Components/Tiles/DashboardOrganisationType",component:w,args:{dashboardOrganisationTypeId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>q(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},i={args:{dashboardOrganisationTypeId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await z(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ge=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var y,T,f;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(DashboardOrganisationTypeVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardOrganisationTypeVariationsSource } } }
}`,...(f=(T=s.parameters)==null?void 0:T.docs)==null?void 0:f.source}}};var O,h,V;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    dashboardOrganisationTypeId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(V=(h=i.parameters)==null?void 0:h.docs)==null?void 0:V.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,Ge as __namedExportsOrder,Ae as default};
