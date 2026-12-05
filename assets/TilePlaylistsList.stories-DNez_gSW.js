import{aa as U,Q as $,af as B,ag as O,ah as k,au as D,ai as g,m as y,am as q,ar as _,as as A,at as H,b as M,a7 as R}from"./iframe-m08o5kpZ.js";import{f as j}from"./selection-BTxlif5S.js";import{a as z,b as I}from"./properties-Qw-O9fbT.js";import{F as d}from"./FSPlaylistTileUI-udOpuADV.js";import{F as u}from"./FSTileList-CaulUp1r.js";import{u as K}from"./usePlaylists-DCPA4pyu.js";import{C as N}from"./useColors-VFE5FEy3.js";import{L as Q}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-g4Hg7RHV.js";import"./FSIcon--LO4mLZP.js";import"./useBreakpoints-DJoKUrd3.js";import"./css-BGmNJHgH.js";import"./VIcon-D6xuc32a.js";import"./color-0cJ2hAOZ.js";import"./size-BGGIitHm.js";import"./FSTile-CVhTtUbx.js";import"./FSCard-DX_IczFk.js";import"./FSRow-B-YPupWd.js";import"./FSRouterLink-B5YKTMa9.js";import"./VProgressCircular-Dez56JIs.js";import"./intersectionObserver-DKEwcNCo.js";import"./FSCheckbox-B-WfJmRB.js";import"./FSSpan-DvAfbAg3.js";import"./useSlots-BVLtknpd.js";import"./FSCol-DAjYLgeg.js";import"./useRules-BY99r-tG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./density-ZsICmP2G.js";import"./index-CT1GKIer.js";import"./VLabel-CZmQ-LkE.js";import"./VInput-CW1Ju9Ae.js";import"./index-CUJJFIT2.js";import"./transition-CFNV2pCy.js";import"./time-Dga7M6Ko.js";import"./times-CqUFey1a.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./FSFadeOut-BH871G6E.js";import"./FSSlideGroup-DhViSbW5.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./FSButton-h8Qpb26F.js";import"./FSText-CgOKhj6k.js";import"./VSlideGroup-BexqpcJi.js";import"./group-B6tj1D2u.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSSearchField-W9lwc_FS.js";import"./FSTextField-D2Ee3iEd.js";import"./FSBaseField-DRIwrBIo.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./anchor-DFSB0mSO.js";import"./rounded-Cm2f7gqg.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gl0j5S3a.js";import"./FSSimpleTileUI-BM7xVND6.js";import"./FSIconCard-4AC4HnCa.js";import"./FSImage-6fErMPSm.js";import"./FSImageUI-DAplvla-.js";import"./VImg-CzW4H3h-.js";import"./useImages-DiCmHzKb.js";import"./composableFactory-Cbe67x2X.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BKkcV2Ol.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-brxmq45a.js";const Y=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=K();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Q,playlists:s,ColorEnum:N,fetching:c}}});function G(e,s,l,c,w,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[M(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[_(e.$slots,a,A(H(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(Y,[["render",G]]);R();const{expect:J,fn:W}=__STORYBOOK_MODULE_TEST__,Vt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...I([u,d],r),...z(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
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
