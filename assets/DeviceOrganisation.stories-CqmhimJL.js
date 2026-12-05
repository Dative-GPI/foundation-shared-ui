import{aa as T,Q as U,af as b,ag as p,m as B,al as E,am as r,r as h,ai as A,ak as q,F as H,au as R,A as W,a7 as L}from"./iframe-KZFTAGMf.js";import{f as K}from"./selection-C6_7Ntzm.js";import{F as C}from"./FSDeviceOrganisationTileUI-BD7zw9nA.js";import{F as D}from"./FSLoadTile-Cy-Ey4zq.js";import{a as M}from"./useDeviceOrganisations-Cfr_9h9F.js";import{_ as N}from"./FSRow-DVcnl2k7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-BsVe225I.js";import"./FSButton-CMhSTukt.js";import"./FSRouterLink--h6V-zAw.js";import"./FSText-Ca9jLGbY.js";import"./useColors-C8eBSsqS.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useSlots-qGqrcwWi.js";import"./FSSpan-CIM7kD4T.js";import"./FSIcon-BLA9u7Nx.js";import"./css-CVvFac3y.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./FSCard-LqSVA9TF.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";import"./FSCol-CzZjqlUv.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-B4VJeGr_.js";import"./VWindowItem-BfIIHiOi.js";import"./group-BkbS6jLU.js";import"./lazy-BM0yE3kK.js";import"./transition-C2AracA3.js";import"./VBtn-CMeOZm7O.js";import"./border-C461qkgJ.js";import"./density-DV2rsm8C.js";import"./elevation-CnLPtxZh.js";import"./rounded-Cr2z7dM5.js";import"./variant-DTSXvY1x.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./anchor-D_5xqt-F.js";import"./position-PoBjAqkV.js";import"./router-CKNo5HS_.js";import"./index-BPAdyE_c.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./FSStatus-CZchK43V.js";import"./FSChip-BUTvs3Yl.js";import"./useDateFormat-DpVUezpR.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-dUCDqKYF.js";import"./FSMenu-BOQmIxyq.js";import"./VMenu-DuByQwcd.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./scopeId-DdUs0EoG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-B28sYNsK.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-Dh5slcN7.js";import"./FSImage-DXHdQlD8.js";import"./FSImageUI-33TAhBdL.js";import"./FSLoader-DhPVywrd.js";import"./VImg-4Iou7Fyq.js";import"./index-D7lp_nxB.js";import"./useImages-cSsvCamv.js";import"./composableFactory-DbKIpVTR.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7fHdGhs.js";import"./FSTile-ivNwHxlb.js";import"./FSCheckbox-DDyIluf4.js";import"./useRules-Bp52OV5s.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./index-CVbvLUfJ.js";import"./hubFactory-B4UKTV9j.js";import"./base-BVx0RwHx.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Q(e,t,o,l,w,F){var i;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(i=e.entity.status)==null?void 0:i.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const k=b(P,[["render",Q]]),d=["1","2","3"],Y=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function _(e,t,o,l,w,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),q(H,null,R(e.deviceOrganisationIds,(i,a)=>(r(),p(k,{key:i,deviceOrganisationId:i,modelValue:e.selected[a],"onUpdate:modelValue":$=>e.selected[a]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=b(Y,[["render",_]]),z=`<template>
  <FSRow
    gap="10px"
  >
    <FSDeviceOrganisationTile
      v-for="(deviceOrganisationId, index) in deviceOrganisationIds"
      :key="deviceOrganisationId"
      :deviceOrganisationId="deviceOrganisationId"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const deviceOrganisationIds = ["1", "2", "3"];

export default defineComponent({
  name: "DeviceOrganisationVariations",
  setup() {
    const selected = ref(deviceOrganisationIds.map(() => false));

    return {
      deviceOrganisationIds,
      selected
    };
  }
});
<\/script>
`;L();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,kt={title:"Core/Components/Tiles/DeviceOrganisation",component:k,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{deviceOrganisationId:"1"}},s={render:()=>W(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},m={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:t,args:o})=>{await t.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},wt=["Default","Variations","SelectionEmitsOnce"];var u,g,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    deviceOrganisationId: "1"
  }
}`,...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var f,O,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => h(DeviceOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DeviceOrganisationVariationsSource } } }
}`,...(V=(O=s.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};var y,S,I;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    deviceOrganisationId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(I=(S=m.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};export{n as Default,m as SelectionEmitsOnce,s as Variations,wt as __namedExportsOrder,kt as default};
