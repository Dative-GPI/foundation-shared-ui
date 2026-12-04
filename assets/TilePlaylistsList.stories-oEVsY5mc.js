import{a as U,b as w}from"./properties-Qw-O9fbT.js";import{F as P}from"./FSPlaylistTileUI-C43EZZz6.js";import{F as v}from"./FSTileList-BjXbBYra.js";import{ad as B,Q as q,ae as D,af as E,ag as I,aw as k,ah as d,m as u,al as c,am as A,ar as O,as as j,at as z,b as M}from"./iframe-Bns9NQvz.js";import{u as N}from"./usePlaylists-CgsF7-pa.js";import{C as Q}from"./useColors-DMslDC7c.js";import{L as R}from"./lists-Dmp0D7yf.js";import"./FSIconCheck-PtvyRx48.js";import"./FSIcon-BvPbSLLd.js";import"./useBreakpoints-CjVfPaIT.js";import"./css-BndYlxap.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./FSTile-C96jrJek.js";import"./FSCard-56BXbROH.js";import"./FSRow-BXtkxrak.js";import"./FSRouterLink--Gzry7sP.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./FSCheckbox-DD0P6lia.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./FSCol-BisTvxip.js";import"./useRules-DOLDUG5s.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./density-Ck3Cgj2J.js";import"./index-CkJBgXCJ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./index-7Dv9tkVR.js";import"./transition-C8IOkPaZ.js";import"./time-DGc2y0A7.js";import"./times-CqUFey1a.js";import"./FSLoader-BpePMl0Q.js";import"./elevation--aePn05g.js";import"./FSFadeOut-C3ICZZWc.js";import"./FSSlideGroup-56Hk-Ipe.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./FSButton-Cxf3xCJ4.js";import"./FSText-BTB6CV5U.js";import"./VSlideGroup-DbLMVU2T.js";import"./group-BB8kWo1e.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./FSSearchField-DkJO4_rF.js";import"./FSTextField-CyO0HPs8.js";import"./FSBaseField-CR5JCyEZ.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./anchor-DRO528L2.js";import"./rounded-DRXG9ws9.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D-xfs-_K.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-9WwFcRqc.js";import"./FSIconCard-CnrwsoiQ.js";import"./FSImage-Cvg8h9oc.js";import"./FSImageUI-DZJaqPZU.js";import"./VImg-d5paW-Z_.js";import"./useImages-O8Ss24Q6.js";import"./composableFactory-rf5m9pV5.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CGnxABCm.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-CpwnInk9.js";const _=B({title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:P,FSTileList:v},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},setup(e){const{entities:r,getMany:p,fetching:m}=N();return q(()=>e.playlistFilters,()=>{p(e.playlistFilters)},{immediate:!0}),{ListDirections:R,playlists:r,ColorEnum:Q,fetching:m}}});function G(e,r,p,m,$,H){const h=c("FSPlaylistTileUI"),C=c("FSTileList");return A(),E(C,u({items:e.playlists,loading:e.fetching,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:e.$props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),I({"item.tile":d(({item:t,toggleSelect:l,direction:n})=>[M(h,u({dashboardsCount:t.dashboards.length,selectable:e.$props.selectable,singleSelect:e.$props.singleSelect,modelValue:(e.$props.modelValue??[]).includes(t.id),width:n===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":J=>l(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[k(e.$slots,(t,l)=>({name:l,fn:d(n=>[O(e.$slots,l,j(z(n)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const s=D(_,[["render",G]]),dt={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:s,tags:["autodocs"],argTypes:{...w([v,P],s),...U(s)}},o={render:e=>({components:{FSTilePlaylistsList:s},setup(){return{args:e}},template:`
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
