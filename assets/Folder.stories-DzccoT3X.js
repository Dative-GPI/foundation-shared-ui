import{ac as v,Q as B,ah as w,ai as i,m as E,an as O,ao as a,r as D,ak as _,am as H,F as R,aw as q,A as L,a9 as W}from"./iframe-BWkz3moe.js";import{f as A}from"./selection-Cq-Rul72.js";import{_ as h}from"./FSFolderTileUI-1vxZC7GL.js";import{F as C}from"./FSLoadTile-bMdBM445.js";import{b as K}from"./useFolders-DkXZMa_M.js";import{_ as M}from"./FSRow-BVT90Aq6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-BM1VchcJ.js";import"./FSColor-Cq8YmRG7.js";import"./FSCard-x9TF_mlB.js";import"./FSRouterLink-BKlGeId2.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./VProgressCircular-7Xm89zxN.js";import"./color-DNw7zZea.js";import"./intersectionObserver-C_gYZRgl.js";import"./size-MudPYcKk.js";import"./FSSpan-DNuaPEmR.js";import"./useSlots-fY0k5LI2.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DRP-RMHT.js";import"./FSIconCard-C85mNiai.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./FSImage-DoGK3GMn.js";import"./FSImageUI-D4q3SFyX.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./VImg-l5EkgzGt.js";import"./rounded-E0l9Ck73.js";import"./transition-Du38m7OC.js";import"./index-Bd-Te2RF.js";import"./useImages-Cx518tZx.js";import"./composableFactory-TiGgp6mQ.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BQ7PJ087.js";import"./FSTile-C7QRE12D.js";import"./FSCheckbox-K534x01d.js";import"./FSCol-DNgwMTem.js";import"./useRules-CQH34zgf.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./density-D00MT1Gd.js";import"./index-ChQ5F09q.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./index-CxnwP1z-.js";import"./pathCrumb-Db-cq5HI.js";import"./base-vxZwiQVZ.js";const N=v({name:"FSFolderTile",components:{FSFolderTileUI:h,FSLoadTile:C},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=K();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function P(e,o,r,d,k,U){return e.getting?(a(),i(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(h,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=w(N,[["render",P]]),p=["1","2","3","6","7"],Q=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function Y(e,o,r,d,k,U){return a(),i(M,{gap:"10px"},{default:_(()=>[(a(!0),H(R,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=w(Q,[["render",Y]]),z=`<template>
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
