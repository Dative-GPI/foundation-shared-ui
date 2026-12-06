import{ag as T,R as U,ah as b,ai as p,m as B,an as E,ao as r,r as h,ak as A,am as R,F as q,aw as H,B as W,s as L}from"./iframe-Duwswhw1.js";import{f as K}from"./selection-B_vsCdB8.js";import{F as C}from"./FSDeviceOrganisationTileUI-ZOFd-NE1.js";import{F as w}from"./FSLoadTile-DT7ZDRLa.js";import{a as M}from"./useDeviceOrganisations-DRO0f-kT.js";import{_ as N}from"./FSRow-CyEp6LcL.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-DiwqBcmJ.js";import"./FSButton-D0nSQksc.js";import"./FSRouterLink-BGcZDD54.js";import"./FSText-DXWjq02O.js";import"./useColors-DsH6avu4.js";import"./useBreakpoints-BpDNi2Pm.js";import"./useSlots-vaak-Ik_.js";import"./FSSpan-CqXvgxxs.js";import"./FSIcon-BQceSjse.js";import"./css-CLUuspLV.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./FSCard-Q5nX02Yp.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./FSCol-BiSBu27b.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-Dyg5PXiW.js";import"./VWindowItem-CzdAdAhz.js";import"./group-BSMTx46e.js";import"./lazy-C_TQXWYJ.js";import"./transition-v4NxO7R3.js";import"./VBtn-HwK00jf9.js";import"./border-CmqdsQQ4.js";import"./density-CNnMn6h2.js";import"./elevation-DG6H6SV0.js";import"./rounded-DVdwWEfm.js";import"./variant-DLNamOWj.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./anchor-rHcz60c2.js";import"./position-CdBOdUB1.js";import"./router-C0fN-AED.js";import"./index-SRdjOBjP.js";import"./VDefaultsProvider-B4tgowIR.js";import"./FSStatus-Ekw5sIJl.js";import"./FSChip-DzyGKkcv.js";import"./useDateFormat-BZsOaggl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-ypuefL5T.js";import"./FSMenu-CmaDsRk9.js";import"./VMenu-BAiEAXQJ.js";import"./VOverlay-Da1hgl5G.js";import"./easing-DY7PVvcf.js";import"./scopeId-Ii0jzBE6.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Dxerd7dw.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-SrdK7LyC.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-CYTn-9Y4.js";import"./FSImage-CspKCZ63.js";import"./FSImageUI-DhqJa9Xj.js";import"./FSLoader-DqV7sbr1.js";import"./VImg-rfkyEeN7.js";import"./index-BMb19Gtn.js";import"./useImages-DtU1Qufr.js";import"./composableFactory-BqeNWlJv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CcjkZDRp.js";import"./FSTile-CmJ6mmh5.js";import"./FSCheckbox-uHHks2Mg.js";import"./useRules-CDOpGWQI.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./VLabel-CeWYnHPz.js";import"./VInput-D4JaZ_2l.js";import"./index-Cg95I4zE.js";import"./hubFactory-BQ6Sr_n-.js";import"./base-DedxH9DQ.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:w},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,t,o,l,k,F){var i;return e.getting?(r(),p(w,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(i=e.entity.status)==null?void 0:i.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const D=b(P,[["render",Y]]),d=["1","2","3"],_=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function j(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),R(q,null,H(e.deviceOrganisationIds,(i,a)=>(r(),p(D,{key:i,deviceOrganisationId:i,modelValue:e.selected[a],"onUpdate:modelValue":$=>e.selected[a]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=b(_,[["render",j]]),G=`<template>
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
