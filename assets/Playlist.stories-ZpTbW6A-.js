import{a as U,b as k}from"./properties-Qw-O9fbT.js";import{F as v}from"./FSPlaylistTileUI-D0fwMy9J.js";import{F as h}from"./FSTile-BhscJEnC.js";import{ad as B,Q as L,ae as q,af as d,ag as w,aw as D,m as E,ak as z,al as u,am as c,ah as A,ar as N,as as O,at as Q}from"./iframe-BA_5j3Yx.js";import{F as R}from"./FSLoadTile-zZNkUSPy.js";import{a as j}from"./usePlaylists-Bod0rFut.js";import"./FSIconCheck-BVx1YIjJ.js";import"./FSIcon-VHWSg40z.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useColors-DoMEMiiA.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSRow-DXg4tkDj.js";import"./FSCol-DsQBcOF1.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./FSCard-lj7OQw6v.js";import"./FSRouterLink-BYy7ekAH.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./FSCheckbox-f3s3G2KI.js";import"./useRules-ilGMijOd.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./density-CwoznOpw.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./index-BKzF_qPE.js";import"./transition-D8CuXEPr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./composableFactory-dL1w0j3x.js";import"./base-D9UyQI5D.js";const G=B({name:"FSPlaylistTile",components:{PlaylistTileUI:v,FSLoadTile:R},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=j();return L(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{getting:n,entity:i}}});function H(e,l,n,i,J,K){var p;const I=u("FSLoadTile"),$=u("PlaylistTileUI");return e.getting?(c(),d(I,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(c(),d($,E({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[D(e.$slots,(a,m)=>({name:m,fn:A(C=>[N(e.$slots,m,O(Q(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):z("",!0)}const t=q(G,[["render",H]]),qe={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...k([v,h],t),...U(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
