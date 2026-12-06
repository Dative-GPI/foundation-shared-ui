import{ag as y,R as v,ah as C,ai as d,m as B,an as E,ao as r,r as _,ak as O,am as R,F as H,aw as q,B as L,s as W}from"./iframe-CkC45jAy.js";import{f as K}from"./selection-CcHw6UKi.js";import{_ as D}from"./FSDashboardShallowTileUI-8TiPpEBy.js";import{F as T}from"./FSLoadTile-t93qC-N0.js";import{b as M}from"./useDashboardShallows-CEsq2ro4.js";import{_ as N}from"./FSRow-CfxGF3lD.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-nistjFfv.js";import"./FSIconCard-DbwGMtaM.js";import"./FSCard-DPrAgtxq.js";import"./FSRouterLink-DdMVO48O.js";import"./useColors-BPnqWDtq.js";import"./css-CzU187de.js";import"./useBreakpoints-CkGckYhj.js";import"./VProgressCircular-By3910Lh.js";import"./color-CeUo9Cvb.js";import"./intersectionObserver-B0Nx4cg7.js";import"./size-Dpp-Nah2.js";import"./FSIcon-B99MOAiC.js";import"./VIcon-CdtM-kKo.js";import"./FSImage-CywfENen.js";import"./FSImageUI-DMwk3lKm.js";import"./FSLoader-B1eMTG5o.js";import"./elevation-Bxu9WcxU.js";import"./VImg-B0nrH3ec.js";import"./rounded-C57XKifA.js";import"./transition-BAHyRWKk.js";import"./index-eEZOnZF6.js";import"./useImages-SNANDCXo.js";import"./composableFactory-BTru4etf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-AioeS6a9.js";import"./FSSpan-DWR0FWec.js";import"./useSlots-CKYINoUb.js";import"./FSTile-BZN4_F4Z.js";import"./FSCheckbox-C6AEqwzG.js";import"./FSCol-DTldi-Hq.js";import"./useRules-BXgbV_Io.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./density-D_Y6eBsA.js";import"./index-B_wRhrLL.js";import"./VLabel-BxoJ80u_.js";import"./VInput-CJPu8h-W.js";import"./index-BP3LWmJf.js";import"./FSChip-DmNSvJV4.js";import"./base-CmNQKn1t.js";import"./dashboardTranslation-Cn31n3Nr.js";import"./pathCrumb-Db-cq5HI.js";const P=y({name:"FSDashboardShallowTile",components:{FSDashboardShallowTileUI:D,FSLoadTile:T},props:{dashboardShallowId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=M();return v(()=>e.dashboardShallowId,()=>{a(e.dashboardShallowId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function Y(e,a,o,i,U,$){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,B({key:1,icon:e.entity.icon,code:e.entity.code,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["icon","code","label","imageId","selectable","bottomColor","modelValue"])):E("",!0)}const k=C(P,[["render",Y]]),p=["1","2","3"],j=y({name:"DashboardShallowVariations",setup(){const e=_(p.map(()=>!1));return{dashboardShallowIds:p,selected:e}}});function z(e,a,o,i,U,$){return r(),d(N,{gap:"10px"},{default:O(()=>[(r(!0),R(H,null,q(e.dashboardShallowIds,(t,m)=>(r(),d(k,{key:t,dashboardShallowId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["dashboardShallowId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=C(j,[["render",z]]),G=`<template>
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
`;W();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,ze={title:"Core/Components/Tiles/DashboardShallow",component:k,args:{dashboardShallowId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},l={},s={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},n={args:{dashboardShallowId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ae=["Default","Variations","SelectionEmitsOnce"];var u,h,b;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(h=l.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var S,w,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(I=(g=n.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};export{l as Default,n as SelectionEmitsOnce,s as Variations,Ae as __namedExportsOrder,ze as default};
