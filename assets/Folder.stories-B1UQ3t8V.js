import{aa as v,Q as B,af as w,ag as i,m as E,al as O,am as a,r as D,ai as _,ak as H,F as R,au as q,A as L,a7 as W}from"./iframe-DCShB-YT.js";import{f as A}from"./selection-Dt1ougB7.js";import{_ as C}from"./FSFolderTileUI-CSNyEXmt.js";import{F as h}from"./FSLoadTile-BydivpH0.js";import{b as K}from"./useFolders-BEjBNbUM.js";import{_ as M}from"./FSRow-BRUz8C5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-Bk9x8j1E.js";import"./FSColor-BQESLsEe.js";import"./FSCard-BX1Lphlb.js";import"./FSRouterLink-BwOfIvKL.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./VProgressCircular-Cge7DoVz.js";import"./color-D-eh9wYE.js";import"./intersectionObserver-BEsCRQVN.js";import"./size-BeVhU3ol.js";import"./FSSpan-BmIWtC-4.js";import"./useSlots-BCTY6I8h.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-f3B_RAr9.js";import"./FSIconCard-J98aUy16.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./FSImage-DKqE3YO1.js";import"./FSImageUI-DE1Mp9-d.js";import"./FSLoader-DqBrYnTa.js";import"./elevation-cW7DwKlx.js";import"./VImg-n3OB9Ox1.js";import"./rounded-D7XKqZwP.js";import"./transition-zT-vWVdu.js";import"./index-UiRQittj.js";import"./useImages-Dx0E8Del.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./FSTile-CxS5eceN.js";import"./FSCheckbox-CZgBZNn_.js";import"./FSCol-CW9w_jFJ.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./density-SMNsfjKz.js";import"./index-B_6q26Ko.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./index-BWWq-r2K.js";import"./pathCrumb-Db-cq5HI.js";import"./base-CE7vTLiH.js";const N=v({name:"FSFolderTile",components:{FSFolderTileUI:C,FSLoadTile:h},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=K();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function P(e,o,r,d,k,U){return e.getting?(a(),i(h,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(C,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=w(N,[["render",P]]),p=["1","2","3","6","7"],Q=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function Y(e,o,r,d,k,U){return a(),i(M,{gap:"10px"},{default:_(()=>[(a(!0),H(R,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=w(Q,[["render",Y]]),z=`<template>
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
