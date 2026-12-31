import{ah as G,K as U,am as C,an as i,m as E,as as O,at as a,r as h,ap as D,ar as _,F as H,aB as R,B as q,s as L}from"./iframe-CBSP965r.js";import{f as K}from"./selection-CzKaMo5D.js";import{F as T}from"./FSGroupTileUI-Bv1vkI_X.js";import{F as k}from"./FSLoadTile-c9iSBQ4c.js";import{b as W}from"./useGroups-BVdDiVy0.js";import{_ as M}from"./FSRow-BKKDkAVt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-CCYBbIS6.js";import"./FSColor-8npGa3Bn.js";import"./FSCard-Du7tz7Zp.js";import"./FSRouterLink-BSvu3ADS.js";import"./useColors-B9Ga33B2.js";import"./css-CZjRhrIJ.js";import"./useBreakpoints-5qf3p28L.js";import"./VProgressCircular-PvWtt3gy.js";import"./color-D1yWOD9O.js";import"./intersectionObserver-C9Rszfpe.js";import"./size-BueL-okc.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Cnj0wTii.js";import"./FSIconCard-DZC9arR_.js";import"./FSIcon-BX4CHYfq.js";import"./VIcon-DdkXg_v-.js";import"./FSImage-CA_8TNmy.js";import"./FSImageUI-DVr4Pfkc.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./VImg-CfkcXqpR.js";import"./rounded-CvjzUscB.js";import"./transition-DHheypKH.js";import"./index-CtBmc7AS.js";import"./useImages-CCOz6VrS.js";import"./composableFactory-CZKaiH44.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C6obliMm.js";import"./FSTile-C_RqDG4y.js";import"./FSCheckbox-Bzy5CU0a.js";import"./FSCol-C6hAAl5_.js";import"./useRules-DHEvbS3S.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./density-2fyjpbgA.js";import"./index-ALzfwDaQ.js";import"./VLabel-BOd7wQti.js";import"./VInput-BVzWMLQy.js";import"./index-DMtYqd5e.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DmUoVSbk.js";const N=G({name:"FSGroupTile",components:{FSGroupTileUI:T,FSLoadTile:k},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=W();return U(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function P(e,o,r,l,$,B){return e.getting?(a(),i(k,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(T,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const w=C(N,[["render",P]]),d=["1","2"],Y=G({name:"GroupVariations",setup(){const e=h(d.map(()=>!1));return{groupIds:d,selected:e}}});function j(e,o,r,l,$,B){return a(),i(M,{gap:"10px"},{default:D(()=>[(a(!0),_(H,null,R(e.groupIds,(t,m)=>(a(),i(w,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=C(Y,[["render",j]]),A=`<template>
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
`;L();const{expect:u,fn:J}=__STORYBOOK_MODULE_TEST__,Ae={title:"Core/Components/Tiles/Group",component:w,args:{groupId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={},n={render:()=>q(z),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},p={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await K(e)),await u(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await u(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Je=["Default","Variations","SelectionEmitsOnce"];var c,g,f;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(f=(g=s.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var V,I,v;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(b=(S=p.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};export{s as Default,p as SelectionEmitsOnce,n as Variations,Je as __namedExportsOrder,Ae as default};
