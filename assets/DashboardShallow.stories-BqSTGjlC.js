import{aa as y,Q as v,af as C,ag as d,m as B,al as E,am as r,r as _,ai as O,ak as H,F as R,au as q,A as L,a7 as W}from"./iframe-m08o5kpZ.js";import{f as A}from"./selection-BTxlif5S.js";import{_ as D}from"./FSDashboardShallowTileUI-B6LwGd_L.js";import{F as T}from"./FSLoadTile-CZgzNMg1.js";import{b as K}from"./useDashboardShallows-Bccq-jmY.js";import{_ as M}from"./FSRow-B-YPupWd.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-BM7xVND6.js";import"./FSIconCard-4AC4HnCa.js";import"./FSCard-DX_IczFk.js";import"./FSRouterLink-B5YKTMa9.js";import"./useColors-VFE5FEy3.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./VProgressCircular-Dez56JIs.js";import"./color-0cJ2hAOZ.js";import"./intersectionObserver-DKEwcNCo.js";import"./size-BGGIitHm.js";import"./FSIcon--LO4mLZP.js";import"./VIcon-D6xuc32a.js";import"./FSImage-6fErMPSm.js";import"./FSImageUI-DAplvla-.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./VImg-CzW4H3h-.js";import"./rounded-Cm2f7gqg.js";import"./transition-CFNV2pCy.js";import"./index-gl0j5S3a.js";import"./useImages-DiCmHzKb.js";import"./composableFactory-Cbe67x2X.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BKkcV2Ol.js";import"./FSSpan-DvAfbAg3.js";import"./useSlots-BVLtknpd.js";import"./FSTile-CVhTtUbx.js";import"./FSCheckbox-B-WfJmRB.js";import"./FSCol-DAjYLgeg.js";import"./useRules-BY99r-tG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./density-ZsICmP2G.js";import"./index-CT1GKIer.js";import"./VLabel-CZmQ-LkE.js";import"./VInput-CW1Ju9Ae.js";import"./index-CUJJFIT2.js";import"./FSChip-CNaj_ph8.js";import"./base-brxmq45a.js";import"./dashboardTranslation-DQ4XGBwN.js";import"./pathCrumb-Db-cq5HI.js";const N=y({name:"FSDashboardShallowTile",components:{FSDashboardShallowTileUI:D,FSLoadTile:T},props:{dashboardShallowId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=K();return v(()=>e.dashboardShallowId,()=>{a(e.dashboardShallowId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function P(e,a,o,i,U,$){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,B({key:1,icon:e.entity.icon,code:e.entity.code,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["icon","code","label","imageId","selectable","bottomColor","modelValue"])):E("",!0)}const k=C(N,[["render",P]]),p=["1","2","3"],Q=y({name:"DashboardShallowVariations",setup(){const e=_(p.map(()=>!1));return{dashboardShallowIds:p,selected:e}}});function Y(e,a,o,i,U,$){return r(),d(M,{gap:"10px"},{default:O(()=>[(r(!0),H(R,null,q(e.dashboardShallowIds,(t,m)=>(r(),d(k,{key:t,dashboardShallowId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["dashboardShallowId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=C(Q,[["render",Y]]),z=`<template>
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
