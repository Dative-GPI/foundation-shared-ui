import{ag as b,r as O,ah as v,ao as o,ai as t,ak as M,am as S,F as V,aw as w,A as _}from"./iframe-ChWg1bO0.js";import{F as d}from"./FSUserOrganisationTileUI-DB_N23ae.js";import{_ as x}from"./FSRow-BXp5ti0G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-C5_6zqyA.js";import"./FSImageUI-B73LTKgq.js";import"./FSLoader-g1qUD_xw.js";import"./useBreakpoints-CwUsbGmo.js";import"./useColors-is7B3m9j.js";import"./css-COcwi08l.js";import"./color-D4e_dZpm.js";import"./elevation-DiSDk9It.js";import"./VImg-C0XMNFpw.js";import"./rounded-BtWJHexY.js";import"./transition-DD5wxsg9.js";import"./index-DPanDaW9.js";import"./useImages-espLT7Nm.js";import"./composableFactory-_-_URc74.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQBWLJw3.js";import"./FSSpan-77fyAZvC.js";import"./useSlots-DBH3ABeW.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./size-CngttphG.js";import"./FSTile-RKM1Dnuc.js";import"./FSCard-B5u5-E6q.js";import"./FSRouterLink-CF3ryPgf.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";import"./FSCheckbox-CIwd1V_q.js";import"./FSCol-COe1NFk4.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./density-OKRASUA3.js";import"./index-DhraZP1z.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./index-rGAyaoUO.js";const $=b({name:"UserOrganisationVariations",setup(){const e=[{id:"1",imageId:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",imageId:"1",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",imageId:"1",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}];return{selected:O([!1,!1,!1]),values:e}}});function y(e,l,C,F,k,J){return o(),t(x,{gap:"10px",width:"100vw"},{default:M(()=>[(o(!0),S(V,null,w(e.values,(n,a)=>(o(),t(d,{key:a,imageId:n.imageId,name:n.name,roleIcon:n.roleIcon,roleLabel:n.roleLabel,admin:n.admin,modelValue:e.selected[a],"onUpdate:modelValue":m=>e.selected[a]=m},null,8,["imageId","name","roleIcon","roleLabel","admin","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const R=v($,[["render",y]]),H=`<template>
  <FSRow
    gap="10px"
    width="100vw"
  >
    <FSUserOrganisationTileUI
      v-for="(userOrganisation, index) in values"
      :key="index"
      :imageId="userOrganisation.imageId"
      :name="userOrganisation.name"
      :roleIcon="userOrganisation.roleIcon"
      :roleLabel="userOrganisation.roleLabel"
      :admin="userOrganisation.admin"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "UserOrganisationVariations",
  setup() {
    const values = [{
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
    }];
    const selected = ref([
      false,
      false,
      false
    ]);

    return {
      selected,
      values
    };
  }
});
<\/script>
`,B=b({name:"UserOrganisationImageless",setup(){const e=[{id:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}];return{selected:O([!1,!1]),values:e}}});function E(e,l,C,F,k,J){return o(),t(x,{gap:"10px",width:"100vw"},{default:M(()=>[(o(!0),S(V,null,w(e.values,(n,a)=>(o(),t(d,{key:a,name:n.name,roleIcon:n.roleIcon,roleLabel:n.roleLabel,admin:n.admin,modelValue:e.selected[a],"onUpdate:modelValue":m=>e.selected[a]=m},null,8,["name","roleIcon","roleLabel","admin","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const T=v(B,[["render",E]]),q=`<template>
  <FSRow
    gap="10px"
    width="100vw"
  >
    <FSUserOrganisationTileUI
      v-for="(userOrganisation, index) in values"
      :key="index"
      :name="userOrganisation.name"
      :roleIcon="userOrganisation.roleIcon"
      :roleLabel="userOrganisation.roleLabel"
      :admin="userOrganisation.admin"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "UserOrganisationImageless",
  setup() {
    const values = [{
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
    }];
    const selected = ref([
      false,
      false
    ]);

    return {
      selected,
      values
    };
  }
});
<\/script>
`,xe={title:"Shared/Components/Tiles/UserOrganisation",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{name:"Jane Doe",roleIcon:"mdi-shield-account",roleLabel:"Administrator"}},s={render:()=>_(R),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},i={render:()=>_(T),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},Ce=["Default","Variations","Imageless"];var c,u,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    name: "Jane Doe",
    roleIcon: "mdi-shield-account",
    roleLabel: "Administrator"
  }
}`,...(p=(u=r.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};var g,f,I;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(UserOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: UserOrganisationVariationsSource } } }
}`,...(I=(f=s.parameters)==null?void 0:f.docs)==null?void 0:I.source}}};var h,L,U;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(UserOrganisationImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: UserOrganisationImagelessSource } } }
}`,...(U=(L=i.parameters)==null?void 0:L.docs)==null?void 0:U.source}}};export{r as Default,i as Imageless,s as Variations,Ce as __namedExportsOrder,xe as default};
