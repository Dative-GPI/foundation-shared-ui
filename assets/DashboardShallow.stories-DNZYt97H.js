import{ah as y,K as F,am as C,an as d,m as v,as as E,at as r,r as _,ap as O,ar as H,F as R,aB as q,B as L,s as K}from"./iframe-Bla3ysyI.js";import{f as W}from"./selection-IBKuuJVE.js";import{_ as D}from"./FSDashboardShallowTileUI-CfYF-xo1.js";import{F as T}from"./FSLoadTile-7GZ4O4go.js";import{b as M}from"./useDashboardShallows-C5Cbt9dt.js";import{_ as N}from"./FSRow-BpQ6HypM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-BqnaR7ID.js";import"./FSIconCard-BvL4UbG_.js";import"./FSCard-DXDTY8wP.js";import"./FSRouterLink-BV1bG_Nk.js";import"./useColors-CvWdWTD-.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./VProgressCircular-BO2luBtg.js";import"./color-C8tM1JjY.js";import"./intersectionObserver-jrYND8Ec.js";import"./size-SHR7cyV3.js";import"./FSIcon-BDu9pm0c.js";import"./VIcon-QyYTs4DH.js";import"./FSImage-DUcDvd7o.js";import"./FSImageUI-BCo7in9z.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./VImg-DDoV2nby.js";import"./rounded-BXn8TchD.js";import"./transition-B_sWmcWN.js";import"./index-Dm-oDpf6.js";import"./useImages-k-4Ft0Xr.js";import"./composableFactory-B0JEktX8.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tcXUSrcK.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./FSTile-DAOtwa9K.js";import"./FSCheckbox-DYwLJhHe.js";import"./FSCol-DWOHqMvw.js";import"./useRules-B2xozqXz.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./density-Bkl6-puU.js";import"./index-BXs9pQTN.js";import"./VLabel-BX9n1WbK.js";import"./VInput-ykbSfnxz.js";import"./index-C7u_LPZA.js";import"./FSChip-CpwnFh0S.js";import"./base-_2KXNnk9.js";import"./dashboardTranslation-aRYC8riM.js";import"./pathCrumb-Db-cq5HI.js";const P=y({name:"FSDashboardShallowTile",components:{FSDashboardShallowTileUI:D,FSLoadTile:T},props:{dashboardShallowId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=M();return F(()=>e.dashboardShallowId,()=>{a(e.dashboardShallowId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function Y(e,a,o,i,U,$){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,v({key:1,icon:e.entity.icon,code:e.entity.code,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["icon","code","label","imageId","selectable","bottomColor","modelValue"])):E("",!0)}const k=C(P,[["render",Y]]),p=["1","2","3"],j=y({name:"DashboardShallowVariations",setup(){const e=_(p.map(()=>!1));return{dashboardShallowIds:p,selected:e}}});function z(e,a,o,i,U,$){return r(),d(N,{gap:"10px"},{default:O(()=>[(r(!0),H(R,null,q(e.dashboardShallowIds,(t,m)=>(r(),d(k,{key:t,dashboardShallowId:t,modelValue:e.selected[m],"onUpdate:modelValue":B=>e.selected[m]=B},null,8,["dashboardShallowId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=C(j,[["render",z]]),G=`<template>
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
`;K();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Ae={title:"Core/Components/Tiles/DashboardShallow",component:k,args:{dashboardShallowId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},l={},s={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},n={args:{dashboardShallowId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await W(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ge=["Default","Variations","SelectionEmitsOnce"];var u,h,b;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(h=l.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var S,w,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(I=(g=n.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};export{l as Default,n as SelectionEmitsOnce,s as Variations,Ge as __namedExportsOrder,Ae as default};
