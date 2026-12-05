import{aa as G,Q as B,af as k,ag as i,m as E,al as O,am as a,r as h,ai as D,ak as _,F as H,au as R,A as q,a7 as L}from"./iframe-DCShB-YT.js";import{f as W}from"./selection-Dt1ougB7.js";import{F as C}from"./FSGroupTileUI-BaURDiJz.js";import{F as T}from"./FSLoadTile-BydivpH0.js";import{a as A}from"./useGroups-vC5hhcqX.js";import{_ as K}from"./FSRow-BRUz8C5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-Bk9x8j1E.js";import"./FSColor-BQESLsEe.js";import"./FSCard-BX1Lphlb.js";import"./FSRouterLink-BwOfIvKL.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./VProgressCircular-Cge7DoVz.js";import"./color-D-eh9wYE.js";import"./intersectionObserver-BEsCRQVN.js";import"./size-BeVhU3ol.js";import"./FSSpan-BmIWtC-4.js";import"./useSlots-BCTY6I8h.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-f3B_RAr9.js";import"./FSIconCard-J98aUy16.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./FSImage-DKqE3YO1.js";import"./FSImageUI-DE1Mp9-d.js";import"./FSLoader-DqBrYnTa.js";import"./elevation-cW7DwKlx.js";import"./VImg-n3OB9Ox1.js";import"./rounded-D7XKqZwP.js";import"./transition-zT-vWVdu.js";import"./index-UiRQittj.js";import"./useImages-Dx0E8Del.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./FSTile-CxS5eceN.js";import"./FSCheckbox-CZgBZNn_.js";import"./FSCol-CW9w_jFJ.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./density-SMNsfjKz.js";import"./index-B_6q26Ko.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./index-BWWq-r2K.js";import"./pathCrumb-Db-cq5HI.js";import"./base-CE7vTLiH.js";const M=G({name:"FSGroupTile",components:{FSGroupTileUI:C,FSLoadTile:T},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=A();return B(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function N(e,o,r,l,$,F){return e.getting?(a(),i(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(C,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const w=k(M,[["render",N]]),u=["1","2"],P=G({name:"GroupVariations",setup(){const e=h(u.map(()=>!1));return{groupIds:u,selected:e}}});function Q(e,o,r,l,$,F){return a(),i(K,{gap:"10px"},{default:D(()=>[(a(!0),_(H,null,R(e.groupIds,(t,m)=>(a(),i(w,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":U=>e.selected[m]=U},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const Y=k(P,[["render",Q]]),j=`<template>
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
