import{aa as V,Q as w,ag as I,ah as l,m as b,am as k,an as p,ao as m,a7 as C}from"./iframe-DlyuLlRf.js";import{f as F}from"./selection-DwTGYA4p.js";import{F as U}from"./FSDeviceOrganisationTileUI-DdKOJv4I.js";import{F as D}from"./FSLoadTile-DrtHembu.js";import{a as B}from"./useDeviceOrganisations-2etoXX0o.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-BuLbr-X0.js";import"./FSButton-BWw-DcjC.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSText-BA6K_Ux5.js";import"./useColors-DM2uc4hv.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./useSlots-BcMWqHgk.js";import"./FSSpan-DCcJhXII.js";import"./FSIcon-CkifHRCh.js";import"./css-b9clbzqz.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./FSCol-CyS6Xbs4.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-D6cXl14o.js";import"./VWindowItem-BmLNwxZk.js";import"./group-qwIezQ_B.js";import"./lazy-BpOh6EEu.js";import"./transition-DHy3m992.js";import"./VBtn-CyG6XtxQ.js";import"./border-B-xsIC4j.js";import"./density-CYCKSToe.js";import"./elevation-JLz0Qlkt.js";import"./rounded-D8D6MXVY.js";import"./variant-grU4c8dR.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./anchor-CrqI_jVN.js";import"./position-BvIKENM5.js";import"./router-DjysLGqs.js";import"./index-udpLoWau.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSStatus-BTLnbTmn.js";import"./FSChip-BXWBBx-f.js";import"./useDateFormat-CliubZGt.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-BAhJv2RB.js";import"./FSMenu-CBRFKOXN.js";import"./VMenu-BUYag6TQ.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./scopeId-BMP1zl6p.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-BQNhItVc.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-BplB8ToT.js";import"./FSImage-CIjApbRI.js";import"./FSImageUI-ClS-Pgwn.js";import"./FSLoader-C-W6Bz2o.js";import"./VImg-BZ0w_P65.js";import"./index-9C63Hyvt.js";import"./useImages-CfY4_wou.js";import"./composableFactory-BQZCttSA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ycIj4La3.js";import"./FSTile-D1hlQUaP.js";import"./FSCheckbox-CBr7kngP.js";import"./useRules-YyaAnVFL.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./index-USpEXbTj.js";import"./hubFactory-C6sIFdYR.js";import"./base-C3ObeiEv.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const E=V({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:U,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=B();return w(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:i,entity:n}}});function $(e,t,i,n,x,A){var s;const T=p("FSLoadTile"),S=p("FSDeviceOrganisationTileUI");return e.getting?(m(),l(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(m(),l(S,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):k("",!0)}const O=I(E,[["render",$]]);C();const{expect:d,fn:h}=__STORYBOOK_MODULE_TEST__,ct={title:"Core/Components/Tiles/DeviceOrganisation",component:O,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:O},props:Object.keys(e),setup(){return{...e}},template:`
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
