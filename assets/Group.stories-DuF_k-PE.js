import{ac as G,R as B,ah as k,ai as p,m as E,an as O,ao as a,r as h,ak as D,am as R,F as _,aw as H,B as q,s as L}from"./iframe-CZvzSczF.js";import{f as W}from"./selection-DfVhdVlx.js";import{F as w}from"./FSGroupTileUI-DxG28hRT.js";import{F as C}from"./FSLoadTile-DcJ6anVc.js";import{a as K}from"./useGroups-DbeDCOnR.js";import{_ as M}from"./FSRow-BiHuUjTd.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-BsK_TGEk.js";import"./FSColor-BxpviI_l.js";import"./FSCard-DnwUEORs.js";import"./FSRouterLink-BnqjnATq.js";import"./useColors-DzcpmsPr.js";import"./css-Cv83MFiy.js";import"./useBreakpoints-BcnbFaOV.js";import"./VProgressCircular-D893EAKF.js";import"./color-GuHiTvfA.js";import"./intersectionObserver-DO2P_26e.js";import"./size-C6G_bHus.js";import"./FSSpan-DFQUkiZb.js";import"./useSlots-BZcqdxTB.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Cl8_08Q7.js";import"./FSIconCard-DWuC5eFf.js";import"./FSIcon-ohhqx6-S.js";import"./VIcon-5EbARBDh.js";import"./FSImage-BQ3dRTwa.js";import"./FSImageUI-CiJJfBQH.js";import"./FSLoader-D0ChSUP8.js";import"./elevation-BYBJa_Vl.js";import"./VImg-COb_6i_p.js";import"./rounded-DFOzOPj2.js";import"./transition-DUqF5qpf.js";import"./index-Bfo5ZDnN.js";import"./useImages-C5lMg_Hh.js";import"./composableFactory-OjQdHFCp.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DFbyp-Af.js";import"./FSTile-DRzkZcdO.js";import"./FSCheckbox-5t9XETxu.js";import"./FSCol-CLCV9I-L.js";import"./useRules-BpTpQiaU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./density-EQCME-3w.js";import"./index-BCbvzlH2.js";import"./VLabel-C5WE9YmI.js";import"./VInput-BmH2EQHT.js";import"./index-mr02Il3N.js";import"./pathCrumb-Db-cq5HI.js";import"./base-6GWDfMcs.js";const N=G({name:"FSGroupTile",components:{FSGroupTileUI:w,FSLoadTile:C},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=K();return B(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function P(e,o,r,l,$,F){return e.getting?(a(),p(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),p(w,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const T=k(N,[["render",P]]),d=["1","2"],Y=G({name:"GroupVariations",setup(){const e=h(d.map(()=>!1));return{groupIds:d,selected:e}}});function j(e,o,r,l,$,F){return a(),p(M,{gap:"10px"},{default:D(()=>[(a(!0),R(_,null,H(e.groupIds,(t,m)=>(a(),p(T,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":U=>e.selected[m]=U},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=k(Y,[["render",j]]),A=`<template>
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
