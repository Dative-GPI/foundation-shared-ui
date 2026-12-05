import{aa as y,Q as v,af as C,ag as d,m as B,al as E,am as r,r as _,ai as O,ak as H,F as R,au as q,A as L,a7 as W}from"./iframe-ppFgzJ8E.js";import{f as A}from"./selection-Tt4EsdQq.js";import{_ as D}from"./FSDashboardShallowTileUI-HM5lJcDN.js";import{F as T}from"./FSLoadTile-CBlBxCeg.js";import{b as K}from"./useDashboardShallows-C-K7EoBi.js";import{_ as M}from"./FSRow-Bpg41V8x.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-BnAbC_n-.js";import"./FSIconCard-4KyK-ceR.js";import"./FSCard-Dl9topPq.js";import"./FSRouterLink-BtdQPii8.js";import"./useColors-D7kjvMUA.js";import"./css-ByeDdacI.js";import"./useBreakpoints-B_r3QWd7.js";import"./VProgressCircular-Cf6KGA9m.js";import"./color-DqIjgtG9.js";import"./intersectionObserver-jaWODp6l.js";import"./size-CHQVpzsu.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./FSImage-BYIU6o3J.js";import"./FSImageUI-BFY6g4J_.js";import"./FSLoader-iWozeFrY.js";import"./elevation-CCrZPlNS.js";import"./VImg-BEsNtKHl.js";import"./rounded-CLFqG-lF.js";import"./transition-D2-Y7a0H.js";import"./index-tCUyo4De.js";import"./useImages-Bit_wbEp.js";import"./composableFactory-Ev4AdjbI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzeu1ZjG.js";import"./FSSpan-625qdm_i.js";import"./useSlots-BTEAcmOX.js";import"./FSTile-Bh-X4yMz.js";import"./FSCheckbox-CCBI43xJ.js";import"./FSCol-DCWHRCug.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./density-CUsFU21N.js";import"./index-B5RYUIZG.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./index-Dn5VVAVP.js";import"./FSChip-CunLXUcN.js";import"./base-B4hAk7v1.js";import"./dashboardTranslation-BJ0VMKN2.js";import"./pathCrumb-Db-cq5HI.js";const N=y({name:"FSDashboardShallowTile",components:{FSDashboardShallowTileUI:D,FSLoadTile:T},props:{dashboardShallowId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=K();return v(()=>e.dashboardShallowId,()=>{a(e.dashboardShallowId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function P(e,a,o,i,U,$){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,B({key:1,icon:e.entity.icon,code:e.entity.code,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["icon","code","label","imageId","selectable","bottomColor","modelValue"])):E("",!0)}const k=C(N,[["render",P]]),p=["1","2","3"],Q=y({name:"DashboardShallowVariations",setup(){const e=_(p.map(()=>!1));return{dashboardShallowIds:p,selected:e}}});function Y(e,a,o,i,U,$){return r(),d(M,{gap:"10px"},{default:O(()=>[(r(!0),H(R,null,q(e.dashboardShallowIds,(t,m)=>(r(),d(k,{key:t,dashboardShallowId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["dashboardShallowId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=C(Q,[["render",Y]]),z=`<template>
  <FSRow
    gap="10px"
  >
    <FSDashboardShallowTile
      v-for="(dashboardShallowId, index) in dashboardShallowIds"
      :key="dashboardShallowId"
      :dashboardShallowId="dashboardShallowId"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const dashboardShallowIds = ["1", "2", "3"];

export default defineComponent({
  name: "DashboardShallowVariations",
  setup() {
    const selected = ref(dashboardShallowIds.map(() => false));

    return {
      dashboardShallowIds,
      selected
    };
  }
});
<\/script>
`;W();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,Ye={title:"Core/Components/Tiles/DashboardShallow",component:k,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},l={args:{dashboardShallowId:"1"}},s={render:()=>L(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},n={args:{dashboardShallowId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await A(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},je=["Default","Variations","SelectionEmitsOnce"];var u,h,b;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    dashboardShallowId: "1"
  }
}`,...(b=(h=l.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var S,w,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(DashboardShallowVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardShallowVariationsSource } } }
}`,...(f=(w=s.parameters)==null?void 0:w.docs)==null?void 0:f.source}}};var V,g,I;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    dashboardShallowId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(I=(g=n.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};export{l as Default,n as SelectionEmitsOnce,s as Variations,je as __namedExportsOrder,Ye as default};
