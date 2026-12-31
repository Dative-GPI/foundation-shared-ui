import{ah as B,K as U,am as $,an as O,ao as k,aB as D,ap as g,m as y,at as q,ay as A,az as _,aA as z,b as H,s as K}from"./iframe-QyqT_2C4.js";import{f as M}from"./selection-B4yXLYS3.js";import{a as R,b as j}from"./properties-BMq2UD_t.js";import{F as d}from"./FSPlaylistTileUI-DSBpP9vb.js";import{F as u}from"./FSTileList-Bbgr9u-h.js";import{u as I}from"./usePlaylists-DrlfNQaJ.js";import{C as N}from"./useColors-ZRmFGePm.js";import{L as Y}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-LFApneuQ.js";import"./FSIcon-DWFB6_mQ.js";import"./useBreakpoints-DNvbRGDk.js";import"./css-1aRicoCy.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./FSTile-CGY74YKy.js";import"./FSCard-DScNKM0y.js";import"./FSRow-xJ-qW8-Z.js";import"./FSRouterLink-5sxPwtsQ.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./FSCheckbox-C4Hglay9.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSCol-DMOCFiX8.js";import"./useRules-DQKIhHe6.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./density-Dcin4X7K.js";import"./index-BTb9hcEt.js";import"./VLabel-ByE3ndDs.js";import"./VInput-CcJGcy18.js";import"./index-BJpyORQ1.js";import"./transition-CjAUwc8X.js";import"./time-CL-oOhFr.js";import"./times-CqUFey1a.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./FSFadeOut-DspUgE_n.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./FSButton-YORmWKyJ.js";import"./FSText-D3E8ajF9.js";import"./VSlideGroup-CLlwZa_P.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSSearchField-BqdP2IoP.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-CEDIbTKh.js";import"./FSIconCard-DZIgHLAP.js";import"./FSImage-h31fZ2ZV.js";import"./FSImageUI-DsRk8HYl.js";import"./VImg-fqzqBs6j.js";import"./useImages-BuJqI5a_.js";import"./composableFactory-C8FDmN3y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BNfzEUgq.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-Cy2IbiE0.js";const G=B({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=I();return U(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Y,playlists:s,ColorEnum:N,fetching:c}}});function J(e,s,l,c,w,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[H(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[A(e.$slots,a,_(z(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=$(G,[["render",J]]);K();const{expect:Q,fn:W}=__STORYBOOK_MODULE_TEST__,Ft={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...j([u,d],r),...R(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},m={args:{selectable:!0,modelValue:[],playlistFilters:{},"onUpdate:modelValue":W()},play:async({canvasElement:e,userEvent:s,args:l})=>{await s.click(await M(e)),await Q(l["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},Tt=["Default","Selectable","SingleSelect","SelectionEmitsOnce"];var S,f,V;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(P=(L=n.parameters)==null?void 0:L.docs)==null?void 0:P.source}}};var h,C,E;m.parameters={...m.parameters,docs:{...(h=m.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(E=(C=m.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};export{o as Default,i as Selectable,m as SelectionEmitsOnce,n as SingleSelect,Tt as __namedExportsOrder,Ft as default};
