import{ag as v,Q as B,ah as w,ai as i,m as E,an as O,ao as a,r as D,ak as _,am as H,F as R,aw as q,A as L,a9 as W}from"./iframe-oAv8dEFM.js";import{f as A}from"./selection-vr6CbJ7s.js";import{_ as h}from"./FSFolderTileUI-ZRpPqaUW.js";import{F as C}from"./FSLoadTile-BGYbLn_1.js";import{b as K}from"./useFolders-Uc_CKHPo.js";import{_ as M}from"./FSRow-CRUcO92-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-DgdLQUKq.js";import"./FSColor-DxUHeHzJ.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./useColors-eGSZYKOI.js";import"./css-igWhbTIH.js";import"./useBreakpoints-6lQKgfvh.js";import"./VProgressCircular-DNtaXojr.js";import"./color-LjPVRfow.js";import"./intersectionObserver-BX5KGs6d.js";import"./size-U9D4Kv4N.js";import"./FSSpan-CYzsXPBG.js";import"./useSlots-ouNS1fsA.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BHcq4dGD.js";import"./FSIconCard-DJHtJCK0.js";import"./FSIcon-BK3rZzTK.js";import"./VIcon-BJBJIl9v.js";import"./FSImage-CuH29N-T.js";import"./FSImageUI-0YnwpsQx.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./VImg-C-KWeV-r.js";import"./rounded-BiragKcv.js";import"./transition-COAzpLhB.js";import"./index-BOvjl7Xe.js";import"./useImages-JIkmuVwF.js";import"./composableFactory-Db6-qJ2Z.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CjrUKUQo.js";import"./FSTile-DN9MnEsN.js";import"./FSCheckbox-BsnONK3X.js";import"./FSCol-Fo5HCwXK.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./density-DpSC4mCc.js";import"./index-DsnIUS7s.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./index-CAsRS_M4.js";import"./pathCrumb-Db-cq5HI.js";import"./base-NAFu9BGf.js";const N=v({name:"FSFolderTile",components:{FSFolderTileUI:h,FSLoadTile:C},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:r,entity:d}=K();return B(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:r,entity:d}}});function P(e,o,r,d,k,U){return e.getting?(a(),i(C,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(a(),i(h,E({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):O("",!0)}const T=w(N,[["render",P]]),p=["1","2","3","6","7"],Q=v({name:"FolderVariations",setup(){const e=D(p.map(()=>!1));return{folderIds:p,selected:e}}});function Y(e,o,r,d,k,U){return a(),i(M,{gap:"10px"},{default:_(()=>[(a(!0),H(R,null,q(e.folderIds,(t,m)=>(a(),i(T,{key:t,folderId:t,modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["folderId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=w(Q,[["render",Y]]),z=`<template>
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
`;W();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,je={title:"Core/Components/Tiles/Folder",component:T,args:{folderId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={},l={render:()=>L(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},n={args:{folderId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await A(e)),await c(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(r["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},ze=["Default","Variations","SelectionEmitsOnce"];var u,f,V;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(V=(f=s.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};var I,g,F;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(S=(y=n.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};export{s as Default,n as SelectionEmitsOnce,l as Variations,ze as __namedExportsOrder,je as default};
