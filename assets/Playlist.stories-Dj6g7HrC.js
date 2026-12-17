import{a as g,b}from"./properties-BMq2UD_t.js";import{F as y}from"./FSTile-BbRakAhB.js";import{F as e}from"./FSPlaylistTileUI-D4j_F8qw.js";import"./iframe-B4pK-IKK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Drjh_a42.js";import"./FSRow-DNH4slfy.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSRouterLink-MniU8QuP.js";import"./useColors-mqfpXsmO.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./FSCheckbox-CmqEcEG-.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSCol-BoTXoxNu.js";import"./useRules-7d5QhEFm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./density-BAC7rnVs.js";import"./index-DSoKD-cV.js";import"./VLabel-DmK8_2Sf.js";import"./VInput-ACMQU6yY.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./FSIconCheck-DNZmd6xj.js";import"./time-BXiodxPN.js";import"./times-CqUFey1a.js";const Z={title:"Shared/Components/Tiles/Playlist",component:e,tags:["autodocs"],argTypes:{...b([y],e),...g(e)}},l={render:t=>({components:{FSPlaylistTileUI:e},setup(){return{args:t}},template:`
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
    `}),args:{modelValue:!0,label:"Playlist single select",dashboardsCount:3,delay:1e4,looped:!0,selectable:!0,singleSelect:!0}},$=["Default","Selectable","SingleSelect"];var s,o,n;l.parameters={...l.parameters,docs:{...(s=l.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
    label: "Playlist test",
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
    label: "Playlist selectable",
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
    label: "Playlist single select",
    dashboardsCount: 3,
    delay: 10000,
    looped: true,
    selectable: true,
    singleSelect: true,
  },
}`,...(c=(u=a.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};export{l as Default,r as Selectable,a as SingleSelect,$ as __namedExportsOrder,Z as default};
