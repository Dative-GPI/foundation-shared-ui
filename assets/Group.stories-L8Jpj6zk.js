import{ah as G,K as U,am as C,an as i,m as E,as as O,at as a,r as h,ap as D,ar as _,F as H,aB as R,B as q,s as L}from"./iframe-t61Uw_wq.js";import{f as K}from"./selection-B4VxBtcR.js";import{F as T}from"./FSGroupTileUI-DJ8PGMvE.js";import{F as k}from"./FSLoadTile-BHjHpAxf.js";import{b as W}from"./useGroups-4HFHspvA.js";import{_ as M}from"./FSRow-COLt22nu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-BkUY4fMI.js";import"./FSColor-Cgnt0X8T.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-iB9YQnUZ.js";import"./FSIconCard-D5q2MJov.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./FSImage-C8lmoOO8.js";import"./FSImageUI-CU1QrsmH.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./VImg-Bc5hCEoO.js";import"./rounded-XVC80URW.js";import"./transition-BL3NSQLF.js";import"./index-r4WpFvsW.js";import"./useImages-93pTM8DN.js";import"./composableFactory-BtcDWE_P.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Dw18k__y.js";import"./FSTile-CXNGKlY2.js";import"./FSCheckbox-MPdFe-gI.js";import"./FSCol-Cd028VgW.js";import"./useRules-DlGsDjNf.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./density-CJGqlnF4.js";import"./index-KQFaR_ET.js";import"./VLabel-i9L2j_qj.js";import"./VInput-DKV57nUl.js";import"./index-DlWtMRhC.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Bxw_7ynF.js";const N=G({name:"FSGroupTile",components:{FSGroupTileUI:T,FSLoadTile:k},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:l}=W();return U(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:r,entity:l}}});function P(e,o,r,l,$,B){return e.getting?(a(),i(k,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(T,E({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):O("",!0)}const w=C(N,[["render",P]]),d=["1","2"],Y=G({name:"GroupVariations",setup(){const e=h(d.map(()=>!1));return{groupIds:d,selected:e}}});function j(e,o,r,l,$,B){return a(),i(M,{gap:"10px"},{default:D(()=>[(a(!0),_(H,null,R(e.groupIds,(t,m)=>(a(),i(w,{key:t,groupId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["groupId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=C(Y,[["render",j]]),A=`<template>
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
