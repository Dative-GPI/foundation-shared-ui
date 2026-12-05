import{ag as U,R as $,ah as B,ai as O,aj as k,aw as D,ak as g,m as y,ao as q,at as R,au as _,av as j,b as A,s as H}from"./iframe-BjKqRKjf.js";import{f as M}from"./selection-C3KxnJTe.js";import{a as z,b as I}from"./properties-Bh9z9y1n.js";import{F as d}from"./FSPlaylistTileUI-kGsnHtgQ.js";import{F as u}from"./FSTileList-D8VksT-j.js";import{u as K}from"./usePlaylists-BV1oede6.js";import{C as N}from"./useColors-8Q79w0Aq.js";import{L as Y}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-YIvUehY_.js";import"./FSIcon-DiTzNv1a.js";import"./useBreakpoints-DAjHR5jx.js";import"./css-CxSVYPaV.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./FSTile-DHzC5DWt.js";import"./FSCard-QsgI82m7.js";import"./FSRow-db5Savue.js";import"./FSRouterLink-DR1lI0mp.js";import"./VProgressCircular-BM9FaBBs.js";import"./intersectionObserver-CnXGshdi.js";import"./FSCheckbox-Dpwr0o8F.js";import"./FSSpan-CptWd6s3.js";import"./useSlots-_VsQYTYt.js";import"./FSCol-CCdNWctZ.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./density-DFlYXXFG.js";import"./index-7YoCBqbs.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./index-DLxzKD-b.js";import"./transition-DYJ_HvHG.js";import"./time-BsLgJyQW.js";import"./times-CqUFey1a.js";import"./FSLoader-DTUki_Gf.js";import"./elevation-hXkfG4lr.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./FSButton-C7hepGYw.js";import"./FSText-59EQn7HA.js";import"./VSlideGroup-gFlpt_9Z.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSSearchField-BSh1OvWk.js";import"./FSTextField-pnRmGB5F.js";import"./FSBaseField-DhCOOgo7.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./anchor-yCZ_Od4W.js";import"./rounded-ClhruRe4.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p-48zu_S.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dx9YzAaq.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-Czgr1chY.js";import"./FSIconCard-C5BEcIte.js";import"./FSImage-B9T_qZBL.js";import"./FSImageUI-DGWvu9yq.js";import"./VImg-C0lXfi3g.js";import"./useImages-1z37qfA6.js";import"./composableFactory-Ej_dOVWv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CswtcN0c.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-B33pfLFc.js";const G=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=K();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Y,playlists:s,ColorEnum:N,fetching:c}}});function J(e,s,l,c,E,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[A(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[R(e.$slots,a,_(j(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(G,[["render",J]]);H();const{expect:Q,fn:W}=__STORYBOOK_MODULE_TEST__,bt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...I([u,d],r),...z(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{}}},i={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0}},n={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},m={args:{selectable:!0,modelValue:[],playlistFilters:{},"onUpdate:modelValue":W()},play:async({canvasElement:e,userEvent:s,args:l})=>{await s.click(await M(e)),await Q(l["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},Ft=["Default","Selectable","SingleSelect","SelectionEmitsOnce"];var S,f,V;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTilePlaylistsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    playlistFilters: {},
  },
}`,...(V=(f=o.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};var b,F,T;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTilePlaylistsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    playlistFilters: {},
    selectable: true,
  },
}`,...(T=(F=i.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var v,L,P;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTilePlaylistsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    playlistFilters: {},
    selectable: true,
    singleSelect: true,
  },
}`,...(P=(L=n.parameters)==null?void 0:L.docs)==null?void 0:P.source}}};var h,C,w;m.parameters={...m.parameters,docs:{...(h=m.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    selectable: true,
    modelValue: [],
    playlistFilters: {},
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
  }
}`,...(w=(C=m.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};export{o as Default,i as Selectable,m as SelectionEmitsOnce,n as SingleSelect,Ft as __namedExportsOrder,bt as default};
