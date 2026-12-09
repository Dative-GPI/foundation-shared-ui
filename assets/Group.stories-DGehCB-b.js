import{ag as G,R as B,ah as k,ai as p,m as E,an as O,ao as a,r as h,ak as D,am as R,F as _,aw as H,B as q,s as L}from"./iframe-CKilQI4c.js";import{f as W}from"./selection-ZqI7wsGE.js";import{F as w}from"./FSGroupTileUI-BiAemimD.js";import{F as C}from"./FSLoadTile-B8zMYdMS.js";import{a as K}from"./useGroups-DP9nX66I.js";import{_ as M}from"./FSRow-DCBHNBHG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-I6p2rl3Q.js";import"./FSColor-DYPUd49V.js";import"./FSCard-CRAiuq5y.js";import"./FSRouterLink-Cdem03Sr.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./VProgressCircular-KSA_5I51.js";import"./color-BRfzNRlU.js";import"./intersectionObserver-BEEqzo2X.js";import"./size-DO0hS7yA.js";import"./FSSpan-Cua4FIjD.js";import"./useSlots-D1QMvMfv.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DRE_RSwe.js";import"./FSIconCard-BFUT9PLU.js";import"./FSIcon-BRKRp60x.js";import"./VIcon-D87a05-2.js";import"./FSImage-RVek8DBS.js";import"./FSImageUI-DnGkkkGK.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./VImg-Bt9np9iF.js";import"./rounded-BtzQ90Ch.js";import"./transition-BdvIprwd.js";import"./index-gWD5sSY8.js";import"./useImages-CeKglbxY.js";import"./composableFactory-DcW84YF-.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BRw5j_yO.js";import"./FSTile-BJi2-CmR.js";import"./FSCheckbox-DYsg6zRO.js";import"./FSCol-CZSh5uzs.js";import"./useRules-D-fbIG61.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./density-D8Fs-fK0.js";import"./index-C9d3CDR-.js";import"./VLabel-v9l0qirZ.js";import"./VInput-DvrF___V.js";import"./index-BRZHt_Jf.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DGf_d_0B.js";const N=G({name:"FSGroupTile",components:{FSGroupTileUI:w,FSLoadTile:C},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=K();return B(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function P(e,o,r,l,$,F){return e.getting?(a(),p(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),p(w,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const T=k(N,[["render",P]]),d=["1","2"],Y=G({name:"GroupVariations",setup(){const e=h(d.map(()=>!1));return{groupIds:d,selected:e}}});function j(e,o,r,l,$,F){return a(),p(M,{gap:"10px"},{default:D(()=>[(a(!0),R(_,null,H(e.groupIds,(t,m)=>(a(),p(T,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":U=>e.selected[m]=U},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=k(Y,[["render",j]]),A=`<template>
  <FSRow
    gap="10px"
  >
    <FSGroupTile
      v-for="(groupId, index) in groupIds"
      :key="groupId"
      :groupId="groupId"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const groupIds = ["1", "2"];

export default defineComponent({
  name: "GroupVariations",
  setup() {
    const selected = ref(groupIds.map(() => false));

    return {
      groupIds,
      selected
    };
  }
});
<\/script>
`;L();const{expect:u,fn:J}=__STORYBOOK_MODULE_TEST__,ze={title:"Core/Components/Tiles/Group",component:T,args:{groupId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={},n={render:()=>q(z),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},i={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await W(e)),await u(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await u(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ae=["Default","Variations","SelectionEmitsOnce"];var c,g,f;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(f=(g=s.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var V,I,v;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(GroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupVariationsSource } } }
}`,...(v=(I=n.parameters)==null?void 0:I.docs)==null?void 0:v.source}}};var y,S,b;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    groupId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(b=(S=i.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};export{s as Default,i as SelectionEmitsOnce,n as Variations,Ae as __namedExportsOrder,ze as default};
