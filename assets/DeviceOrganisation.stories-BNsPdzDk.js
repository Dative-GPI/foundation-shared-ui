import{ag as T,Q as U,ah as b,ai as p,m as B,an as E,ao as r,r as h,ak as A,am as q,F as H,aw as R,A as W,a9 as L}from"./iframe-CTGJ999y.js";import{f as K}from"./selection-rCebwsT6.js";import{F as C}from"./FSDeviceOrganisationTileUI-DgHVpPcZ.js";import{F as w}from"./FSLoadTile-CYcNmH1U.js";import{a as M}from"./useDeviceOrganisations-C6Wsxq3A.js";import{_ as N}from"./FSRow-CLxBRoty.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-DJbMQW58.js";import"./FSButton-D-Lpw9Qj.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSText-DyHD-Cuu.js";import"./useColors-DMbWQhWE.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./FSSpan-DjgYHPTN.js";import"./FSIcon-DBs46x4g.js";import"./css-IlWIxs4w.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./FSCard-hSklYW75.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./FSCol-CyzNIZtc.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-CG5f3rnV.js";import"./VWindowItem-BA3Neu5I.js";import"./group-Dw12Lgju.js";import"./lazy-DBWlOFNv.js";import"./transition-tS_9Udhu.js";import"./VBtn-BfXk30cC.js";import"./border-CrIG6yb7.js";import"./density-DuAIjBIs.js";import"./elevation-CHOzWQ59.js";import"./rounded-D3Z7T7lV.js";import"./variant-DVY32myd.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./anchor-DfzNPNkh.js";import"./position-Bb-wFA7S.js";import"./router-DeCoamTe.js";import"./index-B-ZQox0K.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./FSStatus-BScfjGIW.js";import"./FSChip-CLzilrP2.js";import"./useDateFormat-BI5kR4Zi.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-Dzukon6w.js";import"./FSMenu-Dbc06Mzt.js";import"./VMenu-DNPCrgL-.js";import"./VOverlay-CfVoqppg.js";import"./easing-DY7PVvcf.js";import"./scopeId-DpCZgRWV.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DKwObtlr.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-syNou0R1.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-BTo-OxiR.js";import"./FSImage-DyhxPlNJ.js";import"./FSImageUI-BpqK-xlQ.js";import"./FSLoader-ByKUGuPb.js";import"./VImg-BhO_DhkL.js";import"./index-C1DMMsgz.js";import"./useImages-EUeAn5Qw.js";import"./composableFactory-BKJ4MQ5N.js";import"./base-CmdGny12.js";import"./useAppAuthToken-SNj9OxyH.js";import"./FSTile-DfI_ct_d.js";import"./FSCheckbox-C_wQJrZ5.js";import"./useRules-CErDn-1w.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./index-BI76OI2z.js";import"./hubFactory-Dx8IwtNj.js";import"./base-zvXfQ6fG.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:w},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Q(e,t,o,l,k,F){var i;return e.getting?(r(),p(w,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(i=e.entity.status)==null?void 0:i.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const D=b(P,[["render",Q]]),d=["1","2","3"],Y=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function _(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),q(H,null,R(e.deviceOrganisationIds,(i,a)=>(r(),p(D,{key:i,deviceOrganisationId:i,modelValue:e.selected[a],"onUpdate:modelValue":$=>e.selected[a]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=b(Y,[["render",_]]),z=`<template>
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
`;L();const{expect:c,fn:G}=__STORYBOOK_MODULE_TEST__,Dt={title:"Core/Components/Tiles/DeviceOrganisation",component:D,args:{deviceOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>W(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},m={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":G()},play:async({canvasElement:e,userEvent:t,args:o})=>{await t.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},kt=["Default","Variations","SelectionEmitsOnce"];var u,g,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var f,O,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
