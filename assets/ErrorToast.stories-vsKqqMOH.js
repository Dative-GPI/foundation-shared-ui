import{aa as u,ag as g,an as f,ah as E,aj as t,b as r,A as C}from"./iframe-B-aTjdgU.js";import{F as n}from"./FSErrorToast-B4SaNh67.js";import{C as S}from"./useColors-CjhsT2PJ.js";import{F}from"./FSButton-CnMC0QuD.js";import{F as s}from"./FSRow-CA_gLnG8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-kYxhQpBa.js";import"./useBreakpoints-BUlwDCMl.js";import"./css-B_AZAk4r.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./FSCol-CbFaK-Y1.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./attrs-MHE5gvkP.js";const T=u({name:"ErrorToastVariations",setup(){return{ColorEnum:S}}});function _(a,v,x,h,w,$){return f(),E(s,{gap:"10px",align:"bottom-center"},{default:t(()=>[r(n,{errorCode:"errors.missingorganisation",variant:"standard"},{footer:t(()=>[r(s,{align:"center-center"},{default:t(()=>[r(F,{color:a.ColorEnum.Error,label:a.$tr("ui.examples.delete","Delete"),variant:"full"},null,8,["color","label"])]),_:1})]),_:1}),r(n,{errorCode:"errors.noadminprivilege"}),r(n,{errorCode:"errors.alreadyregistereduser"})]),_:1})}const V=g(T,[["render",_]]),b=`<template>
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
`,W={title:"Shared/Components/ErrorToast",component:n,tags:["autodocs"]},o={args:{errorCode:"errors.missingorganisation"}},e={render:()=>C(V),parameters:{controls:{disable:!0},docs:{source:{code:b}}}},X=["Default","Variations"];var i,m,p;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    errorCode: "errors.missingorganisation"
  }
}`,...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var l,d,c;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(ErrorToastVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ErrorToastVariationsSource } } }
}`,...(c=(d=e.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};export{o as Default,e as Variations,X as __namedExportsOrder,W as default};
