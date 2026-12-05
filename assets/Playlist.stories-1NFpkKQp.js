import{a as $,b as U}from"./properties-Qw-O9fbT.js";import{F}from"./FSPlaylistTileUI-BGtnI8ms.js";import{F as h}from"./FSTile-Oti3WcC9.js";import{aa as k,Q as B,af as q,ag as d,ah as w,au as D,m as E,al as L,a_ as z,am as u,ai as A,ar as N,as as O,at as Q}from"./iframe-DRYd8-rE.js";import{F as v}from"./FSLoadTile-CHm08gMF.js";import{a as R}from"./usePlaylists-Db6PMWYr.js";import"./FSIconCheck-B-4YqZv3.js";import"./FSIcon-CKa2dZht.js";import"./useBreakpoints-BMjyCyED.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./FSRow-C30c82we.js";import"./FSCol-DyMOPWAa.js";import"./time-BEtQLySx.js";import"./times-CqUFey1a.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./FSCheckbox-6VPDEYJ1.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./density--IXOrkWl.js";import"./index-DqUDtr7i.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./index-ClOxyLka.js";import"./transition-BDc_bc7I.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./composableFactory-CVGfH07_.js";import"./base-QPpNnuis.js";const j=k({name:"FSPlaylistTile",components:{PlaylistTileUI:F,FSLoadTile:v},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=R();return B(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{props:e,getting:n,entity:i}}});function G(e,l,n,i,H,J){var p;const I=z("PlaylistTileUI");return e.getting?(u(),d(v,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(u(),d(I,E({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[D(e.$slots,(a,m)=>({name:m,fn:A(C=>[N(e.$slots,m,O(Q(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):L("",!0)}const t=q(j,[["render",G]]),we={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...U([F,h],t),...$(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:!0,playlistId:"playlist1",selectable:!0,singleSelect:!0}},De=["Default","Selectable","SingleSelect"];var y,c,g;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
    playlistId: 'playlist2',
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
    playlistId: 'playlist1',
    selectable: true,
    singleSelect: true,
  },
}`,...(T=(P=o.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};export{r as Default,s as Selectable,o as SingleSelect,De as __namedExportsOrder,we as default};
