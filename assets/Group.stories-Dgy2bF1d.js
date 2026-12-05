import{ac as G,Q as B,ah as k,ai as i,m as E,an as O,ao as a,r as h,ak as D,am as _,F as H,aw as R,A as q,a9 as L}from"./iframe-BWkz3moe.js";import{f as W}from"./selection-Cq-Rul72.js";import{F as w}from"./FSGroupTileUI-D_f0xqEF.js";import{F as C}from"./FSLoadTile-bMdBM445.js";import{a as A}from"./useGroups-CrBVRkDR.js";import{_ as K}from"./FSRow-BVT90Aq6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-BM1VchcJ.js";import"./FSColor-Cq8YmRG7.js";import"./FSCard-x9TF_mlB.js";import"./FSRouterLink-BKlGeId2.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./VProgressCircular-7Xm89zxN.js";import"./color-DNw7zZea.js";import"./intersectionObserver-C_gYZRgl.js";import"./size-MudPYcKk.js";import"./FSSpan-DNuaPEmR.js";import"./useSlots-fY0k5LI2.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DRP-RMHT.js";import"./FSIconCard-C85mNiai.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./FSImage-DoGK3GMn.js";import"./FSImageUI-D4q3SFyX.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./VImg-l5EkgzGt.js";import"./rounded-E0l9Ck73.js";import"./transition-Du38m7OC.js";import"./index-Bd-Te2RF.js";import"./useImages-Cx518tZx.js";import"./composableFactory-TiGgp6mQ.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BQ7PJ087.js";import"./FSTile-C7QRE12D.js";import"./FSCheckbox-K534x01d.js";import"./FSCol-DNgwMTem.js";import"./useRules-CQH34zgf.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./density-D00MT1Gd.js";import"./index-ChQ5F09q.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./index-CxnwP1z-.js";import"./pathCrumb-Db-cq5HI.js";import"./base-vxZwiQVZ.js";const M=G({name:"FSGroupTile",components:{FSGroupTileUI:w,FSLoadTile:C},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=A();return B(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function N(e,o,r,l,$,F){return e.getting?(a(),i(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(w,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const T=k(M,[["render",N]]),d=["1","2"],P=G({name:"GroupVariations",setup(){const e=h(d.map(()=>!1));return{groupIds:d,selected:e}}});function Q(e,o,r,l,$,F){return a(),i(K,{gap:"10px"},{default:D(()=>[(a(!0),_(H,null,R(e.groupIds,(t,m)=>(a(),i(T,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":U=>e.selected[m]=U},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const Y=k(P,[["render",Q]]),j=`<template>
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
`;L();const{expect:u,fn:z}=__STORYBOOK_MODULE_TEST__,Ye={title:"Core/Components/Tiles/Group",component:T,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{groupId:"1"}},s={render:()=>q(Y),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},p={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":z()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await W(e)),await u(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await u(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},je=["Default","Variations","SelectionEmitsOnce"];var c,g,f;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
