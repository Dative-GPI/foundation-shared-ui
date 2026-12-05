import{aa as T,Q as S,ag as w,ah as p,m as b,am as k,an as l,a7 as I}from"./iframe-Cj2ttLEu.js";import{f as C}from"./selection-CdW2O3Qg.js";import{F as y}from"./FSDeviceOrganisationTileUI-D3RZ9QJU.js";import{F as O}from"./FSLoadTile-DJm6ajcD.js";import{a as F}from"./useDeviceOrganisations-BU_LCqxB.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-DaQcTVTa.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSText-CsyEJBoc.js";import"./useColors-nOdo2XZ2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./FSSpan-DOE4Ga_2.js";import"./FSIcon-BBsQHmYN.js";import"./css-DsfpuPmX.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./FSRow-BSlmTsCq.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./FSCol-DHHZv121.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-CNK2AvGU.js";import"./VWindowItem-CpGa2P9A.js";import"./group-BBzqqZdw.js";import"./lazy-CGIAKWhl.js";import"./transition-CN7hegjx.js";import"./VBtn-D8YmihV8.js";import"./border-Bc8JJ6yi.js";import"./density-Dm6Mlz-a.js";import"./elevation-DFd_OhsK.js";import"./rounded-v9l-in7i.js";import"./variant-CycCFDKT.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./anchor-CQvTtae8.js";import"./position-BcLJ4qTf.js";import"./router-BZm7qkai.js";import"./index-BUVokY3D.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./FSStatus-B1x1Ge5l.js";import"./FSChip-DF0gbTwE.js";import"./useDateFormat-DM8lWumx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-Bc40D9zx.js";import"./FSMenu-C3RA8a69.js";import"./VMenu-CVjtczrw.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./scopeId-CG86n1Mt.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-JhK66ETV.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-DWAN6bqU.js";import"./FSImage-mX7pKVD8.js";import"./FSImageUI-DmaRjYyo.js";import"./FSLoader-B_kONFug.js";import"./VImg-CY5Q6A1W.js";import"./index-BbGajGbl.js";import"./useImages-BGG_Z_GW.js";import"./composableFactory-DT0jZi-t.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cigt_R1y.js";import"./FSTile-B4YIWYrw.js";import"./FSCheckbox-k4OsyMXy.js";import"./useRules-BLoUbczm.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./index-CrqLqI5l.js";import"./hubFactory-S0sQDX5n.js";import"./base-Cw0qdHrJ.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const U=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:y,FSLoadTile:O},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=F();return S(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:i,entity:n}}});function B(e,t,i,n,E,$){var s;return e.getting?(l(),p(O,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(l(),p(y,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):k("",!0)}const V=w(U,[["render",B]]);I();const{expect:m,fn:D}=__STORYBOOK_MODULE_TEST__,lt={title:"Core/Components/Tiles/DeviceOrganisation",component:V,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:V},props:Object.keys(e),setup(){return{...e}},template:`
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
