import{ai as u,an as f,au as g,ao as E,aq as n,b as r,B as C}from"./iframe-BNPwdpDM.js";import{F as t}from"./FSErrorToast-DgewTWZV.js";import{C as S}from"./useColors-E_Q6oA-h.js";import{_}from"./FSButton-If7Tyrs8.js";import{_ as s}from"./FSRow-C7DTK866.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-jVq2Stqv.js";import"./useBreakpoints-eb6EQl02.js";import"./css-Cp3D1Kes.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSCol-XFdQJ_Q2.js";import"./FSRouterLink-CAS2BZex.js";import"./FSText-DeWK1YgR.js";import"./FSCard-DPHiPHiA.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./attrs-MHE5gvkP.js";const F=u({name:"ErrorToastVariations",setup(){return{ColorEnum:S}}});function T(a,v,x,h,w,$){return g(),E(s,{gap:"10px",align:"bottom-center"},{default:n(()=>[r(t,{errorCode:"errors.missingorganisation",variant:"standard"},{footer:n(()=>[r(s,{align:"center-center"},{default:n(()=>[r(_,{color:a.ColorEnum.Error,label:a.$tr("ui.examples.delete","Delete"),variant:"full"},null,8,["color","label"])]),_:1})]),_:1}),r(t,{errorCode:"errors.noadminprivilege"}),r(t,{errorCode:"errors.alreadyregistereduser"})]),_:1})}const V=f(F,[["render",T]]),b=`<template>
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
`,X={title:"Shared/Components/ErrorToast",component:t,args:{errorCode:"errors.missingorganisation"},tags:["autodocs"]},o={},e={render:()=>C(V),parameters:{controls:{disable:!0},docs:{source:{code:b}}}},Y=["Default","Variations"];var i,m,p;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var l,c,d;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(ErrorToastVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ErrorToastVariationsSource } } }
}`,...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,e as Variations,Y as __namedExportsOrder,X as default};
