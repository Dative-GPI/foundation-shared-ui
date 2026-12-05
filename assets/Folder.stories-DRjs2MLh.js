import{aa as v,Q as B,af as w,ag as i,m as E,al as O,am as a,r as D,ai as _,ak as H,F as R,au as q,A as L,a7 as W}from"./iframe-D66aMssq.js";import{f as A}from"./selection-DgS1_XS5.js";import{_ as C}from"./FSFolderTileUI-gLxO4V3j.js";import{F as h}from"./FSLoadTile-SFv4msuA.js";import{b as K}from"./useFolders-CTiYVcEc.js";import{_ as M}from"./FSRow-lMkV5MGu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-D5-PDf0C.js";import"./FSColor-YZC5ntNZ.js";import"./FSCard-BSSNnuQR.js";import"./FSRouterLink-CHcsiFxb.js";import"./useColors-CBh8UXXb.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./VProgressCircular-BtIpFCUL.js";import"./color-BGBH_ofn.js";import"./intersectionObserver-DmWHhma8.js";import"./size-CHb9InAl.js";import"./FSSpan-5ne5ewzW.js";import"./useSlots-DYTPHP8z.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-gAZC8gII.js";import"./FSIconCard-Bg1eO_kw.js";import"./FSIcon-BOKikhNu.js";import"./VIcon-cu7EpKkS.js";import"./FSImage-C5PhVSXO.js";import"./FSImageUI-CNTvPstp.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./VImg-DuMd95wV.js";import"./rounded-C1bO1qni.js";import"./transition-lGG7H3s-.js";import"./index-B3D3jRU_.js";import"./useImages-y8HMu_Lh.js";import"./composableFactory-nP2UYz4D.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnI7kKOi.js";import"./FSTile-BzOntmsi.js";import"./FSCheckbox-BsdjMYht.js";import"./FSCol-ZQsvlvlu.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./density-Dpw5K7Y6.js";import"./index-gRDotd2t.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./index-BWRjBuYh.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C4XLBcWF.js";const N=v({name:"FSFolderTile",components:{FSFolderTileUI:C,FSLoadTile:h},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=K();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function P(e,o,r,d,k,U){return e.getting?(a(),i(h,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(C,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=w(N,[["render",P]]),p=["1","2","3","6","7"],Q=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function Y(e,o,r,d,k,U){return a(),i(M,{gap:"10px"},{default:_(()=>[(a(!0),H(R,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=w(Q,[["render",Y]]),z=`<template>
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
