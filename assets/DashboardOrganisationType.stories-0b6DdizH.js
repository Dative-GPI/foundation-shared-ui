import{ag as I,R as F,ah as S,ai as d,m as v,an as B,ao as r,r as E,ak as _,am as R,F as H,aw as q,B as L,s as W}from"./iframe-Duwswhw1.js";import{f as K}from"./selection-B_vsCdB8.js";import{_ as C}from"./FSDashboardOrganisationTypeTileUI-DYny9F8r.js";import{F as D}from"./FSLoadTile-DT7ZDRLa.js";import{b as M}from"./useDashboardOrganisationTypes-Du6u8G2K.js";import{_ as N}from"./FSRow-CyEp6LcL.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-Dxr-4D9x.js";import"./FSIconCard-B2EDncH1.js";import"./FSCard-Q5nX02Yp.js";import"./FSRouterLink-BGcZDD54.js";import"./useColors-DsH6avu4.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./VProgressCircular-Q6l0bLoG.js";import"./color-BQIPoXNI.js";import"./intersectionObserver-Cz50ouP1.js";import"./size-Bhstv1GU.js";import"./FSIcon-BQceSjse.js";import"./VIcon-9wuBKOGH.js";import"./FSImage-CspKCZ63.js";import"./FSImageUI-DhqJa9Xj.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./VImg-rfkyEeN7.js";import"./rounded-DVdwWEfm.js";import"./transition-v4NxO7R3.js";import"./index-BMb19Gtn.js";import"./useImages-DtU1Qufr.js";import"./composableFactory-BqeNWlJv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CcjkZDRp.js";import"./FSSpan-CqXvgxxs.js";import"./useSlots-vaak-Ik_.js";import"./FSTile-CmJ6mmh5.js";import"./FSCheckbox-uHHks2Mg.js";import"./FSCol-BiSBu27b.js";import"./useRules-CDOpGWQI.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./density-CNnMn6h2.js";import"./index-SRdjOBjP.js";import"./VLabel-CeWYnHPz.js";import"./VInput-D4JaZ_2l.js";import"./index-Cg95I4zE.js";import"./FSChip-DzyGKkcv.js";import"./dashboardTranslation-DEWVr4XH.js";import"./base-DedxH9DQ.js";const P=I({name:"FSDashboardOrganisationTypeTile",components:{FSDashboardOrganisationTypeTileUI:C,FSLoadTile:D},props:{dashboardOrganisationTypeId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:p}=M();return F(()=>e.dashboardOrganisationTypeId,()=>{a(e.dashboardOrganisationTypeId)},{immediate:!0}),{props:e,getting:o,entity:p}}});function Y(e,a,o,p,w,U){return e.getting?(r(),d(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(C,v({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):B("",!0)}const k=S(P,[["render",Y]]),m=["1","2","3"],j=I({name:"DashboardOrganisationTypeVariations",setup(){const e=E(m.map(()=>!1));return{dashboardOrganisationTypeIds:m,selected:e}}});function z(e,a,o,p,w,U){return r(),d(N,{gap:"10px"},{default:_(()=>[(r(!0),R(H,null,q(e.dashboardOrganisationTypeIds,(t,l)=>(r(),d(k,{key:t,dashboardOrganisationTypeId:t,modelValue:e.selected[l],"onUpdate:modelValue":$=>e.selected[l]=$},null,8,["dashboardOrganisationTypeId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=S(j,[["render",z]]),G=`<template>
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
`;W();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,je={title:"Core/Components/Tiles/DashboardOrganisationType",component:k,args:{dashboardOrganisationTypeId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},i={args:{dashboardOrganisationTypeId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},ze=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var y,T,f;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(DashboardOrganisationTypeVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardOrganisationTypeVariationsSource } } }
}`,...(f=(T=s.parameters)==null?void 0:T.docs)==null?void 0:f.source}}};var h,O,V;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(V=(O=i.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,ze as __namedExportsOrder,je as default};
