import{ag as I,Q as F,ah as S,ai as d,m as v,an as B,ao as r,r as E,ak as _,am as H,F as R,aw as q,A as L,a9 as W}from"./iframe-CTGJ999y.js";import{f as A}from"./selection-rCebwsT6.js";import{_ as C}from"./FSDashboardOrganisationTypeTileUI-Dxjyo3Ii.js";import{F as D}from"./FSLoadTile-CYcNmH1U.js";import{b as K}from"./useDashboardOrganisationTypes-BQdk67X0.js";import{_ as M}from"./FSRow-CLxBRoty.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-iiv20BsH.js";import"./FSIconCard-BPR4u7Kf.js";import"./FSCard-hSklYW75.js";import"./FSRouterLink-BCp2XJD5.js";import"./useColors-DMbWQhWE.js";import"./css-IlWIxs4w.js";import"./useBreakpoints-D8HUYyiC.js";import"./VProgressCircular-CNqPFnao.js";import"./color-CrtKpKh_.js";import"./intersectionObserver-CRRJyIGA.js";import"./size-EMVy5Yhj.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./FSImage-DyhxPlNJ.js";import"./FSImageUI-BpqK-xlQ.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./VImg-BhO_DhkL.js";import"./rounded-D3Z7T7lV.js";import"./transition-tS_9Udhu.js";import"./index-C1DMMsgz.js";import"./useImages-EUeAn5Qw.js";import"./composableFactory-BKJ4MQ5N.js";import"./base-CmdGny12.js";import"./useAppAuthToken-SNj9OxyH.js";import"./FSSpan-DjgYHPTN.js";import"./useSlots-Ddz-sUtT.js";import"./FSTile-DfI_ct_d.js";import"./FSCheckbox-C_wQJrZ5.js";import"./FSCol-CyzNIZtc.js";import"./useRules-CErDn-1w.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./density-DuAIjBIs.js";import"./index-B-ZQox0K.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./index-BI76OI2z.js";import"./FSChip-CLzilrP2.js";import"./dashboardTranslation-D7zcF7Hz.js";import"./base-zvXfQ6fG.js";const N=I({name:"FSDashboardOrganisationTypeTile",components:{FSDashboardOrganisationTypeTileUI:C,FSLoadTile:D},props:{dashboardOrganisationTypeId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:p}=K();return F(()=>e.dashboardOrganisationTypeId,()=>{a(e.dashboardOrganisationTypeId)},{immediate:!0}),{props:e,getting:o,entity:p}}});function P(e,a,o,p,w,U){return e.getting?(r(),d(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(C,v({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):B("",!0)}const k=S(N,[["render",P]]),m=["1","2","3"],Q=I({name:"DashboardOrganisationTypeVariations",setup(){const e=E(m.map(()=>!1));return{dashboardOrganisationTypeIds:m,selected:e}}});function Y(e,a,o,p,w,U){return r(),d(M,{gap:"10px"},{default:_(()=>[(r(!0),H(R,null,q(e.dashboardOrganisationTypeIds,(t,l)=>(r(),d(k,{key:t,dashboardOrganisationTypeId:t,modelValue:e.selected[l],"onUpdate:modelValue":$=>e.selected[l]=$},null,8,["dashboardOrganisationTypeId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=S(Q,[["render",Y]]),z=`<template>
  <FSRow
    gap="10px"
  >
    <FSDashboardOrganisationTypeTile
      v-for="(dashboardOrganisationTypeId, index) in dashboardOrganisationTypeIds"
      :key="dashboardOrganisationTypeId"
      :dashboardOrganisationTypeId="dashboardOrganisationTypeId"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const dashboardOrganisationTypeIds = ["1", "2", "3"];

export default defineComponent({
  name: "DashboardOrganisationTypeVariations",
  setup() {
    const selected = ref(dashboardOrganisationTypeIds.map(() => false));

    return {
      dashboardOrganisationTypeIds,
      selected
    };
  }
});
<\/script>
`;W();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,Qe={title:"Core/Components/Tiles/DashboardOrganisationType",component:k,args:{dashboardOrganisationTypeId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>L(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},i={args:{dashboardOrganisationTypeId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await A(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ye=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var y,T,f;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(DashboardOrganisationTypeVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardOrganisationTypeVariationsSource } } }
}`,...(f=(T=s.parameters)==null?void 0:T.docs)==null?void 0:f.source}}};var h,O,V;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    dashboardOrganisationTypeId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(V=(O=i.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,Ye as __namedExportsOrder,Qe as default};
