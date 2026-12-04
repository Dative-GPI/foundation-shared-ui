import{aa as O,Q as _,ag as k,ah as D,ai as q,ay as I,aj as u,m as c,an as g,ao as j,at as A,au as H,av as M,b as R,a7 as z}from"./iframe-BaLUPea1.js";import{f as K}from"./selection-ev4clXKE.js";import{a as N,b as Q}from"./properties-Qw-O9fbT.js";import{F as E}from"./FSPlaylistTileUI-QYMiSlGv.js";import{F as U}from"./FSTileList-CXoprgHd.js";import{u as Y}from"./usePlaylists-BoNiSds_.js";import{C as G}from"./useColors-DQuKylj3.js";import{L as J}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-CMSMXl9o.js";import"./FSIcon-DaXlGfLM.js";import"./useBreakpoints-mHBqkfQZ.js";import"./css-C8MPQhzd.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./FSTile-s91BNRLz.js";import"./FSCard-DghSOp7A.js";import"./FSRow-DEtD5hfe.js";import"./FSRouterLink-5eAAfS-F.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./FSCheckbox-xRO4DLnd.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./FSCol-dFQJg_tX.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./density-BO_3Fu6Z.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./index-Bvdor4wQ.js";import"./transition-BGx4dyRK.js";import"./time-mwo0bXzl.js";import"./times-CqUFey1a.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSButton-4CHE5SBg.js";import"./FSText-D9E-gXV9.js";import"./VSlideGroup-BvBP9dxP.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSSearchField-tpedk0Tb.js";import"./FSTextField-IaYCJNe9.js";import"./FSBaseField-B3auIiMI.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./anchor-B2pFNVeY.js";import"./rounded-BmqS52hG.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-hogOzKZg.js";import"./forwardRefs-C-GTDzx5.js";import"./index-5jHbMU5G.js";import"./FSSimpleTileUI-dW6RA9WO.js";import"./FSIconCard-CK3ObY3Q.js";import"./FSImage-BsYeGg4-.js";import"./FSImageUI-ve9H5vtU.js";import"./VImg-CDlrZXeL.js";import"./useImages-BAwD4oDa.js";import"./composableFactory-BGKFFg4n.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaYE9mXo.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-D7_ACz97.js";const W=O({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:E,FSTileList:U},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:r,fetching:d}=Y();return _(()=>e.playlistFilters,()=>{r(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:J,playlists:s,ColorEnum:G,fetching:d}}});function X(e,s,r,d,w,ee){const $=g("FSPlaylistTileUI"),B=g("FSTileList");return j(),D(B,c({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),q({"item.tile":u(({item:t,toggleSelect:a,direction:p})=>[R($,c({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":te=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[I(e.$slots,(t,a)=>({name:a,fn:u(p=>[A(e.$slots,a,H(M(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const l=k(W,[["render",X]]);z();const{expect:Z,fn:x}=__STORYBOOK_MODULE_TEST__,Tt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:l,tags:["autodocs"],argTypes:{...Q([U,E],l),...N(l)}},o={render:e=>({components:{FSTilePlaylistsList:l},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},m={args:{selectable:!0,modelValue:[],playlistFilters:{},"onUpdate:modelValue":x()},play:async({canvasElement:e,userEvent:s,args:r})=>{await s.click(await K(e)),await Z(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},vt=["Default","Selectable","SingleSelect","SelectionEmitsOnce"];var S,y,f;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(h=(C=m.parameters)==null?void 0:C.docs)==null?void 0:h.source}}};export{o as Default,i as Selectable,m as SelectionEmitsOnce,n as SingleSelect,vt as __namedExportsOrder,Tt as default};
