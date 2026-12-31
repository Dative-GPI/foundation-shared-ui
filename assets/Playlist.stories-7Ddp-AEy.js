import{a as $,b as U}from"./properties-BMq2UD_t.js";import{F}from"./FSPlaylistTileUI-DVSbz15L.js";import{F as B}from"./FSTile-ho6pHa8E.js";import{ah as h,K as k,am as q,an as d,ao as w,aB as z,m as A,as as D,b6 as E,at as u,ap as L,ay as K,az as N,aA as O}from"./iframe-Bg2LHfbk.js";import{F as v}from"./FSLoadTile-DbwpfdHi.js";import{a as R}from"./usePlaylists-WZKqPjoR.js";import"./FSIconCheck-PKu98jqz.js";import"./FSIcon-DgVXcX6T.js";import"./useBreakpoints-BxP3qh29.js";import"./useColors-D9zcCcLj.js";import"./css-FmQSOGkq.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSRow-BXcZH9Yg.js";import"./FSCol-B-fQlsqm.js";import"./time-CX5f5Sgd.js";import"./times-CqUFey1a.js";import"./FSCard-BnBuM8J3.js";import"./FSRouterLink-K3jD-Apa.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./FSCheckbox-CuBZTVlv.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./density-DbeSM5FU.js";import"./index-CDQf8tef.js";import"./VLabel-Bf3QwykE.js";import"./VInput-Aamkoi3v.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./composableFactory-CO8lbYrC.js";import"./base-C5IwzoqL.js";const j=h({name:"FSPlaylistTile",components:{PlaylistTileUI:F,FSLoadTile:v},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=R();return k(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{props:e,getting:n,entity:i}}});function G(e,l,n,i,H,J){var p;const I=E("PlaylistTileUI");return e.getting?(u(),d(v,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(u(),d(I,A({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[z(e.$slots,(a,m)=>({name:m,fn:L(C=>[K(e.$slots,m,N(O(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):D("",!0)}const t=q(j,[["render",G]]),ze={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...U([F,B],t),...$(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,playlistId:"playlist1"}},s={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,playlistId:"playlist2",selectable:!0}},o={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!0,playlistId:"playlist1",selectable:!0,singleSelect:!0}},Ae=["Default","Selectable","SingleSelect"];var y,c,g;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSPlaylistTile },
    setup() {
      return { args };
    },
    template: \`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    playlistId: "playlist1",
  },
}`,...(g=(c=r.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};var S,b,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSPlaylistTile },
    setup() {
      return { args };
    },
    template: \`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    playlistId: "playlist2",
    selectable: true,
  },
}`,...(f=(b=s.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var V,P,T;o.parameters={...o.parameters,docs:{...(V=o.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSPlaylistTile },
    setup() {
      return { args };
    },
    template: \`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: true,
    playlistId: "playlist1",
    selectable: true,
    singleSelect: true,
  },
}`,...(T=(P=o.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};export{r as Default,s as Selectable,o as SingleSelect,Ae as __namedExportsOrder,ze as default};
