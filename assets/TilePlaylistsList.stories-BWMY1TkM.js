import{ag as U,R as $,ah as B,ai as O,aj as k,aw as D,ak as g,m as y,ao as q,at as R,au as _,av as j,b as A,s as H}from"./iframe-CKilQI4c.js";import{f as M}from"./selection-ZqI7wsGE.js";import{a as z,b as I}from"./properties-BMq2UD_t.js";import{F as d}from"./FSPlaylistTileUI-5M0Jcey7.js";import{F as u}from"./FSTileList-TCh0Nv9N.js";import{u as K}from"./usePlaylists-CsyIjKfp.js";import{C as N}from"./useColors-CFEi0U2U.js";import{L as Y}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-1PH1n5Cl.js";import"./FSIcon-BRKRp60x.js";import"./useBreakpoints-DTbx8TBI.js";import"./css-CACgQNej.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./FSTile-BJi2-CmR.js";import"./FSCard-CRAiuq5y.js";import"./FSRow-DCBHNBHG.js";import"./FSRouterLink-Cdem03Sr.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./FSCheckbox-DYsg6zRO.js";import"./FSSpan-Cua4FIjD.js";import"./useSlots-D1QMvMfv.js";import"./FSCol-CZSh5uzs.js";import"./useRules-D-fbIG61.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./density-D8Fs-fK0.js";import"./index-C9d3CDR-.js";import"./VLabel-v9l0qirZ.js";import"./VInput-DvrF___V.js";import"./index-BRZHt_Jf.js";import"./transition-BdvIprwd.js";import"./time-Bv4tNYsQ.js";import"./times-CqUFey1a.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./FSFadeOut-BJF8IKUS.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./FSButton-AWeELm6Z.js";import"./FSText-CIoynTuL.js";import"./VSlideGroup-DBM_t-_x.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSSearchField-BXyyynRy.js";import"./FSTextField-DILkgZzN.js";import"./FSBaseField-yFApXu8A.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./anchor-iU8-btvJ.js";import"./rounded-BtzQ90Ch.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gWD5sSY8.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-DRE_RSwe.js";import"./FSIconCard-BFUT9PLU.js";import"./FSImage-RVek8DBS.js";import"./FSImageUI-DnGkkkGK.js";import"./VImg-Bt9np9iF.js";import"./useImages-CeKglbxY.js";import"./composableFactory-DcW84YF-.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BRw5j_yO.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-DGf_d_0B.js";const G=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=K();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Y,playlists:s,ColorEnum:N,fetching:c}}});function J(e,s,l,c,E,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[A(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[R(e.$slots,a,_(j(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(G,[["render",J]]);H();const{expect:Q,fn:W}=__STORYBOOK_MODULE_TEST__,bt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...I([u,d],r),...z(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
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
