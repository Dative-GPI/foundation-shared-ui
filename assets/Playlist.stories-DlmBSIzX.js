import{a as U,b as k}from"./properties-Qw-O9fbT.js";import{F as v}from"./FSPlaylistTileUI-BYOaVg54.js";import{F as h}from"./FSTile-CW1_cCT1.js";import{ad as B,Q as L,ae as q,af as d,ag as w,aw as D,m as E,ak as z,al as u,am as c,ah as A,ar as N,as as O,at as Q}from"./iframe-DGrE3sco.js";import{F as R}from"./FSLoadTile-BqdUj1Fb.js";import{a as j}from"./usePlaylists-KgVEJhW4.js";import"./FSIconCheck-BzL-Z_fN.js";import"./FSIcon-CR-ALsl0.js";import"./useBreakpoints-ShZ6aliv.js";import"./useColors-aktergZq.js";import"./css-Bz4_iJT-.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./FSSpan-C9ZQ8dZv.js";import"./useSlots-C5a0tuM-.js";import"./FSRow-Ccnaq1UN.js";import"./FSCol-B4lut_Yk.js";import"./time-CewNuAye.js";import"./times-CqUFey1a.js";import"./FSCard-BNvHxZT9.js";import"./FSRouterLink-BA5iOh5w.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./FSCheckbox-CgqEEmTd.js";import"./useRules-C5gkZ8R5.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./density-DyGLdfAA.js";import"./index-BzPQW7Tv.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./index-CWwdxThY.js";import"./transition-lEJicoeG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./composableFactory-B8Qo0fHg.js";import"./base-C4ijpkyU.js";const G=B({name:"FSPlaylistTile",components:{PlaylistTileUI:v,FSLoadTile:R},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=j();return L(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{getting:n,entity:i}}});function H(e,l,n,i,J,K){var p;const I=u("FSLoadTile"),$=u("PlaylistTileUI");return e.getting?(c(),d(I,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(c(),d($,E({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[D(e.$slots,(a,m)=>({name:m,fn:A(C=>[N(e.$slots,m,O(Q(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):z("",!0)}const t=q(G,[["render",H]]),qe={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...k([v,h],t),...U(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:!0,playlistId:"playlist1",selectable:!0,singleSelect:!0}},we=["Default","Selectable","SingleSelect"];var y,g,S;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(S=(g=r.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var b,f,V;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(V=(f=s.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};var T,P,F;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(F=(P=o.parameters)==null?void 0:P.docs)==null?void 0:F.source}}};export{r as Default,s as Selectable,o as SingleSelect,we as __namedExportsOrder,qe as default};
