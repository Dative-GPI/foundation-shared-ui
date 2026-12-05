import{aa as U,Q as $,af as B,ag as O,ah as k,au as D,ai as g,m as y,am as q,ar as _,as as A,at as H,b as M,a7 as R}from"./iframe-CqaQTXhi.js";import{f as j}from"./selection-BCjvknBL.js";import{a as z,b as I}from"./properties-Qw-O9fbT.js";import{F as d}from"./FSPlaylistTileUI-BQPbWpfP.js";import{F as u}from"./FSTileList-B_UAPjYl.js";import{u as K}from"./usePlaylists-bDMnkHjI.js";import{C as N}from"./useColors-CW83VpO0.js";import{L as Q}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-rSf8AE7U.js";import"./FSIcon-BsqnJI98.js";import"./useBreakpoints-7I0ayDPc.js";import"./css-CTi5GDz8.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./FSTile-Dw_6_bqO.js";import"./FSCard-DJEuwrFk.js";import"./FSRow-KyG-G4t4.js";import"./FSRouterLink-Bcec8x0Q.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./FSCheckbox-rhLLa7bD.js";import"./FSSpan-Cigt6HQ5.js";import"./useSlots-j8gPBmhn.js";import"./FSCol-Cwu5D1SH.js";import"./useRules-GoBI7Ym2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./density-HjwagAH_.js";import"./index-CMGC8Mb5.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./index-GbsXjlHU.js";import"./transition-cZksfqAw.js";import"./time-o2J_jpBH.js";import"./times-CqUFey1a.js";import"./FSLoader-Cn4ADndb.js";import"./elevation-DTU_jagA.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./FSButton-DCNW1ZiI.js";import"./FSText-D37cMHUP.js";import"./VSlideGroup-BwcSqDQX.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSSearchField-Wm6K5J4p.js";import"./FSTextField-CyLMPtJU.js";import"./FSBaseField-DvrmTAzk.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cqbt-H4n.js";import"./FSSimpleTileUI-4MBIhhMn.js";import"./FSIconCard-I8wtYV9R.js";import"./FSImage-BKJEq3zw.js";import"./FSImageUI-BIMNX4JA.js";import"./VImg-Cp6dxyK8.js";import"./useImages-BzI7XPWC.js";import"./composableFactory-BlDK59NH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C1SkQV_7.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-BD9mHHcQ.js";const Y=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=K();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Q,playlists:s,ColorEnum:N,fetching:c}}});function G(e,s,l,c,w,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[M(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[_(e.$slots,a,A(H(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(Y,[["render",G]]);R();const{expect:J,fn:W}=__STORYBOOK_MODULE_TEST__,Vt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...I([u,d],r),...z(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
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
