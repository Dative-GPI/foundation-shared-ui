import{aa as b,r as O,af as v,am as o,ag as t,ai as M,ak as S,F as V,au as _,A as w}from"./iframe-B8YepOro.js";import{F as d}from"./FSUserOrganisationTileUI-BdsbqMke.js";import{_ as x}from"./FSRow-CiLrY2wG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-D4GxVPZV.js";import"./FSImageUI-DyWYtM1m.js";import"./FSLoader-XUGGupGj.js";import"./useBreakpoints-XKpBvjrG.js";import"./useColors-B6TlYfGH.js";import"./css-BnW3eQ5r.js";import"./color-CUj4VDfd.js";import"./elevation-BvmG6Eal.js";import"./VImg-BaDURwT1.js";import"./rounded-CmagqhO7.js";import"./transition-ConSulZV.js";import"./index-8DiCeQLw.js";import"./useImages-D6l6JiJW.js";import"./composableFactory-CXBO47zd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BxE0vmaX.js";import"./FSSpan-CziVWfZl.js";import"./useSlots-CRV3_pPB.js";import"./FSIcon-DKZEoRu2.js";import"./VIcon-D-RiFyjn.js";import"./size-CamllrmH.js";import"./FSTile-DGNr_2M8.js";import"./FSCard-CLFG7mfo.js";import"./FSRouterLink-DGi3i_jk.js";import"./VProgressCircular-DlpKDaJe.js";import"./intersectionObserver-A8LIiICj.js";import"./FSCheckbox-BcPMfl2P.js";import"./FSCol-BvyOe-yP.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./density--4t82qc_.js";import"./index-DMotR1rk.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./index-D66PGx9_.js";const $=b({name:"UserOrganisationVariations",setup(){const e=[{id:"1",imageId:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",imageId:"1",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",imageId:"1",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}];return{selected:O([!1,!1,!1]),values:e}}});function y(e,l,C,F,k,J){return o(),t(x,{gap:"10px",width:"100vw"},{default:M(()=>[(o(!0),S(V,null,_(e.values,(n,a)=>(o(),t(d,{key:a,imageId:n.imageId,name:n.name,roleIcon:n.roleIcon,roleLabel:n.roleLabel,admin:n.admin,modelValue:e.selected[a],"onUpdate:modelValue":m=>e.selected[a]=m},null,8,["imageId","name","roleIcon","roleLabel","admin","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const R=v($,[["render",y]]),H=`<template>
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
`,B=b({name:"UserOrganisationImageless",setup(){const e=[{id:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}];return{selected:O([!1,!1]),values:e}}});function E(e,l,C,F,k,J){return o(),t(x,{gap:"10px",width:"100vw"},{default:M(()=>[(o(!0),S(V,null,_(e.values,(n,a)=>(o(),t(d,{key:a,name:n.name,roleIcon:n.roleIcon,roleLabel:n.roleLabel,admin:n.admin,modelValue:e.selected[a],"onUpdate:modelValue":m=>e.selected[a]=m},null,8,["name","roleIcon","roleLabel","admin","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const T=v(B,[["render",E]]),q=`<template>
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
`,xe={title:"Shared/Components/Tiles/UserOrganisation",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{name:"Jane Doe",roleIcon:"mdi-shield-account",roleLabel:"Administrator"}},s={render:()=>w(R),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},i={render:()=>w(T),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},Ce=["Default","Variations","Imageless"];var c,u,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
