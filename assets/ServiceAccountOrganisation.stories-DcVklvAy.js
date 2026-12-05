import{ag as O,r as S,ah as h,ao as r,ai as s,ak as L,am as k,F as T,aw as w,A as V}from"./iframe-oAv8dEFM.js";import{F as m}from"./FSServiceAccountOrganisationTileUI-CyVRqpGM.js";import{_}from"./FSRow-CRUcO92-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-CuH29N-T.js";import"./FSImageUI-0YnwpsQx.js";import"./FSLoader-B8gu8hjI.js";import"./useBreakpoints-6lQKgfvh.js";import"./useColors-eGSZYKOI.js";import"./css-igWhbTIH.js";import"./color-LjPVRfow.js";import"./elevation-BULy9RU2.js";import"./VImg-C-KWeV-r.js";import"./rounded-BiragKcv.js";import"./transition-COAzpLhB.js";import"./index-BOvjl7Xe.js";import"./useImages-JIkmuVwF.js";import"./composableFactory-Db6-qJ2Z.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CjrUKUQo.js";import"./FSSpan-CYzsXPBG.js";import"./useSlots-ouNS1fsA.js";import"./FSIcon-BK3rZzTK.js";import"./VIcon-BJBJIl9v.js";import"./size-U9D4Kv4N.js";import"./FSTile-DN9MnEsN.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./VProgressCircular-DNtaXojr.js";import"./intersectionObserver-BX5KGs6d.js";import"./FSCheckbox-BsnONK3X.js";import"./FSCol-Fo5HCwXK.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./density-DpSC4mCc.js";import"./index-DsnIUS7s.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./index-CAsRS_M4.js";const y=O({name:"ServiceAccountOrganisationVariations",setup(){const e=[{id:"1",label:"DB back-ups",roleLabel:"Back up service serviceAccount",roleIcon:"mdi-cog",imageId:"1"},{id:"2",label:"TODO: delete",roleLabel:"TODO: delete too",roleIcon:"mdi-cog",imageId:"1"},{id:"3",name:"This service account is used to make API calls to one of the third service apps we use",serviceAccountType:0,roleLabel:"API service serviceAccount",roleIcon:"mdi-cog",imageId:"1"}];return{selected:S([!1,!1,!1]),values:e}}});function x(e,i,D,B,F,$){return r(),s(_,{gap:"10px",width:"100vw"},{default:L(()=>[(r(!0),k(T,null,w(e.values,(o,n)=>(r(),s(m,{key:n,imageId:o.imageId,label:o.label,roleIcon:o.roleIcon,roleLabel:o.roleLabel,modelValue:e.selected[n],"onUpdate:modelValue":l=>e.selected[n]=l},null,8,["imageId","label","roleIcon","roleLabel","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const C=h(y,[["render",x]]),P=`<template>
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
