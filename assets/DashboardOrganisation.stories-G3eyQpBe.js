import{ai as S,K as F,an as C,ao as d,m as v,at as B,au as r,r as E,aq as _,as as q,F as H,aC as R,B as L,s as K}from"./iframe-BNPwdpDM.js";import{f as W}from"./selection-CcwPm08I.js";import{_ as D}from"./FSDashboardOrganisationTileUI-D-1PNURH.js";import{F as T}from"./FSLoadTile-BMnpL8MK.js";import{b as M}from"./useDashboardOrganisations-CXuTTu5i.js";import{_ as N}from"./FSRow-C7DTK866.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-Cs8KbJaE.js";import"./FSIconCard-BamSlWHW.js";import"./FSCard-DPHiPHiA.js";import"./FSRouterLink-CAS2BZex.js";import"./useColors-E_Q6oA-h.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./FSIcon-jVq2Stqv.js";import"./VIcon-0fn6ndsg.js";import"./FSImage-DW05nNj5.js";import"./FSImageUI-C08dBthv.js";import"./useEagerImages-B3jaR1SU.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";import"./VImg-Bfop3LBs.js";import"./rounded-BrsMGifT.js";import"./transition-cS2hT4Jz.js";import"./index-Bj9wjnnV.js";import"./useImages-BNLy8nZA.js";import"./composableFactory-C01m8vwd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DuBWOfJp.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSTile-DJ8BdkwN.js";import"./FSCheckbox-CnCGcvLm.js";import"./FSCol-XFdQJ_Q2.js";import"./useRules-BaEZxeq_.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./density-DodmD8N_.js";import"./index-CW-9kUM4.js";import"./VLabel-BN-VgCSR.js";import"./VInput-VadDcZ20.js";import"./index-u4cVXQkS.js";import"./dashboardTranslation-CTlY01Eg.js";import"./pathCrumb-Db-cq5HI.js";import"./base-OzpwsVx8.js";const P=S({name:"FSDashboardOrganisationTile",components:{FSDashboardOrganisationTileUI:D,FSLoadTile:T},props:{dashboardOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:l}=M();return F(()=>e.dashboardOrganisationId,()=>{a(e.dashboardOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,a,o,l,w,U){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,v({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):B("",!0)}const k=C(P,[["render",Y]]),p=["1","2","3"],j=S({name:"DashboardOrganisationVariations",setup(){const e=E(p.map(()=>!1));return{dashboardOrganisationIds:p,selected:e}}});function z(e,a,o,l,w,U){return r(),d(N,{gap:"10px"},{default:_(()=>[(r(!0),q(H,null,R(e.dashboardOrganisationIds,(t,m)=>(r(),d(k,{key:t,dashboardOrganisationId:t,href:"/",modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["dashboardOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=C(j,[["render",z]]),G=`<template>
  <FSRow
    gap="10px"
  >
    <FSDashboardOrganisationTile
      v-for="(dashboardOrganisationId, index) in dashboardOrganisationIds"
      :key="dashboardOrganisationId"
      :dashboardOrganisationId="dashboardOrganisationId"
      href="/"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const dashboardOrganisationIds = ["1", "2", "3"];

export default defineComponent({
  name: "DashboardOrganisationVariations",
  setup() {
    const selected = ref(dashboardOrganisationIds.map(() => false));

    return {
      dashboardOrganisationIds,
      selected
    };
  }
});
<\/script>
`;K();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Ae={title:"Core/Components/Tiles/DashboardOrganisation",component:k,args:{dashboardOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},i={args:{dashboardOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await W(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ge=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var f,h,O;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => h(DashboardOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardOrganisationVariationsSource } } }
}`,...(O=(h=s.parameters)==null?void 0:h.docs)==null?void 0:O.source}}};var V,I,y;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    dashboardOrganisationId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(y=(I=i.parameters)==null?void 0:I.docs)==null?void 0:y.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,Ge as __namedExportsOrder,Ae as default};
