import{aa as u,af as f,am as g,ag as E,ai as t,b as r,A as C}from"./iframe-CqaQTXhi.js";import{F as n}from"./FSErrorToast-Bw1iH13C.js";import{C as S}from"./useColors-CW83VpO0.js";import{_}from"./FSButton-DCNW1ZiI.js";import{_ as s}from"./FSRow-KyG-G4t4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BsqnJI98.js";import"./useBreakpoints-7I0ayDPc.js";import"./css-CTi5GDz8.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./FSSpan-Cigt6HQ5.js";import"./useSlots-j8gPBmhn.js";import"./FSCol-Cwu5D1SH.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSText-D37cMHUP.js";import"./FSCard-DJEuwrFk.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./attrs-MHE5gvkP.js";const F=u({name:"ErrorToastVariations",setup(){return{ColorEnum:S}}});function T(a,v,x,h,w,$){return g(),E(s,{gap:"10px",align:"bottom-center"},{default:t(()=>[r(n,{errorCode:"errors.missingorganisation",variant:"standard"},{footer:t(()=>[r(s,{align:"center-center"},{default:t(()=>[r(_,{color:a.ColorEnum.Error,label:a.$tr("ui.examples.delete","Delete"),variant:"full"},null,8,["color","label"])]),_:1})]),_:1}),r(n,{errorCode:"errors.noadminprivilege"}),r(n,{errorCode:"errors.alreadyregistereduser"})]),_:1})}const V=f(F,[["render",T]]),b=`<template>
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
}`,...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var l,c,d;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(ErrorToastVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ErrorToastVariationsSource } } }
}`,...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,e as Variations,X as __namedExportsOrder,W as default};
