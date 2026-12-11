import{ac as y,R as v,ah as C,ai as d,m as B,an as E,ao as r,r as _,ak as O,am as R,F as H,aw as q,B as L,s as W}from"./iframe-DYrOfB0-.js";import{f as K}from"./selection-DVcHlyyB.js";import{_ as D}from"./FSDashboardShallowTileUI-NbCIBhHs.js";import{F as T}from"./FSLoadTile-BXzMkurX.js";import{b as M}from"./useDashboardShallows-CS2wlvzr.js";import{_ as N}from"./FSRow-CngEgrH8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DEcnKt-I.js";import"./FSIconCard-BXTmxD7Y.js";import"./FSCard-2vAhYZlM.js";import"./FSRouterLink-UhHVjO7M.js";import"./useColors-Da6DB1f5.js";import"./css-DgSz3KQb.js";import"./useBreakpoints-By5wChpW.js";import"./VProgressCircular-B-ztZj6o.js";import"./color-CDLOe4ns.js";import"./intersectionObserver-DA1T39dV.js";import"./size-CwVR4NAN.js";import"./FSIcon-DBU9YXSn.js";import"./VIcon-By5JXaO3.js";import"./FSImage-CBM9rNlb.js";import"./FSImageUI-C492ylpT.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./VImg-DWjBSeFs.js";import"./rounded-CH54MlZ8.js";import"./transition-BBC3DTGV.js";import"./index-BAgk6rcu.js";import"./useImages-BLeIQ7EE.js";import"./composableFactory-lBWZPFt2.js";import"./base-CmdGny12.js";import"./useAppAuthToken-swEnbZfa.js";import"./FSSpan-De6pWvYa.js";import"./useSlots-rzjKwVv1.js";import"./FSTile-9411d6_D.js";import"./FSCheckbox-DepDDl28.js";import"./FSCol-DmvFj65y.js";import"./useRules-CeVomHsU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./density-B5-Jnt1p.js";import"./index-Qb3EliSM.js";import"./VLabel-Dz5LA2CW.js";import"./VInput-B-4dh-n6.js";import"./index-BZmU3gUN.js";import"./FSChip-Dc-PW07I.js";import"./base-YnABMk0q.js";import"./dashboardTranslation-DbTlcAS4.js";import"./pathCrumb-Db-cq5HI.js";const P=y({name:"FSDashboardShallowTile",components:{FSDashboardShallowTileUI:D,FSLoadTile:T},props:{dashboardShallowId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=M();return v(()=>e.dashboardShallowId,()=>{a(e.dashboardShallowId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function Y(e,a,o,i,U,$){return e.getting?(r(),d(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(r(),d(D,B({key:1,icon:e.entity.icon,code:e.entity.code,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["icon","code","label","imageId","selectable","bottomColor","modelValue"])):E("",!0)}const k=C(P,[["render",Y]]),p=["1","2","3"],j=y({name:"DashboardShallowVariations",setup(){const e=_(p.map(()=>!1));return{dashboardShallowIds:p,selected:e}}});function z(e,a,o,i,U,$){return r(),d(N,{gap:"10px"},{default:O(()=>[(r(!0),R(H,null,q(e.dashboardShallowIds,(t,m)=>(r(),d(k,{key:t,dashboardShallowId:t,modelValue:e.selected[m],"onUpdate:modelValue":F=>e.selected[m]=F},null,8,["dashboardShallowId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const A=C(j,[["render",z]]),G=`<template>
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
`;W();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,ze={title:"Core/Components/Tiles/DashboardShallow",component:k,args:{dashboardShallowId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},l={},s={render:()=>L(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},n={args:{dashboardShallowId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ae=["Default","Variations","SelectionEmitsOnce"];var u,h,b;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(b=(h=l.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var S,w,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(I=(g=n.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};export{l as Default,n as SelectionEmitsOnce,s as Variations,Ae as __namedExportsOrder,ze as default};
