import{aa as U,Q as $,ag as B,ah as O,ai as k,av as D,aj as g,m as y,an as q,as as _,at as j,au as A,b as H,a7 as M}from"./iframe-B-aTjdgU.js";import{f as R}from"./selection-C7rg7HsT.js";import{a as z,b as I}from"./properties-Qw-O9fbT.js";import{F as d}from"./FSPlaylistTileUI-Dy_K7xAm.js";import{F as u}from"./FSTileList-3WdH43fw.js";import{u as K}from"./usePlaylists-B32lLjZJ.js";import{C as N}from"./useColors-CjhsT2PJ.js";import{L as Q}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-5gZ3J0ff.js";import"./FSIcon-kYxhQpBa.js";import"./useBreakpoints-BUlwDCMl.js";import"./css-B_AZAk4r.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSTile-CHSlCXv8.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./FSCheckbox-DFocgNdJ.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./FSCol-CbFaK-Y1.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./density-CdvoM63E.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./index-DFnmWODV.js";import"./transition-6b1RHmDX.js";import"./time-VB47T_lz.js";import"./times-CqUFey1a.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSButton-CnMC0QuD.js";import"./FSText-C9yQxUsL.js";import"./VSlideGroup-D1WRucuF.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSSearchField-CFXJchDd.js";import"./FSTextField-CFF1H_s6.js";import"./FSBaseField-DTaVVJzy.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./anchor-CUFzslut.js";import"./rounded-Da_MCWre.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-X_8bFy3h.js";import"./FSSimpleTileUI-BKMTE8CP.js";import"./FSIconCard-N0xWBtB3.js";import"./FSImage-Cp34fl0m.js";import"./FSImageUI-BG-m5gxK.js";import"./VImg-PXy5QiD8.js";import"./useImages-CfGbAlVp.js";import"./composableFactory-Cvrq7u9E.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DBUnenEz.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-xj8-rbMS.js";const Y=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=K();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Q,playlists:s,ColorEnum:N,fetching:c}}});function G(e,s,l,c,w,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[H(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[_(e.$slots,a,j(A(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(Y,[["render",G]]);M();const{expect:J,fn:W}=__STORYBOOK_MODULE_TEST__,Vt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...I([u,d],r),...z(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},m={args:{selectable:!0,modelValue:[],playlistFilters:{},"onUpdate:modelValue":W()},play:async({canvasElement:e,userEvent:s,args:l})=>{await s.click(await R(e)),await J(l["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},bt=["Default","Selectable","SingleSelect","SelectionEmitsOnce"];var S,f,V;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(E=(C=m.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};export{o as Default,i as Selectable,m as SelectionEmitsOnce,n as SingleSelect,bt as __namedExportsOrder,Vt as default};
