import{aa as T,Q as S,ag as w,ah as p,m as b,am as k,an as l,a7 as I}from"./iframe-B-aTjdgU.js";import{f as C}from"./selection-C7rg7HsT.js";import{F as y}from"./FSDeviceOrganisationTileUI-BLY4zVwB.js";import{F as O}from"./FSLoadTile-Cfe8gZXY.js";import{a as F}from"./useDeviceOrganisations--1oI3EmW.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-BJaeq0XY.js";import"./FSButton-CnMC0QuD.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./useColors-CjhsT2PJ.js";import"./useBreakpoints-BUlwDCMl.js";import"./useSlots-BVnWFlln.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./css-B_AZAk4r.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./FSCol-CbFaK-Y1.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-DYNkX4k8.js";import"./VWindowItem-DReSIsIx.js";import"./group-DXpaBL_F.js";import"./lazy-Ba4sW-ox.js";import"./transition-6b1RHmDX.js";import"./VBtn-lhwc0ATv.js";import"./border-DxaGyx2f.js";import"./density-CdvoM63E.js";import"./elevation-CvGBrAyr.js";import"./rounded-Da_MCWre.js";import"./variant-BIa0M5zm.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./anchor-CUFzslut.js";import"./position-0YWoewom.js";import"./router-4VCx4_Ap.js";import"./index-CE-Aj58t.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSStatus-HC1dy1Q8.js";import"./FSChip-iwM-4Nnr.js";import"./useDateFormat-ZPr8rFgC.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-DFSmAlPn.js";import"./FSMenu-B862qL2H.js";import"./VMenu-Dvtg1ILC.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./scopeId-yDI1GnDA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-hwdb6J_l.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-Cynm0nSi.js";import"./FSImage-Cp34fl0m.js";import"./FSImageUI-BG-m5gxK.js";import"./FSLoader-DZ-LUQqf.js";import"./VImg-PXy5QiD8.js";import"./index-X_8bFy3h.js";import"./useImages-CfGbAlVp.js";import"./composableFactory-Cvrq7u9E.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DBUnenEz.js";import"./FSTile-CHSlCXv8.js";import"./FSCheckbox-DFocgNdJ.js";import"./useRules-JJhMymbD.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./index-DFnmWODV.js";import"./hubFactory-B76hBLI7.js";import"./base-xj8-rbMS.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const U=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:y,FSLoadTile:O},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=F();return S(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:i,entity:n}}});function B(e,t,i,n,E,$){var s;return e.getting?(l(),p(O,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(l(),p(y,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):k("",!0)}const V=w(U,[["render",B]]);I();const{expect:m,fn:D}=__STORYBOOK_MODULE_TEST__,lt={title:"Core/Components/Tiles/DeviceOrganisation",component:V,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:V},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDeviceOrganisationTile
        v-for="(deviceOrganisationId, index) in args.values"
        :key="index"
        :deviceOrganisationId="deviceOrganisationId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},o={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":D()},play:async({canvasElement:e,userEvent:t,args:i})=>{await t.click(await C(e)),await m(i["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await m(i["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},mt=["Variations","SelectionEmitsOnce"];var d,c,u;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(u=(c=a.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var v,g,f;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(f=(g=o.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};export{o as SelectionEmitsOnce,a as Variations,mt as __namedExportsOrder,lt as default};
