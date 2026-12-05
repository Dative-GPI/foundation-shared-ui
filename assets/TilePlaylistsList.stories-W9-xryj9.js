import{ag as U,Q as $,ah as B,ai as O,aj as k,aw as D,ak as g,m as y,ao as q,at as _,au as j,av as A,b as H,a9 as M}from"./iframe-ChWg1bO0.js";import{f as R}from"./selection-Bn2SdQqK.js";import{a as z,b as I}from"./properties-Bh9z9y1n.js";import{F as d}from"./FSPlaylistTileUI-qObCOG-w.js";import{F as u}from"./FSTileList-BEwg-iei.js";import{u as K}from"./usePlaylists-DIRjCfEQ.js";import{C as N}from"./useColors-is7B3m9j.js";import{L as Q}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-DvNtNvkR.js";import"./FSIcon-Bp3sTx73.js";import"./useBreakpoints-CwUsbGmo.js";import"./css-COcwi08l.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./FSTile-RKM1Dnuc.js";import"./FSCard-B5u5-E6q.js";import"./FSRow-BXp5ti0G.js";import"./FSRouterLink-CF3ryPgf.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";import"./FSCheckbox-CIwd1V_q.js";import"./FSSpan-77fyAZvC.js";import"./useSlots-DBH3ABeW.js";import"./FSCol-COe1NFk4.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./density-OKRASUA3.js";import"./index-DhraZP1z.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./index-rGAyaoUO.js";import"./transition-DD5wxsg9.js";import"./time-DkL-iQgg.js";import"./times-CqUFey1a.js";import"./FSLoader-g1qUD_xw.js";import"./elevation-DiSDk9It.js";import"./FSFadeOut-DQpD8SKh.js";import"./FSSlideGroup-DuOnX67f.js";import"./FSButtonNextIcon-BDvP7Ief.js";import"./FSButton-BMjJkItZ.js";import"./FSText-jFLrOBk9.js";import"./VSlideGroup-DsiII2Cc.js";import"./group-DT13Ga8j.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./FSSearchField-DC-5lJLz.js";import"./FSTextField-BGq8d6Ay.js";import"./FSBaseField-DFU7FU2i.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./anchor-CQZdfAWC.js";import"./rounded-BtWJHexY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C3GIxot4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DPanDaW9.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-BVWsgJb3.js";import"./FSIconCard-D9YxgpgX.js";import"./FSImage-C5_6zqyA.js";import"./FSImageUI-B73LTKgq.js";import"./VImg-C0XMNFpw.js";import"./useImages-espLT7Nm.js";import"./composableFactory-_-_URc74.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQBWLJw3.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-DUUtR_BO.js";const Y=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=K();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Q,playlists:s,ColorEnum:N,fetching:c}}});function G(e,s,l,c,E,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[H(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[_(e.$slots,a,j(A(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(Y,[["render",G]]);M();const{expect:J,fn:W}=__STORYBOOK_MODULE_TEST__,bt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...I([u,d],r),...z(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},m={args:{selectable:!0,modelValue:[],playlistFilters:{},"onUpdate:modelValue":W()},play:async({canvasElement:e,userEvent:s,args:l})=>{await s.click(await R(e)),await J(l["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},Ft=["Default","Selectable","SingleSelect","SelectionEmitsOnce"];var S,f,V;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
