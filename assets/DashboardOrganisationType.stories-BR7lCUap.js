import{af as c,R as b,Q as T,ag as f,ah as n,m as O,am as h,an as s,ao as p}from"./iframe-Mi2eNX2m.js";import{F as v}from"./FSDashboardOrganisationTypeTileUI-BdEXzA_S.js";import{F as I}from"./FSLoadTile-CelMzX1v.js";import{a as V}from"./useDashboardOrganisationTypes-BiYKHYa1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DqoI4nFa.js";import"./FSIconCard-wnOITo50.js";import"./FSCard-Bi3yHnRH.js";import"./FSRow-DwHOXwQy.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSRouterLink-rgKTqnzA.js";import"./useColors-ID7wYEyi.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./FSImage-CbzcFN-0.js";import"./FSImageUI-Qppxf8Be.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./VImg-B6n46JUy.js";import"./rounded-SLYbuqW-.js";import"./transition-Bz-WQG0V.js";import"./index-KutvwFBR.js";import"./useImages-Dg9_lXRg.js";import"./composableFactory-BBkt5JTg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DCeUWmCy.js";import"./FSSpan-BB0fkNzc.js";import"./useSlots-SJVUhN_d.js";import"./FSTile-CVnAWut0.js";import"./FSCheckbox-DJYKeBtY.js";import"./FSCol-BOD_w1bJ.js";import"./useRules-C18I3UL8.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./density-DwCNQOys.js";import"./index-Ds3Rk0Uz.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./index-DzpMdIL-.js";import"./FSChip-Dz4qtTIg.js";import"./dashboardTranslation-BwTImyt6.js";import"./base-BYKcgPof.js";const F=c({name:"FSDashboardOrganisationTypeTile",components:{FSDashboardOrganisationTypeTileUI:v,FSLoadTile:I},props:{dashboardOrganisationTypeId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},setup(e){const{get:a,getting:t,entity:i}=V();return b(()=>{a(e.dashboardOrganisationTypeId)}),T(()=>e.dashboardOrganisationTypeId,()=>{a(e.dashboardOrganisationTypeId)}),{getting:t,entity:i}}});function S(e,a,t,i,k,$){const u=s("FSLoadTile"),y=s("FSDashboardOrganisationTypeTileUI");return e.getting?(p(),n(u,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(p(),n(y,O({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,selectable:e.$props.selectable,bottomColor:e.entity.colors,modelValue:e.$props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["code","icon","label","imageId","selectable","bottomColor","modelValue"])):h("",!0)}const g=f(F,[["render",S]]),ve={title:"Core/Components/Tiles/DashboardOrganisationType",component:g,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDashboardOrganisationTypeTile:g},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardOrganisationTypeTile
        v-for="(dashboardOrganisationTypeId, index) in args.values"
        :key="index"
        :dashboardOrganisationTypeId="dashboardOrganisationTypeId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},Ie=["Variations"];var l,d,m;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(m=(d=o.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};export{o as Variations,Ie as __namedExportsOrder,ve as default};
