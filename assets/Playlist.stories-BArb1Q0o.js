import{a as U,b as h}from"./properties-Qw-O9fbT.js";import{F as v}from"./FSPlaylistTileUI-Bh5sF__E.js";import{F as k}from"./FSTile-DhdCmAe-.js";import{af as B,Q as L,ag as q,ah as d,ai as w,ay as D,m as E,am as j,an as u,ao as c,aj as z,at as A,au as N,av as O}from"./iframe-C6XcUpek.js";import{F as Q}from"./FSLoadTile-DWTtZk_j.js";import{a as R}from"./usePlaylists-0YfXYwQl.js";import"./FSIconCheck-DM0wKiHj.js";import"./FSIcon-BJ6xlTRl.js";import"./useBreakpoints-jluQhiiN.js";import"./useColors-B7w7mNm3.js";import"./css-DRrVMwlv.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./FSRow-DTqjarAx.js";import"./FSCol-D0cfG9wp.js";import"./time-61J5qwcf.js";import"./times-CqUFey1a.js";import"./FSCard-CKKbtyWX.js";import"./FSRouterLink-C1FAT5Cs.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./FSCheckbox-BmW6Tfkg.js";import"./useRules-BEprJMJf.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./density-BkucZmPB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./index-CQnHMG20.js";import"./transition-CmB_j7Dq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./composableFactory-DntcoiIk.js";import"./base-7AdV28L9.js";const G=B({name:"FSPlaylistTile",components:{PlaylistTileUI:v,FSLoadTile:Q},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=R();return L(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{getting:n,entity:i}}});function H(e,l,n,i,J,K){var p;const I=u("FSLoadTile"),$=u("PlaylistTileUI");return e.getting?(c(),d(I,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(c(),d($,E({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[D(e.$slots,(a,m)=>({name:m,fn:z(C=>[A(e.$slots,m,N(O(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):j("",!0)}const t=q(G,[["render",H]]),qe={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...h([v,k],t),...U(t)}},o={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
