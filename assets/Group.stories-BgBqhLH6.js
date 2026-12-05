import{ag as G,R as B,ah as k,ai as p,m as E,an as O,ao as a,r as h,ak as D,am as R,F as _,aw as H,B as q,s as L}from"./iframe-BjKqRKjf.js";import{f as W}from"./selection-C3KxnJTe.js";import{F as w}from"./FSGroupTileUI-CwzUUMJS.js";import{F as C}from"./FSLoadTile-B5c26Cv-.js";import{a as K}from"./useGroups-DXMog7Lb.js";import{_ as M}from"./FSRow-db5Savue.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-C8ys71Jy.js";import"./FSColor-BueGvVi8.js";import"./FSCard-QsgI82m7.js";import"./FSRouterLink-DR1lI0mp.js";import"./useColors-8Q79w0Aq.js";import"./css-CxSVYPaV.js";import"./useBreakpoints-DAjHR5jx.js";import"./VProgressCircular-BM9FaBBs.js";import"./color-DQV-D7Li.js";import"./intersectionObserver-CnXGshdi.js";import"./size-Dz1OuoDj.js";import"./FSSpan-CptWd6s3.js";import"./useSlots-_VsQYTYt.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Czgr1chY.js";import"./FSIconCard-C5BEcIte.js";import"./FSIcon-DiTzNv1a.js";import"./VIcon-BFBF-o8D.js";import"./FSImage-B9T_qZBL.js";import"./FSImageUI-DGWvu9yq.js";import"./FSLoader-DTUki_Gf.js";import"./elevation-hXkfG4lr.js";import"./VImg-C0lXfi3g.js";import"./rounded-ClhruRe4.js";import"./transition-DYJ_HvHG.js";import"./index-Dx9YzAaq.js";import"./useImages-1z37qfA6.js";import"./composableFactory-Ej_dOVWv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CswtcN0c.js";import"./FSTile-DHzC5DWt.js";import"./FSCheckbox-Dpwr0o8F.js";import"./FSCol-CCdNWctZ.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./density-DFlYXXFG.js";import"./index-7YoCBqbs.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./index-DLxzKD-b.js";import"./pathCrumb-Db-cq5HI.js";import"./base-B33pfLFc.js";const N=G({name:"FSGroupTile",components:{FSGroupTileUI:w,FSLoadTile:C},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=K();return B(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function P(e,o,r,l,$,F){return e.getting?(a(),p(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),p(w,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const T=k(N,[["render",P]]),d=["1","2"],Y=G({name:"GroupVariations",setup(){const e=h(d.map(()=>!1));return{groupIds:d,selected:e}}});function j(e,o,r,l,$,F){return a(),p(M,{gap:"10px"},{default:D(()=>[(a(!0),R(_,null,H(e.groupIds,(t,m)=>(a(),p(T,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":U=>e.selected[m]=U},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=k(Y,[["render",j]]),A=`<template>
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
