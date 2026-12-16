import{af as T,R as U,ak as b,al as p,m as B,aq as E,ar as r,r as h,an as q,ap as A,F as R,az as H,B as W,s as L}from"./iframe-DroBzPkr.js";import{f as z}from"./selection-C_s0PJqV.js";import{F as C}from"./FSDeviceOrganisationTileUI-CV8f0Pxi.js";import{F as D}from"./FSLoadTile-qapVDddR.js";import{e as K}from"./useDeviceOrganisations-BzUFKsVw.js";import{_ as M}from"./FSRow-BGc1z4Ma.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-BRYu0v4T.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSText-vgHZ-RwU.js";import"./useColors-C-alLrGn.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./FSSpan-Cw5dnHah.js";import"./FSIcon-BgZN47n8.js";import"./css-CJa-9T-X.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./FSCol-Dz7iMIFH.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-KPirg2cv.js";import"./VWindowItem-CDq8d17w.js";import"./group-BQOGo2Sd.js";import"./lazy-D99iZadC.js";import"./transition-D8RmgN6H.js";import"./VBtn-Btl1U1AR.js";import"./border-DCdEYbwJ.js";import"./density-BKysrYra.js";import"./elevation-137tbTUW.js";import"./rounded-OxW_wOKs.js";import"./variant-CUfRobz_.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./anchor-DH_rRwF3.js";import"./position-C8ZZ-NH1.js";import"./router-RYvRcL8K.js";import"./index-Dx5SifRc.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./FSStatus-Nn0soEuE.js";import"./FSChip-D1GyrS-B.js";import"./useDateFormat-Czydfr7V.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-i5gABhlH.js";import"./FSMenu-aWXTzou3.js";import"./vuetify-CTP8_15k.js";import"./VMenu-D7iBYDRT.js";import"./VOverlay-BZF6cYsY.js";import"./easing-DY7PVvcf.js";import"./scopeId-CaFK2p0s.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D--AuTLU.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-DEunTOj-.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-CdC3nMxj.js";import"./FSImage-BZ-QDXer.js";import"./FSImageUI-PrTaIGdM.js";import"./FSLoader-DTQnvU58.js";import"./VImg-CHM_4w1w.js";import"./index-D_n6BQb4.js";import"./useImages-C50KCFfS.js";import"./composableFactory-DJsn40CW.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BXWxVTjz.js";import"./FSTile-Cfe71WLh.js";import"./FSCheckbox-CM3LNM8q.js";import"./useRules-CIlIEWKU.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./VLabel-D81aA4U9.js";import"./VInput-B2Dw3prb.js";import"./index-DAqgCEPG.js";import"./hubFactory-D63Qx_ud.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./base-DhF1c7fH.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const N=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=K();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function P(e,t,o,l,w,F){var a;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(a=e.entity.status)==null?void 0:a.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const k=b(N,[["render",P]]),d=["1","2","3"],Y=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function _(e,t,o,l,w,F){return r(),p(M,{gap:"10px"},{default:q(()=>[(r(!0),A(R,null,H(e.deviceOrganisationIds,(a,i)=>(r(),p(k,{key:a,deviceOrganisationId:a,modelValue:e.selected[i],"onUpdate:modelValue":$=>e.selected[i]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=b(Y,[["render",_]]),G=`<template>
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
