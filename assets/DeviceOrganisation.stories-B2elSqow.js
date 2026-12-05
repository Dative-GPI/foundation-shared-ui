import{aa as T,Q as U,af as b,ag as p,m as B,al as E,am as r,r as h,ai as A,ak as q,F as H,au as R,A as W,a7 as L}from"./iframe-B8YepOro.js";import{f as K}from"./selection-KIaTr5B7.js";import{F as C}from"./FSDeviceOrganisationTileUI-BRusDbMo.js";import{F as D}from"./FSLoadTile-DIbXqAAt.js";import{a as M}from"./useDeviceOrganisations-DbVrBVex.js";import{_ as N}from"./FSRow-CiLrY2wG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-Db6kcMIH.js";import"./FSButton-n08zyHoS.js";import"./FSRouterLink-DGi3i_jk.js";import"./FSText-Cn0lP3yO.js";import"./useColors-B6TlYfGH.js";import"./useBreakpoints-XKpBvjrG.js";import"./useSlots-CRV3_pPB.js";import"./FSSpan-CziVWfZl.js";import"./FSIcon-DKZEoRu2.js";import"./css-BnW3eQ5r.js";import"./VIcon-D-RiFyjn.js";import"./color-CUj4VDfd.js";import"./size-CamllrmH.js";import"./FSCard-CLFG7mfo.js";import"./VProgressCircular-DlpKDaJe.js";import"./intersectionObserver-A8LIiICj.js";import"./FSCol-BvyOe-yP.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-DM5_EYzQ.js";import"./VWindowItem-c5c-n07c.js";import"./group-CxM5OJRx.js";import"./lazy-mnF_dDUX.js";import"./transition-ConSulZV.js";import"./VBtn-D4-zC13p.js";import"./border-EFjuCKA6.js";import"./density--4t82qc_.js";import"./elevation-BvmG6Eal.js";import"./rounded-CmagqhO7.js";import"./variant-B2xcEujI.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./anchor-Cbs8B6hd.js";import"./position-CmwinQ3l.js";import"./router-DSFsmOgy.js";import"./index-DMotR1rk.js";import"./VDefaultsProvider-DLTru_BU.js";import"./FSStatus-CPb9q78n.js";import"./FSChip-B7eQfLt6.js";import"./useDateFormat-Bi66CRu_.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-CdKRXo9v.js";import"./FSMenu-CXxqqUmM.js";import"./VMenu-CGScAQoy.js";import"./VOverlay-BBqEdeCf.js";import"./easing-DY7PVvcf.js";import"./scopeId-DgEbyaWM.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BTiTQNJF.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-DHTh062p.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-N4fsPtc5.js";import"./FSImage-D4GxVPZV.js";import"./FSImageUI-DyWYtM1m.js";import"./FSLoader-XUGGupGj.js";import"./VImg-BaDURwT1.js";import"./index-8DiCeQLw.js";import"./useImages-D6l6JiJW.js";import"./composableFactory-CXBO47zd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BxE0vmaX.js";import"./FSTile-DGNr_2M8.js";import"./FSCheckbox-BcPMfl2P.js";import"./useRules-BufYHsl4.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./index-D66PGx9_.js";import"./hubFactory-Ccn2y2Ch.js";import"./base-BE1D56ih.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Q(e,t,o,l,w,F){var i;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(i=e.entity.status)==null?void 0:i.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const k=b(P,[["render",Q]]),d=["1","2","3"],Y=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function _(e,t,o,l,w,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),q(H,null,R(e.deviceOrganisationIds,(i,a)=>(r(),p(k,{key:i,deviceOrganisationId:i,modelValue:e.selected[a],"onUpdate:modelValue":$=>e.selected[a]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=b(Y,[["render",_]]),z=`<template>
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
