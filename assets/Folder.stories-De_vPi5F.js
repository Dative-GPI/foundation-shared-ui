import{aa as v,Q as B,af as w,ag as i,m as E,al as O,am as a,r as D,ai as _,ak as H,F as R,au as q,A as L,a7 as W}from"./iframe-ppFgzJ8E.js";import{f as A}from"./selection-Tt4EsdQq.js";import{_ as C}from"./FSFolderTileUI-BrtRolRk.js";import{F as h}from"./FSLoadTile-CBlBxCeg.js";import{b as K}from"./useFolders-1kY1AqMI.js";import{_ as M}from"./FSRow-Bpg41V8x.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-ElptplkL.js";import"./FSColor-vCckibyP.js";import"./FSCard-Dl9topPq.js";import"./FSRouterLink-BtdQPii8.js";import"./useColors-D7kjvMUA.js";import"./css-ByeDdacI.js";import"./useBreakpoints-B_r3QWd7.js";import"./VProgressCircular-Cf6KGA9m.js";import"./color-DqIjgtG9.js";import"./intersectionObserver-jaWODp6l.js";import"./size-CHQVpzsu.js";import"./FSSpan-625qdm_i.js";import"./useSlots-BTEAcmOX.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BnAbC_n-.js";import"./FSIconCard-4KyK-ceR.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./FSImage-BYIU6o3J.js";import"./FSImageUI-BFY6g4J_.js";import"./FSLoader-iWozeFrY.js";import"./elevation-CCrZPlNS.js";import"./VImg-BEsNtKHl.js";import"./rounded-CLFqG-lF.js";import"./transition-D2-Y7a0H.js";import"./index-tCUyo4De.js";import"./useImages-Bit_wbEp.js";import"./composableFactory-Ev4AdjbI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzeu1ZjG.js";import"./FSTile-Bh-X4yMz.js";import"./FSCheckbox-CCBI43xJ.js";import"./FSCol-DCWHRCug.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./density-CUsFU21N.js";import"./index-B5RYUIZG.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./index-Dn5VVAVP.js";import"./pathCrumb-Db-cq5HI.js";import"./base-B4hAk7v1.js";const N=v({name:"FSFolderTile",components:{FSFolderTileUI:C,FSLoadTile:h},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=K();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function P(e,o,r,d,k,U){return e.getting?(a(),i(h,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(C,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=w(N,[["render",P]]),p=["1","2","3","6","7"],Q=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function Y(e,o,r,d,k,U){return a(),i(M,{gap:"10px"},{default:_(()=>[(a(!0),H(R,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=w(Q,[["render",Y]]),z=`<template>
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
