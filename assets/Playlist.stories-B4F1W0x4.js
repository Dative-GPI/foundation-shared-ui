import{a as g,b}from"./properties-BMq2UD_t.js";import{F as y}from"./FSTile-Cfe71WLh.js";import{F as e}from"./FSPlaylistTileUI-2g9x3Zgr.js";import"./iframe-DroBzPkr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-CQrRD5Y9.js";import"./FSRow-BGc1z4Ma.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./FSRouterLink-BxnzvJHV.js";import"./useColors-C-alLrGn.js";import"./VProgressCircular-BJkWZ1-h.js";import"./color-Do4nOKER.js";import"./intersectionObserver-Db-64NSk.js";import"./size-CkgZIkpb.js";import"./FSCheckbox-CM3LNM8q.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./FSSpan-Cw5dnHah.js";import"./useSlots-DgjIzSMg.js";import"./FSCol-Dz7iMIFH.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./density-BKysrYra.js";import"./index-Dx5SifRc.js";import"./VLabel-D81aA4U9.js";import"./VInput-B2Dw3prb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./FSIconCheck-Czthmif0.js";import"./time-Aaf67y1H.js";import"./times-CqUFey1a.js";const Y={title:"Shared/Components/Tiles/Playlist",component:e,tags:["autodocs"],argTypes:{...b([y],e),...g(e)}},l={render:t=>({components:{FSPlaylistTileUI:e},setup(){return{args:t}},template:`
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
}`,...(c=(u=a.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};export{l as Default,r as Selectable,a as SingleSelect,Z as __namedExportsOrder,Y as default};
