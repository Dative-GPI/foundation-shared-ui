import{aa as v,Q as B,af as w,ag as i,m as E,al as O,am as a,r as D,ai as _,ak as H,F as R,au as q,A as L,a7 as W}from"./iframe-D-Lm1ZSB.js";import{f as A}from"./selection-D_QQAJEq.js";import{_ as C}from"./FSFolderTileUI-BU8J-Z1C.js";import{F as h}from"./FSLoadTile-bDmN3oPn.js";import{b as K}from"./useFolders-DNd1T24X.js";import{_ as M}from"./FSRow-BbuXmPKh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-BmxCamFU.js";import"./FSColor-CnXDhZam.js";import"./FSCard-BGN562bP.js";import"./FSRouterLink-fvZvQwqw.js";import"./useColors-7DlMpR-s.js";import"./css-WAlZBjis.js";import"./useBreakpoints-BDWaL2c-.js";import"./VProgressCircular-2GgbkSvj.js";import"./color-Dn05MXIw.js";import"./intersectionObserver-Dh3z5og5.js";import"./size-DpIwAbtt.js";import"./FSSpan-D1Gg2fZl.js";import"./useSlots-CGiAkX1m.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-wL5TdKdl.js";import"./FSIconCard-DlKkN9De.js";import"./FSIcon-3DroAcs3.js";import"./VIcon-Ni5f6OF3.js";import"./FSImage-DKIioWSv.js";import"./FSImageUI-Ov-nNBS7.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./VImg-iUNtCste.js";import"./rounded-CtzIO5kl.js";import"./transition-oDenVfbm.js";import"./index-DmbtDRSw.js";import"./useImages-TKaeG5oG.js";import"./composableFactory-C89SsoeB.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CCnwIEvs.js";import"./FSTile-BlLzH-2l.js";import"./FSCheckbox--XRAklh5.js";import"./FSCol-Dhfbj6jn.js";import"./useRules-DstKq576.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./VSelectionControl-DU6nfXYt.js";import"./density-CLLpncyX.js";import"./index-5TXHSCBV.js";import"./VLabel-VnTgF_Sj.js";import"./VInput-C-cFOsq3.js";import"./index-DTDTfZix.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C_4oZ08e.js";const N=v({name:"FSFolderTile",components:{FSFolderTileUI:C,FSLoadTile:h},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=K();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function P(e,o,r,d,k,U){return e.getting?(a(),i(h,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(C,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=w(N,[["render",P]]),p=["1","2","3","6","7"],Q=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function Y(e,o,r,d,k,U){return a(),i(M,{gap:"10px"},{default:_(()=>[(a(!0),H(R,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=w(Q,[["render",Y]]),z=`<template>
  <FSRow
    gap="10px"
  >
    <FSFolderTile
      v-for="(folderId, index) in folderIds"
      :key="folderId"
      :folderId="folderId"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const folderIds = ["1", "2", "3", "6", "7"];

export default defineComponent({
  name: "FolderVariations",
  setup() {
    const selected = ref(folderIds.map(() => false));

    return {
      folderIds,
      selected
    };
  }
});
<\/script>
`;W();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,je={title:"Core/Components/Tiles/Folder",component:T,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={args:{folderId:"1"}},n={render:()=>L(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},l={args:{folderId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await A(e)),await c(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},ze=["Default","Variations","SelectionEmitsOnce"];var u,f,V;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    folderId: "1"
  }
}`,...(V=(f=s.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};var I,g,F;n.parameters={...n.parameters,docs:{...(I=n.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(FolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: FolderVariationsSource } } }
}`,...(F=(g=n.parameters)==null?void 0:g.docs)==null?void 0:F.source}}};var b,y,S;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    folderId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(S=(y=l.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};export{s as Default,l as SelectionEmitsOnce,n as Variations,ze as __namedExportsOrder,je as default};
