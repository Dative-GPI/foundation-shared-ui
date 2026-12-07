import{ag as T,R as U,ah as b,ai as p,m as B,an as E,ao as r,r as h,ak as A,am as R,F as q,aw as H,B as W,s as L}from"./iframe-Dq1Ehh4q.js";import{f as K}from"./selection-ASbFhFn6.js";import{F as C}from"./FSDeviceOrganisationTileUI-ClHyBPAR.js";import{F as w}from"./FSLoadTile-BIvelWg1.js";import{a as M}from"./useDeviceOrganisations-BN7B-rYn.js";import{_ as N}from"./FSRow-DCXGlgzb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-CoGkRqik.js";import"./FSButton-D-jQhIIy.js";import"./FSRouterLink-D8AawwqJ.js";import"./FSText-LAMX95Ai.js";import"./useColors-DxKxWZRM.js";import"./useBreakpoints-DSuMSXmM.js";import"./useSlots-BgZlUOGR.js";import"./FSSpan-Cl21WZfD.js";import"./FSIcon-BmVDCr68.js";import"./css-B9V64UKu.js";import"./VIcon-aOXE7672.js";import"./color-C6JC4OL3.js";import"./size-Drv_KcCh.js";import"./FSCard-Clo5ybFh.js";import"./VProgressCircular-inKIda1-.js";import"./intersectionObserver-BG2eFXjj.js";import"./FSCol-DCvxQM3q.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-B5hKx_bG.js";import"./VWindowItem-BcqEs0xz.js";import"./group-D1avFdnx.js";import"./lazy-CWGSIwL6.js";import"./transition-CRPs7TJ0.js";import"./VBtn-CreCWYX8.js";import"./border-DAHdZIq2.js";import"./density-RscNfGJd.js";import"./elevation-DRsS3IpH.js";import"./rounded-BXJJwnBn.js";import"./variant-BMOsf8k7.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./anchor-Blcq0h28.js";import"./position-D4ew7KAM.js";import"./router-C2bVSAjt.js";import"./index-ClEsxbkz.js";import"./VDefaultsProvider-3hTfohez.js";import"./FSStatus-CvmG2GwB.js";import"./FSChip-DoBuqXjo.js";import"./useDateFormat-DJYqxELY.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-B4axZ8xz.js";import"./FSMenu-B985xhsQ.js";import"./vuetify-CTP8_15k.js";import"./VMenu-BqdMWdC_.js";import"./VOverlay-DRGfGomS.js";import"./easing-DY7PVvcf.js";import"./scopeId-eRyiOSUB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-__XE_iwA.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-CA90tS66.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-CJ76Yo4I.js";import"./FSImage-CWY5aIRr.js";import"./FSImageUI-DI8j9GSZ.js";import"./FSLoader-C8EXawyW.js";import"./VImg-B1d_uma7.js";import"./index-DR_ZhA5S.js";import"./useImages-OcZxsXJT.js";import"./composableFactory-Dx2oMZtY.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DwNNfRcv.js";import"./FSTile-CjfnwC_3.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./useRules-TualVcx4.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./VLabel-Fj21kCeb.js";import"./VInput-Df3DLbaP.js";import"./index-Bnthc0We.js";import"./hubFactory-Ldh0Oe1K.js";import"./base-6IIJyVbA.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:w},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,t,o,l,k,F){var a;return e.getting?(r(),p(w,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(a=e.entity.status)==null?void 0:a.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const D=b(P,[["render",Y]]),d=["1","2","3"],_=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function j(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),R(q,null,H(e.deviceOrganisationIds,(a,i)=>(r(),p(D,{key:a,deviceOrganisationId:a,modelValue:e.selected[i],"onUpdate:modelValue":$=>e.selected[i]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=b(_,[["render",j]]),G=`<template>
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
`;L();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,kt={title:"Core/Components/Tiles/DeviceOrganisation",component:D,args:{deviceOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>W(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},m={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:t,args:o})=>{await t.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ft=["Default","Variations","SelectionEmitsOnce"];var u,g,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var f,O,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(I=(S=m.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};export{n as Default,m as SelectionEmitsOnce,s as Variations,Ft as __namedExportsOrder,kt as default};
