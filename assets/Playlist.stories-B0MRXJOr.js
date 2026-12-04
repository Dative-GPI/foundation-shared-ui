import{a as g,b}from"./properties-Qw-O9fbT.js";import{F as y}from"./FSTile-v4On63MG.js";import{F as e}from"./FSPlaylistTileUI-BLe126fb.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./useColors-DVdtQ7FF.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./FSCheckbox-B1rqAk5J.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./FSCol-BbYZQNrG.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./density-D6dIbi6y.js";import"./index-Deb6ziTb.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./index-DjGoTPr7.js";import"./transition-zBH6gLA1.js";import"./FSIconCheck-CeHp2RIw.js";import"./time-BhRSvVnG.js";import"./times-CqUFey1a.js";const Y={title:"Shared/Components/Tiles/Playlist",component:e,tags:["autodocs"],argTypes:{...b([y],e),...g(e)}},l={render:t=>({components:{FSPlaylistTileUI:e},setup(){return{args:t}},template:`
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
