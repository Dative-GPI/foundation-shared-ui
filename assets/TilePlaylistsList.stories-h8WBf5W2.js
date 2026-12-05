import{aa as U,Q as $,af as B,ag as O,ah as k,au as D,ai as g,m as y,am as q,ar as _,as as A,at as H,b as M,a7 as R}from"./iframe-BZxavCRf.js";import{f as j}from"./selection-DlFeMcnB.js";import{a as z,b as I}from"./properties-Qw-O9fbT.js";import{F as d}from"./FSPlaylistTileUI-CA4ayhR4.js";import{F as u}from"./FSTileList-B7-WdITJ.js";import{u as K}from"./usePlaylists-CKJBjdGS.js";import{C as N}from"./useColors-BLLxtA7t.js";import{L as Q}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-DGkUgKIK.js";import"./FSIcon-BcAJg67h.js";import"./useBreakpoints-Tne4Lq1B.js";import"./css-E5CjE1ac.js";import"./VIcon-BI2tm2Vi.js";import"./color-C9_cIWFp.js";import"./size-NRX1d6RP.js";import"./FSTile-Bmfkm0uS.js";import"./FSCard--bR-FrhF.js";import"./FSRow-CY84yEQi.js";import"./FSRouterLink-CI7iuyml.js";import"./VProgressCircular-DTs9W1xD.js";import"./intersectionObserver-CbNC3_ba.js";import"./FSCheckbox-D2V0bl9_.js";import"./FSSpan-BCBhT3KO.js";import"./useSlots-DsjYBm-Z.js";import"./FSCol-CUsSAbns.js";import"./useRules-CFsXxy-b.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./density-D5kwS2sX.js";import"./index-BcEGx48X.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./index-CiE2Z3PH.js";import"./transition-xNGgt7aB.js";import"./time-lfDLY22d.js";import"./times-CqUFey1a.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./FSFadeOut-CbXTwfjp.js";import"./FSSlideGroup-o7j4Tdow.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./FSButton-DNCgQfvQ.js";import"./FSText-BAeVnxsh.js";import"./VSlideGroup-YBkeJ-PR.js";import"./group-CKOpnvAN.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./FSSearchField-7Uyby4vH.js";import"./FSTextField-B51kAfcL.js";import"./FSBaseField-B5nHxDqw.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./anchor-DdgIBpXv.js";import"./rounded-DOIC99Ya.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BBa1aQ21.js";import"./FSSimpleTileUI-CbEZOJ8a.js";import"./FSIconCard-Dfoj1Lmn.js";import"./FSImage-TjU0hctg.js";import"./FSImageUI-C3jRlVh-.js";import"./VImg-CaiQLn-k.js";import"./useImages-l9TsweMD.js";import"./composableFactory-Ck5ARvwu.js";import"./base-CmdGny12.js";import"./useAppAuthToken-uhkXMxPA.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-BLNX-LDE.js";const Y=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=K();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Q,playlists:s,ColorEnum:N,fetching:c}}});function G(e,s,l,c,w,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[M(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[_(e.$slots,a,A(H(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(Y,[["render",G]]);R();const{expect:J,fn:W}=__STORYBOOK_MODULE_TEST__,Vt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...I([u,d],r),...z(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},m={args:{selectable:!0,modelValue:[],playlistFilters:{},"onUpdate:modelValue":W()},play:async({canvasElement:e,userEvent:s,args:l})=>{await s.click(await j(e)),await J(l["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},bt=["Default","Selectable","SingleSelect","SelectionEmitsOnce"];var S,f,V;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
