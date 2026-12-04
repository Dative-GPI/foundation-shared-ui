import{aa as O,Q as _,ag as k,ah as D,ai as q,ay as I,aj as u,m as c,an as g,ao as j,at as A,au as H,av as M,b as R,a7 as z}from"./iframe-DlyuLlRf.js";import{f as K}from"./selection-DwTGYA4p.js";import{a as N,b as Q}from"./properties-Qw-O9fbT.js";import{F as E}from"./FSPlaylistTileUI-C_QYpbOG.js";import{F as U}from"./FSTileList-Fu9wMY2c.js";import{u as Y}from"./usePlaylists-B6Hegmv0.js";import{C as G}from"./useColors-DM2uc4hv.js";import{L as J}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-BpURgcoJ.js";import"./FSIcon-CkifHRCh.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./css-b9clbzqz.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSTile-D1hlQUaP.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./FSRouterLink-EjJeIo1b.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./FSCheckbox-CBr7kngP.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSCol-CyS6Xbs4.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./density-CYCKSToe.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./index-USpEXbTj.js";import"./transition-DHy3m992.js";import"./time-nRWAlk5e.js";import"./times-CqUFey1a.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./FSButton-BWw-DcjC.js";import"./FSText-BA6K_Ux5.js";import"./VSlideGroup-DFlbS9hc.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSSearchField-LuJfotqm.js";import"./FSTextField-D0PPDsxX.js";import"./FSBaseField-CWq941Es.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./anchor-CrqI_jVN.js";import"./rounded-D8D6MXVY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./forwardRefs-C-GTDzx5.js";import"./index-9C63Hyvt.js";import"./FSSimpleTileUI-BeniS4fv.js";import"./FSIconCard-DkaC9tyb.js";import"./FSImage-CIjApbRI.js";import"./FSImageUI-ClS-Pgwn.js";import"./VImg-BZ0w_P65.js";import"./useImages-CfY4_wou.js";import"./composableFactory-BQZCttSA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ycIj4La3.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-C3ObeiEv.js";const W=O({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:E,FSTileList:U},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:r,fetching:d}=Y();return _(()=>e.playlistFilters,()=>{r(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:J,playlists:s,ColorEnum:G,fetching:d}}});function X(e,s,r,d,w,ee){const $=g("FSPlaylistTileUI"),B=g("FSTileList");return j(),D(B,c({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),q({"item.tile":u(({item:t,toggleSelect:a,direction:p})=>[R($,c({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":te=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[I(e.$slots,(t,a)=>({name:a,fn:u(p=>[A(e.$slots,a,H(M(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const l=k(W,[["render",X]]);z();const{expect:Z,fn:x}=__STORYBOOK_MODULE_TEST__,Tt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:l,tags:["autodocs"],argTypes:{...Q([U,E],l),...N(l)}},o={render:e=>({components:{FSTilePlaylistsList:l},setup(){return{args:e}},template:`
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
