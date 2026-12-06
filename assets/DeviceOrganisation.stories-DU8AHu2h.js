import{ag as T,R as U,ah as b,ai as p,m as B,an as E,ao as r,r as h,ak as A,am as R,F as q,aw as H,B as W,s as L}from"./iframe-CkC45jAy.js";import{f as K}from"./selection-CcHw6UKi.js";import{F as C}from"./FSDeviceOrganisationTileUI-3EsnqAkO.js";import{F as w}from"./FSLoadTile-t93qC-N0.js";import{a as M}from"./useDeviceOrganisations-BYNsEup7.js";import{_ as N}from"./FSRow-CfxGF3lD.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-DJ7esG_B.js";import"./FSButton-2cbrHP3b.js";import"./FSRouterLink-DdMVO48O.js";import"./FSText-DmbNpsZA.js";import"./useColors-BPnqWDtq.js";import"./useBreakpoints-CkGckYhj.js";import"./useSlots-CKYINoUb.js";import"./FSSpan-DWR0FWec.js";import"./FSIcon-B99MOAiC.js";import"./css-CzU187de.js";import"./VIcon-CdtM-kKo.js";import"./color-CeUo9Cvb.js";import"./size-Dpp-Nah2.js";import"./FSCard-DPrAgtxq.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";import"./FSCol-DTldi-Hq.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-BsbpJ_Aj.js";import"./VWindowItem-DB6Cu5Mx.js";import"./group-Ccn3b0dJ.js";import"./lazy-B7DjjUrR.js";import"./transition-BAHyRWKk.js";import"./VBtn-BtAEmVpa.js";import"./border-SOpmvUX3.js";import"./density-D_Y6eBsA.js";import"./elevation-Bxu9WcxU.js";import"./rounded-C57XKifA.js";import"./variant-Bdbixva5.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./anchor-tFamw4V2.js";import"./position-BrqkQ36v.js";import"./router-CQxsOXnD.js";import"./index-B_wRhrLL.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./FSStatus-Bj5u_MxV.js";import"./FSChip-DmNSvJV4.js";import"./useDateFormat-Dn2o_tjC.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-C9yQn3WY.js";import"./FSMenu-Dg6wbJjK.js";import"./VMenu-DOjS2EKI.js";import"./VOverlay-BUBVTt7-.js";import"./easing-DY7PVvcf.js";import"./scopeId-3nkrrvQP.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C-2l8wz5.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-BN-mueRN.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-ChFI4fu3.js";import"./FSImage-CywfENen.js";import"./FSImageUI-DMwk3lKm.js";import"./FSLoader-B1eMTG5o.js";import"./VImg-B0nrH3ec.js";import"./index-eEZOnZF6.js";import"./useImages-SNANDCXo.js";import"./composableFactory-BTru4etf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-AioeS6a9.js";import"./FSTile-BZN4_F4Z.js";import"./FSCheckbox-C6AEqwzG.js";import"./useRules-BXgbV_Io.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./VLabel-BxoJ80u_.js";import"./VInput-CJPu8h-W.js";import"./index-BP3LWmJf.js";import"./hubFactory-CKL8HKJD.js";import"./base-CmNQKn1t.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:w},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,t,o,l,k,F){var i;return e.getting?(r(),p(w,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(i=e.entity.status)==null?void 0:i.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const D=b(P,[["render",Y]]),d=["1","2","3"],_=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function j(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),R(q,null,H(e.deviceOrganisationIds,(i,a)=>(r(),p(D,{key:i,deviceOrganisationId:i,modelValue:e.selected[a],"onUpdate:modelValue":$=>e.selected[a]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=b(_,[["render",j]]),G=`<template>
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
`;L();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Dt={title:"Core/Components/Tiles/DeviceOrganisation",component:D,args:{deviceOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>W(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},m={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:t,args:o})=>{await t.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},kt=["Default","Variations","SelectionEmitsOnce"];var u,g,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var f,O,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(I=(S=m.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};export{n as Default,m as SelectionEmitsOnce,s as Variations,kt as __namedExportsOrder,Dt as default};
