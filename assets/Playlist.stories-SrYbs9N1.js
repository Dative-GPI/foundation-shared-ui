import{a as $,b as U}from"./properties-Bh9z9y1n.js";import{F}from"./FSPlaylistTileUI-Cf0z7NgC.js";import{F as k}from"./FSTile-45hhgRqR.js";import{ag as h,Q as B,ah as q,ai as d,aj as w,aw as D,m as E,an as L,b0 as j,ao as u,ak as z,at as A,au as N,av as O}from"./iframe-NOOuIVJP.js";import{F as v}from"./FSLoadTile-CTUbLXil.js";import{a as Q}from"./usePlaylists-09skvUYO.js";import"./FSIconCheck-BnkL27Ja.js";import"./FSIcon-DFcSGj-g.js";import"./useBreakpoints-CfpCe0NK.js";import"./useColors-C6HoPENk.js";import"./css-D9NnPETD.js";import"./VIcon-C3YxqTUP.js";import"./color-DOKUdgvp.js";import"./size-Ct91e7g0.js";import"./FSSpan-D97HOzGb.js";import"./useSlots-CU67mdLL.js";import"./FSRow-CSBPuudd.js";import"./FSCol-DTvp4F8g.js";import"./time-C59E4ohd.js";import"./times-CqUFey1a.js";import"./FSCard-GHn5GFDo.js";import"./FSRouterLink-DTf7F-eB.js";import"./VProgressCircular-DqV_n_Pr.js";import"./intersectionObserver-B0YJ_XsX.js";import"./FSCheckbox-CYgt_ITW.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./density-Df1sjp5q.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./index-BS_pflUw.js";import"./transition-CbLADWSe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./composableFactory-CEV_0DGi.js";import"./base-Cn1YkkGX.js";const R=h({name:"FSPlaylistTile",components:{PlaylistTileUI:F,FSLoadTile:v},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=Q();return B(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{props:e,getting:n,entity:i}}});function G(e,l,n,i,H,J){var p;const I=j("PlaylistTileUI");return e.getting?(u(),d(v,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(u(),d(I,E({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[D(e.$slots,(a,m)=>({name:m,fn:z(C=>[A(e.$slots,m,N(O(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):L("",!0)}const t=q(R,[["render",G]]),we={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...U([F,k],t),...$(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
