import{af as V,Q as w,ag as I,ah as l,m as b,am as k,an as p,ao as m,a7 as C}from"./iframe-BA4YvDXV.js";import{f as F}from"./selection-B5SmPOXJ.js";import{F as U}from"./FSDeviceOrganisationTileUI-CAl_6tur.js";import{F as D}from"./FSLoadTile-DA8twASC.js";import{a as B}from"./useDeviceOrganisations-DSexppyN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-YRuPtqlY.js";import"./FSButton-Dr79wryi.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./useColors-Qw2_e5NM.js";import"./useBreakpoints-uE1swXB9.js";import"./useSlots-DGj2SLml.js";import"./FSSpan-C8ID-C0D.js";import"./FSIcon-BAj-WuY7.js";import"./css-Dv8y04Ht.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./FSCol-BkhUY45U.js";import"./FSWindow-BM-_MNV1.js";import"./VWindowItem-bLaSydD_.js";import"./group-BmeYL8ST.js";import"./lazy-CAKVSqNo.js";import"./transition-9__N8JpF.js";import"./VBtn-BdIopoZY.js";import"./border-CO7FqMSb.js";import"./density-DK8SSnBf.js";import"./elevation-BazApoNK.js";import"./rounded-D1GhDbXm.js";import"./variant-DI8eInup.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./anchor-CMOPXtNZ.js";import"./position--Qi8EWXm.js";import"./router-LPP0-oQ6.js";import"./index-BDQp_OpT.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./FSStatus-C59-nLqB.js";import"./FSChip-BZUNPY4e.js";import"./useDateFormat-CijxMPA1.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-DiI2_LcP.js";import"./FSMenu-DKiqLMJT.js";import"./VMenu-aX5G9uH9.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./scopeId-Dc9qcj6a.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-CJh7B16r.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-D_06xIXj.js";import"./FSImage-CvnxvP9S.js";import"./FSImageUI-DCLfBXnO.js";import"./FSLoader-CXsyNz-A.js";import"./VImg-BcS9Qjd9.js";import"./index-Cef_DBAF.js";import"./useImages-CFcpUKja.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnZISbPR.js";import"./FSTile-D8xU-9xf.js";import"./FSCheckbox-CUbUlTBh.js";import"./useRules-KhHjjM_C.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./index-TAvX5UWw.js";import"./hubFactory-CbBrW632.js";import"./base-3kTyIQyU.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const E=V({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:U,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=B();return w(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:i,entity:n}}});function $(e,t,i,n,x,A){var s;const T=p("FSLoadTile"),S=p("FSDeviceOrganisationTileUI");return e.getting?(m(),l(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(m(),l(S,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):k("",!0)}const O=I(E,[["render",$]]);C();const{expect:d,fn:h}=__STORYBOOK_MODULE_TEST__,dt={title:"Core/Components/Tiles/DeviceOrganisation",component:O,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:O},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDeviceOrganisationTile
        v-for="(deviceOrganisationId, index) in args.values"
        :key="index"
        :deviceOrganisationId="deviceOrganisationId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},a={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":h()},play:async({canvasElement:e,userEvent:t,args:i})=>{await t.click(await F(e)),await d(i["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(i["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},ct=["Variations","SelectionEmitsOnce"];var c,u,v;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{a as SelectionEmitsOnce,o as Variations,ct as __namedExportsOrder,dt as default};
