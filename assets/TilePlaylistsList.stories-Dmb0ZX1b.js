import{a as U,b as w}from"./properties-Qw-O9fbT.js";import{F as P}from"./FSPlaylistTileUI-D0fwMy9J.js";import{F as v}from"./FSTileList-EGq5M0iz.js";import{ad as B,Q as q,ae as D,af as E,ag as I,aw as k,ah as d,m as u,al as c,am as A,ar as O,as as j,at as z,b as M}from"./iframe-BA_5j3Yx.js";import{u as N}from"./usePlaylists-Bod0rFut.js";import{C as Q}from"./useColors-DoMEMiiA.js";import{L as R}from"./lists-Dmp0D7yf.js";import"./FSIconCheck-BVx1YIjJ.js";import"./FSIcon-VHWSg40z.js";import"./useBreakpoints-D9vy3l3Y.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSTile-BhscJEnC.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./FSRouterLink-BYy7ekAH.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./FSCheckbox-f3s3G2KI.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSCol-DsQBcOF1.js";import"./useRules-ilGMijOd.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./density-CwoznOpw.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./index-BKzF_qPE.js";import"./transition-D8CuXEPr.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./FSButton-KNHNJCt6.js";import"./FSText-D7oq31NB.js";import"./VSlideGroup-BLW3G-H1.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSSearchField-Bth37n9l.js";import"./FSTextField-CfNRjohq.js";import"./FSBaseField-BqsZ3yfA.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./anchor-BH1qGRT6.js";import"./rounded-FgSGa9rN.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B9PItuzT.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B8NMjeEA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DPxe8CKq.js";import"./FSIconCard-DsBLk_nT.js";import"./FSImage-DxHm_23s.js";import"./FSImageUI-DgYYMmJh.js";import"./VImg-NchEJ6yF.js";import"./useImages-aekmuIAw.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVH0TQsE.js";import"./filter-C1K_d8Vd.js";import"./base-D9UyQI5D.js";const _=B({title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:P,FSTileList:v},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},setup(e){const{entities:r,getMany:p,fetching:m}=N();return q(()=>e.playlistFilters,()=>{p(e.playlistFilters)},{immediate:!0}),{ListDirections:R,playlists:r,ColorEnum:Q,fetching:m}}});function G(e,r,p,m,$,H){const h=c("FSPlaylistTileUI"),C=c("FSTileList");return A(),E(C,u({items:e.playlists,loading:e.fetching,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:e.$props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),I({"item.tile":d(({item:t,toggleSelect:l,direction:n})=>[M(h,u({dashboardsCount:t.dashboards.length,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:(e.$props.modelValue??[]).includes(t.id),width:n===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":J=>l(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[k(e.$slots,(t,l)=>({name:l,fn:d(n=>[O(e.$slots,l,j(z(n)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const s=D(_,[["render",G]]),mt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:s,tags:["autodocs"],argTypes:{...w([v,P],s),...U(s)}},o={render:e=>({components:{FSTilePlaylistsList:s},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},dt=["Default","Selectable","SingleSelect"];var g,S,y;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(T=(L=a.parameters)==null?void 0:L.docs)==null?void 0:T.source}}};export{o as Default,i as Selectable,a as SingleSelect,dt as __namedExportsOrder,mt as default};
