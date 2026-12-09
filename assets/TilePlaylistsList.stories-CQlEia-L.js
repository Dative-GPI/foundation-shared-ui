import{ag as U,R as $,ah as B,ai as O,aj as k,aw as D,ak as g,m as y,ao as q,at as R,au as _,av as j,b as A,s as H}from"./iframe-BuabV4aR.js";import{f as M}from"./selection-BmuCEkCz.js";import{a as z,b as I}from"./properties-BMq2UD_t.js";import{F as d}from"./FSPlaylistTileUI-BmAE5dn0.js";import{F as u}from"./FSTileList-DZGMBFSx.js";import{u as K}from"./usePlaylists-BEptPvSg.js";import{C as N}from"./useColors-Bp5teqI9.js";import{L as Y}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-UuEjIDYS.js";import"./FSIcon-L7xyclwD.js";import"./useBreakpoints-CHtCcuGl.js";import"./css-Ct5Cx4CD.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./FSTile-vRHlVrvi.js";import"./FSCard-3HVhtEPx.js";import"./FSRow-YYPS-wX9.js";import"./FSRouterLink-DpY-GFvn.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";import"./FSCheckbox-DYrBPLe7.js";import"./FSSpan-P1VVDxmF.js";import"./useSlots-CXGi5-BT.js";import"./FSCol-6ZnQ5Nna.js";import"./useRules-FU8jjCOW.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./density-CJI9eDgw.js";import"./index-CIX_40UB.js";import"./VLabel-DfLRbPfk.js";import"./VInput-ClyGyYdF.js";import"./index-C-StIGJx.js";import"./transition-zQ425ypI.js";import"./time-CbnU4PcX.js";import"./times-CqUFey1a.js";import"./FSLoader-BORkIKyP.js";import"./elevation-liCdYPpd.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./FSButton-D5PQo3XK.js";import"./FSText-DyAHu9ZO.js";import"./VSlideGroup-CuFLQqvZ.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSSearchField-qvjVInh3.js";import"./FSTextField-BJ2yJvo3.js";import"./FSBaseField-DyliRPQz.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./anchor-0sdB4fbN.js";import"./rounded-CqJzQq8w.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-LqNL-8N0.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-BKx5odvO.js";import"./FSIconCard-BjetUAaT.js";import"./FSImage-C1iyWyP8.js";import"./FSImageUI-DEyxKC_q.js";import"./VImg-DWFuitYq.js";import"./useImages-B_xN8QwN.js";import"./composableFactory-CfbOSGvi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CqtsMFxQ.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-Casr_G12.js";const G=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=K();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Y,playlists:s,ColorEnum:N,fetching:c}}});function J(e,s,l,c,E,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[A(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[R(e.$slots,a,_(j(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(G,[["render",J]]);H();const{expect:Q,fn:W}=__STORYBOOK_MODULE_TEST__,bt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...I([u,d],r),...z(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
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
