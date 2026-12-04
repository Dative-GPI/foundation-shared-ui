import{af as h,Q as v,ag as V,ah as s,m as S,am as w,an as l,ao as p,a7 as I}from"./iframe-BA4YvDXV.js";import{f as k}from"./selection-B5SmPOXJ.js";import{F as C}from"./FSDashboardOrganisationTypeTileUI-Dny4u_Fc.js";import{F}from"./FSLoadTile-DA8twASC.js";import{a as U}from"./useDashboardOrganisationTypes-COqYMQk8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-BhxVltiI.js";import"./FSIconCard-DZDghA4P.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSRouterLink-CSHEO-RV.js";import"./useColors-Qw2_e5NM.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./FSImage-CvnxvP9S.js";import"./FSImageUI-DCLfBXnO.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./VImg-BcS9Qjd9.js";import"./rounded-D1GhDbXm.js";import"./transition-9__N8JpF.js";import"./index-Cef_DBAF.js";import"./useImages-CFcpUKja.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnZISbPR.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./FSTile-D8xU-9xf.js";import"./FSCheckbox-CUbUlTBh.js";import"./FSCol-BkhUY45U.js";import"./useRules-KhHjjM_C.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./density-DK8SSnBf.js";import"./index-BDQp_OpT.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./index-TAvX5UWw.js";import"./FSChip-BZUNPY4e.js";import"./dashboardTranslation-C5oxD6JA.js";import"./base-3kTyIQyU.js";const D=h({name:"FSDashboardOrganisationTypeTile",components:{FSDashboardOrganisationTypeTileUI:C,FSLoadTile:F},props:{dashboardOrganisationTypeId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=U();return v(()=>e.dashboardOrganisationTypeId,()=>{a(e.dashboardOrganisationTypeId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function x(e,a,o,i,E,$){const f=l("FSLoadTile"),O=l("FSDashboardOrganisationTypeTileUI");return e.getting?(p(),s(f,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=n=>e.$emit("update:modelValue",n))},null,8,["selectable","modelValue"])):e.entity?(p(),s(O,S({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):w("",!0)}const b=V(D,[["render",x]]);I();const{expect:d,fn:B}=__STORYBOOK_MODULE_TEST__,Ue={title:"Core/Components/Tiles/DashboardOrganisationType",component:b,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDashboardOrganisationTypeTile:b},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTypeTile
        v-for="(dashboardOrganisationTypeId, index) in args.values"
        :key="index"
        :dashboardOrganisationTypeId="dashboardOrganisationTypeId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},r={args:{dashboardOrganisationTypeId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":B()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await k(e)),await d(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},De=["Variations","SelectionEmitsOnce"];var m,u,c;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(T=(y=r.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};export{r as SelectionEmitsOnce,t as Variations,De as __namedExportsOrder,Ue as default};
