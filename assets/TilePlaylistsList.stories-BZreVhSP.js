import{a as U,b as w}from"./properties-Qw-O9fbT.js";import{F as P}from"./FSPlaylistTileUI-C7wjG8Pg.js";import{F as v}from"./FSTileList-BP83Y70l.js";import{ad as B,Q as q,ae as D,af as E,ag as I,aw as k,ah as d,m as u,al as c,am as A,ar as O,as as j,at as z,b as M}from"./iframe-DXtIDDGi.js";import{u as N}from"./usePlaylists-BBko8dSD.js";import{C as Q}from"./useColors-DbidNPa-.js";import{L as R}from"./lists-Dmp0D7yf.js";import"./FSIconCheck-N1WIdK_s.js";import"./FSIcon-DgFNltrl.js";import"./useBreakpoints-NU2m1vFX.js";import"./css-J5INed-7.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./FSTile-jSQqY7e2.js";import"./FSCard-C4Y7iaLs.js";import"./FSRow-BXvpFw5b.js";import"./FSRouterLink-CJmS8FXl.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./FSCheckbox-B9B1ZIkD.js";import"./FSSpan-Bp9Bjgpc.js";import"./useSlots-DAYNJ7Da.js";import"./FSCol-Xbj7V-5e.js";import"./useRules-A47m6nC8.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./density-DjRrwrpK.js";import"./index-Dphu82nd.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./index-KqrmgjWc.js";import"./transition-9tt8Ko_E.js";import"./time-0W_jLT-5.js";import"./times-CqUFey1a.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSButton-k88LjDrh.js";import"./FSText-CvrXZ9l8.js";import"./VSlideGroup-D9-qW5T3.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSSearchField-D2zdwnAE.js";import"./FSTextField-ucnxP3l7.js";import"./FSBaseField-CicpQd_5.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cb9y5HRs.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-CKNwu7x6.js";import"./FSIconCard-DLsngm4R.js";import"./FSImage-CAkssBKK.js";import"./FSImageUI-C_gZhTtO.js";import"./VImg-D62Dk3q8.js";import"./useImages-NPpbNHzx.js";import"./composableFactory-BFCuaLUG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./filter-C1K_d8Vd.js";import"./base-DN2r4D2v.js";const _=B({title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:P,FSTileList:v},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},setup(e){const{entities:r,getMany:p,fetching:m}=N();return q(()=>e.playlistFilters,()=>{p(e.playlistFilters)},{immediate:!0}),{ListDirections:R,playlists:r,ColorEnum:Q,fetching:m}}});function G(e,r,p,m,$,H){const h=c("FSPlaylistTileUI"),C=c("FSTileList");return A(),E(C,u({items:e.playlists,loading:e.fetching,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:e.$props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),I({"item.tile":d(({item:t,toggleSelect:l,direction:n})=>[M(h,u({dashboardsCount:t.dashboards.length,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:(e.$props.modelValue??[]).includes(t.id),width:n===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":J=>l(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[k(e.$slots,(t,l)=>({name:l,fn:d(n=>[O(e.$slots,l,j(z(n)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const s=D(_,[["render",G]]),mt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:s,tags:["autodocs"],argTypes:{...w([v,P],s),...U(s)}},o={render:e=>({components:{FSTilePlaylistsList:s},setup(){return{args:e}},template:`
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
