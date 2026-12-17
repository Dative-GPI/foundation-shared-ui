import{af as O,r as S,ak as h,ar as r,al as s,an as L,ap as k,F as T,az as w,B as V}from"./iframe-B2tmmtrZ.js";import{F as m}from"./FSServiceAccountOrganisationTileUI-BOauw_j0.js";import{_}from"./FSRow-D6vQm9fv.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-C5W0vTT8.js";import"./FSImageUI-DiODbibW.js";import"./FSLoader-BXQ5aJwA.js";import"./useBreakpoints-BgKkZEs2.js";import"./useColors-CjOonG2V.js";import"./css-CxUcJr3i.js";import"./color-e2DXD-Yc.js";import"./elevation-DWJKMoZ7.js";import"./VImg-Dvfij_oL.js";import"./rounded-B7yX6N47.js";import"./transition-DaW3Ir8g.js";import"./index-C2k4QwqR.js";import"./useImages-BqPF1--l.js";import"./composableFactory-63nSY6qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaMCK_pC.js";import"./FSSpan-TFmrMckI.js";import"./useSlots-DjUAJY28.js";import"./FSIcon-NesiT0Qb.js";import"./VIcon-CL07pHB2.js";import"./size-IRir-LdZ.js";import"./FSTile-BNHT3MDw.js";import"./FSCard-DYwToATe.js";import"./FSRouterLink-DeouOJ8A.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./FSCheckbox-x2EOW7iB.js";import"./FSCol-BZAyVGY5.js";import"./useRules-0auqTLxy.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./density-B3qsT9f1.js";import"./index-D_wKekIb.js";import"./VLabel-Bp3pqAvw.js";import"./VInput-BF5cV1lj.js";import"./index-D3lThSxs.js";const y=O({name:"ServiceAccountOrganisationVariations",setup(){const e=[{id:"1",label:"DB back-ups",roleLabel:"Back up service serviceAccount",roleIcon:"mdi-cog",imageId:"1"},{id:"2",label:"TODO: delete",roleLabel:"TODO: delete too",roleIcon:"mdi-cog",imageId:"1"},{id:"3",name:"This service account is used to make API calls to one of the third service apps we use",serviceAccountType:0,roleLabel:"API service serviceAccount",roleIcon:"mdi-cog",imageId:"1"}];return{selected:S([!1,!1,!1]),values:e}}});function x(e,i,D,B,F,$){return r(),s(_,{gap:"10px",width:"100vw"},{default:L(()=>[(r(!0),k(T,null,w(e.values,(o,n)=>(r(),s(m,{key:n,imageId:o.imageId,label:o.label,roleIcon:o.roleIcon,roleLabel:o.roleLabel,modelValue:e.selected[n],"onUpdate:modelValue":l=>e.selected[n]=l},null,8,["imageId","label","roleIcon","roleLabel","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const C=h(y,[["render",x]]),P=`<template>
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
`,U=O({name:"ServiceAccountOrganisationImageless",setup(){const e=[{id:"1",label:"DB back-ups",roleLabel:"Back up service serviceAccount",roleIcon:"mdi-cog"},{id:"2",label:"TODO: delete",roleLabel:"TODO: delete too",roleIcon:"mdi-cog"},{id:"3",name:"This service account is used to make API calls to one of the third service apps we use",serviceAccountType:0,roleLabel:"API service serviceAccount",roleIcon:"mdi-cog"}];return{selected:S([!1,!1]),values:e}}});function R(e,i,D,B,F,$){return r(),s(_,{gap:"10px",width:"100vw"},{default:L(()=>[(r(!0),k(T,null,w(e.values,(o,n)=>(r(),s(m,{key:n,label:o.label,roleIcon:o.roleIcon,roleLabel:o.roleLabel,modelValue:e.selected[n],"onUpdate:modelValue":l=>e.selected[n]=l},null,8,["label","roleIcon","roleLabel","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const E=h(U,[["render",R]]),z=`<template>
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
`,_e={title:"Shared/Components/Tiles/ServiceAccountOrganisation",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{label:"Service account",roleIcon:"mdi-shield-account",roleLabel:"Administrator"}},t={render:()=>V(C),parameters:{controls:{disable:!0},docs:{source:{code:P}}}},c={render:()=>V(E),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},De=["Default","Variations","Imageless"];var d,p,u;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: "Service account",
    roleIcon: "mdi-shield-account",
    roleLabel: "Administrator"
  }
}`,...(u=(p=a.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var v,g,I;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ServiceAccountOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ServiceAccountOrganisationVariationsSource } } }
}`,...(I=(g=t.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};var b,f,A;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(ServiceAccountOrganisationImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: ServiceAccountOrganisationImagelessSource } } }
}`,...(A=(f=c.parameters)==null?void 0:f.docs)==null?void 0:A.source}}};export{a as Default,c as Imageless,t as Variations,De as __namedExportsOrder,_e as default};
