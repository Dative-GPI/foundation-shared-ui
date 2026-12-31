import{ah as S,K as B,am as C,an as d,m as F,as as v,at as r,r as E,ap as _,ar as H,F as R,aB as q,B as L,s as K}from"./iframe-Bg2LHfbk.js";import{f as W}from"./selection-Dl9JKmhx.js";import{_ as D}from"./FSDashboardOrganisationTileUI-D-m1gJwT.js";import{F as T}from"./FSLoadTile-DbwpfdHi.js";import{b as M}from"./useDashboardOrganisations-BqZfZD9m.js";import{_ as N}from"./FSRow-BXcZH9Yg.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-C69xKIId.js";import"./FSIconCard-D5YwFRKK.js";import"./FSCard-BnBuM8J3.js";import"./FSRouterLink-K3jD-Apa.js";import"./useColors-D9zcCcLj.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./VProgressCircular-CX-ksFPS.js";import"./color-DBZ401Qc.js";import"./intersectionObserver-CfzksODW.js";import"./size-BcjBLUuf.js";import"./FSIcon-DgVXcX6T.js";import"./VIcon-Cyg6lLFJ.js";import"./FSImage-9zukxFkU.js";import"./FSImageUI-PZV8llbU.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./VImg-B8O2Rfkt.js";import"./rounded-uxzZ7CDI.js";import"./transition-C5t6RN5C.js";import"./index-CeMmhNdC.js";import"./useImages-BocUr17x.js";import"./composableFactory-CO8lbYrC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BMTakxF3.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSTile-ho6pHa8E.js";import"./FSCheckbox-CuBZTVlv.js";import"./FSCol-B-fQlsqm.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./density-DbeSM5FU.js";import"./index-CDQf8tef.js";import"./VLabel-Bf3QwykE.js";import"./VInput-Aamkoi3v.js";import"./index-BL6Fe43C.js";import"./dashboardTranslation-C2GB3EBP.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C5IwzoqL.js";const P=S({name:"FSDashboardOrganisationTile",components:{FSDashboardOrganisationTileUI:D,FSLoadTile:T},props:{dashboardOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:l}=M();return B(()=>e.dashboardOrganisationId,()=>{a(e.dashboardOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,a,o,l,w,U){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,F({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):v("",!0)}const k=C(P,[["render",Y]]),p=["1","2","3"],j=S({name:"DashboardOrganisationVariations",setup(){const e=E(p.map(()=>!1));return{dashboardOrganisationIds:p,selected:e}}});function z(e,a,o,l,w,U){return r(),d(N,{gap:"10px"},{default:_(()=>[(r(!0),H(R,null,q(e.dashboardOrganisationIds,(t,m)=>(r(),d(k,{key:t,dashboardOrganisationId:t,href:"/",modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["dashboardOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=C(j,[["render",z]]),G=`<template>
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
`;K();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,ze={title:"Core/Components/Tiles/DashboardOrganisation",component:k,args:{dashboardOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},i={args:{dashboardOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await W(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ae=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var f,h,O;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(y=(I=i.parameters)==null?void 0:I.docs)==null?void 0:y.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,Ae as __namedExportsOrder,ze as default};
