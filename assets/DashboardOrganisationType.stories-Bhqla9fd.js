import{aa as h,Q as v,ag as V,ah as s,m as S,am as w,an as l,ao as p,a7 as I}from"./iframe-DlyuLlRf.js";import{f as k}from"./selection-DwTGYA4p.js";import{F as C}from"./FSDashboardOrganisationTypeTileUI-DWz1dGDI.js";import{F}from"./FSLoadTile-DrtHembu.js";import{a as U}from"./useDashboardOrganisationTypes-CxAaSER2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-BeniS4fv.js";import"./FSIconCard-DkaC9tyb.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSRouterLink-EjJeIo1b.js";import"./useColors-DM2uc4hv.js";import"./VProgressCircular-CiEv4GLy.js";import"./color-Cc7hPuSA.js";import"./intersectionObserver-CUWXNr_f.js";import"./size-BRtepytB.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./FSImage-CIjApbRI.js";import"./FSImageUI-ClS-Pgwn.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./VImg-BZ0w_P65.js";import"./rounded-D8D6MXVY.js";import"./transition-DHy3m992.js";import"./index-9C63Hyvt.js";import"./useImages-CfY4_wou.js";import"./composableFactory-BQZCttSA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ycIj4La3.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSTile-D1hlQUaP.js";import"./FSCheckbox-CBr7kngP.js";import"./FSCol-CyS6Xbs4.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./density-CYCKSToe.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./index-USpEXbTj.js";import"./FSChip-BXWBBx-f.js";import"./dashboardTranslation-BbgKqrWY.js";import"./base-C3ObeiEv.js";const D=h({name:"FSDashboardOrganisationTypeTile",components:{FSDashboardOrganisationTypeTileUI:C,FSLoadTile:F},props:{dashboardOrganisationTypeId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=U();return v(()=>e.dashboardOrganisationTypeId,()=>{a(e.dashboardOrganisationTypeId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function x(e,a,o,i,E,$){const f=l("FSLoadTile"),O=l("FSDashboardOrganisationTypeTileUI");return e.getting?(p(),s(f,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=n=>e.$emit("update:modelValue",n))},null,8,["selectable","modelValue"])):e.entity?(p(),s(O,S({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):w("",!0)}const b=V(D,[["render",x]]);I();const{expect:d,fn:B}=__STORYBOOK_MODULE_TEST__,De={title:"Core/Components/Tiles/DashboardOrganisationType",component:b,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDashboardOrganisationTypeTile:b},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTypeTile
        v-for="(dashboardOrganisationTypeId, index) in args.values"
        :key="index"
        :dashboardOrganisationTypeId="dashboardOrganisationTypeId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},r={args:{dashboardOrganisationTypeId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":B()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await k(e)),await d(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},xe=["Variations","SelectionEmitsOnce"];var m,u,c;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
    components: { FSDashboardOrganisationTypeTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTypeTile
        v-for="(dashboardOrganisationTypeId, index) in args.values"
        :key="index"
        :dashboardOrganisationTypeId="dashboardOrganisationTypeId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(c=(u=t.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var g,y,T;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    dashboardOrganisationTypeId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(T=(y=r.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};export{r as SelectionEmitsOnce,t as Variations,xe as __namedExportsOrder,De as default};
