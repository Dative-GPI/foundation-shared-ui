import{aa as O,r as S,af as h,am as r,ag as s,ai as L,ak as k,F as T,au as w,A as V}from"./iframe-KZFTAGMf.js";import{F as m}from"./FSServiceAccountOrganisationTileUI-CS7zLA3O.js";import{_}from"./FSRow-DVcnl2k7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-DXHdQlD8.js";import"./FSImageUI-33TAhBdL.js";import"./FSLoader-DhPVywrd.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useColors-C8eBSsqS.js";import"./css-CVvFac3y.js";import"./color-DmKNYxq8.js";import"./elevation-CnLPtxZh.js";import"./VImg-4Iou7Fyq.js";import"./rounded-Cr2z7dM5.js";import"./transition-C2AracA3.js";import"./index-D7lp_nxB.js";import"./useImages-cSsvCamv.js";import"./composableFactory-DbKIpVTR.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7fHdGhs.js";import"./FSSpan-CIM7kD4T.js";import"./useSlots-qGqrcwWi.js";import"./FSIcon-BLA9u7Nx.js";import"./VIcon-Bwb25Jjs.js";import"./size-B6BMzTEx.js";import"./FSTile-ivNwHxlb.js";import"./FSCard-LqSVA9TF.js";import"./FSRouterLink--h6V-zAw.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";import"./FSCheckbox-DDyIluf4.js";import"./FSCol-CzZjqlUv.js";import"./useRules-Bp52OV5s.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./density-DV2rsm8C.js";import"./index-BPAdyE_c.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./index-CVbvLUfJ.js";const y=O({name:"ServiceAccountOrganisationVariations",setup(){const e=[{id:"1",label:"DB back-ups",roleLabel:"Back up service serviceAccount",roleIcon:"mdi-cog",imageId:"1"},{id:"2",label:"TODO: delete",roleLabel:"TODO: delete too",roleIcon:"mdi-cog",imageId:"1"},{id:"3",name:"This service account is used to make API calls to one of the third service apps we use",serviceAccountType:0,roleLabel:"API service serviceAccount",roleIcon:"mdi-cog",imageId:"1"}];return{selected:S([!1,!1,!1]),values:e}}});function x(e,i,D,B,F,$){return r(),s(_,{gap:"10px",width:"100vw"},{default:L(()=>[(r(!0),k(T,null,w(e.values,(o,n)=>(r(),s(m,{key:n,imageId:o.imageId,label:o.label,roleIcon:o.roleIcon,roleLabel:o.roleLabel,modelValue:e.selected[n],"onUpdate:modelValue":l=>e.selected[n]=l},null,8,["imageId","label","roleIcon","roleLabel","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const C=h(y,[["render",x]]),P=`<template>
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
