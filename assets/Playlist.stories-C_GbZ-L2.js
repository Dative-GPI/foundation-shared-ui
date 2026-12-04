import{a as U,b as h}from"./properties-Qw-O9fbT.js";import{F as v}from"./FSPlaylistTileUI-Cm_DU6UK.js";import{F as k}from"./FSTile-D8xU-9xf.js";import{af as B,Q as L,ag as q,ah as d,ai as w,ay as D,m as E,am as j,an as u,ao as c,aj as z,at as A,au as N,av as O}from"./iframe-BA4YvDXV.js";import{F as Q}from"./FSLoadTile-DA8twASC.js";import{a as R}from"./usePlaylists-CFM4b6xV.js";import"./FSIconCheck-DIslaWSz.js";import"./FSIcon-BAj-WuY7.js";import"./useBreakpoints-uE1swXB9.js";import"./useColors-Qw2_e5NM.js";import"./css-Dv8y04Ht.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./FSRow-CXpG3h5N.js";import"./FSCol-BkhUY45U.js";import"./time-1C_CspYN.js";import"./times-CqUFey1a.js";import"./FSCard-6ZmDQv0w.js";import"./FSRouterLink-CSHEO-RV.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./FSCheckbox-CUbUlTBh.js";import"./useRules-KhHjjM_C.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./density-DK8SSnBf.js";import"./index-BDQp_OpT.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./index-TAvX5UWw.js";import"./transition-9__N8JpF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./composableFactory-cLXb6STv.js";import"./base-3kTyIQyU.js";const G=B({name:"FSPlaylistTile",components:{PlaylistTileUI:v,FSLoadTile:Q},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=R();return L(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{props:e,getting:n,entity:i}}});function H(e,l,n,i,J,K){var p;const I=u("FSLoadTile"),C=u("PlaylistTileUI");return e.getting?(c(),d(I,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(c(),d(C,E({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[D(e.$slots,(a,m)=>({name:m,fn:z($=>[A(e.$slots,m,N(O($)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):j("",!0)}const t=q(G,[["render",H]]),qe={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...h([v,k],t),...U(t)}},o={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,playlistId:"playlist1"}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,playlistId:"playlist2",selectable:!0}},s={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
      <FSPlaylistTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!0,playlistId:"playlist1",selectable:!0,singleSelect:!0}},we=["Default","Selectable","SingleSelect"];var y,g,S;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
    playlistId: 'playlist1',
  },
}`,...(S=(g=o.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var b,f,V;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
    playlistId: 'playlist2',
    selectable: true,
  },
}`,...(V=(f=r.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};var T,P,F;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
    playlistId: 'playlist1',
    selectable: true,
    singleSelect: true,
  },
}`,...(F=(P=s.parameters)==null?void 0:P.docs)==null?void 0:F.source}}};export{o as Default,r as Selectable,s as SingleSelect,we as __namedExportsOrder,qe as default};
