import{af as T,R as U,ak as b,al as p,m as B,aq as E,ar as r,r as h,an as q,ap as A,F as R,az as H,B as W,s as L}from"./iframe-N_eZX91G.js";import{f as z}from"./selection-BUvd1Or4.js";import{F as C}from"./FSDeviceOrganisationTileUI-C4a90a1V.js";import{F as D}from"./FSLoadTile-o6TAroR3.js";import{e as K}from"./useDeviceOrganisations-DOPCwanm.js";import{_ as M}from"./FSRow-Cr7N7pe6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-BVCfTq7H.js";import"./FSButton-Bwbj26pX.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSText-BdWKA7sD.js";import"./useColors-DCqw6_4O.js";import"./useBreakpoints-YVsobryZ.js";import"./useSlots-BQMmUBEX.js";import"./FSSpan-CxZdmX1U.js";import"./FSIcon-CWXYB0Ys.js";import"./css-B6jVcL5O.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./FSCard-Ci3-P-3B.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./FSCol-Bs5xjseE.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-4v-dzppY.js";import"./VWindowItem-DvmHe8qE.js";import"./group-DGuShm_D.js";import"./lazy-EebY3Qgy.js";import"./transition-CSCRBuTx.js";import"./VBtn-B0R88T3D.js";import"./border-UxPqMvk7.js";import"./density-CGzq8DKi.js";import"./elevation-Bc4__Yqa.js";import"./rounded-sbOa14q5.js";import"./variant-9VfTcORH.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./anchor-D411j8ez.js";import"./position-DiOTyEgo.js";import"./router-CNMQSaeg.js";import"./index-BxcPz0vl.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./FSStatus-yVYDUS9b.js";import"./FSChip-CqkSIZi1.js";import"./useDateFormat-BS7zDSFQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-C7aKXFiv.js";import"./FSMenu-C6z6gl4R.js";import"./vuetify-CTP8_15k.js";import"./VMenu-DH1VE8XG.js";import"./VOverlay-7lnC6GMd.js";import"./easing-DY7PVvcf.js";import"./scopeId-DwtMSXKN.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-QRyaR1iR.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-Ck2LWtP2.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-ByHA7SN3.js";import"./FSImage-C4bveyB1.js";import"./FSImageUI-DwTwK_h7.js";import"./FSLoader-Bi3O1pRM.js";import"./VImg-CaTLa4no.js";import"./index-B9wc0nUu.js";import"./useImages-Cn108Sk9.js";import"./composableFactory-BWuivuWL.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTkzEeDX.js";import"./FSTile-B_3B0vRV.js";import"./FSCheckbox-CiqnKaCk.js";import"./useRules-D7ZJnK71.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./VLabel-6P2145jJ.js";import"./VInput-D5Ac0r-T.js";import"./index-D7R-gjYM.js";import"./hubFactory-B3gjyjWI.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./base-CHNTGjx2.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const N=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=K();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function P(e,t,o,l,w,F){var a;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(a=e.entity.status)==null?void 0:a.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const k=b(N,[["render",P]]),d=["1","2","3"],Y=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function _(e,t,o,l,w,F){return r(),p(M,{gap:"10px"},{default:q(()=>[(r(!0),A(R,null,H(e.deviceOrganisationIds,(a,i)=>(r(),p(k,{key:a,deviceOrganisationId:a,modelValue:e.selected[i],"onUpdate:modelValue":$=>e.selected[i]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=b(Y,[["render",_]]),G=`<template>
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
`;L();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,wt={title:"Core/Components/Tiles/DeviceOrganisation",component:k,args:{deviceOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>W(j),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},m={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:t,args:o})=>{await t.click(await z(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ft=["Default","Variations","SelectionEmitsOnce"];var u,g,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var f,O,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(I=(S=m.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};export{n as Default,m as SelectionEmitsOnce,s as Variations,Ft as __namedExportsOrder,wt as default};
