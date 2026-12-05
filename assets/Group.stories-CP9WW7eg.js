import{aa as G,Q as B,af as k,ag as i,m as E,al as O,am as a,r as h,ai as D,ak as _,F as H,au as R,A as q,a7 as L}from"./iframe-BEjr9Jrn.js";import{f as W}from"./selection-BDtzYag4.js";import{F as C}from"./FSGroupTileUI-DQ31_Rgg.js";import{F as T}from"./FSLoadTile-BKPe4KS7.js";import{a as A}from"./useGroups-W1GiUNPb.js";import{_ as K}from"./FSRow-CidnvX9G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-DpWN-7ie.js";import"./FSColor-BnWwaaaf.js";import"./FSCard-BqR5Ikmn.js";import"./FSRouterLink-BHz7LGRE.js";import"./useColors-DF2cp--9.js";import"./css-9XU4WNqn.js";import"./useBreakpoints-B1Speyhg.js";import"./VProgressCircular-CjyVkpo2.js";import"./color-DkzM4BZK.js";import"./intersectionObserver-ChXYUXMg.js";import"./size-BgQefr7L.js";import"./FSSpan-bth_NFrE.js";import"./useSlots-CjlgMs9k.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DNlg6rDd.js";import"./FSIconCard-DEFzVYNo.js";import"./FSIcon-CsSYTmlT.js";import"./VIcon-C5DkFJ4b.js";import"./FSImage-BwBpNEE0.js";import"./FSImageUI-CDE9tAFa.js";import"./FSLoader-DWQaxJ45.js";import"./elevation-EwNqkIlJ.js";import"./VImg-5iBLpJQd.js";import"./rounded-kbkWuFJ2.js";import"./transition-D5tC_p1s.js";import"./index-IKzGsZbb.js";import"./useImages-DbH4yEpM.js";import"./composableFactory-C0v9t0oI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ut9LZDA3.js";import"./FSTile-CVgqEW_4.js";import"./FSCheckbox-1S03vbaH.js";import"./FSCol-MXFGcN6y.js";import"./useRules-ChP5bpfu.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./density-B6Tx7dh6.js";import"./index-CUDh5PNa.js";import"./VLabel-zgAdmLbW.js";import"./VInput-CUHRP9Kg.js";import"./index-DjJH9mRB.js";import"./pathCrumb-Db-cq5HI.js";import"./base-BSGOteAu.js";const M=G({name:"FSGroupTile",components:{FSGroupTileUI:C,FSLoadTile:T},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=A();return B(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function N(e,o,r,l,$,F){return e.getting?(a(),i(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(C,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const w=k(M,[["render",N]]),u=["1","2"],P=G({name:"GroupVariations",setup(){const e=h(u.map(()=>!1));return{groupIds:u,selected:e}}});function Q(e,o,r,l,$,F){return a(),i(K,{gap:"10px"},{default:D(()=>[(a(!0),_(H,null,R(e.groupIds,(t,m)=>(a(),i(w,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":U=>e.selected[m]=U},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const Y=k(P,[["render",Q]]),j=`<template>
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
`;L();const{expect:d,fn:z}=__STORYBOOK_MODULE_TEST__,Ye={title:"Core/Components/Tiles/Group",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{groupId:"1"}},s={render:()=>q(Y),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},p={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":z()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await W(e)),await d(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},je=["Default","Variations","SelectionEmitsOnce"];var c,g,f;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    groupId: "1"
  }
}`,...(f=(g=n.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var V,I,v;s.parameters={...s.parameters,docs:{...(V=s.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(GroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupVariationsSource } } }
}`,...(v=(I=s.parameters)==null?void 0:I.docs)==null?void 0:v.source}}};var y,S,b;p.parameters={...p.parameters,docs:{...(y=p.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(b=(S=p.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};export{n as Default,p as SelectionEmitsOnce,s as Variations,je as __namedExportsOrder,Ye as default};
