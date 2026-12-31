import{ah as T,K as B,am as b,an as p,m as U,as as E,at as r,r as h,ap as A,ar as q,F as H,aB as R,B as W,s as L}from"./iframe-CBSP965r.js";import{f as K}from"./selection-CzKaMo5D.js";import{F as C}from"./FSDeviceOrganisationTileUI-2l-K02vK.js";import{F as D}from"./FSLoadTile-c9iSBQ4c.js";import{c as M}from"./useDeviceOrganisations-CH5uI294.js";import{_ as N}from"./FSRow-BKKDkAVt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-Be4aKVd4.js";import"./FSButton-CYG9BlzJ.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSText-al-eTlJz.js";import"./useColors-B9Ga33B2.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSSpan-YX63x6Ec.js";import"./FSIcon-BX4CHYfq.js";import"./css-CZjRhrIJ.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./FSCard-Du7tz7Zp.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";import"./FSCol-C6hAAl5_.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-B5CuLGLB.js";import"./VWindowItem-MyQyoZA0.js";import"./group-CgvxjNTS.js";import"./lazy-BJeLx-0v.js";import"./transition-DHheypKH.js";import"./VBtn-B1elGo8u.js";import"./border-Dy1r9YLN.js";import"./density-2fyjpbgA.js";import"./elevation-DcLv3nwd.js";import"./rounded-CvjzUscB.js";import"./variant-DDZTu_MN.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./anchor-CcvQLfZ_.js";import"./position-DsqrBImv.js";import"./router-Bz2Ev0be.js";import"./index-ALzfwDaQ.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./FSStatus-B5_5sfEk.js";import"./FSChip-XRjlLoB2.js";import"./useDateFormat-BlSuDAB4.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-8npGa3Bn.js";import"./FSMenu-DHanUbd1.js";import"./VMenu-bmi8pWVg.js";import"./VOverlay-HjrGNQ60.js";import"./easing-DY7PVvcf.js";import"./scopeId-DtteNiQB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-zJH15o0d.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-qQP8_fh2.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-PeXeu37P.js";import"./FSImage-CA_8TNmy.js";import"./FSImageUI-DVr4Pfkc.js";import"./FSLoader-DZ4iOeM7.js";import"./VImg-CfkcXqpR.js";import"./index-CtBmc7AS.js";import"./useImages-CCOz6VrS.js";import"./composableFactory-CZKaiH44.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C6obliMm.js";import"./FSTile-C_RqDG4y.js";import"./FSCheckbox-Bzy5CU0a.js";import"./useRules-DHEvbS3S.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./VLabel-BOd7wQti.js";import"./VInput-BVzWMLQy.js";import"./index-DMtYqd5e.js";import"./hubFactory-DDwmDb92.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./base-DmUoVSbk.js";import"./deviceOrganisationDetails-D8wIMXJc.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return B(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,t,o,l,k,F){var a;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,U({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(a=e.entity.status)==null?void 0:a.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const w=b(P,[["render",Y]]),d=["1","2","3"],_=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function j(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),q(H,null,R(e.deviceOrganisationIds,(a,i)=>(r(),p(w,{key:a,deviceOrganisationId:a,modelValue:e.selected[i],"onUpdate:modelValue":$=>e.selected[i]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=b(_,[["render",j]]),G=`<template>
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
