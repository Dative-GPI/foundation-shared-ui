import{a as U,b as B}from"./properties-Qw-O9fbT.js";import{F as P}from"./FSPlaylistTileUI-CEWtWaPd.js";import{F as v}from"./FSTileList-DBKE4R6w.js";import{af as q,Q as w,ag as D,ah as E,ai as I,ay as j,aj as d,m as u,an as c,ao as k,at as A,au as O,av as z,b as M}from"./iframe-Mi2eNX2m.js";import{u as N}from"./usePlaylists-C67xjPSV.js";import{C as Q}from"./useColors-ID7wYEyi.js";import{L as R}from"./lists-Dmp0D7yf.js";import"./FSIconCheck-BIIuhy3D.js";import"./FSIcon-y6WkFsx5.js";import"./useBreakpoints-C_woxSra.js";import"./css-CPtEQI-m.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./FSTile-CVnAWut0.js";import"./FSCard-Bi3yHnRH.js";import"./FSRow-DwHOXwQy.js";import"./FSRouterLink-rgKTqnzA.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./FSCheckbox-DJYKeBtY.js";import"./FSSpan-BB0fkNzc.js";import"./useSlots-SJVUhN_d.js";import"./FSCol-BOD_w1bJ.js";import"./useRules-C18I3UL8.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./density-DwCNQOys.js";import"./index-Ds3Rk0Uz.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./index-DzpMdIL-.js";import"./transition-Bz-WQG0V.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./FSButton-AWxWEMZe.js";import"./FSText-nAnQandJ.js";import"./VSlideGroup-Ojf8MK3G.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSSearchField-DEKxMiYQ.js";import"./FSTextField-D4hvv6fX.js";import"./FSBaseField-hVnOEn1q.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./anchor-q-uUiDsq.js";import"./rounded-SLYbuqW-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D61k8P8W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-KutvwFBR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DqoI4nFa.js";import"./FSIconCard-wnOITo50.js";import"./FSImage-CbzcFN-0.js";import"./FSImageUI-Qppxf8Be.js";import"./VImg-B6n46JUy.js";import"./useImages-Dg9_lXRg.js";import"./composableFactory-BBkt5JTg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DCeUWmCy.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-BYKcgPof.js";const _=q({title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:P,FSTileList:v},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},setup(e){const{entities:r,getMany:p,fetching:m}=N();return w(()=>e.playlistFilters,()=>{p(e.playlistFilters)},{immediate:!0}),{ListDirections:R,playlists:r,ColorEnum:Q,fetching:m}}});function G(e,r,p,m,$,H){const h=c("FSPlaylistTileUI"),C=c("FSTileList");return k(),E(C,u({items:e.playlists,loading:e.fetching,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:e.$props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),I({"item.tile":d(({item:t,toggleSelect:l,direction:n})=>[M(h,u({dashboardsCount:t.dashboards.length,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:(e.$props.modelValue??[]).includes(t.id),width:n===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":J=>l(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[j(e.$slots,(t,l)=>({name:l,fn:d(n=>[A(e.$slots,l,O(z(n)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const s=D(_,[["render",G]]),dt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:s,tags:["autodocs"],argTypes:{...B([v,P],s),...U(s)}},o={render:e=>({components:{FSTilePlaylistsList:s},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{}}},i={render:e=>({components:{FSTilePlaylistsList:s},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0}},a={render:e=>({components:{FSTilePlaylistsList:s},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},ut=["Default","Selectable","SingleSelect"];var g,S,y;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(y=(S=o.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var f,F,b;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(b=(F=i.parameters)==null?void 0:F.docs)==null?void 0:b.source}}};var V,L,T;a.parameters={...a.parameters,docs:{...(V=a.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(T=(L=a.parameters)==null?void 0:L.docs)==null?void 0:T.source}}};export{o as Default,i as Selectable,a as SingleSelect,ut as __namedExportsOrder,dt as default};
