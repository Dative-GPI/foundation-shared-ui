import{aa as V,Q as w,ag as I,ah as l,m as b,am as k,an as p,ao as m,a7 as C}from"./iframe-BaLUPea1.js";import{f as F}from"./selection-ev4clXKE.js";import{F as U}from"./FSDeviceOrganisationTileUI-m3j8NAHc.js";import{F as D}from"./FSLoadTile-Cr55RRzR.js";import{a as B}from"./useDeviceOrganisations-Dil39Ejp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-DdWfKRlB.js";import"./FSButton-4CHE5SBg.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./useColors-DQuKylj3.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useSlots-PshumQhB.js";import"./FSSpan-BXGPCEyL.js";import"./FSIcon-DaXlGfLM.js";import"./css-C8MPQhzd.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./FSCard-DghSOp7A.js";import"./FSRow-DEtD5hfe.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./FSCol-dFQJg_tX.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-DS8l8V0L.js";import"./VWindowItem-B1S0xxtA.js";import"./group-DY1Hs-_W.js";import"./lazy-B9IDCka2.js";import"./transition-BGx4dyRK.js";import"./VBtn-BlajxceP.js";import"./border-C5_7ChDw.js";import"./density-BO_3Fu6Z.js";import"./elevation-C_ATaTfY.js";import"./rounded-BmqS52hG.js";import"./variant-DrXXqKVK.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./anchor-B2pFNVeY.js";import"./position-ucbMbeRD.js";import"./router-CpU6c2kN.js";import"./index-DQw4OJGR.js";import"./VDefaultsProvider-hogOzKZg.js";import"./FSStatus-BxZZKTKh.js";import"./FSChip-BaYTMp9u.js";import"./useDateFormat-flvU9vn1.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-Cb7VzZ3T.js";import"./FSMenu-DR4Wg9gt.js";import"./VMenu-sZm-xXtX.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./scopeId-BOjS5wsO.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-DQr3SCUA.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-DDf5ztIz.js";import"./FSImage-BsYeGg4-.js";import"./FSImageUI-ve9H5vtU.js";import"./FSLoader-BCE0Ug7E.js";import"./VImg-CDlrZXeL.js";import"./index-5jHbMU5G.js";import"./useImages-BAwD4oDa.js";import"./composableFactory-BGKFFg4n.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaYE9mXo.js";import"./FSTile-s91BNRLz.js";import"./FSCheckbox-xRO4DLnd.js";import"./useRules-CcH8zU3k.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./index-Bvdor4wQ.js";import"./hubFactory-Dz4eTNsq.js";import"./base-D7_ACz97.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const E=V({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:U,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=B();return w(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:i,entity:n}}});function $(e,t,i,n,x,A){var s;const T=p("FSLoadTile"),S=p("FSDeviceOrganisationTileUI");return e.getting?(m(),l(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(m(),l(S,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):k("",!0)}const O=I(E,[["render",$]]);C();const{expect:d,fn:h}=__STORYBOOK_MODULE_TEST__,ct={title:"Core/Components/Tiles/DeviceOrganisation",component:O,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:O},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDeviceOrganisationTile
        v-for="(deviceOrganisationId, index) in args.values"
        :key="index"
        :deviceOrganisationId="deviceOrganisationId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},a={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":h()},play:async({canvasElement:e,userEvent:t,args:i})=>{await t.click(await F(e)),await d(i["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(i["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},ut=["Variations","SelectionEmitsOnce"];var c,u,v;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      values: [
          "1",
          "2",
          "3"
      ],
      selected: [
        false,
        false,
        false
      ]
    }
  },
  render: (args) => ({
    components: { FSDeviceOrganisationTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDeviceOrganisationTile
        v-for="(deviceOrganisationId, index) in args.values"
        :key="index"
        :deviceOrganisationId="deviceOrganisationId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(v=(u=o.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var g,f,y;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{a as SelectionEmitsOnce,o as Variations,ut as __namedExportsOrder,ct as default};
