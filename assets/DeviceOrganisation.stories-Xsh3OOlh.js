import{ad as f,R as y,Q as O,ae as T,af as s,m as S,ak as I,al as p,am as m}from"./iframe-DXtIDDGi.js";import{F as V}from"./FSDeviceOrganisationTileUI-C1f89HD2.js";import{F}from"./FSLoadTile-COoIIOGV.js";import{a as k}from"./useDeviceOrganisations-DqVW0RdC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-CS8O1T9L.js";import"./FSButton-k88LjDrh.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSText-CvrXZ9l8.js";import"./useColors-DbidNPa-.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./FSSpan-Bp9Bjgpc.js";import"./FSIcon-DgFNltrl.js";import"./css-J5INed-7.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./FSCard-C4Y7iaLs.js";import"./FSRow-BXvpFw5b.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./FSCol-Xbj7V-5e.js";import"./FSWindow-LANMmFA9.js";import"./VWindowItem-CgDLno-U.js";import"./group-CNg0JH4X.js";import"./lazy-B4swKXLK.js";import"./transition-9tt8Ko_E.js";import"./VBtn-DLe-xWoa.js";import"./border-BfjkqN4K.js";import"./density-DjRrwrpK.js";import"./elevation-BvyDh-WW.js";import"./rounded-CS5t-qw8.js";import"./variant-CHfqLUYb.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./position-sG3bcYow.js";import"./router-CtsEK4aj.js";import"./index-Dphu82nd.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./FSStatus-BFLVD7e2.js";import"./FSChip-BCI4jIyS.js";import"./useDateFormat-TEzOQ1Eo.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-CsumtYcT.js";import"./FSMenu-BgFzv8V8.js";import"./VMenu-CSooX7s1.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./scopeId-DehnU50u.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-B4C83EmK.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-FE380BG3.js";import"./FSImage-CAkssBKK.js";import"./FSImageUI-C_gZhTtO.js";import"./FSLoader-BTXtLmr3.js";import"./VImg-D62Dk3q8.js";import"./index-Cb9y5HRs.js";import"./useImages-NPpbNHzx.js";import"./composableFactory-BFCuaLUG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./FSTile-jSQqY7e2.js";import"./FSCheckbox-B9B1ZIkD.js";import"./useRules-A47m6nC8.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./index-KqrmgjWc.js";import"./hubFactory-CDmHe4EM.js";import"./base-DN2r4D2v.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const b=f({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:V,FSLoadTile:F},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:r,entity:a}=k();return y(()=>{t(e.deviceOrganisationId)}),O(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)}),{getting:r,entity:a}}});function $(e,t,r,a,w,D){var n;const g=p("FSLoadTile"),v=p("FSDeviceOrganisationTileUI");return e.getting?(m(),s(g,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},null,8,["selectable","modelValue"])):e.entity?(m(),s(v,S({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(n=e.entity.status)==null?void 0:n.statuses,selectable:e.$props.selectable,alertTo:e.$props.alertTo,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=o=>e.$emit("update:modelValue",o))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):I("",!0)}const u=T(b,[["render",$]]),ot={title:"Core/Components/Tiles/DeviceOrganisation",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:(e,{argTypes:t})=>({components:{FSDeviceOrganisationTile:u},props:Object.keys(t),setup(){return{...e}},template:`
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
  render: (args, { argTypes }) => ({
    components: { FSDeviceOrganisationTile },
    props: Object.keys(argTypes),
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
