import{ag as S,R as F,ah as C,ai as d,m as v,an as B,ao as r,r as E,ak as _,am as R,F as H,aw as q,B as L,s as W}from"./iframe-BH4-ANPI.js";import{f as K}from"./selection-B602nbkE.js";import{_ as D}from"./FSDashboardOrganisationTileUI-vkLT7eiX.js";import{F as T}from"./FSLoadTile-vtjzxSGb.js";import{b as M}from"./useDashboardOrganisations-BqmE7aga.js";import{_ as N}from"./FSRow-CYsqV3ei.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-CSxUdLyI.js";import"./FSIconCard-C_0Ze-Bb.js";import"./FSCard-BXDuTvED.js";import"./FSRouterLink-E2Jh4vVX.js";import"./useColors-b9iW5NUu.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./VProgressCircular-C61OlY_a.js";import"./color-CVWm3h_d.js";import"./intersectionObserver-DaRZEz1_.js";import"./size-BHwM4Oob.js";import"./FSIcon-BychSWsL.js";import"./VIcon-0QF0XkUq.js";import"./FSImage-Bilcf2am.js";import"./FSImageUI-B_TMEzHp.js";import"./FSLoader-DQw6XwiG.js";import"./elevation-D74fCQWm.js";import"./VImg-CLc_QuuD.js";import"./rounded-Bn7wwJ26.js";import"./transition-DVqul4Lb.js";import"./index-TzuLTxkm.js";import"./useImages-D2UVarp7.js";import"./composableFactory-C-_zaoeK.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzl0hGiK.js";import"./FSSpan-BL9yI-eD.js";import"./useSlots-DXLDqfrS.js";import"./FSTile-B9WV7c2o.js";import"./FSCheckbox--LTy2tYt.js";import"./FSCol-DN5hATBE.js";import"./useRules-BvF8CjO6.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./density-ByJsg2Df.js";import"./index-DWfEsNbz.js";import"./VLabel-B2MRPALN.js";import"./VInput-CPA_bpAY.js";import"./index-B-Qutnfi.js";import"./dashboardTranslation-BZzvdnRr.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Una2ec1U.js";const P=S({name:"FSDashboardOrganisationTile",components:{FSDashboardOrganisationTileUI:D,FSLoadTile:T},props:{dashboardOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:l}=M();return F(()=>e.dashboardOrganisationId,()=>{a(e.dashboardOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,a,o,l,w,U){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,v({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):B("",!0)}const k=C(P,[["render",Y]]),p=["1","2","3"],j=S({name:"DashboardOrganisationVariations",setup(){const e=E(p.map(()=>!1));return{dashboardOrganisationIds:p,selected:e}}});function z(e,a,o,l,w,U){return r(),d(N,{gap:"10px"},{default:_(()=>[(r(!0),R(H,null,q(e.dashboardOrganisationIds,(t,m)=>(r(),d(k,{key:t,dashboardOrganisationId:t,href:"/",modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["dashboardOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=C(j,[["render",z]]),G=`<template>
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
`;W();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,je={title:"Core/Components/Tiles/DashboardOrganisation",component:k,args:{dashboardOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},i={args:{dashboardOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},ze=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var f,h,O;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(y=(I=i.parameters)==null?void 0:I.docs)==null?void 0:y.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,ze as __namedExportsOrder,je as default};
