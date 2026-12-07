import{ag as v,R as B,ah as w,ai as i,m as E,an as O,ao as a,r as D,ak as R,am as _,F as H,aw as q,B as L,s as W}from"./iframe-Dq1Ehh4q.js";import{f as K}from"./selection-ASbFhFn6.js";import{_ as h}from"./FSFolderTileUI-rUznz6U6.js";import{F as C}from"./FSLoadTile-BIvelWg1.js";import{b as M}from"./useFolders-CHYp83Jg.js";import{_ as N}from"./FSRow-DCXGlgzb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-CZFGBqtk.js";import"./FSColor-B4axZ8xz.js";import"./FSCard-Clo5ybFh.js";import"./FSRouterLink-D8AawwqJ.js";import"./useColors-DxKxWZRM.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./VProgressCircular-inKIda1-.js";import"./color-C6JC4OL3.js";import"./intersectionObserver-BG2eFXjj.js";import"./size-Drv_KcCh.js";import"./FSSpan-Cl21WZfD.js";import"./useSlots-BgZlUOGR.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-C0LpdQS3.js";import"./FSIconCard-B8zE3oja.js";import"./FSIcon-BmVDCr68.js";import"./VIcon-aOXE7672.js";import"./FSImage-CWY5aIRr.js";import"./FSImageUI-DI8j9GSZ.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./VImg-B1d_uma7.js";import"./rounded-BXJJwnBn.js";import"./transition-CRPs7TJ0.js";import"./index-DR_ZhA5S.js";import"./useImages-OcZxsXJT.js";import"./composableFactory-Dx2oMZtY.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DwNNfRcv.js";import"./FSTile-CjfnwC_3.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./FSCol-DCvxQM3q.js";import"./useRules-TualVcx4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./density-RscNfGJd.js";import"./index-ClEsxbkz.js";import"./VLabel-Fj21kCeb.js";import"./VInput-Df3DLbaP.js";import"./index-Bnthc0We.js";import"./pathCrumb-Db-cq5HI.js";import"./base-6IIJyVbA.js";const P=v({name:"FSFolderTile",components:{FSFolderTileUI:h,FSLoadTile:C},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=M();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function Y(e,o,r,d,k,U){return e.getting?(a(),i(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(h,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=w(P,[["render",Y]]),p=["1","2","3","6","7"],j=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function z(e,o,r,d,k,U){return a(),i(N,{gap:"10px"},{default:R(()=>[(a(!0),_(H,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=w(j,[["render",z]]),G=`<template>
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
