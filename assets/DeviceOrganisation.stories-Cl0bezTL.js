import{af as f,R as y,Q as O,ag as S,ah as s,m as T,am as I,an as p,ao as m}from"./iframe-Mi2eNX2m.js";import{F as V}from"./FSDeviceOrganisationTileUI-DpC4EpwA.js";import{F}from"./FSLoadTile-CelMzX1v.js";import{a as b}from"./useDeviceOrganisations-B7VaTVtn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-jNbTK-9k.js";import"./FSButton-AWxWEMZe.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSText-nAnQandJ.js";import"./useColors-ID7wYEyi.js";import"./useBreakpoints-C_woxSra.js";import"./useSlots-SJVUhN_d.js";import"./FSSpan-BB0fkNzc.js";import"./FSIcon-y6WkFsx5.js";import"./css-CPtEQI-m.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./FSCard-Bi3yHnRH.js";import"./FSRow-DwHOXwQy.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./FSCol-BOD_w1bJ.js";import"./FSWindow-4Wo1idOf.js";import"./VWindowItem-CPSK6sVw.js";import"./group-1Segt5IE.js";import"./lazy-CkC6JbMR.js";import"./transition-Bz-WQG0V.js";import"./VBtn-Y9b4XKRs.js";import"./border-DYxzXx1r.js";import"./density-DwCNQOys.js";import"./elevation-DkMsEqSF.js";import"./rounded-SLYbuqW-.js";import"./variant-C74Ubfkk.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./anchor-q-uUiDsq.js";import"./position-DXF1JlLo.js";import"./router-BfjfGIyX.js";import"./index-Ds3Rk0Uz.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSStatus-B6iM6mYZ.js";import"./FSChip-Dz4qtTIg.js";import"./useDateFormat-0wJUjE-G.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-D29Arfv8.js";import"./FSMenu-LqiPt2Im.js";import"./VMenu-BxHhIivw.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./scopeId-BBUTI6pF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-vqCRyaJr.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-CTl_LIkx.js";import"./FSImage-CbzcFN-0.js";import"./FSImageUI-Qppxf8Be.js";import"./FSLoader-Bh-xRumn.js";import"./VImg-B6n46JUy.js";import"./index-KutvwFBR.js";import"./useImages-Dg9_lXRg.js";import"./composableFactory-BBkt5JTg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DCeUWmCy.js";import"./FSTile-CVnAWut0.js";import"./FSCheckbox-DJYKeBtY.js";import"./useRules-C18I3UL8.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./index-DzpMdIL-.js";import"./hubFactory-dtCFyuXb.js";import"./base-BYKcgPof.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const k=f({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:V,FSLoadTile:F},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:r,entity:a}=b();return y(()=>{t(e.deviceOrganisationId)}),O(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)}),{getting:r,entity:a}}});function $(e,t,r,a,w,D){var n;const g=p("FSLoadTile"),v=p("FSDeviceOrganisationTileUI");return e.getting?(m(),s(g,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},null,8,["selectable","modelValue"])):e.entity?(m(),s(v,T({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(n=e.entity.status)==null?void 0:n.statuses,selectable:e.$props.selectable,alertTo:e.$props.alertTo,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=o=>e.$emit("update:modelValue",o))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):I("",!0)}const u=S(k,[["render",$]]),ot={title:"Core/Components/Tiles/DeviceOrganisation",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:u},props:Object.keys(e),setup(){return{...e}},template:`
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
