import{ag as v,R as B,ah as w,ai as i,m as E,an as O,ao as a,r as D,ak as R,am as _,F as H,aw as q,B as L,s as W}from"./iframe-Duwswhw1.js";import{f as K}from"./selection-B_vsCdB8.js";import{_ as h}from"./FSFolderTileUI-BFueCD1G.js";import{F as C}from"./FSLoadTile-DT7ZDRLa.js";import{b as M}from"./useFolders-T6fM0v4l.js";import{_ as N}from"./FSRow-CyEp6LcL.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-k0Yjmsr8.js";import"./FSColor-ypuefL5T.js";import"./FSCard-Q5nX02Yp.js";import"./FSRouterLink-BGcZDD54.js";import"./useColors-DsH6avu4.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./VProgressCircular-Q6l0bLoG.js";import"./color-BQIPoXNI.js";import"./intersectionObserver-Cz50ouP1.js";import"./size-Bhstv1GU.js";import"./FSSpan-CqXvgxxs.js";import"./useSlots-vaak-Ik_.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Dxr-4D9x.js";import"./FSIconCard-B2EDncH1.js";import"./FSIcon-BQceSjse.js";import"./VIcon-9wuBKOGH.js";import"./FSImage-CspKCZ63.js";import"./FSImageUI-DhqJa9Xj.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./VImg-rfkyEeN7.js";import"./rounded-DVdwWEfm.js";import"./transition-v4NxO7R3.js";import"./index-BMb19Gtn.js";import"./useImages-DtU1Qufr.js";import"./composableFactory-BqeNWlJv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CcjkZDRp.js";import"./FSTile-CmJ6mmh5.js";import"./FSCheckbox-uHHks2Mg.js";import"./FSCol-BiSBu27b.js";import"./useRules-CDOpGWQI.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./density-CNnMn6h2.js";import"./index-SRdjOBjP.js";import"./VLabel-CeWYnHPz.js";import"./VInput-D4JaZ_2l.js";import"./index-Cg95I4zE.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DedxH9DQ.js";const P=v({name:"FSFolderTile",components:{FSFolderTileUI:h,FSLoadTile:C},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=M();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function Y(e,o,r,d,k,U){return e.getting?(a(),i(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(h,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=w(P,[["render",Y]]),p=["1","2","3","6","7"],j=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function z(e,o,r,d,k,U){return a(),i(N,{gap:"10px"},{default:R(()=>[(a(!0),_(H,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=w(j,[["render",z]]),G=`<template>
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
`;W();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Ae={title:"Core/Components/Tiles/Folder",component:T,args:{folderId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={},l={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},n={args:{folderId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await K(e)),await c(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ge=["Default","Variations","SelectionEmitsOnce"];var u,f,V;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(V=(f=s.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};var I,g,F;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(FolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: FolderVariationsSource } } }
}`,...(F=(g=l.parameters)==null?void 0:g.docs)==null?void 0:F.source}}};var b,y,S;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(S=(y=n.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};export{s as Default,n as SelectionEmitsOnce,l as Variations,Ge as __namedExportsOrder,Ae as default};
