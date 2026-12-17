import{af as G,R as B,ak as k,al as i,m as E,aq as O,ar as a,r as h,an as D,ap as R,F as _,az as q,B as H,s as L}from"./iframe-B2tmmtrZ.js";import{f as W}from"./selection-C99ALUND.js";import{F as C}from"./FSGroupTileUI-BiWtEPSL.js";import{F as T}from"./FSLoadTile-CchUU5JJ.js";import{b as z}from"./useGroups-BNJiMk0j.js";import{_ as K}from"./FSRow-D6vQm9fv.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-CklQGwos.js";import"./FSColor-CkVIJ4yh.js";import"./FSCard-DYwToATe.js";import"./FSRouterLink-DeouOJ8A.js";import"./useColors-CjOonG2V.js";import"./css-CxUcJr3i.js";import"./useBreakpoints-BgKkZEs2.js";import"./VProgressCircular-B96aqRDH.js";import"./color-e2DXD-Yc.js";import"./intersectionObserver-BrlPWFk0.js";import"./size-IRir-LdZ.js";import"./FSSpan-TFmrMckI.js";import"./useSlots-DjUAJY28.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-lfJOmTAv.js";import"./FSIconCard-CRzswqEW.js";import"./FSIcon-NesiT0Qb.js";import"./VIcon-CL07pHB2.js";import"./FSImage-C5W0vTT8.js";import"./FSImageUI-DiODbibW.js";import"./FSLoader-BXQ5aJwA.js";import"./elevation-DWJKMoZ7.js";import"./VImg-Dvfij_oL.js";import"./rounded-B7yX6N47.js";import"./transition-DaW3Ir8g.js";import"./index-C2k4QwqR.js";import"./useImages-BqPF1--l.js";import"./composableFactory-63nSY6qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaMCK_pC.js";import"./FSTile-BNHT3MDw.js";import"./FSCheckbox-x2EOW7iB.js";import"./FSCol-BZAyVGY5.js";import"./useRules-0auqTLxy.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./density-B3qsT9f1.js";import"./index-D_wKekIb.js";import"./VLabel-Bp3pqAvw.js";import"./VInput-BF5cV1lj.js";import"./index-D3lThSxs.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DQF4Nuhs.js";const M=G({name:"FSGroupTile",components:{FSGroupTileUI:C,FSLoadTile:T},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=z();return B(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function N(e,o,r,l,$,F){return e.getting?(a(),i(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(C,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const w=k(M,[["render",N]]),d=["1","2"],P=G({name:"GroupVariations",setup(){const e=h(d.map(()=>!1));return{groupIds:d,selected:e}}});function Y(e,o,r,l,$,F){return a(),i(K,{gap:"10px"},{default:D(()=>[(a(!0),R(_,null,q(e.groupIds,(t,m)=>(a(),i(w,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":U=>e.selected[m]=U},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=k(P,[["render",Y]]),A=`<template>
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
`;L();const{expect:u,fn:J}=__STORYBOOK_MODULE_TEST__,je={title:"Core/Components/Tiles/Group",component:w,args:{groupId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={},n={render:()=>H(j),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},p={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await W(e)),await u(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await u(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ae=["Default","Variations","SelectionEmitsOnce"];var c,g,f;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(f=(g=s.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var V,I,v;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(b=(S=p.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};export{s as Default,p as SelectionEmitsOnce,n as Variations,Ae as __namedExportsOrder,je as default};
