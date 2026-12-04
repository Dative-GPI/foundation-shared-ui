import{ad as f,R as y,Q as O,ae as T,af as s,m as S,ak as I,al as p,am as m}from"./iframe-Bns9NQvz.js";import{F as V}from"./FSDeviceOrganisationTileUI-D1hQLO25.js";import{F}from"./FSLoadTile-DBFWL9tS.js";import{a as k}from"./useDeviceOrganisations-lgK__IEM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-NsgejBmA.js";import"./FSButton-Cxf3xCJ4.js";import"./FSRouterLink--Gzry7sP.js";import"./FSText-BTB6CV5U.js";import"./useColors-DMslDC7c.js";import"./useBreakpoints-CjVfPaIT.js";import"./useSlots-CBaAnHrY.js";import"./FSSpan-BnfpebKd.js";import"./FSIcon-BvPbSLLd.js";import"./css-BndYlxap.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./FSCard-56BXbROH.js";import"./FSRow-BXtkxrak.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./FSCol-BisTvxip.js";import"./FSWindow-aDq__uXc.js";import"./VWindowItem-Deu9_WsA.js";import"./group-BB8kWo1e.js";import"./lazy-Bqch8qpe.js";import"./transition-C8IOkPaZ.js";import"./VBtn-DsOa8P18.js";import"./border-Dyg7DZSZ.js";import"./density-Ck3Cgj2J.js";import"./elevation--aePn05g.js";import"./rounded-DRXG9ws9.js";import"./variant-BDAFCXz4.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./anchor-DRO528L2.js";import"./position-DrIlzl13.js";import"./router-0hoWCn6U.js";import"./index-CkJBgXCJ.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./FSStatus-BpsDKBY1.js";import"./FSChip-BMRSMPT4.js";import"./useDateFormat-BvjdjJ-Q.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-Bg6z1PN6.js";import"./FSMenu-Bew_QLX1.js";import"./VMenu-CNL8KkVA.js";import"./VOverlay-BnYE_mqJ.js";import"./easing-DY7PVvcf.js";import"./scopeId-CjhUNWqp.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DdGZtZ0M.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-P6sBLwp3.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-BqnhH3mN.js";import"./FSImage-Cvg8h9oc.js";import"./FSImageUI-DZJaqPZU.js";import"./FSLoader-BpePMl0Q.js";import"./VImg-d5paW-Z_.js";import"./index-D-xfs-_K.js";import"./useImages-O8Ss24Q6.js";import"./composableFactory-rf5m9pV5.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CGnxABCm.js";import"./FSTile-C96jrJek.js";import"./FSCheckbox-DD0P6lia.js";import"./useRules-DOLDUG5s.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./index-7Dv9tkVR.js";import"./hubFactory-DsVa-23r.js";import"./base-CpwnInk9.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const b=f({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:V,FSLoadTile:F},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:r,entity:a}=k();return y(()=>{t(e.deviceOrganisationId)}),O(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)}),{getting:r,entity:a}}});function $(e,t,r,a,w,D){var n;const g=p("FSLoadTile"),v=p("FSDeviceOrganisationTileUI");return e.getting?(m(),s(g,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},null,8,["selectable","modelValue"])):e.entity?(m(),s(v,S({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(n=e.entity.status)==null?void 0:n.statuses,selectable:e.$props.selectable,alertTo:e.$props.alertTo,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=o=>e.$emit("update:modelValue",o))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):I("",!0)}const u=T(b,[["render",$]]),ot={title:"Core/Components/Tiles/DeviceOrganisation",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:(e,{argTypes:t})=>({components:{FSDeviceOrganisationTile:u},props:Object.keys(t),setup(){return{...e}},template:`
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
