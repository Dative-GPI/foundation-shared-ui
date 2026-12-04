import{af as v,R as V,Q as T,ag as I,ah as s,m as S,am as w,an as l,ao as d,a7 as k}from"./iframe-C6XcUpek.js";import{f as C}from"./selection-BneK83h5.js";import{F}from"./FSDashboardOrganisationTileUI-DExouwsK.js";import{F as U}from"./FSLoadTile-DWTtZk_j.js";import{a as D}from"./useDashboardOrganisations-mle5sd0r.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-CqehYOEL.js";import"./FSIconCard-CHNgtWNx.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSRouterLink-C1FAT5Cs.js";import"./useColors-B7w7mNm3.js";import"./VProgressCircular-DwdRW7VI.js";import"./color-tFOZ4N26.js";import"./intersectionObserver-3urkT1sl.js";import"./size-7DzDip6s.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./VImg-CSoXHrHq.js";import"./rounded-BWTlvFTj.js";import"./transition-CmB_j7Dq.js";import"./index-CuNRufVb.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./FSTile-DhdCmAe-.js";import"./FSCheckbox-BmW6Tfkg.js";import"./FSCol-D0cfG9wp.js";import"./useRules-BEprJMJf.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./density-BkucZmPB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./index-CQnHMG20.js";import"./dashboardTranslation-C2-ivTp3.js";import"./pathCrumb-Db-cq5HI.js";import"./base-7AdV28L9.js";const $=v({name:"FSDashboardOrganisationTile",components:{FSDashboardOrganisationTileUI:F,FSLoadTile:U},props:{dashboardOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=D();return V(()=>{a(e.dashboardOrganisationId)}),T(()=>e.dashboardOrganisationId,()=>{a(e.dashboardOrganisationId)}),{getting:o,entity:i}}});function B(e,a,o,i,x,H){const h=l("FSLoadTile"),y=l("FSDashboardOrganisationTileUI");return e.getting?(d(),s(h,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=n=>e.$emit("update:modelValue",n))},null,8,["selectable","modelValue"])):e.entity?(d(),s(y,S({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.$props.selectable,bottomColor:e.entity.colors,modelValue:e.$props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):w("",!0)}const O=I($,[["render",B]]);k();const{expect:p,fn:E}=__STORYBOOK_MODULE_TEST__,De={title:"Core/Components/Tiles/DashboardOrganisation",component:O,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDashboardOrganisationTile:O},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTile
        v-for="(dashboardOrganisationId, index) in args.values"
        :key="index"
        :dashboardOrganisationId="dashboardOrganisationId"
        href="/"
        v-model="args.selected[index]"
      />
    </div>`})},r={args:{dashboardOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":E()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await C(e)),await p(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await p(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},$e=["Variations","SelectionEmitsOnce"];var m,u,c;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(f=(b=r.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};export{r as SelectionEmitsOnce,t as Variations,$e as __namedExportsOrder,De as default};
