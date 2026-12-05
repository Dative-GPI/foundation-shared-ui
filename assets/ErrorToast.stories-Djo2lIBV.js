import{ac as u,ah as f,ao as g,ai as E,ak as n,b as r,A as C}from"./iframe-ExwPJFd7.js";import{F as t}from"./FSErrorToast-DZ37yr86.js";import{C as S}from"./useColors-Chewymdx.js";import{_}from"./FSButton-CrfX37jn.js";import{_ as s}from"./FSRow-BDUIMMGj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DO5Y-l8O.js";import"./useBreakpoints-Doc62VyH.js";import"./css-B2WhetwD.js";import"./VIcon-CxQ2aFm1.js";import"./color-BTrFAm3n.js";import"./size-Cb5ANOj1.js";import"./FSSpan-DbrC5Ip0.js";import"./useSlots-fL82tTrx.js";import"./FSCol-OvhJ4lbn.js";import"./FSRouterLink-BeiiLHHl.js";import"./FSText-XDVhCmI3.js";import"./FSCard-Bl0ku44n.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";import"./attrs-MHE5gvkP.js";const F=u({name:"ErrorToastVariations",setup(){return{ColorEnum:S}}});function T(a,v,x,h,w,$){return g(),E(s,{gap:"10px",align:"bottom-center"},{default:n(()=>[r(t,{errorCode:"errors.missingorganisation",variant:"standard"},{footer:n(()=>[r(s,{align:"center-center"},{default:n(()=>[r(_,{color:a.ColorEnum.Error,label:a.$tr("ui.examples.delete","Delete"),variant:"full"},null,8,["color","label"])]),_:1})]),_:1}),r(t,{errorCode:"errors.noadminprivilege"}),r(t,{errorCode:"errors.alreadyregistereduser"})]),_:1})}const V=f(F,[["render",T]]),b=`<template>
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
`,W={title:"Shared/Components/ErrorToast",component:t,args:{errorCode:"errors.missingorganisation"},tags:["autodocs"]},o={},e={render:()=>C(V),parameters:{controls:{disable:!0},docs:{source:{code:b}}}},X=["Default","Variations"];var i,m,p;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var c,l,d;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(ErrorToastVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ErrorToastVariationsSource } } }
}`,...(d=(l=e.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};export{o as Default,e as Variations,X as __namedExportsOrder,W as default};
