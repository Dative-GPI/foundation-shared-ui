import{af as O,r as S,ak as h,ar as r,al as s,an as L,ap as k,F as T,az as w,B as V}from"./iframe-DroBzPkr.js";import{F as m}from"./FSServiceAccountOrganisationTileUI-CieUpHV0.js";import{_}from"./FSRow-BGc1z4Ma.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImage-BZ-QDXer.js";import"./FSImageUI-PrTaIGdM.js";import"./FSLoader-DTQnvU58.js";import"./useBreakpoints-CJdN3H02.js";import"./useColors-C-alLrGn.js";import"./css-CJa-9T-X.js";import"./color-Do4nOKER.js";import"./elevation-137tbTUW.js";import"./VImg-CHM_4w1w.js";import"./rounded-OxW_wOKs.js";import"./transition-D8RmgN6H.js";import"./index-D_n6BQb4.js";import"./useImages-C50KCFfS.js";import"./composableFactory-DJsn40CW.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BXWxVTjz.js";import"./FSSpan-Cw5dnHah.js";import"./useSlots-DgjIzSMg.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./size-CkgZIkpb.js";import"./FSTile-Cfe71WLh.js";import"./FSCard-CQrRD5Y9.js";import"./FSRouterLink-BxnzvJHV.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./FSCheckbox-CM3LNM8q.js";import"./FSCol-Dz7iMIFH.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./density-BKysrYra.js";import"./index-Dx5SifRc.js";import"./VLabel-D81aA4U9.js";import"./VInput-B2Dw3prb.js";import"./index-DAqgCEPG.js";const y=O({name:"ServiceAccountOrganisationVariations",setup(){const e=[{id:"1",label:"DB back-ups",roleLabel:"Back up service serviceAccount",roleIcon:"mdi-cog",imageId:"1"},{id:"2",label:"TODO: delete",roleLabel:"TODO: delete too",roleIcon:"mdi-cog",imageId:"1"},{id:"3",name:"This service account is used to make API calls to one of the third service apps we use",serviceAccountType:0,roleLabel:"API service serviceAccount",roleIcon:"mdi-cog",imageId:"1"}];return{selected:S([!1,!1,!1]),values:e}}});function x(e,i,D,B,F,$){return r(),s(_,{gap:"10px",width:"100vw"},{default:L(()=>[(r(!0),k(T,null,w(e.values,(o,n)=>(r(),s(m,{key:n,imageId:o.imageId,label:o.label,roleIcon:o.roleIcon,roleLabel:o.roleLabel,modelValue:e.selected[n],"onUpdate:modelValue":l=>e.selected[n]=l},null,8,["imageId","label","roleIcon","roleLabel","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const C=h(y,[["render",x]]),P=`<template>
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
