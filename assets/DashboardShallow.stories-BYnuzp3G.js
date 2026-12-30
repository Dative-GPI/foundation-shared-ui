import{ag as y,K as v,al as C,am as d,m as B,ar as E,as as r,r as _,ao as O,aq as q,F as H,aA as R,B as L,s as K}from"./iframe-CkBeCRg1.js";import{f as W}from"./selection-DFqBqrHQ.js";import{_ as D}from"./FSDashboardShallowTileUI-CzT1atW7.js";import{F as T}from"./FSLoadTile-DqwQeYTa.js";import{b as A}from"./useDashboardShallows-Ulu9Igk1.js";import{_ as M}from"./FSRow-pvQOH7xM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-BxBdolHY.js";import"./FSIconCard-B3EzreIO.js";import"./FSCard-B4zJhfCb.js";import"./FSRouterLink-CsvEWju6.js";import"./useColors-DXDGzb1e.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./VProgressCircular-BU66BvjH.js";import"./color-Ct6aOhJY.js";import"./intersectionObserver-CbgPjvW6.js";import"./size-DKGPRplY.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./FSImage-aOXe8exT.js";import"./FSImageUI-Dblg55ql.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./VImg-iqPmkQz6.js";import"./rounded-5pa_Yr3u.js";import"./transition-DIJeF4Y_.js";import"./index-Dc-Krd6_.js";import"./useImages-DC15DTlR.js";import"./composableFactory-Cf8i2qw1.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CaGxWAHu.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSTile-DdDCeKXQ.js";import"./FSCheckbox-C3rMB51p.js";import"./FSCol-DuxGvjN4.js";import"./useRules-C3IZK6GJ.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./density-CmXovJGs.js";import"./index-CnZgQ0jw.js";import"./VLabel-fAt9ms3k.js";import"./VInput-CStiaVpG.js";import"./index-CDns08Hh.js";import"./FSChip-DjKr_gSj.js";import"./base-C_IxgXkK.js";import"./dashboardTranslation-Ct50p414.js";import"./pathCrumb-Db-cq5HI.js";const N=y({name:"FSDashboardShallowTile",components:{FSDashboardShallowTileUI:D,FSLoadTile:T},props:{dashboardShallowId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=A();return v(()=>e.dashboardShallowId,()=>{a(e.dashboardShallowId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function P(e,a,o,i,U,$){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,B({key:1,icon:e.entity.icon,code:e.entity.code,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["icon","code","label","imageId","selectable","bottomColor","modelValue"])):E("",!0)}const k=C(N,[["render",P]]),p=["1","2","3"],Y=y({name:"DashboardShallowVariations",setup(){const e=_(p.map(()=>!1));return{dashboardShallowIds:p,selected:e}}});function j(e,a,o,i,U,$){return r(),d(M,{gap:"10px"},{default:O(()=>[(r(!0),q(H,null,R(e.dashboardShallowIds,(t,m)=>(r(),d(k,{key:t,dashboardShallowId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["dashboardShallowId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=C(Y,[["render",j]]),G=`<template>
  <FSRow
    gap="10px"
  >
    <FSDashboardShallowTile
      v-for="(dashboardShallowId, index) in dashboardShallowIds"
      :key="dashboardShallowId"
      :dashboardShallowId="dashboardShallowId"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const dashboardShallowIds = ["1", "2", "3"];

export default defineComponent({
  name: "DashboardShallowVariations",
  setup() {
    const selected = ref(dashboardShallowIds.map(() => false));

    return {
      dashboardShallowIds,
      selected
    };
  }
});
<\/script>
`;K();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,ze={title:"Core/Components/Tiles/DashboardShallow",component:k,args:{dashboardShallowId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},l={},s={render:()=>L(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},n={args:{dashboardShallowId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await W(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ge=["Default","Variations","SelectionEmitsOnce"];var u,h,b;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(h=l.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var S,w,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(DashboardShallowVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DashboardShallowVariationsSource } } }
}`,...(f=(w=s.parameters)==null?void 0:w.docs)==null?void 0:f.source}}};var V,g,I;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    dashboardShallowId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(I=(g=n.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};export{l as Default,n as SelectionEmitsOnce,s as Variations,Ge as __namedExportsOrder,ze as default};
