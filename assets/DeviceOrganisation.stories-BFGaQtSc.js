import{af as T,R as U,ak as b,al as p,m as B,aq as E,ar as r,r as h,an as q,ap as A,F as R,az as H,B as W,s as L}from"./iframe-B2tmmtrZ.js";import{f as z}from"./selection-C99ALUND.js";import{F as C}from"./FSDeviceOrganisationTileUI-BnR79i6g.js";import{F as D}from"./FSLoadTile-CchUU5JJ.js";import{e as K}from"./useDeviceOrganisations-Bwqk6myn.js";import{_ as M}from"./FSRow-D6vQm9fv.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-CjM1Szwy.js";import"./FSButton-D42lPUoY.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSText-CKBDuNBO.js";import"./useColors-CjOonG2V.js";import"./useSlots-DjUAJY28.js";import"./useBreakpoints-BgKkZEs2.js";import"./FSSpan-TFmrMckI.js";import"./FSIcon-NesiT0Qb.js";import"./css-CxUcJr3i.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./FSCard-DYwToATe.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./FSCol-BZAyVGY5.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-CWfCHhor.js";import"./VWindowItem-hd3Zuol1.js";import"./group-B7j21ldN.js";import"./lazy-D97vqFh2.js";import"./transition-DaW3Ir8g.js";import"./VBtn-DvtzVRRj.js";import"./border-PimBN43Z.js";import"./density-B3qsT9f1.js";import"./elevation-DWJKMoZ7.js";import"./rounded-B7yX6N47.js";import"./variant-CO6FEdyG.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./anchor-Bog-mXrk.js";import"./position-BagPsdaV.js";import"./router-C8Wtp_U4.js";import"./index-D_wKekIb.js";import"./VDefaultsProvider-BhzperQm.js";import"./FSStatus-DPghew5M.js";import"./FSChip-HnLA-NAP.js";import"./useDateFormat-W9rAV4fv.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-CkVIJ4yh.js";import"./FSMenu-BXwq5aTE.js";import"./vuetify-CTP8_15k.js";import"./VMenu-CpaOwXbK.js";import"./VOverlay-DYOTNFiG.js";import"./easing-DY7PVvcf.js";import"./scopeId-DYV3gx-_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKqoqeWT.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-C2PbmqQl.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-N1Ycm3Ts.js";import"./FSImage-C5W0vTT8.js";import"./FSImageUI-DiODbibW.js";import"./FSLoader-BXQ5aJwA.js";import"./VImg-Dvfij_oL.js";import"./index-C2k4QwqR.js";import"./useImages-BqPF1--l.js";import"./composableFactory-63nSY6qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaMCK_pC.js";import"./FSTile-BNHT3MDw.js";import"./FSCheckbox-x2EOW7iB.js";import"./useRules-0auqTLxy.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./VLabel-Bp3pqAvw.js";import"./VInput-BF5cV1lj.js";import"./index-D3lThSxs.js";import"./hubFactory-C14xqEWv.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./base-DQF4Nuhs.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const N=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:[Function,null],required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=K();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function P(e,t,o,l,w,F){var a;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(a=e.entity.status)==null?void 0:a.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const k=b(N,[["render",P]]),d=["1","2","3"],Y=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function _(e,t,o,l,w,F){return r(),p(M,{gap:"10px"},{default:q(()=>[(r(!0),A(R,null,H(e.deviceOrganisationIds,(a,i)=>(r(),p(k,{key:a,deviceOrganisationId:a,modelValue:e.selected[i],"onUpdate:modelValue":$=>e.selected[i]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=b(Y,[["render",_]]),G=`<template>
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
