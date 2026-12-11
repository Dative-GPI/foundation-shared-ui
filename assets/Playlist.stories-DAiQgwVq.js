import{a as $,b as U}from"./properties-BMq2UD_t.js";import{F}from"./FSPlaylistTileUI-C4e-_SoA.js";import{F as k}from"./FSTile-9411d6_D.js";import{ac as h,R as B,ah as q,ai as d,aj as w,aw as D,m as E,an as L,b1 as R,ao as u,ak as j,at as z,au as A,av as N}from"./iframe-DYrOfB0-.js";import{F as v}from"./FSLoadTile-BXzMkurX.js";import{a as O}from"./usePlaylists-CXru2SCn.js";import"./FSIconCheck-DX1t8crO.js";import"./FSIcon-DBU9YXSn.js";import"./useBreakpoints-By5wChpW.js";import"./useColors-Da6DB1f5.js";import"./css-DgSz3KQb.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./FSSpan-De6pWvYa.js";import"./useSlots-rzjKwVv1.js";import"./FSRow-CngEgrH8.js";import"./FSCol-DmvFj65y.js";import"./time-CKvAB1hw.js";import"./times-CqUFey1a.js";import"./FSCard-2vAhYZlM.js";import"./FSRouterLink-UhHVjO7M.js";import"./VProgressCircular-B-ztZj6o.js";import"./intersectionObserver-DA1T39dV.js";import"./FSCheckbox-DepDDl28.js";import"./useRules-CeVomHsU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./density-B5-Jnt1p.js";import"./index-Qb3EliSM.js";import"./VLabel-Dz5LA2CW.js";import"./VInput-B-4dh-n6.js";import"./index-BZmU3gUN.js";import"./transition-BBC3DTGV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./composableFactory-lBWZPFt2.js";import"./base-YnABMk0q.js";const G=h({name:"FSPlaylistTile",components:{PlaylistTileUI:F,FSLoadTile:v},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=O();return B(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{props:e,getting:n,entity:i}}});function H(e,l,n,i,J,K){var p;const I=R("PlaylistTileUI");return e.getting?(u(),d(v,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(u(),d(I,E({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[D(e.$slots,(a,m)=>({name:m,fn:j(C=>[z(e.$slots,m,A(N(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):L("",!0)}const t=q(G,[["render",H]]),we={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...U([F,k],t),...$(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:!0,playlistId:"playlist1",selectable:!0,singleSelect:!0}},De=["Default","Selectable","SingleSelect"];var c,y,g;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(g=(y=r.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var S,b,f;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
