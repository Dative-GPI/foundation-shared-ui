import{ag as y,Q as v,ah as C,ai as d,m as B,an as E,ao as r,r as _,ak as O,am as H,F as R,aw as q,A as L,a9 as W}from"./iframe-ChWg1bO0.js";import{f as A}from"./selection-Bn2SdQqK.js";import{_ as D}from"./FSDashboardShallowTileUI-hjLnALe-.js";import{F as T}from"./FSLoadTile-DVcz5y98.js";import{b as K}from"./useDashboardShallows-C6PSjq5Z.js";import{_ as M}from"./FSRow-BXp5ti0G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-BVWsgJb3.js";import"./FSIconCard-D9YxgpgX.js";import"./FSCard-B5u5-E6q.js";import"./FSRouterLink-CF3ryPgf.js";import"./useColors-is7B3m9j.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./color-D4e_dZpm.js";import"./intersectionObserver-D-TFQjrw.js";import"./size-CngttphG.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./FSImage-C5_6zqyA.js";import"./FSImageUI-B73LTKgq.js";import"./FSLoader-g1qUD_xw.js";import"./elevation-DiSDk9It.js";import"./VImg-C0XMNFpw.js";import"./rounded-BtWJHexY.js";import"./transition-DD5wxsg9.js";import"./index-DPanDaW9.js";import"./useImages-espLT7Nm.js";import"./composableFactory-_-_URc74.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQBWLJw3.js";import"./FSSpan-77fyAZvC.js";import"./useSlots-DBH3ABeW.js";import"./FSTile-RKM1Dnuc.js";import"./FSCheckbox-CIwd1V_q.js";import"./FSCol-COe1NFk4.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./density-OKRASUA3.js";import"./index-DhraZP1z.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./index-rGAyaoUO.js";import"./FSChip-DrfLA5R1.js";import"./base-DUUtR_BO.js";import"./dashboardTranslation-DEJYE3Cm.js";import"./pathCrumb-Db-cq5HI.js";const N=y({name:"FSDashboardShallowTile",components:{FSDashboardShallowTileUI:D,FSLoadTile:T},props:{dashboardShallowId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=K();return v(()=>e.dashboardShallowId,()=>{a(e.dashboardShallowId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function P(e,a,o,i,U,$){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,B({key:1,icon:e.entity.icon,code:e.entity.code,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["icon","code","label","imageId","selectable","bottomColor","modelValue"])):E("",!0)}const k=C(N,[["render",P]]),p=["1","2","3"],Q=y({name:"DashboardShallowVariations",setup(){const e=_(p.map(()=>!1));return{dashboardShallowIds:p,selected:e}}});function Y(e,a,o,i,U,$){return r(),d(M,{gap:"10px"},{default:O(()=>[(r(!0),H(R,null,q(e.dashboardShallowIds,(t,m)=>(r(),d(k,{key:t,dashboardShallowId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["dashboardShallowId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=C(Q,[["render",Y]]),z=`<template>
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
`;W();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,Ye={title:"Core/Components/Tiles/DashboardShallow",component:k,args:{dashboardShallowId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},l={},s={render:()=>L(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},n={args:{dashboardShallowId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await A(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},je=["Default","Variations","SelectionEmitsOnce"];var u,h,b;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(h=l.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var S,w,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
