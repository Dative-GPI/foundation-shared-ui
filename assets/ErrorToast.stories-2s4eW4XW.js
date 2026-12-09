import{ag as u,ah as f,ao as g,ai as E,ak as n,b as r,B as C}from"./iframe-BuabV4aR.js";import{F as t}from"./FSErrorToast-DxVe88wd.js";import{C as S}from"./useColors-Bp5teqI9.js";import{_}from"./FSButton-D5PQo3XK.js";import{_ as s}from"./FSRow-YYPS-wX9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-L7xyclwD.js";import"./useBreakpoints-CHtCcuGl.js";import"./css-Ct5Cx4CD.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./FSSpan-P1VVDxmF.js";import"./useSlots-CXGi5-BT.js";import"./FSCol-6ZnQ5Nna.js";import"./FSRouterLink-DpY-GFvn.js";import"./FSText-DyAHu9ZO.js";import"./FSCard-3HVhtEPx.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";import"./attrs-MHE5gvkP.js";const F=u({name:"ErrorToastVariations",setup(){return{ColorEnum:S}}});function T(a,v,x,h,w,$){return g(),E(s,{gap:"10px",align:"bottom-center"},{default:n(()=>[r(t,{errorCode:"errors.missingorganisation",variant:"standard"},{footer:n(()=>[r(s,{align:"center-center"},{default:n(()=>[r(_,{color:a.ColorEnum.Error,label:a.$tr("ui.examples.delete","Delete"),variant:"full"},null,8,["color","label"])]),_:1})]),_:1}),r(t,{errorCode:"errors.noadminprivilege"}),r(t,{errorCode:"errors.alreadyregistereduser"})]),_:1})}const V=f(F,[["render",T]]),b=`<template>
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
