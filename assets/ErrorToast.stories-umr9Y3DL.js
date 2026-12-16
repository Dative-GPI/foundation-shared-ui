import{af as u,ak as f,ar as g,al as E,an as n,b as r,B as C}from"./iframe-N_eZX91G.js";import{F as t}from"./FSErrorToast-DZ3fI5k6.js";import{C as S}from"./useColors-DCqw6_4O.js";import{_}from"./FSButton-Bwbj26pX.js";import{_ as s}from"./FSRow-Cr7N7pe6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CWXYB0Ys.js";import"./useBreakpoints-YVsobryZ.js";import"./css-B6jVcL5O.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./FSSpan-CxZdmX1U.js";import"./useSlots-BQMmUBEX.js";import"./FSCol-Bs5xjseE.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSText-BdWKA7sD.js";import"./FSCard-Ci3-P-3B.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./attrs-MHE5gvkP.js";const F=u({name:"ErrorToastVariations",setup(){return{ColorEnum:S}}});function T(a,v,x,h,w,$){return g(),E(s,{gap:"10px",align:"bottom-center"},{default:n(()=>[r(t,{errorCode:"errors.missingorganisation",variant:"standard"},{footer:n(()=>[r(s,{align:"center-center"},{default:n(()=>[r(_,{color:a.ColorEnum.Error,label:a.$tr("ui.examples.delete","Delete"),variant:"full"},null,8,["color","label"])]),_:1})]),_:1}),r(t,{errorCode:"errors.noadminprivilege"}),r(t,{errorCode:"errors.alreadyregistereduser"})]),_:1})}const V=f(F,[["render",T]]),b=`<template>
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
