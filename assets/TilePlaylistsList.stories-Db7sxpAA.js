import{af as O,Q as _,ag as k,ah as D,ai as q,ay as I,aj as u,m as c,an as g,ao as j,at as A,au as H,av as M,b as R,a7 as z}from"./iframe-C6XcUpek.js";import{f as K}from"./selection-BneK83h5.js";import{a as N,b as Q}from"./properties-Qw-O9fbT.js";import{F as h}from"./FSPlaylistTileUI-Bh5sF__E.js";import{F as E}from"./FSTileList-Bojj171y.js";import{u as Y}from"./usePlaylists-0YfXYwQl.js";import{C as G}from"./useColors-B7w7mNm3.js";import{L as J}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-DM0wKiHj.js";import"./FSIcon-BJ6xlTRl.js";import"./useBreakpoints-jluQhiiN.js";import"./css-DRrVMwlv.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./FSTile-DhdCmAe-.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./FSRouterLink-C1FAT5Cs.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./FSCheckbox-BmW6Tfkg.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./FSCol-D0cfG9wp.js";import"./useRules-BEprJMJf.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./density-BkucZmPB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./index-CQnHMG20.js";import"./transition-CmB_j7Dq.js";import"./time-61J5qwcf.js";import"./times-CqUFey1a.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./FSButton-B20F41Dg.js";import"./FSText-ByvVNocT.js";import"./VSlideGroup-CQDjKM_t.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSSearchField-B6USTu7q.js";import"./FSTextField-CtG38UfA.js";import"./FSBaseField-BGcmCVNx.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./anchor-DV1FndHI.js";import"./rounded-BWTlvFTj.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CuNRufVb.js";import"./FSSimpleTileUI-CqehYOEL.js";import"./FSIconCard-CHNgtWNx.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./VImg-CSoXHrHq.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-7AdV28L9.js";const W=O({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:h,FSTileList:E},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:r,fetching:d}=Y();return _(()=>e.playlistFilters,()=>{r(e.playlistFilters)},{immediate:!0}),{ListDirections:J,playlists:s,ColorEnum:G,fetching:d}}});function X(e,s,r,d,U,ee){const w=g("FSPlaylistTileUI"),B=g("FSTileList");return j(),D(B,c({items:e.playlists,loading:e.fetching,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:e.$props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),q({"item.tile":u(({item:t,toggleSelect:a,direction:p})=>[R(w,c({dashboardsCount:t.dashboards.length,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:(e.$props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":te=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[I(e.$slots,(t,a)=>({name:a,fn:u(p=>[A(e.$slots,a,H(M(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const l=k(W,[["render",X]]);z();const{expect:Z,fn:x}=__STORYBOOK_MODULE_TEST__,bt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:l,tags:["autodocs"],argTypes:{...Q([E,h],l),...N(l)}},o={render:e=>({components:{FSTilePlaylistsList:l},setup(){return{args:e}},template:`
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
}`,...(L=(v=n.parameters)==null?void 0:v.docs)==null?void 0:L.source}}};var P,C,$;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...($=(C=m.parameters)==null?void 0:C.docs)==null?void 0:$.source}}};export{o as Default,i as Selectable,m as SelectionEmitsOnce,n as SingleSelect,Tt as __namedExportsOrder,bt as default};
