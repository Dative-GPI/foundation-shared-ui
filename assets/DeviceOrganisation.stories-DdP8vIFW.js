import{ah as T,K as B,am as b,an as p,m as U,as as E,at as r,r as h,ap as A,ar as q,F as H,aB as R,B as W,s as L}from"./iframe-DMYeYGUI.js";import{f as K}from"./selection-BfO6hQyJ.js";import{F as C}from"./FSDeviceOrganisationTileUI-DT0Abm0B.js";import{F as D}from"./FSLoadTile-BraZfDqf.js";import{c as M}from"./useDeviceOrganisations-CpX2mNWb.js";import{_ as N}from"./FSRow-C_o03QhH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-x8ooMiCU.js";import"./FSButton-ByS4w4re.js";import"./FSRouterLink-BAtKjC-j.js";import"./FSText-DtkbyUf5.js";import"./useColors-DPZe6YlA.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSSpan-x0yq0j6-.js";import"./FSIcon-BOJAtHr8.js";import"./css-BLbJ5VdS.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./FSCard-BT4pBvj7.js";import"./VProgressCircular-tUgnyFMv.js";import"./intersectionObserver-CPraYNp9.js";import"./FSCol-BAoOJJGY.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-DXP3MSsF.js";import"./VWindowItem-BoXhWdGt.js";import"./group-wHAUaqiu.js";import"./lazy-BMi9WkTF.js";import"./transition-DgG61vSp.js";import"./VBtn-CrDp_ciy.js";import"./border-BD0_9vYZ.js";import"./density-bXHmPrqM.js";import"./elevation-yPmQR0yC.js";import"./rounded-BH-_3Qwa.js";import"./variant-B6DrS7vZ.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./anchor-BY-X7c2p.js";import"./position-DfA27yTV.js";import"./router-DbTamx6a.js";import"./index-BSYlTBKE.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./FSStatus-UQQDDFQ1.js";import"./FSChip-ppL4h7T0.js";import"./useDateFormat-Co9FU49c.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-_d9W3ZxJ.js";import"./FSMenu-CkDQzseP.js";import"./VMenu-DfmMXha7.js";import"./VOverlay-BU23YekE.js";import"./easing-DY7PVvcf.js";import"./scopeId-DKvIwVra.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BwFOtVkb.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-BpNsoBKb.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-BhDXGxi3.js";import"./FSImage-BCu6y7t7.js";import"./FSImageUI-D3VA2eFa.js";import"./FSLoader-CQtu96Rq.js";import"./VImg-DJXOUpAT.js";import"./index-ChzSqQ1s.js";import"./useImages-B2OhKy2p.js";import"./composableFactory-B00h1xWb.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7DyZnWb.js";import"./FSTile-dp1rWbbs.js";import"./FSCheckbox-YALrUOol.js";import"./useRules-C1gKk26w.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./VLabel-A79vZljK.js";import"./VInput-DZksS4DW.js";import"./index-CpWU_abl.js";import"./hubFactory-tPh9rIFI.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./base-BOZbPj4p.js";import"./deviceOrganisationDetails-D8wIMXJc.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return B(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,t,o,l,k,F){var a;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,U({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(a=e.entity.status)==null?void 0:a.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const w=b(P,[["render",Y]]),d=["1","2","3"],_=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function j(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),q(H,null,R(e.deviceOrganisationIds,(a,i)=>(r(),p(w,{key:a,deviceOrganisationId:a,modelValue:e.selected[i],"onUpdate:modelValue":$=>e.selected[i]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=b(_,[["render",j]]),G=`<template>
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
`;L();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Ft={title:"Core/Components/Tiles/DeviceOrganisation",component:w,args:{deviceOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>W(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},m={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:t,args:o})=>{await t.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},$t=["Default","Variations","SelectionEmitsOnce"];var u,g,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var f,O,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(I=(S=m.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};export{n as Default,m as SelectionEmitsOnce,s as Variations,$t as __namedExportsOrder,Ft as default};
