import{ah as v,K as B,am as h,an as i,m as E,as as O,at as a,r as D,ap as _,ar as H,F as R,aB as q,B as L,s as K}from"./iframe-CBSP965r.js";import{f as W}from"./selection-CzKaMo5D.js";import{_ as w}from"./FSFolderTileUI-CVnoyjBB.js";import{F as C}from"./FSLoadTile-c9iSBQ4c.js";import{b as M}from"./useFolders-CtLN7eM6.js";import{_ as N}from"./FSRow-BKKDkAVt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-CCYBbIS6.js";import"./FSColor-8npGa3Bn.js";import"./FSCard-Du7tz7Zp.js";import"./FSRouterLink-BSvu3ADS.js";import"./useColors-B9Ga33B2.js";import"./css-CZjRhrIJ.js";import"./useBreakpoints-5qf3p28L.js";import"./VProgressCircular-PvWtt3gy.js";import"./color-D1yWOD9O.js";import"./intersectionObserver-C9Rszfpe.js";import"./size-BueL-okc.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Cnj0wTii.js";import"./FSIconCard-DZC9arR_.js";import"./FSIcon-BX4CHYfq.js";import"./VIcon-DdkXg_v-.js";import"./FSImage-CA_8TNmy.js";import"./FSImageUI-DVr4Pfkc.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./VImg-CfkcXqpR.js";import"./rounded-CvjzUscB.js";import"./transition-DHheypKH.js";import"./index-CtBmc7AS.js";import"./useImages-CCOz6VrS.js";import"./composableFactory-CZKaiH44.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C6obliMm.js";import"./FSTile-C_RqDG4y.js";import"./FSCheckbox-Bzy5CU0a.js";import"./FSCol-C6hAAl5_.js";import"./useRules-DHEvbS3S.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./density-2fyjpbgA.js";import"./index-ALzfwDaQ.js";import"./VLabel-BOd7wQti.js";import"./VInput-BVzWMLQy.js";import"./index-DMtYqd5e.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DmUoVSbk.js";const P=v({name:"FSFolderTile",components:{FSFolderTileUI:w,FSLoadTile:C},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=M();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function Y(e,o,r,d,k,U){return e.getting?(a(),i(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(w,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=h(P,[["render",Y]]),p=["1","2","3","6","7"],j=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function z(e,o,r,d,k,U){return a(),i(N,{gap:"10px"},{default:_(()=>[(a(!0),H(R,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=h(j,[["render",z]]),G=`<template>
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
`;K();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Ge={title:"Core/Components/Tiles/Folder",component:T,args:{folderId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={},l={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},n={args:{folderId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await W(e)),await c(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Je=["Default","Variations","SelectionEmitsOnce"];var u,f,V;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(V=(f=s.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};var I,F,g;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(FolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: FolderVariationsSource } } }
}`,...(g=(F=l.parameters)==null?void 0:F.docs)==null?void 0:g.source}}};var b,y,S;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(S=(y=n.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};export{s as Default,n as SelectionEmitsOnce,l as Variations,Je as __namedExportsOrder,Ge as default};
