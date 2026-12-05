import{aa as O,r as S,af as h,am as r,ag as s,ai as L,ak as k,F as T,au as w,A as V}from"./iframe-DRYd8-rE.js";import{F as m}from"./FSServiceAccountOrganisationTileUI--sz5AaX-.js";import{_}from"./FSRow-C30c82we.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-ah8YN91y.js";import"./FSImageUI-LAbG3T9w.js";import"./FSLoader-X4jPupJm.js";import"./useBreakpoints-BMjyCyED.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./color-CwN6KGm-.js";import"./elevation-qSDz8bRc.js";import"./VImg-CEcwWO9q.js";import"./rounded-D4gONot-.js";import"./transition-BDc_bc7I.js";import"./index-DVw7Hg4U.js";import"./useImages-C9JJjZF8.js";import"./composableFactory-CVGfH07_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-362INcrS.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./size-CUGKKYUk.js";import"./FSTile-Oti3WcC9.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./FSCheckbox-6VPDEYJ1.js";import"./FSCol-DyMOPWAa.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./density--IXOrkWl.js";import"./index-DqUDtr7i.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./index-ClOxyLka.js";const y=O({name:"ServiceAccountOrganisationVariations",setup(){const e=[{id:"1",label:"DB back-ups",roleLabel:"Back up service serviceAccount",roleIcon:"mdi-cog",imageId:"1"},{id:"2",label:"TODO: delete",roleLabel:"TODO: delete too",roleIcon:"mdi-cog",imageId:"1"},{id:"3",name:"This service account is used to make API calls to one of the third service apps we use",serviceAccountType:0,roleLabel:"API service serviceAccount",roleIcon:"mdi-cog",imageId:"1"}];return{selected:S([!1,!1,!1]),values:e}}});function x(e,i,D,B,F,$){return r(),s(_,{gap:"10px",width:"100vw"},{default:L(()=>[(r(!0),k(T,null,w(e.values,(o,n)=>(r(),s(m,{key:n,imageId:o.imageId,label:o.label,roleIcon:o.roleIcon,roleLabel:o.roleLabel,modelValue:e.selected[n],"onUpdate:modelValue":l=>e.selected[n]=l},null,8,["imageId","label","roleIcon","roleLabel","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const C=h(y,[["render",x]]),P=`<template>
  <FSRow
    gap="10px"
    width="100vw"
  >
    <FSServiceAccountOrganisationTileUI
      v-for="(serviceAccountOrganisation, index) in values"
      :key="index"
      :imageId="serviceAccountOrganisation.imageId"
      :label="serviceAccountOrganisation.label"
      :roleIcon="serviceAccountOrganisation.roleIcon"
      :roleLabel="serviceAccountOrganisation.roleLabel"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "ServiceAccountOrganisationVariations",
  setup() {
    const values = [{
      id: "1",
      label: "DB back-ups",
      roleLabel: "Back up service serviceAccount",
      roleIcon: "mdi-cog",
      imageId: "1"
    }, {
      id: "2",
      label: "TODO: delete",
      roleLabel: "TODO: delete too",
      roleIcon: "mdi-cog",
      imageId: "1"
    }, {
      id: "3",
      name: "This service account is used to make API calls to one of the third service apps we use",
      serviceAccountType: 0,
      roleLabel: "API service serviceAccount",
      roleIcon: "mdi-cog",
      imageId: "1"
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
`,U=O({name:"ServiceAccountOrganisationImageless",setup(){const e=[{id:"1",label:"DB back-ups",roleLabel:"Back up service serviceAccount",roleIcon:"mdi-cog"},{id:"2",label:"TODO: delete",roleLabel:"TODO: delete too",roleIcon:"mdi-cog"},{id:"3",name:"This service account is used to make API calls to one of the third service apps we use",serviceAccountType:0,roleLabel:"API service serviceAccount",roleIcon:"mdi-cog"}];return{selected:S([!1,!1]),values:e}}});function R(e,i,D,B,F,$){return r(),s(_,{gap:"10px",width:"100vw"},{default:L(()=>[(r(!0),k(T,null,w(e.values,(o,n)=>(r(),s(m,{key:n,label:o.label,roleIcon:o.roleIcon,roleLabel:o.roleLabel,modelValue:e.selected[n],"onUpdate:modelValue":l=>e.selected[n]=l},null,8,["label","roleIcon","roleLabel","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const E=h(U,[["render",R]]),j=`<template>
  <FSRow
    gap="10px"
    width="100vw"
  >
    <FSServiceAccountOrganisationTileUI
      v-for="(serviceAccountOrganisation, index) in values"
      :key="index"
      :label="serviceAccountOrganisation.label"
      :roleIcon="serviceAccountOrganisation.roleIcon"
      :roleLabel="serviceAccountOrganisation.roleLabel"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "ServiceAccountOrganisationImageless",
  setup() {
    const values = [{
      id: "1",
      label: "DB back-ups",
      roleLabel: "Back up service serviceAccount",
      roleIcon: "mdi-cog"
    }, {
      id: "2",
      label: "TODO: delete",
      roleLabel: "TODO: delete too",
      roleIcon: "mdi-cog"
    }, {
      id: "3",
      name: "This service account is used to make API calls to one of the third service apps we use",
      serviceAccountType: 0,
      roleLabel: "API service serviceAccount",
      roleIcon: "mdi-cog"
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
`,_e={title:"Shared/Components/Tiles/ServiceAccountOrganisation",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{label:"Service account",roleIcon:"mdi-shield-account",roleLabel:"Administrator"}},t={render:()=>V(C),parameters:{controls:{disable:!0},docs:{source:{code:P}}}},c={render:()=>V(E),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},De=["Default","Variations","Imageless"];var d,u,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: "Service account",
    roleIcon: "mdi-shield-account",
    roleLabel: "Administrator"
  }
}`,...(p=(u=a.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};var v,g,I;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ServiceAccountOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ServiceAccountOrganisationVariationsSource } } }
}`,...(I=(g=t.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};var b,f,A;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(ServiceAccountOrganisationImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: ServiceAccountOrganisationImagelessSource } } }
}`,...(A=(f=c.parameters)==null?void 0:f.docs)==null?void 0:A.source}}};export{a as Default,c as Imageless,t as Variations,De as __namedExportsOrder,_e as default};
