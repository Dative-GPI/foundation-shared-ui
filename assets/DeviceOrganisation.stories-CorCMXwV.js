import{ag as T,R as U,ah as b,ai as p,m as B,an as E,ao as r,r as h,ak as A,am as R,F as q,aw as H,B as W,s as L}from"./iframe-Bao-OUmR.js";import{f as K}from"./selection-71GwjYEu.js";import{F as C}from"./FSDeviceOrganisationTileUI-hS-fY1ye.js";import{F as w}from"./FSLoadTile-NX9loI6P.js";import{a as M}from"./useDeviceOrganisations-DkGD3qxA.js";import{_ as N}from"./FSRow-CuOoJEzT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-thuLA8Sb.js";import"./FSButton-3JpaznIr.js";import"./FSRouterLink-Dv5nvmjp.js";import"./FSText-CukNoJWl.js";import"./useColors-Cp5QIfjM.js";import"./useBreakpoints-DDDHtjoh.js";import"./useSlots-CUugBx_z.js";import"./FSSpan-CTB0u2bP.js";import"./FSIcon-DqizC1PF.js";import"./css-DKar_vS8.js";import"./VIcon-Cn-eaUuZ.js";import"./color-DI0vkQ8V.js";import"./size-C7C4LaU-.js";import"./FSCard-EzdnbMrk.js";import"./VProgressCircular-Chfbgu5C.js";import"./intersectionObserver-DGaMNDBi.js";import"./FSCol-SbtrZ6o0.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-CeGkeL2X.js";import"./VWindowItem-CNndoJAv.js";import"./group-DkLTWEKd.js";import"./lazy-Dk1T64JE.js";import"./transition-Fuy7__FD.js";import"./VBtn-CtVQTpLJ.js";import"./border-DA_O84aK.js";import"./density-CN0LT2zM.js";import"./elevation-Dkr9eXxt.js";import"./rounded-Cd5QwxpS.js";import"./variant-B5ExPrKg.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./anchor-BrmyqoI7.js";import"./position-Bgxxz9fE.js";import"./router-CvR4Pr1D.js";import"./index-Cpy24sHI.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./FSStatus-DQokhK0B.js";import"./FSChip-BGoJ0BT_.js";import"./useDateFormat-B5LFD7Tl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-BXYY0D4t.js";import"./FSMenu-u9MvufaD.js";import"./VMenu-DVhGAwnD.js";import"./VOverlay-EP7_lMHl.js";import"./easing-DY7PVvcf.js";import"./scopeId-Cretrb9o.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-jYHnbbcQ.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-CQYK8ADq.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-D4W_Xgef.js";import"./FSImage-C8sEyzg1.js";import"./FSImageUI-CCv2n8Zi.js";import"./FSLoader-OcbnccS_.js";import"./VImg-CQioRkJR.js";import"./index-BZl4WbYa.js";import"./useImages-BR5LQWTB.js";import"./composableFactory-BWXr1naz.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DIFmPXc9.js";import"./FSTile-Bs-S6vaV.js";import"./FSCheckbox-YC3wt3U4.js";import"./useRules-Bb6RMKS4.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./VLabel-zSl7MVbt.js";import"./VInput-Cw97jCaM.js";import"./index-DQ9etba8.js";import"./hubFactory-Dho6sNTx.js";import"./base-Bon0lED5.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:w},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Y(e,t,o,l,k,F){var i;return e.getting?(r(),p(w,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(i=e.entity.status)==null?void 0:i.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const D=b(P,[["render",Y]]),d=["1","2","3"],_=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function j(e,t,o,l,k,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),R(q,null,H(e.deviceOrganisationIds,(i,a)=>(r(),p(D,{key:i,deviceOrganisationId:i,modelValue:e.selected[a],"onUpdate:modelValue":$=>e.selected[a]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const z=b(_,[["render",j]]),G=`<template>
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
`;L();const{expect:c,fn:J}=__STORYBOOK_MODULE_TEST__,Dt={title:"Core/Components/Tiles/DeviceOrganisation",component:D,args:{deviceOrganisationId:"1"},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={},s={render:()=>W(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},m={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":J()},play:async({canvasElement:e,userEvent:t,args:o})=>{await t.click(await K(e)),await c(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await c(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},kt=["Default","Variations","SelectionEmitsOnce"];var u,g,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(v=(g=n.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var f,O,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
