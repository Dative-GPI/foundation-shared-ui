import{aa as y,Q as V,af as v,ag as s,m as w,al as T,am as l,a7 as I}from"./iframe-De564Lvy.js";import{f as S}from"./selection-C8La6WgI.js";import{_ as f}from"./FSDashboardOrganisationTileUI-U73I9mUt.js";import{F as O}from"./FSLoadTile-CecFYIrr.js";import{a as k}from"./useDashboardOrganisations-DmGbJHVb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DNvhKcqg.js";import"./FSIconCard-CopZY7Mc.js";import"./FSCard-Czht5O4F.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./FSRouterLink-DPG4bpex.js";import"./useColors-BWhAc6hj.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./FSImage-BRxSeNm2.js";import"./FSImageUI-Dgmh9Lc-.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./VImg-CaNpXLnj.js";import"./rounded-CAyt5aWE.js";import"./transition-CF66bC4x.js";import"./index-3iFR3_JY.js";import"./useImages-et-JNlfO.js";import"./composableFactory-CgvDcGkH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSqErqwQ.js";import"./FSSpan-NdrW4Ufv.js";import"./useSlots-BcFBxyLv.js";import"./FSTile-CbY0Bf07.js";import"./FSCheckbox-CMJTx6IY.js";import"./FSCol-DWYCFRJ_.js";import"./useRules-Djw0cvfd.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./density-Bl9AYoQi.js";import"./index-CvTcGn1x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./index-VQR60qMC.js";import"./dashboardTranslation-eKD6mu1k.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Cba2z5b0.js";const C=y({name:"FSDashboardOrganisationTile",components:{FSDashboardOrganisationTileUI:f,FSLoadTile:O},props:{dashboardOrganisationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:i}=k();return V(()=>e.dashboardOrganisationId,()=>{a(e.dashboardOrganisationId)},{immediate:!0}),{props:e,getting:o,entity:i}}});function U(e,a,o,i,B,E){return e.getting?(l(),s(O,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=n=>e.$emit("update:modelValue",n))},null,8,["selectable","modelValue"])):e.entity?(l(),s(f,w({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):T("",!0)}const h=v(C,[["render",U]]);I();const{expect:d,fn:D}=__STORYBOOK_MODULE_TEST__,Ce={title:"Core/Components/Tiles/DashboardOrganisation",component:h,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDashboardOrganisationTile:h},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTile
        v-for="(dashboardOrganisationId, index) in args.values"
        :key="index"
        :dashboardOrganisationId="dashboardOrganisationId"
        href="/"
        v-model="args.selected[index]"
      />
    </div>`})},r={args:{dashboardOrganisationId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":D()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await S(e)),await d(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ue=["Variations","SelectionEmitsOnce"];var p,m,u;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(u=(m=t.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var c,g,b;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(b=(g=r.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};export{r as SelectionEmitsOnce,t as Variations,Ue as __namedExportsOrder,Ce as default};
