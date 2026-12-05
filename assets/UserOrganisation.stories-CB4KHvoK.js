import{ac as b,r as O,ah as v,ao as o,ai as t,ak as M,am as S,F as V,aw as w,A as _}from"./iframe-ExwPJFd7.js";import{F as d}from"./FSUserOrganisationTileUI-C1fFW45O.js";import{_ as x}from"./FSRow-BDUIMMGj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-DmNPMN2d.js";import"./FSImageUI-ByJHvqQX.js";import"./FSLoader-2kEgpA0f.js";import"./useBreakpoints-Doc62VyH.js";import"./useColors-Chewymdx.js";import"./css-B2WhetwD.js";import"./color-BTrFAm3n.js";import"./elevation-Cr9IrqMl.js";import"./VImg-BIfO0Exd.js";import"./rounded-DnMIT-T1.js";import"./transition-1lzuOnyA.js";import"./index-BbazAI_w.js";import"./useImages-5ri6TyT5.js";import"./composableFactory-AS1QxYzf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DpUmSv3d.js";import"./FSSpan-DbrC5Ip0.js";import"./useSlots-fL82tTrx.js";import"./FSIcon-DO5Y-l8O.js";import"./VIcon-CxQ2aFm1.js";import"./size-Cb5ANOj1.js";import"./FSTile-DGlXpRuG.js";import"./FSCard-Bl0ku44n.js";import"./FSRouterLink-BeiiLHHl.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";import"./FSCheckbox-49XB8l2y.js";import"./FSCol-OvhJ4lbn.js";import"./useRules-C2TFlXxS.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./density-U1A_NptW.js";import"./index-BV6ewYxl.js";import"./VLabel-WTQkzZ0o.js";import"./VInput-BlUYXqLm.js";import"./index-2AM6l_Cl.js";const $=b({name:"UserOrganisationVariations",setup(){const e=[{id:"1",imageId:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",imageId:"1",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",imageId:"1",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}];return{selected:O([!1,!1,!1]),values:e}}});function y(e,l,C,F,k,J){return o(),t(x,{gap:"10px",width:"100vw"},{default:M(()=>[(o(!0),S(V,null,w(e.values,(n,a)=>(o(),t(d,{key:a,imageId:n.imageId,name:n.name,roleIcon:n.roleIcon,roleLabel:n.roleLabel,admin:n.admin,modelValue:e.selected[a],"onUpdate:modelValue":m=>e.selected[a]=m},null,8,["imageId","name","roleIcon","roleLabel","admin","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const R=v($,[["render",y]]),H=`<template>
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
