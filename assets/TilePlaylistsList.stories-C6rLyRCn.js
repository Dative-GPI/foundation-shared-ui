import{af as O,Q as _,ag as k,ah as D,ai as q,ay as I,aj as u,m as c,an as g,ao as j,at as A,au as H,av as M,b as R,a7 as z}from"./iframe-BA4YvDXV.js";import{f as K}from"./selection-B5SmPOXJ.js";import{a as N,b as Q}from"./properties-Qw-O9fbT.js";import{F as E}from"./FSPlaylistTileUI-Cm_DU6UK.js";import{F as U}from"./FSTileList-CtG19ea4.js";import{u as Y}from"./usePlaylists-CFM4b6xV.js";import{C as G}from"./useColors-Qw2_e5NM.js";import{L as J}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-DIslaWSz.js";import"./FSIcon-BAj-WuY7.js";import"./useBreakpoints-uE1swXB9.js";import"./css-Dv8y04Ht.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSTile-D8xU-9xf.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./FSRouterLink-CSHEO-RV.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./FSCheckbox-CUbUlTBh.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./FSCol-BkhUY45U.js";import"./useRules-KhHjjM_C.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./density-DK8SSnBf.js";import"./index-BDQp_OpT.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./index-TAvX5UWw.js";import"./transition-9__N8JpF.js";import"./time-1C_CspYN.js";import"./times-CqUFey1a.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./FSButton-Dr79wryi.js";import"./FSText-vlW3Hdvx.js";import"./VSlideGroup-B0fOBuHd.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSSearchField-BfwWL2AK.js";import"./FSTextField-DLxNFMCw.js";import"./FSBaseField-9KDtNB4R.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";import"./FSSimpleTileUI-BhxVltiI.js";import"./FSIconCard-DZDghA4P.js";import"./FSImage-CvnxvP9S.js";import"./FSImageUI-DCLfBXnO.js";import"./VImg-BcS9Qjd9.js";import"./useImages-CFcpUKja.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnZISbPR.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-3kTyIQyU.js";const W=O({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:E,FSTileList:U},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:r,fetching:d}=Y();return _(()=>e.playlistFilters,()=>{r(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:J,playlists:s,ColorEnum:G,fetching:d}}});function X(e,s,r,d,w,ee){const $=g("FSPlaylistTileUI"),B=g("FSTileList");return j(),D(B,c({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),q({"item.tile":u(({item:t,toggleSelect:a,direction:p})=>[R($,c({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":te=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[I(e.$slots,(t,a)=>({name:a,fn:u(p=>[A(e.$slots,a,H(M(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const l=k(W,[["render",X]]);z();const{expect:Z,fn:x}=__STORYBOOK_MODULE_TEST__,bt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:l,tags:["autodocs"],argTypes:{...Q([U,E],l),...N(l)}},o={render:e=>({components:{FSTilePlaylistsList:l},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{}}},i={render:e=>({components:{FSTilePlaylistsList:l},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0}},n={render:e=>({components:{FSTilePlaylistsList:l},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},m={args:{selectable:!0,modelValue:[],playlistFilters:{},"onUpdate:modelValue":x()},play:async({canvasElement:e,userEvent:s,args:r})=>{await s.click(await K(e)),await Z(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},Tt=["Default","Selectable","SingleSelect","SelectionEmitsOnce"];var S,y,f;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(f=(y=o.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var F,V,b;i.parameters={...i.parameters,docs:{...(F=i.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(b=(V=i.parameters)==null?void 0:V.docs)==null?void 0:b.source}}};var T,v,L;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(L=(v=n.parameters)==null?void 0:v.docs)==null?void 0:L.source}}};var P,C,h;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(h=(C=m.parameters)==null?void 0:C.docs)==null?void 0:h.source}}};export{o as Default,i as Selectable,m as SelectionEmitsOnce,n as SingleSelect,Tt as __namedExportsOrder,bt as default};
