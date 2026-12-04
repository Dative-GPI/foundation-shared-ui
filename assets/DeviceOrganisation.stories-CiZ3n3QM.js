import{ad as f,R as y,Q as O,ae as S,af as s,m as T,ak as I,al as p,am as m}from"./iframe-DGrE3sco.js";import{F as V}from"./FSDeviceOrganisationTileUI-iSBzGlu5.js";import{F}from"./FSLoadTile-BqdUj1Fb.js";import{a as k}from"./useDeviceOrganisations-CB3z6hQ5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-xdZrevmP.js";import"./FSButton-CtM9feb2.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSText-DPNvdYH1.js";import"./useColors-aktergZq.js";import"./useBreakpoints-ShZ6aliv.js";import"./useSlots-C5a0tuM-.js";import"./FSSpan-C9ZQ8dZv.js";import"./FSIcon-CR-ALsl0.js";import"./css-Bz4_iJT-.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./FSCard-BNvHxZT9.js";import"./FSRow-Ccnaq1UN.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./FSCol-B4lut_Yk.js";import"./FSWindow-CFbssnny.js";import"./VWindowItem-BKXaONxx.js";import"./group-nORMLEI4.js";import"./lazy-DWM--laN.js";import"./transition-lEJicoeG.js";import"./VBtn-BA26REih.js";import"./border-blijoKr6.js";import"./density-DyGLdfAA.js";import"./elevation-B7lIuU2x.js";import"./rounded-D6dLEKrX.js";import"./variant-Bl43epWL.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./anchor-DhP_U-tY.js";import"./position-D11EMko2.js";import"./router-_AjY-pdN.js";import"./index-BzPQW7Tv.js";import"./VDefaultsProvider-DUeChZyb.js";import"./FSStatus-BxI0zIRK.js";import"./FSChip-Bj-UnCcB.js";import"./useDateFormat-CYd3a6J5.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-DnqNTB1N.js";import"./FSMenu-DVscY-5z.js";import"./VMenu-CxaS74po.js";import"./VOverlay-Cnb4h0O1.js";import"./easing-DY7PVvcf.js";import"./scopeId-Daeg8USE.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DayDqd7v.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-DjOCGpfU.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-Im1m6KDa.js";import"./FSImage-BgUtvRc0.js";import"./FSImageUI-rzHXHdpm.js";import"./FSLoader-ofnKdx29.js";import"./VImg-DHf39lJ6.js";import"./index-CWr6aFMC.js";import"./useImages-NJ5T1qis.js";import"./composableFactory-B8Qo0fHg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTciF7P2.js";import"./FSTile-CW1_cCT1.js";import"./FSCheckbox-CgqEEmTd.js";import"./useRules-C5gkZ8R5.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./index-CWwdxThY.js";import"./hubFactory-ndEqDgK8.js";import"./base-C4ijpkyU.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const b=f({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:V,FSLoadTile:F},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:r,entity:a}=k();return y(()=>{t(e.deviceOrganisationId)}),O(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)}),{getting:r,entity:a}}});function $(e,t,r,a,w,D){var n;const v=p("FSLoadTile"),g=p("FSDeviceOrganisationTileUI");return e.getting?(m(),s(v,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},null,8,["selectable","modelValue"])):e.entity?(m(),s(g,T({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(n=e.entity.status)==null?void 0:n.statuses,selectable:e.$props.selectable,alertTo:e.$props.alertTo,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=o=>e.$emit("update:modelValue",o))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):I("",!0)}const u=S(b,[["render",$]]),ot={title:"Core/Components/Tiles/DeviceOrganisation",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:u},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDeviceOrganisationTile
        v-for="(deviceOrganisationId, index) in args.values"
        :key="index"
        :deviceOrganisationId="deviceOrganisationId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},rt=["Variations"];var l,d,c;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(c=(d=i.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};export{i as Variations,rt as __namedExportsOrder,ot as default};
