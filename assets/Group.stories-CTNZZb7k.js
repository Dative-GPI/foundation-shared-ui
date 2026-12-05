import{b as d}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTile-B4YIWYrw.js";import{F as i}from"./FSGroupTileUI-bCdDTmWZ.js";import{F as l}from"./FSLoadTile-DJm6ajcD.js";import"./iframe-Cj2ttLEu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-CxEDYwGB.js";import"./FSRow-BSlmTsCq.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./FSRouterLink-BFYwQFcw.js";import"./useColors-nOdo2XZ2.js";import"./VProgressCircular-Dhcfg2kl.js";import"./color-Bv9JFTUI.js";import"./intersectionObserver-Dj6ccKpx.js";import"./size-Bbp2depq.js";import"./FSCheckbox-k4OsyMXy.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./FSSpan-DOE4Ga_2.js";import"./useSlots-BCLRn2H4.js";import"./FSCol-DHHZv121.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./density-Dm6Mlz-a.js";import"./index-BUVokY3D.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./index-CrqLqI5l.js";import"./transition-CN7hegjx.js";import"./FSEntityCountBadge-DMrQsi6_.js";import"./FSColor-Bc40D9zx.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DDnEHnEw.js";import"./FSIconCard-8pg9lZCK.js";import"./FSImage-mX7pKVD8.js";import"./FSImageUI-DmaRjYyo.js";import"./FSLoader-B_kONFug.js";import"./elevation-DFd_OhsK.js";import"./VImg-CY5Q6A1W.js";import"./rounded-v9l-in7i.js";import"./index-BbGajGbl.js";import"./useImages-BGG_Z_GW.js";import"./composableFactory-DT0jZi-t.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cigt_R1y.js";const tr={title:"Shared/Components/Tiles/Group",component:i,tags:["autodocs"],argTypes:{...d([u],i)}},e={args:{label:"Dynasties & Dystopia",code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(r=>r.toString())},render:r=>({components:{FSGroupTileUI:i,FSLoadTile:l},setup(){return{args:r}},template:`
    Card : 
    <FSGroupTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    Loading :
    <FSLoadTile
      v-bind="args"
    />
    `})},o={args:{args:{values:[{id:"1",label:"Can't hold us",code:"Macklemore & Ryan Lewis",recursiveGroupsIds:[],recursiveDeviceOrganisationsIds:[]},{id:"2",label:"Paint the town red",code:"Doja Cat",recursiveGroupsIds:Array.from(Array(4).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(8).keys()).map(r=>r.toString())},{id:"3",label:"Who's ready for tomorrow",code:"Rat Boy",recursiveGroupsIds:Array.from(Array(4).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(16).keys()).map(r=>r.toString())},{id:"4",label:"Dynasties & Dystopia",code:"Denzel Curry featuring Gizzle and Bren Joy",recursiveGroupsIds:Array.from(Array(100).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(r=>r.toString())}],selected:[!1,!1]}},render:r=>({components:{FSGroupTileUI:i},props:Object.keys(r),setup(){return{...r}},template:`
  <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
    <FSGroupTileUI
      v-for="(group, index) in args.values"
      :key="index"
      :label="group.label"
      :code="group.code"
      :recursiveGroupsIds="group.recursiveGroupsIds"
      :recursiveDeviceOrganisationsIds="group.recursiveDeviceOrganisationsIds"
      v-model="args.selected[index]"
    />
  </div>`})},pr=["Default","Imageless"];var s,a,n;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
    args: {
      label: "Dynasties & Dystopia",
      code: "Denzel Curry featuring Gizzle and Bren Joy",
      icon: "mdi-group",
      recursiveGroupsIds: Array.from(Array(50).keys()).map((i) => i.toString()),
      recursiveDeviceOrganisationsIds: Array.from(Array(100).keys()).map((i) => i.toString()),
    },
    render: (args) => ({
    components: { FSGroupTileUI, FSLoadTile },
    setup() {
      return { args };
    },
    template: \`
    Card : 
    <FSGroupTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    Loading :
    <FSLoadTile
      v-bind="args"
    />
    \`
  })
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};var t,p,m;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    args: {
      values: [{
        id: "1",
        label: "Can't hold us",
        code: "Macklemore & Ryan Lewis",
        recursiveGroupsIds: [],
        recursiveDeviceOrganisationsIds: []
      }, {
        id: "2",
        label: "Paint the town red",
        code: "Doja Cat",
        recursiveGroupsIds: Array.from(Array(4).keys()).map((i) => i.toString()),
        recursiveDeviceOrganisationsIds: Array.from(Array(8).keys()).map((i) => i.toString()),
      }, {
        id: "3",
        label: "Who's ready for tomorrow",
        code: "Rat Boy",
        recursiveGroupsIds: Array.from(Array(4).keys()).map((i) => i.toString()),
        recursiveDeviceOrganisationsIds: Array.from(Array(16).keys()).map((i) => i.toString()),
      }, {
        id: "4",
        label: "Dynasties & Dystopia",
        code: "Denzel Curry featuring Gizzle and Bren Joy",
        recursiveGroupsIds: Array.from(Array(100).keys()).map((i) => i.toString()),
        recursiveDeviceOrganisationsIds: Array.from(Array(100).keys()).map((i) => i.toString()),
      }],
      selected: [
        false,
        false
      ]
    }
  },
  render: (args) => ({
  components: { FSGroupTileUI },
  props: Object.keys(args),
  setup() {
    return { ...args };
  },
  template: \`
  <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
    <FSGroupTileUI
      v-for="(group, index) in args.values"
      :key="index"
      :label="group.label"
      :code="group.code"
      :recursiveGroupsIds="group.recursiveGroupsIds"
      :recursiveDeviceOrganisationsIds="group.recursiveDeviceOrganisationsIds"
      v-model="args.selected[index]"
    />
  </div>\`
})
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{e as Default,o as Imageless,pr as __namedExportsOrder,tr as default};
