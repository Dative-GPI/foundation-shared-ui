import{af as V,R as w,Q as I,ag as b,ah as l,m as k,am as C,an as p,ao as m,a7 as F}from"./iframe-C6XcUpek.js";import{f as U}from"./selection-BneK83h5.js";import{F as $}from"./FSDeviceOrganisationTileUI-Bv55uvsV.js";import{F as D}from"./FSLoadTile-DWTtZk_j.js";import{a as B}from"./useDeviceOrganisations--JyhSJsZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-CqsSA8AA.js";import"./FSButton-B20F41Dg.js";import"./FSRouterLink-C1FAT5Cs.js";import"./FSText-ByvVNocT.js";import"./useColors-B7w7mNm3.js";import"./useBreakpoints-jluQhiiN.js";import"./useSlots-q4jxVzfx.js";import"./FSSpan-CZVQP_Q4.js";import"./FSIcon-BJ6xlTRl.js";import"./css-DRrVMwlv.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./FSCol-D0cfG9wp.js";import"./FSWindow-C3UNutKu.js";import"./VWindowItem-CKztsDip.js";import"./group-BZ-gnG0e.js";import"./lazy-dbb2aW4f.js";import"./transition-CmB_j7Dq.js";import"./VBtn-DczEtC81.js";import"./border-cN0-EFWs.js";import"./density-BkucZmPB.js";import"./elevation-DRkgCbs_.js";import"./rounded-BWTlvFTj.js";import"./variant-D_kav9zF.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./anchor-DV1FndHI.js";import"./position-BvKAk2lv.js";import"./router-DDH90FhI.js";import"./index-V1uoEC5M.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./FSStatus-DmYWvTMr.js";import"./FSChip-BX6XtAWb.js";import"./useDateFormat-BqL4_dR3.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-BN7sOF7y.js";import"./FSMenu-uubLqN6p.js";import"./VMenu-DkO-z7uz.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./scopeId-BvjwtmQS.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-DriJAs5K.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-C1lqDC20.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./FSLoader-CDG58GE4.js";import"./VImg-CSoXHrHq.js";import"./index-CuNRufVb.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./FSTile-DhdCmAe-.js";import"./FSCheckbox-BmW6Tfkg.js";import"./useRules-BEprJMJf.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./index-CQnHMG20.js";import"./hubFactory-CHCc5Aqr.js";import"./base-7AdV28L9.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const E=V({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:$,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=B();return w(()=>{t(e.deviceOrganisationId)}),I(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)}),{getting:i,entity:n}}});function h(e,t,i,n,A,q){var s;const T=p("FSLoadTile"),S=p("FSDeviceOrganisationTileUI");return e.getting?(m(),l(T,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(m(),l(S,k({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.$props.selectable,alertTo:e.$props.alertTo,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):C("",!0)}const O=b(E,[["render",h]]);F();const{expect:d,fn:x}=__STORYBOOK_MODULE_TEST__,ct={title:"Core/Components/Tiles/DeviceOrganisation",component:O,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:O},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDeviceOrganisationTile
        v-for="(deviceOrganisationId, index) in args.values"
        :key="index"
        :deviceOrganisationId="deviceOrganisationId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},a={args:{deviceOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":x()},play:async({canvasElement:e,userEvent:t,args:i})=>{await t.click(await U(e)),await d(i["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(i["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},ut=["Variations","SelectionEmitsOnce"];var c,u,v;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
