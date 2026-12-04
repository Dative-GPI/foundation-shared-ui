import{a as g,b}from"./properties-Qw-O9fbT.js";import{F as y}from"./FSTile-CHSlCXv8.js";import{F as e}from"./FSPlaylistTileUI-Dy_K7xAm.js";import"./iframe-B-aTjdgU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./useColors-CjhsT2PJ.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSCheckbox-DFocgNdJ.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./FSCol-CbFaK-Y1.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./density-CdvoM63E.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./index-DFnmWODV.js";import"./transition-6b1RHmDX.js";import"./FSIconCheck-5gZ3J0ff.js";import"./time-VB47T_lz.js";import"./times-CqUFey1a.js";const Y={title:"Shared/Components/Tiles/Playlist",component:e,tags:["autodocs"],argTypes:{...b([y],e),...g(e)}},l={render:t=>({components:{FSPlaylistTileUI:e},setup(){return{args:t}},template:`
      <FSPlaylistTileUI
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,label:"Playlist test",dashboardsCount:8,delay:5e3,looped:!1}},r={render:t=>({components:{FSPlaylistTileUI:e},setup(){return{args:t}},template:`
      <FSPlaylistTileUI
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,label:"Playlist selectable",dashboardsCount:5,delay:3e3,looped:!0,selectable:!0}},a={render:t=>({components:{FSPlaylistTileUI:e},setup(){return{args:t}},template:`
      <FSPlaylistTileUI
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!0,label:"Playlist single select",dashboardsCount:3,delay:1e4,looped:!0,selectable:!0,singleSelect:!0}},Z=["Default","Selectable","SingleSelect"];var s,o,n;l.parameters={...l.parameters,docs:{...(s=l.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSPlaylistTileUI },
    setup() {
      return { args };
    },
    template: \`
      <FSPlaylistTileUI
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    label: 'Playlist test',
    dashboardsCount: 8,
    delay: 5000,
    looped: false,
  },
}`,...(n=(o=l.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};var m,i,p;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSPlaylistTileUI },
    setup() {
      return { args };
    },
    template: \`
      <FSPlaylistTileUI
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    label: 'Playlist selectable',
    dashboardsCount: 5,
    delay: 3000,
    looped: true,
    selectable: true,
  },
}`,...(p=(i=r.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var d,u,c;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSPlaylistTileUI },
    setup() {
      return { args };
    },
    template: \`
      <FSPlaylistTileUI
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: true,
    label: 'Playlist single select',
    dashboardsCount: 3,
    delay: 10000,
    looped: true,
    selectable: true,
    singleSelect: true,
  },
}`,...(c=(u=a.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};export{l as Default,r as Selectable,a as SingleSelect,Z as __namedExportsOrder,Y as default};
