import{a as $,b as U}from"./properties-BMq2UD_t.js";import{F}from"./FSPlaylistTileUI-DOAdtj06.js";import{F as B}from"./FSTile-dp1rWbbs.js";import{ah as h,K as k,am as q,an as d,ao as w,aB as z,m as A,as as D,b6 as E,at as u,ap as L,ay as K,az as N,aA as O}from"./iframe-DMYeYGUI.js";import{F as v}from"./FSLoadTile-BraZfDqf.js";import{a as R}from"./usePlaylists-DitFVgmM.js";import"./FSIconCheck-CR3_ajpz.js";import"./FSIcon-BOJAtHr8.js";import"./useBreakpoints-BF_J-0dC.js";import"./useColors-DPZe6YlA.js";import"./css-BLbJ5VdS.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSRow-C_o03QhH.js";import"./FSCol-BAoOJJGY.js";import"./time-fh2McBJh.js";import"./times-CqUFey1a.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./VProgressCircular-tUgnyFMv.js";import"./intersectionObserver-CPraYNp9.js";import"./FSCheckbox-YALrUOol.js";import"./useRules-C1gKk26w.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./density-bXHmPrqM.js";import"./index-BSYlTBKE.js";import"./VLabel-A79vZljK.js";import"./VInput-DZksS4DW.js";import"./index-CpWU_abl.js";import"./transition-DgG61vSp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./composableFactory-B00h1xWb.js";import"./base-BOZbPj4p.js";const j=h({name:"FSPlaylistTile",components:{PlaylistTileUI:F,FSLoadTile:v},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=R();return k(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{props:e,getting:n,entity:i}}});function G(e,l,n,i,H,J){var p;const I=E("PlaylistTileUI");return e.getting?(u(),d(v,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(u(),d(I,A({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[z(e.$slots,(a,m)=>({name:m,fn:L(C=>[K(e.$slots,m,N(O(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):D("",!0)}const t=q(j,[["render",G]]),ze={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...U([F,B],t),...$(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
