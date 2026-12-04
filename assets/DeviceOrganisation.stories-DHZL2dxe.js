import{aa as T,Q as S,ag as w,ah as p,m as b,am as k,an as l,a7 as I}from"./iframe-D8phHAxG.js";import{f as C}from"./selection-DlDa5KFY.js";import{F as y}from"./FSDeviceOrganisationTileUI-DjDR0y6x.js";import{F as O}from"./FSLoadTile-DJD68GNw.js";import{a as F}from"./useDeviceOrganisations-ClxWweKK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatusesCarousel-y9tbpQOo.js";import"./FSButton-DWPN6ylZ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./useColors-DVdtQ7FF.js";import"./useBreakpoints-8x5inhSQ.js";import"./useSlots-BbVg3zx4.js";import"./FSSpan-5deBeXaD.js";import"./FSIcon-CZJwt2jm.js";import"./css-6AmbDtvG.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./FSCol-BbYZQNrG.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-C2W7wy25.js";import"./VWindowItem-swqp9a2T.js";import"./group-8JIuoJiM.js";import"./lazy-RonyF57a.js";import"./transition-zBH6gLA1.js";import"./VBtn-CgxPacH6.js";import"./border-DxkjDhO0.js";import"./density-D6dIbi6y.js";import"./elevation-HIVNgnQq.js";import"./rounded-ClCisKvx.js";import"./variant-CfiBIABN.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./anchor-CvqH9JUs.js";import"./position-BAtZm6P0.js";import"./router-xr1CfVad.js";import"./index-Deb6ziTb.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./FSStatus-D7JRFzpZ.js";import"./FSChip-BCOKph1p.js";import"./useDateFormat-Cvbeu5Fd.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-DzmZQXTj.js";import"./FSMenu-CGkEZsSB.js";import"./VMenu-D1pjVpoz.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./scopeId-B2G4rueF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./connectivities-QAv_oTwm.js";import"./alertsTools-CHtoXWvp.js";import"./badge-D9p4Oj7n.js";import"./FSDivider-B9WPxFBD.js";import"./FSImage-Cksxr9_k.js";import"./FSImageUI-FAFw-rp7.js";import"./FSLoader-lKGC1SNL.js";import"./VImg-D-mh1uH4.js";import"./index-C-jEX435.js";import"./useImages-Cz2ykX5M.js";import"./composableFactory-CmxYIqxe.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BOlK338C.js";import"./FSTile-v4On63MG.js";import"./FSCheckbox-B1rqAk5J.js";import"./useRules-CfCmZpMj.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./index-DjGoTPr7.js";import"./hubFactory-K0B0A5Wr.js";import"./base-CEp_TJuG.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";const U=T({name:"FSDeviceOrganisationTile",components:{FSDeviceOrganisationTileUI:y,FSLoadTile:O},props:{deviceOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0},alertTo:{type:Function,required:!1,default:null}},emits:["update:modelValue"],setup(e){const{get:t,getting:i,entity:n}=F();return S(()=>e.deviceOrganisationId,()=>{t(e.deviceOrganisationId)},{immediate:!0}),{props:e,getting:i,entity:n}}});function B(e,t,i,n,E,$){var s;return e.getting?(l(),p(O,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(l(),p(y,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,deviceConnectivity:e.entity.connectivity,deviceWorstAlert:e.entity.worstAlert,deviceAlerts:e.entity.alerts,modelStatuses:e.entity.modelStatuses,deviceStatuses:(s=e.entity.status)==null?void 0:s.statuses,selectable:e.props.selectable,alertTo:e.props.alertTo,modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["imageId","label","code","deviceConnectivity","deviceWorstAlert","deviceAlerts","modelStatuses","deviceStatuses","selectable","alertTo","modelValue"])):k("",!0)}const V=w(U,[["render",B]]);I();const{expect:m,fn:D}=__STORYBOOK_MODULE_TEST__,lt={title:"Core/Components/Tiles/DeviceOrganisation",component:V,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDeviceOrganisationTile:V},props:Object.keys(e),setup(){return{...e}},template:`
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
