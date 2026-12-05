import{aa as T,Q as U,af as b,ag as p,m as B,al as E,am as r,r as h,ai as A,ak as q,F as H,au as R,A as W,a7 as L}from"./iframe-DRYd8-rE.js";import{f as K}from"./selection-CSIn6c-n.js";import{F as C}from"./FSDeviceOrganisationTileUI-COrsRoCM.js";import{F as D}from"./FSLoadTile-CHm08gMF.js";import{a as M}from"./useDeviceOrganisations-Dlti16px.js";import{_ as N}from"./FSRow-C30c82we.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel--ozpfeOw.js";import"./FSButton-DI7BRigq.js";import"./FSRouterLink-uYsjdOmH.js";import"./FSText-2XczAiWf.js";import"./useColors-DLwV41R9.js";import"./useBreakpoints-BMjyCyED.js";import"./useSlots-C-JOfHb7.js";import"./FSSpan-Dih4vwh9.js";import"./FSIcon-CKa2dZht.js";import"./css-DLqjJy08.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./FSCard-schC8JFg.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./FSCol-DyMOPWAa.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-GKOv7G3b.js";import"./VWindowItem-B2B4SqhT.js";import"./group-ChuQJhr4.js";import"./lazy-KHo24J4Z.js";import"./transition-BDc_bc7I.js";import"./VBtn-DTJXET0X.js";import"./border-C3aagDxB.js";import"./density--IXOrkWl.js";import"./elevation-qSDz8bRc.js";import"./rounded-D4gONot-.js";import"./variant-ytOc7xQC.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./anchor-DcLjiaPz.js";import"./position-Dzay84tJ.js";import"./router-B2aUiXPD.js";import"./index-DqUDtr7i.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./FSStatus-CD7B-VaA.js";import"./FSChip-BHkg_JYW.js";import"./useDateFormat-UgmVtRyB.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-TSgFx-IF.js";import"./FSMenu-D-7Awe-l.js";import"./VMenu-DX0_TvOK.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./scopeId-DCjQ1-6a.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-Dix857fq.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-Dru8lwOF.js";import"./FSImage-ah8YN91y.js";import"./FSImageUI-LAbG3T9w.js";import"./FSLoader-X4jPupJm.js";import"./VImg-CEcwWO9q.js";import"./index-DVw7Hg4U.js";import"./useImages-C9JJjZF8.js";import"./composableFactory-CVGfH07_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-362INcrS.js";import"./FSTile-Oti3WcC9.js";import"./FSCheckbox-6VPDEYJ1.js";import"./useRules-DrjSgQ7q.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./index-ClOxyLka.js";import"./hubFactory-D73kF5Km.js";import"./base-QPpNnuis.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const P=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:C,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:o,entity:l}=M();return U(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:l}}});function Q(e,t,o,l,w,F){var i;return e.getting?(r(),p(D,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(r(),p(C,B({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(i=e.entity.status)==null?void 0:i.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):E("",!0)}const k=b(P,[["render",Q]]),d=["1","2","3"],Y=T({name:"DeviceOrganisationVariations",setup(){const e=h(d.map(()=>!1));return{deviceOrganisationIds:d,selected:e}}});function _(e,t,o,l,w,F){return r(),p(N,{gap:"10px"},{default:A(()=>[(r(!0),q(H,null,R(e.deviceOrganisationIds,(i,a)=>(r(),p(k,{key:i,deviceOrganisationId:i,modelValue:e.selected[a],"onUpdate:modelValue":$=>e.selected[a]=$},null,8,["deviceOrganisationId","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const j=b(Y,[["render",_]]),z=`<template>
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
