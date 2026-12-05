import{aa as g,Q as y,ag as v,ah as n,m as V,am as T,an as i,a7 as k}from"./iframe-Cj2ttLEu.js";import{f as I}from"./selection-CdW2O3Qg.js";import{_ as w}from"./FSDashboardShallowTileUI-DS5c5z5J.js";import{F as f}from"./FSLoadTile-DJm6ajcD.js";import{a as C}from"./useDashboardShallows-HvXzSU7s.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DDnEHnEw.js";import"./FSIconCard-8pg9lZCK.js";import"./FSCard-CxEDYwGB.js";import"./FSRow-BSlmTsCq.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./FSRouterLink-BFYwQFcw.js";import"./useColors-nOdo2XZ2.js";import"./VProgressCircular-Dhcfg2kl.js";import"./color-Bv9JFTUI.js";import"./intersectionObserver-Dj6ccKpx.js";import"./size-Bbp2depq.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./FSImage-mX7pKVD8.js";import"./FSImageUI-DmaRjYyo.js";import"./FSLoader-B_kONFug.js";import"./elevation-DFd_OhsK.js";import"./VImg-CY5Q6A1W.js";import"./rounded-v9l-in7i.js";import"./transition-CN7hegjx.js";import"./index-BbGajGbl.js";import"./useImages-BGG_Z_GW.js";import"./composableFactory-DT0jZi-t.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cigt_R1y.js";import"./FSSpan-DOE4Ga_2.js";import"./useSlots-BCLRn2H4.js";import"./FSTile-B4YIWYrw.js";import"./FSCheckbox-k4OsyMXy.js";import"./FSCol-DHHZv121.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./density-Dm6Mlz-a.js";import"./index-BUVokY3D.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./index-CrqLqI5l.js";import"./FSChip-DF0gbTwE.js";import"./base-Cw0qdHrJ.js";import"./dashboardTranslation-BPui8vlL.js";import"./pathCrumb-Db-cq5HI.js";const U=g({name:"FSDashboardShallowTile",components:{FSDashboardShallowTileUI:w,FSLoadTile:f},props:{dashboardShallowId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:a,getting:o,entity:s}=C();return y(()=>e.dashboardShallowId,()=>{a(e.dashboardShallowId)},{immediate:!0}),{props:e,getting:o,entity:s}}});function D(e,a,o,s,B,E){return e.getting?(i(),n(f,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.$emit("update:modelValue",r))},null,8,["selectable","modelValue"])):e.entity?(i(),n(w,V({key:1,icon:e.entity.icon,code:e.entity.code,label:e.entity.label,imageId:e.entity.imageId,selectable:e.props.selectable,bottomColor:e.entity.colors,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),null,16,["icon","code","label","imageId","selectable","bottomColor","modelValue"])):T("",!0)}const S=v(U,[["render",D]]);k();const{expect:d,fn:x}=__STORYBOOK_MODULE_TEST__,De={title:"Core/Components/Tiles/DashboardShallow",component:S,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{values:["1","2","3"],selected:[!1,!1,!1]}},render:e=>({components:{FSDashboardShallowTile:S},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardShallowTile
        v-for="(dashboardShallowId, index) in args.values"
        :key="index"
        :dashboardShallowId="dashboardShallowId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},l={args:{dashboardShallowId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":x()},play:async({canvasElement:e,userEvent:a,args:o})=>{await a.click(await I(e)),await d(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(o["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},xe=["Variations","SelectionEmitsOnce"];var p,m,u;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
    components: { FSDashboardShallowTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSDashboardShallowTile
        v-for="(dashboardShallowId, index) in args.values"
        :key="index"
        :dashboardShallowId="dashboardShallowId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(u=(m=t.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var c,h,b;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    dashboardShallowId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(b=(h=l.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};export{l as SelectionEmitsOnce,t as Variations,xe as __namedExportsOrder,De as default};
