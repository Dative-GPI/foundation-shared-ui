import{ag as u,ah as f,ao as g,ai as E,ak as n,b as r,B as C}from"./iframe-CKilQI4c.js";import{F as t}from"./FSErrorToast-Cb8RmBaj.js";import{C as S}from"./useColors-CFEi0U2U.js";import{_}from"./FSButton-AWeELm6Z.js";import{_ as s}from"./FSRow-DCBHNBHG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BRKRp60x.js";import"./useBreakpoints-DTbx8TBI.js";import"./css-CACgQNej.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./FSSpan-Cua4FIjD.js";import"./useSlots-D1QMvMfv.js";import"./FSCol-CZSh5uzs.js";import"./FSRouterLink-Cdem03Sr.js";import"./FSText-CIoynTuL.js";import"./FSCard-CRAiuq5y.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./attrs-MHE5gvkP.js";const F=u({name:"ErrorToastVariations",setup(){return{ColorEnum:S}}});function T(a,v,x,h,w,$){return g(),E(s,{gap:"10px",align:"bottom-center"},{default:n(()=>[r(t,{errorCode:"errors.missingorganisation",variant:"standard"},{footer:n(()=>[r(s,{align:"center-center"},{default:n(()=>[r(_,{color:a.ColorEnum.Error,label:a.$tr("ui.examples.delete","Delete"),variant:"full"},null,8,["color","label"])]),_:1})]),_:1}),r(t,{errorCode:"errors.noadminprivilege"}),r(t,{errorCode:"errors.alreadyregistereduser"})]),_:1})}const V=f(F,[["render",T]]),b=`<template>
  <FSRow
    gap="10px"
    align="bottom-center"
  >
    <FSErrorToast
      errorCode="errors.missingorganisation"
      variant="standard"
    >
      <template
        #footer
      >
        <FSRow
          align="center-center"
        >
          <FSButton
            :color="ColorEnum.Error"
            :label="$tr('ui.examples.delete', 'Delete')"
            variant="full"
          />
        </FSRow>
      </template>
    </FSErrorToast>
    <FSErrorToast
      errorCode="errors.noadminprivilege"
    />
    <FSErrorToast
      errorCode="errors.alreadyregistereduser"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ErrorToastVariations",
  setup() {
    return {
      ColorEnum
    };
  }
});
<\/script>
`,W={title:"Shared/Components/ErrorToast",component:t,args:{errorCode:"errors.missingorganisation"},tags:["autodocs"]},o={},e={render:()=>C(V),parameters:{controls:{disable:!0},docs:{source:{code:b}}}},X=["Default","Variations"];var i,m,p;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var l,c,d;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(ErrorToastVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ErrorToastVariationsSource } } }
}`,...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,e as Variations,X as __namedExportsOrder,W as default};
