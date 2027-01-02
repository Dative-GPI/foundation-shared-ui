import{ap as C,L as U,aw as G,ax as i,m as E,aC as O,aD as a,r as D,az as h,aB as L,F as _,aL as H,B as R,s as q}from"./iframe-DE0PSNpF.js";import{f as W}from"./selection-DkrdnnHn.js";import{F as w}from"./FSGroupTileUI-CdoJk-0B.js";import{F as T}from"./FSLoadTile-hfcVt5oW.js";import{b as z}from"./useGroups-DJHI1F2g.js";import{_ as K}from"./FSRow-4-fufKzE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-DvggsNJZ.js";import"./FSColor-C4Zz93R7.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./useColors-Fl1lmcuN.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-5ChtUdJO.js";import"./FSIconCard-DgfnLEnJ.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./FSImage-BDLr84Hw.js";import"./FSImageUI-Cg1VHJX8.js";import"./useEagerImages-CInM4t1o.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./VImg-D_d_1EC7.js";import"./rounded-DdyJDo-i.js";import"./transition-CCN_XYGc.js";import"./index-BgljU0R7.js";import"./useImages-qBmENObf.js";import"./composableFactory-C5I9e1F_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CG3T0r92.js";import"./FSTile-DN2Kw3Ip.js";import"./FSCheckbox-D7zG8xv_.js";import"./FSCol-SFln5q6S.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./density-D8tUBPLx.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./VInput-BsWhr38M.js";import"./index-MUeCrDeF.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DETXzOHY.js";const M=C({name:"FSGroupTile",components:{FSGroupTileUI:w,FSLoadTile:T},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=z();return U(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function N(e,o,r,l,$,B){return e.getting?(a(),i(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(w,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const k=G(M,[["render",N]]),d=["1","2"],P=C({name:"GroupVariations",setup(){const e=D(d.map(()=>!1));return{groupIds:d,selected:e}}});function Y(e,o,r,l,$,B){return a(),i(K,{gap:"10px"},{default:h(()=>[(a(!0),L(_,null,H(e.groupIds,(t,m)=>(a(),i(k,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=G(P,[["render",Y]]),A=`<template>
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
`;q();const{expect:u,fn:J}=__STORYBOOK_MODULE_TEST__,Je={title:"Core/Components/Tiles/Group",component:k,args:{groupId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={},n={render:()=>R(j),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},p={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await W(e)),await u(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await u(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Qe=["Default","Variations","SelectionEmitsOnce"];var c,g,f;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(f=(g=s.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var V,I,v;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(GroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupVariationsSource } } }
}`,...(v=(I=n.parameters)==null?void 0:I.docs)==null?void 0:v.source}}};var y,S,b;p.parameters={...p.parameters,docs:{...(y=p.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(b=(S=p.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};export{s as Default,p as SelectionEmitsOnce,n as Variations,Qe as __namedExportsOrder,Je as default};
