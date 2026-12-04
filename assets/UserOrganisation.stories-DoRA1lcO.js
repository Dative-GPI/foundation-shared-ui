import{F as r}from"./FSUserOrganisationTileUI-DG9NWiCY.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./FSLoader-CDG58GE4.js";import"./useBreakpoints-jluQhiiN.js";import"./useColors-B7w7mNm3.js";import"./css-DRrVMwlv.js";import"./color-tFOZ4N26.js";import"./elevation-DRkgCbs_.js";import"./VImg-CSoXHrHq.js";import"./rounded-BWTlvFTj.js";import"./transition-CmB_j7Dq.js";import"./index-CuNRufVb.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./size-7DzDip6s.js";import"./FSTile-DhdCmAe-.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./FSRouterLink-C1FAT5Cs.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./FSCheckbox-BmW6Tfkg.js";import"./FSCol-D0cfG9wp.js";import"./useRules-BEprJMJf.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./density-BkucZmPB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./index-CQnHMG20.js";const X={title:"Shared/Components/Tiles/UserOrganisation",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{args:{values:[{id:"1",imageId:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",imageId:"1",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",imageId:"1",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}],selected:[!1,!1,!1]}},render:e=>({components:{FSUserOrganisationTileUI:r},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSUserOrganisationTileUI
        v-for="(userOrganisation, index) in args.values"
        :key="index"
        :imageId="userOrganisation.imageId"
        :name="userOrganisation.name"
        :roleIcon="userOrganisation.roleIcon"
        :roleLabel="userOrganisation.roleLabel"
        :admin="userOrganisation.admin"
        v-model="args.selected[index]"
      />
    </div>`})},a={args:{args:{values:[{id:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}],selected:[!1,!1]}},render:e=>({components:{FSUserOrganisationTileUI:r},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSUserOrganisationTileUI
        v-for="(userOrganisation, index) in args.values"
        :key="index"
        :name="userOrganisation.name"
        :roleIcon="userOrganisation.roleIcon"
        :roleLabel="userOrganisation.roleLabel"
        :admin="userOrganisation.admin"
        v-model="args.selected[index]"
      />
    </div>`})},Y=["Variations","Imageless"];var i,s,o;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    args: {
      values: [{
        id: "1",
        imageId: "1",
        name: "Jean-Michel Quelqu'un",
        admin: true
      }, {
        id: "2",
        imageId: "1",
        name: "Jean-Michel Personne",
        roleLabel: "Red shirt",
        roleIcon: "mdi-cog",
        admin: false
      }, {
        id: "3",
        imageId: "1",
        name: "Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",
        roleLabel: "User",
        roleIcon: "mdi-account-outline",
        admin: false
      }],
      selected: [
        false,
        false,
        false
      ]
    }
  },
  render: (args) => ({
  components: { FSUserOrganisationTileUI },
  props: Object.keys(args),
  setup() {
    return { ...args };
  },
  template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSUserOrganisationTileUI
        v-for="(userOrganisation, index) in args.values"
        :key="index"
        :imageId="userOrganisation.imageId"
        :name="userOrganisation.name"
        :roleIcon="userOrganisation.roleIcon"
        :roleLabel="userOrganisation.roleLabel"
        :admin="userOrganisation.admin"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(o=(s=n.parameters)==null?void 0:s.docs)==null?void 0:o.source}}};var t,l,d;a.parameters={...a.parameters,docs:{...(t=a.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    args: {
      values: [{
        id: "1",
        name: "Jean-Michel Quelqu'un",
        admin: true
      }, {
        id: "2",
        name: "Jean-Michel Personne",
        roleLabel: "Red shirt",
        roleIcon: "mdi-cog",
        admin: false
      }, {
        id: "3",
        name: "Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",
        roleLabel: "User",
        roleIcon: "mdi-account-outline",
        admin: false
      }],
      selected: [
        false,
        false
      ]
    }
  },
  render: (args) => ({
  components: { FSUserOrganisationTileUI },
  props: Object.keys(args),
  setup() {
    return { ...args };
  },
  template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSUserOrganisationTileUI
        v-for="(userOrganisation, index) in args.values"
        :key="index"
        :name="userOrganisation.name"
        :roleIcon="userOrganisation.roleIcon"
        :roleLabel="userOrganisation.roleLabel"
        :admin="userOrganisation.admin"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(d=(l=a.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};export{a as Imageless,n as Variations,Y as __namedExportsOrder,X as default};
