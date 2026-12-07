import{ag as b,r as O,ah as v,ao as o,ai as t,ak as M,am as S,F as V,aw as w,B as _}from"./iframe-Dq1Ehh4q.js";import{F as d}from"./FSUserOrganisationTileUI-W8A9J4M6.js";import{_ as x}from"./FSRow-DCXGlgzb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-CWY5aIRr.js";import"./FSImageUI-DI8j9GSZ.js";import"./FSLoader-C8EXawyW.js";import"./useBreakpoints-DSuMSXmM.js";import"./useColors-DxKxWZRM.js";import"./css-B9V64UKu.js";import"./color-C6JC4OL3.js";import"./elevation-DRsS3IpH.js";import"./VImg-B1d_uma7.js";import"./rounded-BXJJwnBn.js";import"./transition-CRPs7TJ0.js";import"./index-DR_ZhA5S.js";import"./useImages-OcZxsXJT.js";import"./composableFactory-Dx2oMZtY.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DwNNfRcv.js";import"./FSSpan-Cl21WZfD.js";import"./useSlots-BgZlUOGR.js";import"./FSIcon-BmVDCr68.js";import"./VIcon-aOXE7672.js";import"./size-Drv_KcCh.js";import"./FSTile-CjfnwC_3.js";import"./FSCard-Clo5ybFh.js";import"./FSRouterLink-D8AawwqJ.js";import"./VProgressCircular-inKIda1-.js";import"./intersectionObserver-BG2eFXjj.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./FSCol-DCvxQM3q.js";import"./useRules-TualVcx4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./density-RscNfGJd.js";import"./index-ClEsxbkz.js";import"./VLabel-Fj21kCeb.js";import"./VInput-Df3DLbaP.js";import"./index-Bnthc0We.js";const $=b({name:"UserOrganisationVariations",setup(){const e=[{id:"1",imageId:"1",name:"Jean-Michel Quelqu'un",admin:!0},{id:"2",imageId:"1",name:"Jean-Michel Personne",roleLabel:"Red shirt",roleIcon:"mdi-cog",admin:!1},{id:"3",imageId:"1",name:"Maxence-Louis Charles-Edouard Lancelot Meniolles d'Hautuille de la Bintinaye de Saint Hugues de Montparnasse",roleLabel:"User",roleIcon:"mdi-account-outline",admin:!1}];return{selected:O([!1,!1,!1]),values:e}}});function y(e,l,C,F,k,J){return o(),t(x,{gap:"10px",width:"100vw"},{default:M(()=>[(o(!0),S(V,null,w(e.values,(n,a)=>(o(),t(d,{key:a,imageId:n.imageId,name:n.name,roleIcon:n.roleIcon,roleLabel:n.roleLabel,admin:n.admin,modelValue:e.selected[a],"onUpdate:modelValue":m=>e.selected[a]=m},null,8,["imageId","name","roleIcon","roleLabel","admin","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const R=v($,[["render",y]]),B=`<template>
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
