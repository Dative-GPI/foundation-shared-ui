import{ah as S,K as B,am as C,an as d,m as F,as as v,at as r,r as E,ap as _,ar as H,F as R,aB as q,B as L,s as K}from"./iframe-t61Uw_wq.js";import{f as W}from"./selection-B4VxBtcR.js";import{_ as D}from"./FSDashboardOrganisationTileUI-8LgO0iDe.js";import{F as T}from"./FSLoadTile-BHjHpAxf.js";import{b as M}from"./useDashboardOrganisations-CLZXXllE.js";import{_ as N}from"./FSRow-COLt22nu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-iB9YQnUZ.js";import"./FSIconCard-D5q2MJov.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./FSImage-C8lmoOO8.js";import"./FSImageUI-CU1QrsmH.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./VImg-Bc5hCEoO.js";import"./rounded-XVC80URW.js";import"./transition-BL3NSQLF.js";import"./index-r4WpFvsW.js";import"./useImages-93pTM8DN.js";import"./composableFactory-BtcDWE_P.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Dw18k__y.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSTile-CXNGKlY2.js";import"./FSCheckbox-MPdFe-gI.js";import"./FSCol-Cd028VgW.js";import"./useRules-DlGsDjNf.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./density-CJGqlnF4.js";import"./index-KQFaR_ET.js";import"./VLabel-i9L2j_qj.js";import"./VInput-DKV57nUl.js";import"./index-DlWtMRhC.js";import"./dashboardTranslation-Cbh4mGEI.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Bxw_7ynF.js";const P=S({name:"FSDashboardOrganisationTile",components:{FSDashboardOrganisationTileUI:D,FSLoadTile:T},props:{dashboardOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:l}=M();return B(()=>e.dashboardOrganisationId,()=>{a(e.dashboardOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,a,o,l,w,U){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,F({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):v("",!0)}const k=C(P,[["render",Y]]),p=["1","2","3"],j=S({name:"DashboardOrganisationVariations",setup(){const e=E(p.map(()=>!1));return{dashboardOrganisationIds:p,selected:e}}});function z(e,a,o,l,w,U){return r(),d(N,{gap:"10px"},{default:_(()=>[(r(!0),H(R,null,q(e.dashboardOrganisationIds,(t,m)=>(r(),d(k,{key:t,dashboardOrganisationId:t,href:"/",modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["dashboardOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=C(j,[["render",z]]),G=`<template>
  <FSRow
    gap="10px"
  >
    <FSDashboardOrganisationTile
      v-for="(dashboardOrganisationId, index) in dashboardOrganisationIds"
      :key="dashboardOrganisationId"
      :dashboardOrganisationId="dashboardOrganisationId"
      href="/"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const dashboardOrganisationIds = ["1", "2", "3"];

export default defineComponent({
  name: "DashboardOrganisationVariations",
  setup() {
    const selected = ref(dashboardOrganisationIds.map(() => false));

    return {
      dashboardOrganisationIds,
      selected
    };
  }
});
<\/script>
`;K();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,ze={title:"Core/Components/Tiles/DashboardOrganisation",component:k,args:{dashboardOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},i={args:{dashboardOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await W(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ae=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var f,h,O;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => h(DashboardOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardOrganisationVariationsSource } } }
}`,...(O=(h=s.parameters)==null?void 0:h.docs)==null?void 0:O.source}}};var V,I,y;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    dashboardOrganisationId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(y=(I=i.parameters)==null?void 0:I.docs)==null?void 0:y.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,Ae as __namedExportsOrder,ze as default};
