import{aa as I,Q as F,af as S,ag as d,m as v,al as B,am as r,r as E,ai as _,ak as H,F as R,au as q,A as L,a7 as W}from"./iframe-DCShB-YT.js";import{f as A}from"./selection-Dt1ougB7.js";import{_ as C}from"./FSDashboardOrganisationTypeTileUI-Jy4k_KfO.js";import{F as D}from"./FSLoadTile-BydivpH0.js";import{b as K}from"./useDashboardOrganisationTypes-B4wGX6Mo.js";import{_ as M}from"./FSRow-BRUz8C5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-f3B_RAr9.js";import"./FSIconCard-J98aUy16.js";import"./FSCard-BX1Lphlb.js";import"./FSRouterLink-BwOfIvKL.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./VProgressCircular-Cge7DoVz.js";import"./color-D-eh9wYE.js";import"./intersectionObserver-BEsCRQVN.js";import"./size-BeVhU3ol.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./FSImage-DKqE3YO1.js";import"./FSImageUI-DE1Mp9-d.js";import"./FSLoader-DqBrYnTa.js";import"./elevation-cW7DwKlx.js";import"./VImg-n3OB9Ox1.js";import"./rounded-D7XKqZwP.js";import"./transition-zT-vWVdu.js";import"./index-UiRQittj.js";import"./useImages-Dx0E8Del.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./FSSpan-BmIWtC-4.js";import"./useSlots-BCTY6I8h.js";import"./FSTile-CxS5eceN.js";import"./FSCheckbox-CZgBZNn_.js";import"./FSCol-CW9w_jFJ.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./density-SMNsfjKz.js";import"./index-B_6q26Ko.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./index-BWWq-r2K.js";import"./FSChip-iYhhD5MK.js";import"./dashboardTranslation-BWkNVbwX.js";import"./base-CE7vTLiH.js";const N=I({name:"FSDashboardOrganisationTypeTile",components:{FSDashboardOrganisationTypeTileUI:C,FSLoadTile:D},props:{dashboardOrganisationTypeId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:p}=K();return F(()=>e.dashboardOrganisationTypeId,()=>{a(e.dashboardOrganisationTypeId)},{immediate:!0}),{props:e,getting:o,entity:p}}});function P(e,a,o,p,w,U){return e.getting?(r(),d(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(C,v({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):B("",!0)}const k=S(N,[["render",P]]),m=["1","2","3"],Q=I({name:"DashboardOrganisationTypeVariations",setup(){const e=E(m.map(()=>!1));return{dashboardOrganisationTypeIds:m,selected:e}}});function Y(e,a,o,p,w,U){return r(),d(M,{gap:"10px"},{default:_(()=>[(r(!0),H(R,null,q(e.dashboardOrganisationTypeIds,(t,l)=>(r(),d(k,{key:t,dashboardOrganisationTypeId:t,modelValue:e.selected[l],"onUpdate:modelValue":$=>e.selected[l]=$},null,8,["dashboardOrganisationTypeId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=S(Q,[["render",Y]]),z=`<template>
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
`;W();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,Qe={title:"Core/Components/Tiles/DashboardOrganisationType",component:k,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{dashboardOrganisationTypeId:"1"}},s={render:()=>L(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},i={args:{dashboardOrganisationTypeId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await A(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ye=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    dashboardOrganisationTypeId: "1"
  }
}`,...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var y,T,f;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(V=(h=i.parameters)==null?void 0:h.docs)==null?void 0:V.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,Ye as __namedExportsOrder,Qe as default};
