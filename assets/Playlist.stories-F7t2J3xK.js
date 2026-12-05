import{a as $,b as U}from"./properties-Qw-O9fbT.js";import{F}from"./FSPlaylistTileUI-jotaJioF.js";import{F as k}from"./FSTile-CMFUa2S1.js";import{ac as h,Q as B,ah as q,ai as d,aj as w,aw as D,m as E,an as L,b0 as j,ao as u,ak as z,at as A,au as N,av as O}from"./iframe-gJb_tfno.js";import{F as v}from"./FSLoadTile-B2hy_oJM.js";import{a as Q}from"./usePlaylists-BU8zar0F.js";import"./FSIconCheck-BBgj98PR.js";import"./FSIcon-B3gFqD9v.js";import"./useBreakpoints-DqD-EefS.js";import"./useColors-Vs2IEe9j.js";import"./css-SmRiKhXQ.js";import"./VIcon-C4B1HlwY.js";import"./color-BISg-wJ0.js";import"./size-DClJ0Y2o.js";import"./FSSpan-aX1ONj3t.js";import"./useSlots-CBOFDV7Z.js";import"./FSRow-INmIKFdh.js";import"./FSCol-CRfJNEao.js";import"./time-CeG25Mfe.js";import"./times-CqUFey1a.js";import"./FSCard-BptRxQKu.js";import"./FSRouterLink-CFF_QY12.js";import"./VProgressCircular-Cb6PuPBj.js";import"./intersectionObserver-84nt5_EF.js";import"./FSCheckbox-DIpcimJN.js";import"./useRules-x0QjY4Q1.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./density-idTtANSd.js";import"./index-CDlFKbNm.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./composableFactory-DEM1qMGh.js";import"./base-0_LGUNaf.js";const R=h({name:"FSPlaylistTile",components:{PlaylistTileUI:F,FSLoadTile:v},props:{playlistId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{get:l,getting:n,entity:i}=Q();return B(()=>e.playlistId,()=>{l(e.playlistId)},{immediate:!0}),{props:e,getting:n,entity:i}}});function G(e,l,n,i,H,J){var p;const I=j("PlaylistTileUI");return e.getting?(u(),d(v,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[0]||(l[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(u(),d(I,E({key:1,dashboardsCount:((p=e.entity.dashboards)==null?void 0:p.length)??0,looped:e.entity.looped,delay:e.entity.delay,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),w({_:2},[D(e.$slots,(a,m)=>({name:m,fn:z(C=>[A(e.$slots,m,N(O(C)))])}))]),1040,["dashboardsCount","looped","delay","label","code","selectable","modelValue"])):L("",!0)}const t=q(R,[["render",G]]),we={title:"Core/Components/Tiles/Playlist",component:t,tags:["autodocs"],argTypes:{...U([F,k],t),...$(t)}},r={render:e=>({components:{FSPlaylistTile:t},setup(){return{args:e}},template:`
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
