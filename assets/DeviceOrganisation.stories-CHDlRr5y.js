import{ad as f,R as y,Q as O,ae as T,af as s,m as S,ak as I,al as p,am as m}from"./iframe-BA_5j3Yx.js";import{F as V}from"./FSDeviceOrganisationTileUI-IAGpU3ak.js";import{F}from"./FSLoadTile-zZNkUSPy.js";import{a as k}from"./useDeviceOrganisations-C3yL-LnE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-DCuDEMu6.js";import"./FSButton-KNHNJCt6.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSText-D7oq31NB.js";import"./useColors-DoMEMiiA.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./FSSpan-B4FaiMu-.js";import"./FSIcon-VHWSg40z.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./FSCol-DsQBcOF1.js";import"./FSWindow-DJgk6GMd.js";import"./VWindowItem-D60mrvbT.js";import"./group-DfpjW3zB.js";import"./lazy-ChmA0NFJ.js";import"./transition-D8CuXEPr.js";import"./VBtn-D-LhJ3dz.js";import"./border-ehC9FR05.js";import"./density-CwoznOpw.js";import"./elevation-ElXkXt10.js";import"./rounded-FgSGa9rN.js";import"./variant-D0RrrqNC.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./anchor-BH1qGRT6.js";import"./position-DEQ_0uLx.js";import"./router-DZE3r695.js";import"./index-CMzvHKHp.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSStatus-74crw9AV.js";import"./FSChip-CCYZX9wQ.js";import"./useDateFormat-CSG9dFK0.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-DO32_W6-.js";import"./FSMenu-7c0ofHCz.js";import"./VMenu-uGQ08lLr.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./scopeId-DoDtofjg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-BxcQu6ug.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-zNZ3vUEy.js";import"./FSImage-DxHm_23s.js";import"./FSImageUI-DgYYMmJh.js";import"./FSLoader-B5BUhDEP.js";import"./VImg-NchEJ6yF.js";import"./index-B8NMjeEA.js";import"./useImages-aekmuIAw.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVH0TQsE.js";import"./FSTile-BhscJEnC.js";import"./FSCheckbox-f3s3G2KI.js";import"./useRules-ilGMijOd.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./index-BKzF_qPE.js";import"./hubFactory-ff0cjVkI.js";import"./base-D9UyQI5D.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const b=f({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:V,FSLoadTile:F},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:r,entity:a}=k();return y(()=>{t(e.deviceOrganisationId)}),O(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)}),{getting:r,entity:a}}});function $(e,t,r,a,w,D){var n;const g=p("FSLoadTile"),v=p("FSDeviceOrganisationTileUI");return e.getting?(m(),s(g,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},null,8,["selectable","modelValue"])):e.entity?(m(),s(v,S({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(n=e.entity.status)==null?void 0:n.statuses,selectable:e.$props.selectable,alertTo:e.$props.alertTo,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=o=>e.$emit("update:modelValue",o))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):I("",!0)}const u=T(b,[["render",$]]),ot={title:"Core/Components/Tiles/DeviceOrganisation",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:(e,{argTypes:t})=>({components:{FSDeviceOrganisationTile:u},props:Object.keys(t),setup(){return{...e}},template:`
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
