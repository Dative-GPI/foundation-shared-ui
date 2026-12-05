import{aa as S,Q as F,af as C,ag as d,m as v,al as B,am as r,r as E,ai as _,ak as H,F as R,au as q,A as L,a7 as W}from"./iframe-DRYd8-rE.js";import{f as A}from"./selection-CSIn6c-n.js";import{_ as D}from"./FSDashboardOrganisationTileUI-BeN3yYWJ.js";import{F as T}from"./FSLoadTile-CHm08gMF.js";import{b as K}from"./useDashboardOrganisations-r1WJtxOb.js";import{_ as M}from"./FSRow-C30c82we.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DuGhyIdA.js";import"./FSIconCard-C92Xl6Za.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./VProgressCircular-CzDIcpQs.js";import"./color-CwN6KGm-.js";import"./intersectionObserver-tlzbhX34.js";import"./size-CUGKKYUk.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./FSImage-ah8YN91y.js";import"./FSImageUI-LAbG3T9w.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./VImg-CEcwWO9q.js";import"./rounded-D4gONot-.js";import"./transition-BDc_bc7I.js";import"./index-DVw7Hg4U.js";import"./useImages-C9JJjZF8.js";import"./composableFactory-CVGfH07_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-362INcrS.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./FSTile-Oti3WcC9.js";import"./FSCheckbox-6VPDEYJ1.js";import"./FSCol-DyMOPWAa.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./density--IXOrkWl.js";import"./index-DqUDtr7i.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./index-ClOxyLka.js";import"./dashboardTranslation-BihvNzoA.js";import"./pathCrumb-Db-cq5HI.js";import"./base-QPpNnuis.js";const N=S({name:"FSDashboardOrganisationTile",components:{FSDashboardOrganisationTileUI:D,FSLoadTile:T},props:{dashboardOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:l}=K();return F(()=>e.dashboardOrganisationId,()=>{a(e.dashboardOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function P(e,a,o,l,w,U){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,v({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):B("",!0)}const k=C(N,[["render",P]]),p=["1","2","3"],Q=S({name:"DashboardOrganisationVariations",setup(){const e=E(p.map(()=>!1));return{dashboardOrganisationIds:p,selected:e}}});function Y(e,a,o,l,w,U){return r(),d(M,{gap:"10px"},{default:_(()=>[(r(!0),H(R,null,q(e.dashboardOrganisationIds,(t,m)=>(r(),d(k,{key:t,dashboardOrganisationId:t,href:"/",modelValue:e.selected[m],"onUpdate:modelValue":$=>e.selected[m]=$},null,8,["dashboardOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=C(Q,[["render",Y]]),z=`<template>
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
`;W();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,Qe={title:"Core/Components/Tiles/DashboardOrganisation",component:k,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{dashboardOrganisationId:"1"}},s={render:()=>L(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},i={args:{dashboardOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await A(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ye=["Default","Variations","SelectionEmitsOnce"];var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    dashboardOrganisationId: "1"
  }
}`,...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var f,h,O;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(y=(I=i.parameters)==null?void 0:I.docs)==null?void 0:y.source}}};export{n as Default,i as SelectionEmitsOnce,s as Variations,Ye as __namedExportsOrder,Qe as default};
