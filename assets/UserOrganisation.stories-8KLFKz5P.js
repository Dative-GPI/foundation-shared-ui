import{ag as b,r as O,ah as v,ao as o,ai as t,ak as M,am as S,F as V,aw as w,B as _}from"./iframe-BjKqRKjf.js";import{F as d}from"./FSUserOrganisationTileUI-D5z5RSb_.js";import{_ as x}from"./FSRow-db5Savue.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-B9T_qZBL.js";import"./FSImageUI-DGWvu9yq.js";import"./FSLoader-DTUki_Gf.js";import"./useBreakpoints-DAjHR5jx.js";import"./useColors-8Q79w0Aq.js";import"./css-CxSVYPaV.js";import"./color-DQV-D7Li.js";import"./elevation-hXkfG4lr.js";import"./VImg-C0lXfi3g.js";import"./rounded-ClhruRe4.js";import"./transition-DYJ_HvHG.js";import"./index-Dx9YzAaq.js";import"./useImages-1z37qfA6.js";import"./composableFactory-Ej_dOVWv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CswtcN0c.js";import"./FSSpan-CptWd6s3.js";import"./useSlots-_VsQYTYt.js";import"./FSIcon-DiTzNv1a.js";import"./VIcon-BFBF-o8D.js";import"./size-Dz1OuoDj.js";import"./FSTile-DHzC5DWt.js";import"./FSCard-QsgI82m7.js";import"./FSRouterLink-DR1lI0mp.js";import"./VProgressCircular-BM9FaBBs.js";import"./intersectionObserver-CnXGshdi.js";import"./FSCheckbox-Dpwr0o8F.js";import"./FSCol-CCdNWctZ.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./density-DFlYXXFG.js";import"./index-7YoCBqbs.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./index-DLxzKD-b.js";const $=b({name:"UserOrganisationVariations",setup(){const e=[{id:"1",imageId:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",imageId:"1",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",imageId:"1",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}];return{selected:O([!1,!1,!1]),values:e}}});function y(e,l,C,F,k,J){return o(),t(x,{gap:"10px",width:"100vw"},{default:M(()=>[(o(!0),S(V,null,w(e.values,(n,a)=>(o(),t(d,{key:a,imageId:n.imageId,name:n.name,roleIcon:n.roleIcon,roleLabel:n.roleLabel,admin:n.admin,modelValue:e.selected[a],"onUpdate:modelValue":m=>e.selected[a]=m},null,8,["imageId","name","roleIcon","roleLabel","admin","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const R=v($,[["render",y]]),B=`<template>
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
`,H=b({name:"UserOrganisationImageless",setup(){const e=[{id:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}];return{selected:O([!1,!1]),values:e}}});function E(e,l,C,F,k,J){return o(),t(x,{gap:"10px",width:"100vw"},{default:M(()=>[(o(!0),S(V,null,w(e.values,(n,a)=>(o(),t(d,{key:a,name:n.name,roleIcon:n.roleIcon,roleLabel:n.roleLabel,admin:n.admin,modelValue:e.selected[a],"onUpdate:modelValue":m=>e.selected[a]=m},null,8,["name","roleIcon","roleLabel","admin","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const T=v(H,[["render",E]]),q=`<template>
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
`,xe={title:"Shared/Components/Tiles/UserOrganisation",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{name:"Jane Doe",roleIcon:"mdi-shield-account",roleLabel:"Administrator"}},s={render:()=>_(R),parameters:{controls:{disable:!0},docs:{source:{code:B}}}},i={render:()=>_(T),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},Ce=["Default","Variations","Imageless"];var c,u,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
