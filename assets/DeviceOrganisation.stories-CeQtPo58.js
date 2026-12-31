import{ah as T,K as B,am as b,an as p,m as U,as as E,at as r,r as h,ap as A,ar as q,F as H,aB as R,B as W,s as L}from"./iframe-QyqT_2C4.js";import{f as K}from"./selection-B4yXLYS3.js";import{F as C}from"./FSDeviceOrganisationTileUI-CwfvCNFe.js";import{F as D}from"./FSLoadTile-D13WRj5A.js";import{c as M}from"./useDeviceOrganisations-UdVv1DBf.js";import{_ as N}from"./FSRow-xJ-qW8-Z.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-DGkVfSxC.js";import"./FSButton-YORmWKyJ.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSText-D3E8ajF9.js";import"./useColors-ZRmFGePm.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSSpan-xQAFXdYG.js";import"./FSIcon-DWFB6_mQ.js";import"./css-1aRicoCy.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./FSCard-DScNKM0y.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./FSCol-DMOCFiX8.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-CLawmpEh.js";import"./VWindowItem-DIMIn98H.js";import"./group-Cl8bIyWd.js";import"./lazy-C1D2Du4o.js";import"./transition-CjAUwc8X.js";import"./VBtn-BKA0HRFs.js";import"./border-CWBXqozT.js";import"./density-Dcin4X7K.js";import"./elevation-BoErLJ_a.js";import"./rounded-DV--YyXZ.js";import"./variant-DnV325QX.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./anchor-Dyu46PMu.js";import"./position-BaCKu1Px.js";import"./router-4a0_ZTME.js";import"./index-BTb9hcEt.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./FSStatus-BAKl1LgF.js";import"./FSChip-Hguy_e8O.js";import"./useDateFormat-D2ofqUhJ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-CCmqYmuG.js";import"./FSMenu-C42rPyRc.js";import"./VMenu-BMC8dCZK.js";import"./VOverlay-DccJRVLm.js";import"./easing-DY7PVvcf.js";import"./scopeId-y_gqY-u-.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D20JI_Hb.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-w7O9Q4WU.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-7h8uJh5O.js";import"./FSImage-h31fZ2ZV.js";import"./FSImageUI-DsRk8HYl.js";import"./FSLoader-DsjCr_XA.js";import"./VImg-fqzqBs6j.js";import"./index-7uazTp-I.js";import"./useImages-BuJqI5a_.js";import"./composableFactory-C8FDmN3y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BNfzEUgq.js";import"./FSTile-CGY74YKy.js";import"./FSCheckbox-C4Hglay9.js";import"./useRules-DQKIhHe6.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./VLabel-ByE3ndDs.js";import"./VInput-CcJGcy18.js";import"./index-BJpyORQ1.js";import"./hubFactory-FnETgLcf.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./base-Cy2IbiE0.js";import"./deviceOrganisationDetails-D8wIMXJc.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return B(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,t,o,l,k,F){var a;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,U({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(a=e.entity.status)==null?void 0:a.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const w=b(P,[["render",Y]]),d=["1","2","3"],_=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function j(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),q(H,null,R(e.deviceOrganisationIds,(a,i)=>(r(),p(w,{key:a,deviceOrganisationId:a,modelValue:e.selected[i],"onUpdate:modelValue":$=>e.selected[i]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=b(_,[["render",j]]),G=`<template>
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
