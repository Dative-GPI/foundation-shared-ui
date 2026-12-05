import{aa as T,Q as U,af as b,ag as p,m as B,al as E,am as r,r as h,ai as A,ak as q,F as H,au as R,A as W,a7 as L}from"./iframe-BEjr9Jrn.js";import{f as K}from"./selection-BDtzYag4.js";import{F as C}from"./FSDeviceOrganisationTileUI-Dh8tg9bm.js";import{F as D}from"./FSLoadTile-BKPe4KS7.js";import{a as M}from"./useDeviceOrganisations-D8-s_8R6.js";import{_ as N}from"./FSRow-CidnvX9G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-BlQQn8DV.js";import"./FSButton-Et_c61wd.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSText-Dbmnhgod.js";import"./useColors-DF2cp--9.js";import"./useBreakpoints-B1Speyhg.js";import"./useSlots-CjlgMs9k.js";import"./FSSpan-bth_NFrE.js";import"./FSIcon-CsSYTmlT.js";import"./css-9XU4WNqn.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./FSCard-BqR5Ikmn.js";import"./VProgressCircular-CjyVkpo2.js";import"./intersectionObserver-ChXYUXMg.js";import"./FSCol-MXFGcN6y.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-DvKnee-D.js";import"./VWindowItem-BloqYpCT.js";import"./group-byemQkqw.js";import"./lazy-BJ59rguB.js";import"./transition-D5tC_p1s.js";import"./VBtn-B4aY8RWN.js";import"./border-C7iYXTwq.js";import"./density-B6Tx7dh6.js";import"./elevation-EwNqkIlJ.js";import"./rounded-kbkWuFJ2.js";import"./variant-ttMihVZ3.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./anchor-C-uNoFhf.js";import"./position-iviV8G1n.js";import"./router-PYtsBSFe.js";import"./index-CUDh5PNa.js";import"./VDefaultsProvider-CrejH4xE.js";import"./FSStatus-BXjL6EHk.js";import"./FSChip-BywMUstA.js";import"./useDateFormat-D6-mRkx2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-BnWwaaaf.js";import"./FSMenu-De6i55_Z.js";import"./VMenu-DZTQPc5k.js";import"./VOverlay-Bt2V94JK.js";import"./easing-DY7PVvcf.js";import"./scopeId-J_GceeaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DXSdA-11.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-CHCUNOtr.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-_JD-fSq4.js";import"./FSImage-BwBpNEE0.js";import"./FSImageUI-CDE9tAFa.js";import"./FSLoader-DWQaxJ45.js";import"./VImg-5iBLpJQd.js";import"./index-IKzGsZbb.js";import"./useImages-DbH4yEpM.js";import"./composableFactory-C0v9t0oI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ut9LZDA3.js";import"./FSTile-CVgqEW_4.js";import"./FSCheckbox-1S03vbaH.js";import"./useRules-ChP5bpfu.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./VLabel-zgAdmLbW.js";import"./VInput-CUHRP9Kg.js";import"./index-DjJH9mRB.js";import"./hubFactory-CPNcKTqt.js";import"./base-BSGOteAu.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Q(e,t,o,l,w,F){var i;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(i=e.entity.status)==null?void 0:i.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const k=b(P,[["render",Q]]),d=["1","2","3"],Y=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function _(e,t,o,l,w,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),q(H,null,R(e.deviceOrganisationIds,(i,a)=>(r(),p(k,{key:i,deviceOrganisationId:i,modelValue:e.selected[a],"onUpdate:modelValue":$=>e.selected[a]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=b(Y,[["render",_]]),z=`<template>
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
