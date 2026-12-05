import{aa as G,Q as B,af as k,ag as i,m as E,al as O,am as a,r as h,ai as D,ak as _,F as H,au as R,A as q,a7 as L}from"./iframe-BZxavCRf.js";import{f as W}from"./selection-DlFeMcnB.js";import{F as C}from"./FSGroupTileUI-TeTvTDtO.js";import{F as T}from"./FSLoadTile-EyFH_9f1.js";import{a as A}from"./useGroups-CqQS1wZy.js";import{_ as K}from"./FSRow-CY84yEQi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-Bbq4LCNB.js";import"./FSColor-BRHycRYq.js";import"./FSCard--bR-FrhF.js";import"./FSRouterLink-CI7iuyml.js";import"./useColors-BLLxtA7t.js";import"./css-E5CjE1ac.js";import"./useBreakpoints-Tne4Lq1B.js";import"./VProgressCircular-DTs9W1xD.js";import"./color-C9_cIWFp.js";import"./intersectionObserver-CbNC3_ba.js";import"./size-NRX1d6RP.js";import"./FSSpan-BCBhT3KO.js";import"./useSlots-DsjYBm-Z.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CbEZOJ8a.js";import"./FSIconCard-Dfoj1Lmn.js";import"./FSIcon-BcAJg67h.js";import"./VIcon-BI2tm2Vi.js";import"./FSImage-TjU0hctg.js";import"./FSImageUI-C3jRlVh-.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./VImg-CaiQLn-k.js";import"./rounded-DOIC99Ya.js";import"./transition-xNGgt7aB.js";import"./index-BBa1aQ21.js";import"./useImages-l9TsweMD.js";import"./composableFactory-Ck5ARvwu.js";import"./base-CmdGny12.js";import"./useAppAuthToken-uhkXMxPA.js";import"./FSTile-Bmfkm0uS.js";import"./FSCheckbox-D2V0bl9_.js";import"./FSCol-CUsSAbns.js";import"./useRules-CFsXxy-b.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./density-D5kwS2sX.js";import"./index-BcEGx48X.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./index-CiE2Z3PH.js";import"./pathCrumb-Db-cq5HI.js";import"./base-BLNX-LDE.js";const M=G({name:"FSGroupTile",components:{FSGroupTileUI:C,FSLoadTile:T},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=A();return B(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function N(e,o,r,l,$,F){return e.getting?(a(),i(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(C,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const w=k(M,[["render",N]]),u=["1","2"],P=G({name:"GroupVariations",setup(){const e=h(u.map(()=>!1));return{groupIds:u,selected:e}}});function Q(e,o,r,l,$,F){return a(),i(K,{gap:"10px"},{default:D(()=>[(a(!0),_(H,null,R(e.groupIds,(t,m)=>(a(),i(w,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":U=>e.selected[m]=U},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const Y=k(P,[["render",Q]]),j=`<template>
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
