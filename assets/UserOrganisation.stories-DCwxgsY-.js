import{F as r}from"./FSUserOrganisationTileUI-P_2bxKXN.js";import"./iframe-DlyuLlRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-CIjApbRI.js";import"./FSImageUI-ClS-Pgwn.js";import"./FSLoader-C-W6Bz2o.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./useColors-DM2uc4hv.js";import"./css-b9clbzqz.js";import"./color-Cc7hPuSA.js";import"./elevation-JLz0Qlkt.js";import"./VImg-BZ0w_P65.js";import"./rounded-D8D6MXVY.js";import"./transition-DHy3m992.js";import"./index-9C63Hyvt.js";import"./useImages-CfY4_wou.js";import"./composableFactory-BQZCttSA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ycIj4La3.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./size-BRtepytB.js";import"./FSTile-D1hlQUaP.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./FSRouterLink-EjJeIo1b.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./FSCheckbox-CBr7kngP.js";import"./FSCol-CyS6Xbs4.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./density-CYCKSToe.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./index-USpEXbTj.js";const Y={title:"Shared/Components/Tiles/UserOrganisation",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{args:{values:[{id:"1",imageId:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",imageId:"1",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",imageId:"1",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}],selected:[!1,!1,!1]}},render:e=>({components:{FSUserOrganisationTileUI:r},props:Object.keys(e),setup(){return{...e}},template:`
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
    </div>`})},Z=["Variations","Imageless"];var i,s,o;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(l=a.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};export{a as Imageless,n as Variations,Z as __namedExportsOrder,Y as default};
