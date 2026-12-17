import{ag as v,al as C,as as _,am as k,ao as t,b as e,at as o,au as s,B as $}from"./iframe-B4pK-IKK.js";import{_ as a}from"./FSSpan-D__xtPXl.js";import{F as l}from"./FSCol-BoTXoxNu.js";import{_ as d}from"./FSText-BKQzWpfn.js";import{_ as A}from"./FSDivider-YTMX9GiC.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./useBreakpoints-CU-rq_Bp.js";import"./css-DJb9Hz50.js";import"./useColors-mqfpXsmO.js";import"./FSRow-DNH4slfy.js";const V=v({name:"TextsAllFonts"});function B(r,n,h,w,y,D){return _(),k(l,null,{default:t(()=>[e(a,{font:"text-h1"},{default:t(()=>[...n[0]||(n[0]=[o(" text-h1 ",-1)])]),_:1}),e(a,{font:"text-h2"},{default:t(()=>[...n[1]||(n[1]=[o(" text-h2 ",-1)])]),_:1}),e(a,{font:"text-h3"},{default:t(()=>[...n[2]||(n[2]=[o(" text-h3 ",-1)])]),_:1}),e(a,{font:"text-body"},{default:t(()=>[...n[3]||(n[3]=[o(" text-body ",-1)])]),_:1}),e(a,{font:"text-button"},{default:t(()=>[...n[4]||(n[4]=[o(" text-button ",-1)])]),_:1}),e(a,{font:"text-overline"},{default:t(()=>[...n[5]||(n[5]=[o(" text-overline ",-1)])]),_:1}),e(a,{font:"text-formula"},{default:t(()=>[...n[6]||(n[6]=[o(" text-formula ",-1)])]),_:1}),e(d,{font:"text-formula"},{default:t(()=>[o(s(r.$tr("ui.examples.f-x-a-x-b","f(x) = a * x + b")),1)]),_:1}),e(l,{width:"50px"},{default:t(()=>[e(a,{font:"text-h3",wordBreak:"break-word",ellipsis:!1},{default:t(()=>[o(s(r.$tr("ui.examples.longgg-text-span","longgg text Span")),1)]),_:1})]),_:1}),e(l,{width:"50px"},{default:t(()=>[e(d,{font:"text-body",wordBreak:"break-word",ellipsis:!1},{default:t(()=>[o(s(r.$tr("ui.examples.long-textttttt-text","long textttttt Text")),1)]),_:1})]),_:1})]),_:1})}const J=C(V,[["render",B]]),j=`<template>
  <FSCol>
    <FSSpan
      font="text-h1"
    >
      text-h1
    </FSSpan>
    <FSSpan
      font="text-h2"
    >
      text-h2
    </FSSpan>
    <FSSpan
      font="text-h3"
    >
      text-h3
    </FSSpan>
    <FSSpan
      font="text-body"
    >
      text-body
    </FSSpan>
    <FSSpan
      font="text-button"
    >
      text-button
    </FSSpan>
    <FSSpan
      font="text-overline"
    >
      text-overline
    </FSSpan>
    <FSSpan
      font="text-formula"
    >
      text-formula
    </FSSpan>
    <FSText
      font="text-formula"
    >
      {{ $tr("ui.examples.f-x-a-x-b", "f(x) = a * x + b") }}
    </FSText>
    <FSCol
      width="50px"
    >
      <FSSpan
        font="text-h3"
        wordBreak="break-word"
        :ellipsis="false"
      >
        {{ $tr("ui.examples.longgg-text-span", "longgg text Span") }}
      </FSSpan>
    </FSCol>
    <FSCol
      width="50px"
    >
      <FSText
        font="text-body"
        wordBreak="break-word"
        :ellipsis="false"
      >
        {{ $tr("ui.examples.long-textttttt-text", "long textttttt Text") }}
      </FSText>
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TextsAllFonts",
});
<\/script>
`,q=v({name:"TextsVTextDirective",setup(){return{text:`\r
Jumped a line\r
Again	Tabulated   3 Spaces`}}});function z(r,n,h,w,y,D){return _(),k(l,{gap:"16px"},{default:t(()=>[e(l,null,{default:t(()=>[e(d,{font:"text-button"},{default:t(()=>[o(s(r.$tr("ui.examples.text-in-slot","Text in the slot: line breaks and tabs are collapsed")),1)]),_:1}),e(a,{font:"text-body"},{default:t(()=>[...n[0]||(n[0]=[o(" Jumped a line Again Tabulated 3 Spaces ",-1)])]),_:1})]),_:1}),e(A),e(l,null,{default:t(()=>[e(d,{font:"text-button"},{default:t(()=>[o(s(r.$tr("ui.examples.text-in-v-text","Text in v-text: line breaks and tabs are kept")),1)]),_:1}),e(a,{font:"text-body",textContent:s(r.text)},null,8,["textContent"])]),_:1})]),_:1})}const N=C(q,[["render",z]]),E=`<template>
  <FSCol
    gap="16px"
  >
    <FSCol>
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.text-in-slot", "Text in the slot: line breaks and tabs are collapsed") }}
      </FSText>
      <FSSpan
        font="text-body"
      >
        Jumped a line
        Again	Tabulated   3 Spaces
      </FSSpan>
    </FSCol>
    <FSDivider />
    <FSCol>
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.text-in-v-text", "Text in v-text: line breaks and tabs are kept") }}
      </FSText>
      <FSSpan
        font="text-body"
        v-text="text"
      />
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TextsVTextDirective",
  setup() {
    const text = "\\r\\nJumped a line\\r\\nAgain\\tTabulated   3 Spaces";

    return {
      text
    };
  }
});
<\/script>
`,X={title:"Shared/Components/Global/Texts",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},x={args:{label:"The quick brown fox jumps over the lazy dog",font:"text-h1"}},p={render:()=>$(J),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},i={render:()=>$(N),parameters:{controls:{disable:!0},docs:{source:{code:E}}}},Y=["Default","AllFonts","VTextDirective"];var u,f,m;x.parameters={...x.parameters,docs:{...(u=x.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    label: "The quick brown fox jumps over the lazy dog",
    font: "text-h1"
  }
}`,...(m=(f=x.parameters)==null?void 0:f.docs)==null?void 0:m.source}}};var S,c,F;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(TextsAllFonts),
  parameters: { controls: { disable: true }, docs: { source: { code: TextsAllFontsSource } } }
}`,...(F=(c=p.parameters)==null?void 0:c.docs)==null?void 0:F.source}}};var b,T,g;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TextsVTextDirective),
  parameters: { controls: { disable: true }, docs: { source: { code: TextsVTextDirectiveSource } } }
}`,...(g=(T=i.parameters)==null?void 0:T.docs)==null?void 0:g.source}}};export{p as AllFonts,x as Default,i as VTextDirective,Y as __namedExportsOrder,X as default};
