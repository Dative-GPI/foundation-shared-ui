import{aa as v,Q as V,ag as T,ah as s,m as S,am as w,an as l,ao as d,a7 as I}from"./iframe-BaLUPea1.js";import{f as k}from"./selection-ev4clXKE.js";import{F as C}from"./FSDashboardOrganisationTileUI-C1Aa6CRh.js";import{F}from"./FSLoadTile-Cr55RRzR.js";import{a as U}from"./useDashboardOrganisations-B2oLtVp3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-dW6RA9WO.js";import"./FSIconCard-CK3ObY3Q.js";import"./FSCard-DghSOp7A.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSRouterLink-5eAAfS-F.js";import"./useColors-DQuKylj3.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./FSImage-BsYeGg4-.js";import"./FSImageUI-ve9H5vtU.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./VImg-CDlrZXeL.js";import"./rounded-BmqS52hG.js";import"./transition-BGx4dyRK.js";import"./index-5jHbMU5G.js";import"./useImages-BAwD4oDa.js";import"./composableFactory-BGKFFg4n.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaYE9mXo.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./FSTile-s91BNRLz.js";import"./FSCheckbox-xRO4DLnd.js";import"./FSCol-dFQJg_tX.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./density-BO_3Fu6Z.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./index-Bvdor4wQ.js";import"./dashboardTranslation-Ccvp90Na.js";import"./pathCrumb-Db-cq5HI.js";import"./base-D7_ACz97.js";const D=v({name:"FSDashboardOrganisationTile",components:{FSDashboardOrganisationTileUI:C,FSLoadTile:F},props:{dashboardOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=U();return V(()=>e.dashboardOrganisationId,()=>{a(e.dashboardOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function B(e,a,o,i,x,$){const h=l("FSLoadTile"),y=l("FSDashboardOrganisationTileUI");return e.getting?(d(),s(h,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=n=>e.$emit("update:modelValue",n))},null,8,["selectable","modelValue"])):e.entity?(d(),s(y,S({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):w("",!0)}const O=T(D,[["render",B]]);I();const{expect:p,fn:E}=__STORYBOOK_MODULE_TEST__,De={title:"Core/Components/Tiles/DashboardOrganisation",component:O,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDashboardOrganisationTile:O},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTile
        v-for="(dashboardOrganisationId, index) in args.values"
        :key="index"
        :dashboardOrganisationId="dashboardOrganisationId"
        href="/"
        v-model="args.selected[index]"
      />
    </div>`})},r={args:{dashboardOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":E()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await k(e)),await p(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await p(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Be=["Variations","SelectionEmitsOnce"];var m,u,c;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
    components: { FSDashboardOrganisationTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTile
        v-for="(dashboardOrganisationId, index) in args.values"
        :key="index"
        :dashboardOrganisationId="dashboardOrganisationId"
        href="/"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(c=(u=t.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var g,b,f;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    dashboardOrganisationId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(f=(b=r.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};export{r as SelectionEmitsOnce,t as Variations,Be as __namedExportsOrder,De as default};
