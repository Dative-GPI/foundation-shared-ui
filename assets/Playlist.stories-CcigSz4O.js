import{a as $,b as U}from"./properties-BMq2UD_t.js";import{F}from"./FSPlaylistTileUI-DogSF97n.js";import{F as k}from"./FSTile-B_3B0vRV.js";import{af as q,R as B,ak as h,al as d,am as w,az as z,m as D,aq as E,b3 as L,ar as u,an as R,aw as A,ax as N,ay as O}from"./iframe-N_eZX91G.js";import{F as v}from"./FSLoadTile-o6TAroR3.js";import{a as j}from"./usePlaylists-Bsgz3TOR.js";import"./FSIconCheck-BCW6u7IO.js";import"./FSIcon-CWXYB0Ys.js";import"./useBreakpoints-YVsobryZ.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./FSSpan-CxZdmX1U.js";import"./useSlots-BQMmUBEX.js";import"./FSRow-Cr7N7pe6.js";import"./FSCol-Bs5xjseE.js";import"./time-CxJBuZjW.js";import"./times-CqUFey1a.js";import"./FSCard-Ci3-P-3B.js";import"./FSRouterLink-DAiQaDKM.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./FSCheckbox-CiqnKaCk.js";import"./useRules-D7ZJnK71.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./density-CGzq8DKi.js";import"./index-BxcPz0vl.js";import"./VLabel-6P2145jJ.js";import"./VInput-D5Ac0r-T.js";import"./index-D7R-gjYM.js";import"./transition-CSCRBuTx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./composableFactory-BWuivuWL.js";import"./base-CHNTGjx2.js";const G=q({name:"FSPlaylistTile",components:{PlaylistTileUI:F,FSLoadTile:v},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=j();return B(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{props:e,getting:n,entity:i}}});function H(e,l,n,i,J,K){var p;const I=L("PlaylistTileUI");return e.getting?(u(),d(v,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(u(),d(I,D({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[z(e.$slots,(a,m)=>({name:m,fn:R(C=>[A(e.$slots,m,N(O(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):E("",!0)}const t=h(G,[["render",H]]),we={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...U([F,k],t),...$(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
    `}),args:{modelValue:!0,playlistId:"playlist1",selectable:!0,singleSelect:!0}},ze=["Default","Selectable","SingleSelect"];var y,c,g;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(T=(P=o.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};export{r as Default,s as Selectable,o as SingleSelect,ze as __namedExportsOrder,we as default};
