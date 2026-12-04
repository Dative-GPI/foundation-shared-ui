import{b as d}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTile-DHSuf-M5.js";import{F as i}from"./FSGroupTileUI-D99Q_2QA.js";import{F as l}from"./FSLoadTile-DeEYhHy_.js";import"./iframe-o7GgpNdu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSRouterLink-BG_A7DIL.js";import"./useColors-BNi1wxOe.js";import"./VProgressCircular-CtxYPqn-.js";import"./color-DDM4Y9pa.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./FSCheckbox-BwrE-0eJ.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./FSSpan-Cp8O4g9-.js";import"./useSlots-CjW_5Cz9.js";import"./FSCol-CBBt1YBe.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./density-CZHwXjVL.js";import"./index-2ij-qyu-.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./index-gJ20pEED.js";import"./transition-D10ufFqv.js";import"./FSEntityCountBadge-OTyeGUl8.js";import"./FSColor-BKt3asml.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-B4Z54uoY.js";import"./FSIconCard-CNk1mSrq.js";import"./FSImage-D9NQLewT.js";import"./FSImageUI-DxYBZcFS.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./VImg-C3IHoHl8.js";import"./rounded-Cvb6P2KU.js";import"./index-XlQsFLJ6.js";import"./useImages-B3IHY3zq.js";import"./composableFactory-CJj8kFxG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BloxA9xi.js";const tr={title:"Shared/Components/Tiles/Group",component:i,tags:["autodocs"],argTypes:{...d([u],i)}},e={args:{label:"Dynasties & Dystopia",code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(r=>r.toString())},render:r=>({components:{FSGroupTileUI:i,FSLoadTile:l},setup(){return{args:r}},template:`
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
