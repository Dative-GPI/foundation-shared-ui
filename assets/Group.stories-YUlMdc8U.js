import{b as u}from"./properties-Qw-O9fbT.js";import{F as l}from"./FSTile-BhscJEnC.js";import{F as i}from"./FSGroupTileUI-C1n3aU2j.js";import{F as c}from"./FSLoadTile-zZNkUSPy.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSRouterLink-BYy7ekAH.js";import"./useColors-DoMEMiiA.js";import"./VProgressCircular-C_aG1KR6.js";import"./color-D0naL10Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./size-CIMC8sfB.js";import"./FSCheckbox-f3s3G2KI.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSCol-DsQBcOF1.js";import"./useRules-ilGMijOd.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./density-CwoznOpw.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./index-BKzF_qPE.js";import"./transition-D8CuXEPr.js";import"./FSEntityCountBadge-BC3j5yPw.js";import"./FSColor-DO32_W6-.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DPxe8CKq.js";import"./FSIconCard-DsBLk_nT.js";import"./FSImage-DxHm_23s.js";import"./FSImageUI-DgYYMmJh.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./VImg-NchEJ6yF.js";import"./rounded-FgSGa9rN.js";import"./index-B8NMjeEA.js";import"./useImages-aekmuIAw.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVH0TQsE.js";const tr={title:"Shared/Components/Tiles/Group",component:i,tags:["autodocs"],argTypes:{...u([l],i)}},e={args:{label:"Dynasties & Dystopia",code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(r=>r.toString())},render:r=>({components:{FSGroupTileUI:i,FSLoadTile:c},setup(){return{args:r}},template:`
    Card : 
    <FSGroupTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    Loading :
    <FSLoadTile
      v-bind="args"
    />
    `})},o={args:{args:{values:[{id:"1",label:"Can't hold us",code:"Macklemore & Ryan Lewis",recursiveGroupsIds:[],recursiveDeviceOrganisationsIds:[]},{id:"2",label:"Paint the town red",code:"Doja Cat",recursiveGroupsIds:Array.from(Array(4).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(8).keys()).map(r=>r.toString())},{id:"3",label:"Who's ready for tomorrow",code:"Rat Boy",recursiveGroupsIds:Array.from(Array(4).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(16).keys()).map(r=>r.toString())},{id:"4",label:"Dynasties & Dystopia",code:"Denzel Curry featuring Gizzle and Bren Joy",recursiveGroupsIds:Array.from(Array(100).keys()).map(r=>r.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(r=>r.toString())}],selected:[!1,!1]}},render:(r,{argTypes:d})=>({components:{FSGroupTileUI:i},props:Object.keys(d),setup(){return{...r}},template:`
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
  render: (args, { argTypes }) => ({
  components: { FSGroupTileUI },
  props: Object.keys(argTypes),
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
