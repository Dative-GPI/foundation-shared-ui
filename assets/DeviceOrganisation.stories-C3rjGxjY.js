import{aa as T,Q as S,af as w,ag as p,m as b,al as k,am as l,a7 as I}from"./iframe-De564Lvy.js";import{f as C}from"./selection-C8La6WgI.js";import{F as y}from"./FSDeviceOrganisationTileUI-8FNZNrsC.js";import{F as O}from"./FSLoadTile-CecFYIrr.js";import{a as F}from"./useDeviceOrganisations-MO2_Us0i.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-CyIt7sOM.js";import"./FSButton-g4jUB-bX.js";import"./FSRouterLink-DPG4bpex.js";import"./FSText-CNxgkCgG.js";import"./useColors-BWhAc6hj.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./FSSpan-NdrW4Ufv.js";import"./FSIcon-jJ3SMmGH.js";import"./css-B2gyzWSq.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./FSCard-Czht5O4F.js";import"./FSRow-Bc1yQcyV.js";import"./VProgressCircular-BLQwFda8.js";import"./intersectionObserver-CGOawXOz.js";import"./FSCol-DWYCFRJ_.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-DRGhZosd.js";import"./VWindowItem-s89EQne1.js";import"./group-ChN9oS04.js";import"./lazy-BzoR2zsH.js";import"./transition-CF66bC4x.js";import"./VBtn-CHsOhFQP.js";import"./border-xqhRW8E0.js";import"./density-Bl9AYoQi.js";import"./elevation-CXA75yB2.js";import"./rounded-CAyt5aWE.js";import"./variant-dau4E0HH.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./anchor-CCs4m8hj.js";import"./position-CtsBhOvI.js";import"./router-h-H0GcNS.js";import"./index-CvTcGn1x.js";import"./VDefaultsProvider-CykbZMRH.js";import"./FSStatus-DBtmNmz2.js";import"./FSChip-ChgWd6e6.js";import"./useDateFormat-GUk6l3a7.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-CG6peuZH.js";import"./FSMenu-CoNazeOS.js";import"./VMenu-DO-Omwql.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./scopeId-DinhqSzg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-BXnwFNLA.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-ClaeVaXt.js";import"./FSImage-BRxSeNm2.js";import"./FSImageUI-Dgmh9Lc-.js";import"./FSLoader-oAg19riV.js";import"./VImg-CaNpXLnj.js";import"./index-3iFR3_JY.js";import"./useImages-et-JNlfO.js";import"./composableFactory-CgvDcGkH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSqErqwQ.js";import"./FSTile-CbY0Bf07.js";import"./FSCheckbox-CMJTx6IY.js";import"./useRules-Djw0cvfd.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./index-VQR60qMC.js";import"./hubFactory-Cx-Bz6ph.js";import"./base-Cba2z5b0.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const U=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:y,FSLoadTile:O},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=F();return S(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:i,entity:n}}});function B(e,t,i,n,E,$){var s;return e.getting?(l(),p(O,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(l(),p(y,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):k("",!0)}const V=w(U,[["render",B]]);I();const{expect:m,fn:D}=__STORYBOOK_MODULE_TEST__,lt={title:"Core/Components/Tiles/DeviceOrganisation",component:V,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:V},props:Object.keys(e),setup(){return{...e}},template:`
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
