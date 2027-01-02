import{ai as T,K as U,an as C,ao as p,m as B,at as E,au as r,r as h,aq as q,as as A,F as H,aC as R,B as W,s as L}from"./iframe-BNPwdpDM.js";import{f as K}from"./selection-CcwPm08I.js";import{F as b}from"./FSDeviceOrganisationTileUI-CjKpb96z.js";import{F as D}from"./FSLoadTile-BMnpL8MK.js";import{d as M}from"./useDeviceOrganisations-BDvQDszI.js";import{_ as N}from"./FSRow-C7DTK866.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-vG88NIVn.js";import"./FSButton-If7Tyrs8.js";import"./FSRouterLink-CAS2BZex.js";import"./FSText-DeWK1YgR.js";import"./useColors-E_Q6oA-h.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useBreakpoints-eb6EQl02.js";import"./FSSpan-BkweY3rZ.js";import"./FSIcon-jVq2Stqv.js";import"./css-Cp3D1Kes.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./FSCard-DPHiPHiA.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./FSCol-XFdQJ_Q2.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-BU9zw14x.js";import"./VWindowItem-C4ZIYQeR.js";import"./group-BzeQckm9.js";import"./lazy-VRuvpWwm.js";import"./transition-cS2hT4Jz.js";import"./VBtn-BzQ9_tZh.js";import"./border-DXv5noI3.js";import"./density-DodmD8N_.js";import"./elevation-BRAlpqDz.js";import"./rounded-BrsMGifT.js";import"./variant-C0YOlNu4.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./position-BQ34b7QR.js";import"./router-CT941tmh.js";import"./index-CW-9kUM4.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSStatus-Dlg1nNZq.js";import"./FSChip-BtcAUQMe.js";import"./useDateFormat-BXyvkYEW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-CK8HbQa5.js";import"./FSMenu-DSvChK88.js";import"./VMenu-DE7lflCJ.js";import"./VOverlay-CoPB58nf.js";import"./easing-DY7PVvcf.js";import"./scopeId-C6Tcm7w0.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C04SYrL5.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-ajuVUURX.js";import"./FSBadge-B6z2MoHl.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-pf6DmaZj.js";import"./FSImage-DW05nNj5.js";import"./FSImageUI-C08dBthv.js";import"./useEagerImages-B3jaR1SU.js";import"./FSLoader-96bOnEed.js";import"./VImg-Bfop3LBs.js";import"./index-Bj9wjnnV.js";import"./useImages-BNLy8nZA.js";import"./composableFactory-C01m8vwd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DuBWOfJp.js";import"./FSTile-DJ8BdkwN.js";import"./FSCheckbox-CnCGcvLm.js";import"./useRules-BaEZxeq_.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./VLabel-BN-VgCSR.js";import"./VInput-VadDcZ20.js";import"./index-u4cVXQkS.js";import"./hubFactory-OjvChoNJ.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./base-OzpwsVx8.js";import"./deviceOrganisationDetails-D8wIMXJc.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:b,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,t,o,l,k,F){var a;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(r(),p(b,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(a=e.entity.status)==null?void 0:a.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const w=C(P,[["render",Y]]),d=["1","2","3"],_=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function j(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:q(()=>[(r(!0),A(H,null,R(e.deviceOrganisationIds,(a,i)=>(r(),p(w,{key:a,deviceOrganisationId:a,modelValue:e.selected[i],"onUpdate:modelValue":$=>e.selected[i]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=C(_,[["render",j]]),G=`<template>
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
`;L();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Bt={title:"Core/Components/Tiles/DeviceOrganisation",component:w,args:{deviceOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>W(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},m={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:t,args:o})=>{await t.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Et=["Default","Variations","SelectionEmitsOnce"];var u,g,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var f,O,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(I=(S=m.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};export{n as Default,m as SelectionEmitsOnce,s as Variations,Et as __namedExportsOrder,Bt as default};
