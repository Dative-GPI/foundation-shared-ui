import{af as h,R as v,Q as V,ag as I,ah as s,m as S,am as w,an as l,ao as p,a7 as k}from"./iframe-C6XcUpek.js";import{f as C}from"./selection-BneK83h5.js";import{F}from"./FSDashboardOrganisationTypeTileUI-a2Buv6dw.js";import{F as U}from"./FSLoadTile-DWTtZk_j.js";import{a as D}from"./useDashboardOrganisationTypes-C9yRe4Zw.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-CqehYOEL.js";import"./FSIconCard-CHNgtWNx.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSRouterLink-C1FAT5Cs.js";import"./useColors-B7w7mNm3.js";import"./VProgressCircular-DwdRW7VI.js";import"./color-tFOZ4N26.js";import"./intersectionObserver-3urkT1sl.js";import"./size-7DzDip6s.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./VImg-CSoXHrHq.js";import"./rounded-BWTlvFTj.js";import"./transition-CmB_j7Dq.js";import"./index-CuNRufVb.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./FSTile-DhdCmAe-.js";import"./FSCheckbox-BmW6Tfkg.js";import"./FSCol-D0cfG9wp.js";import"./useRules-BEprJMJf.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./density-BkucZmPB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./index-CQnHMG20.js";import"./FSChip-BX6XtAWb.js";import"./dashboardTranslation-C2-ivTp3.js";import"./base-7AdV28L9.js";const $=h({name:"FSDashboardOrganisationTypeTile",components:{FSDashboardOrganisationTypeTileUI:F,FSLoadTile:U},props:{dashboardOrganisationTypeId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=D();return v(()=>{a(e.dashboardOrganisationTypeId)}),V(()=>e.dashboardOrganisationTypeId,()=>{a(e.dashboardOrganisationTypeId)}),{getting:o,entity:i}}});function x(e,a,o,i,E,H){const f=l("FSLoadTile"),O=l("FSDashboardOrganisationTypeTileUI");return e.getting?(p(),s(f,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=n=>e.$emit("update:modelValue",n))},null,8,["selectable","modelValue"])):e.entity?(p(),s(O,S({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.$props.selectable,bottomColor:e.entity.colors,modelValue:e.$props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):w("",!0)}const b=I($,[["render",x]]);k();const{expect:d,fn:B}=__STORYBOOK_MODULE_TEST__,De={title:"Core/Components/Tiles/DashboardOrganisationType",component:b,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDashboardOrganisationTypeTile:b},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTypeTile
        v-for="(dashboardOrganisationTypeId, index) in args.values"
        :key="index"
        :dashboardOrganisationTypeId="dashboardOrganisationTypeId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},r={args:{dashboardOrganisationTypeId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":B()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await C(e)),await d(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},$e=["Variations","SelectionEmitsOnce"];var m,u,c;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(T=(y=r.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};export{r as SelectionEmitsOnce,t as Variations,$e as __namedExportsOrder,De as default};
