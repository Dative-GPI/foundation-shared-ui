import{a as g,b}from"./properties-Bh9z9y1n.js";import{F as y}from"./FSTile-DN9MnEsN.js";import{F as e}from"./FSPlaylistTileUI-D2nRIsqu.js";import"./iframe-oAv8dEFM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-T9mqilgC.js";import"./FSRow-CRUcO92-.js";import"./css-igWhbTIH.js";import"./useBreakpoints-6lQKgfvh.js";import"./FSRouterLink-CI9owGAj.js";import"./useColors-eGSZYKOI.js";import"./VProgressCircular-DNtaXojr.js";import"./color-LjPVRfow.js";import"./intersectionObserver-BX5KGs6d.js";import"./size-U9D4Kv4N.js";import"./FSCheckbox-BsnONK3X.js";import"./FSIcon-BK3rZzTK.js";import"./VIcon-BJBJIl9v.js";import"./FSSpan-CYzsXPBG.js";import"./useSlots-ouNS1fsA.js";import"./FSCol-Fo5HCwXK.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./density-DpSC4mCc.js";import"./index-DsnIUS7s.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./index-CAsRS_M4.js";import"./transition-COAzpLhB.js";import"./FSIconCheck-CwpKfLnr.js";import"./time-DUUq_6gG.js";import"./times-CqUFey1a.js";const Y={title:"Shared/Components/Tiles/Playlist",component:e,tags:["autodocs"],argTypes:{...b([y],e),...g(e)}},l={render:t=>({components:{FSPlaylistTileUI:e},setup(){return{args:t}},template:`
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
