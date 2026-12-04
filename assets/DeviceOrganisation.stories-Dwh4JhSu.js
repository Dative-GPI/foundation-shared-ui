import{aa as V,Q as w,ag as I,ah as l,m as b,am as k,an as p,ao as m,a7 as C}from"./iframe-o7GgpNdu.js";import{f as F}from"./selection-D2kbna1E.js";import{F as U}from"./FSDeviceOrganisationTileUI-PL-eqFBT.js";import{F as D}from"./FSLoadTile-DeEYhHy_.js";import{a as B}from"./useDeviceOrganisations-Bht_6mnS.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-33xCbKTs.js";import"./FSButton-CLru_L5p.js";import"./FSRouterLink-BG_A7DIL.js";import"./FSText-D0dKs_t9.js";import"./useColors-BNi1wxOe.js";import"./useBreakpoints-6tUIJjJR.js";import"./useSlots-CjW_5Cz9.js";import"./FSSpan-Cp8O4g9-.js";import"./FSIcon-isME0-an.js";import"./css-A97KoUEy.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";import"./FSCol-CBBt1YBe.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-DOPD0A9A.js";import"./VWindowItem-nY2aBIft.js";import"./group-vCi1fCL6.js";import"./lazy-CcKdUnD5.js";import"./transition-D10ufFqv.js";import"./VBtn-BBHEeRNm.js";import"./border-3XQmQahu.js";import"./density-CZHwXjVL.js";import"./elevation-B_fVqdLU.js";import"./rounded-Cvb6P2KU.js";import"./variant-CODucLhw.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./anchor-CyDNMOHR.js";import"./position-CssFoGFK.js";import"./router-DcfpD76d.js";import"./index-2ij-qyu-.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./FSStatus-Ce6T_ATv.js";import"./FSChip-C57xlJ6T.js";import"./useDateFormat-DfJ51bRg.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-BKt3asml.js";import"./FSMenu-CJeGlHP2.js";import"./VMenu-Dl9OL8OS.js";import"./VOverlay-DI2MrZW_.js";import"./easing-DY7PVvcf.js";import"./scopeId-Dii2pI2k.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BPKwZFaQ.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-CQ6v_ynP.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-elExXjXD.js";import"./FSImage-D9NQLewT.js";import"./FSImageUI-DxYBZcFS.js";import"./FSLoader-DdvCd2sP.js";import"./VImg-C3IHoHl8.js";import"./index-XlQsFLJ6.js";import"./useImages-B3IHY3zq.js";import"./composableFactory-CJj8kFxG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BloxA9xi.js";import"./FSTile-DHSuf-M5.js";import"./FSCheckbox-BwrE-0eJ.js";import"./useRules-CGVwkWbl.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./index-gJ20pEED.js";import"./hubFactory-DnmoeeGl.js";import"./base-DfP5nJyS.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const E=V({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:U,FSLoadTile:D},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=B();return w(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:i,entity:n}}});function $(e,t,i,n,x,A){var s;const T=p("FSLoadTile"),S=p("FSDeviceOrganisationTileUI");return e.getting?(m(),l(T,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(m(),l(S,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):k("",!0)}const O=I(E,[["render",$]]);C();const{expect:d,fn:h}=__STORYBOOK_MODULE_TEST__,ct={title:"Core/Components/Tiles/DeviceOrganisation",component:O,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:O},props:Object.keys(e),setup(){return{...e}},template:`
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
