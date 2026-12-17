import{ag as g,al as h,as as y,am as F,ao as S,b as n,B as $,s as B}from"./iframe-CHdT1Dsh.js";import{_ as t}from"./FSText-jkujOz3O.js";import{F as T}from"./FSCol-TykoByYv.js";import{u as v}from"./useBreakpoints-DPNULOQ8.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-DcO9tLdB.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./css-D4F6Be9X.js";const C=g({name:"TextFonts"});function H(e,o,p,u,a,l){return y(),F(T,{gap:"16px"},{default:S(()=>[n(t,{font:"text-h1",label:e.$tr("ui.examples.heading-1","Heading 1")},null,8,["label"]),n(t,{font:"text-h2",label:e.$tr("ui.examples.heading-2","Heading 2")},null,8,["label"]),n(t,{font:"text-h3",label:e.$tr("ui.examples.heading-3","Heading 3")},null,8,["label"]),n(t,{font:"text-body",label:e.$tr("ui.examples.body","Body")},null,8,["label"]),n(t,{font:"text-button",label:e.$tr("ui.examples.button","Button")},null,8,["label"]),n(t,{font:"text-overline",label:e.$tr("ui.examples.overline","Overline")},null,8,["label"]),n(t,{font:"text-formula",label:e.$tr("ui.examples.formula","Formula")},null,8,["label"])]),_:1})}const _=h(C,[["render",H]]),w=`<template>
  <FSCol
    gap="16px"
  >
    <FSText
      font="text-h1"
      :label="$tr('ui.examples.heading-1', 'Heading 1')"
    />
    <FSText
      font="text-h2"
      :label="$tr('ui.examples.heading-2', 'Heading 2')"
    />
    <FSText
      font="text-h3"
      :label="$tr('ui.examples.heading-3', 'Heading 3')"
    />
    <FSText
      font="text-body"
      :label="$tr('ui.examples.body', 'Body')"
    />
    <FSText
      font="text-button"
      :label="$tr('ui.examples.button', 'Button')"
    />
    <FSText
      font="text-overline"
      :label="$tr('ui.examples.overline', 'Overline')"
    />
    <FSText
      font="text-formula"
      :label="$tr('ui.examples.formula', 'Formula')"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TextFonts"
});
<\/script>
`;B();const{expect:i}=__STORYBOOK_MODULE_TEST__,M={title:"Shared/Components/Text",component:t,tags:["autodocs"],argTypes:{font:{control:{type:"select"},options:["text-h1","text-h2","text-h3","text-body","text-button","text-overline","text-formula"]},variant:{control:{type:"select"},options:["base","baseContrast","light","lightContrast","dark","darkContrast","soft","softContrast"]},wordBreak:{control:{type:"radio"},options:["normal","break-all","keep-all","break-word"]}}},s={args:{label:"Pumping station, north building"}},r={render:()=>$(_),parameters:{controls:{disable:!0},docs:{source:{code:w}}},play:async({canvas:e})=>{const o=v().fontStyles.value,p=[["Heading 1","h1"],["Heading 2","h2"],["Heading 3","h3"],["Body","body"],["Button","button"],["Overline","overline"],["Formula","formula"]];for(const[u,a]of p){const l=getComputedStyle(await e.findByText(u));await i(l.fontSize).toBe(o[`--fs-font-${a}-font-size`]),await i(l.lineHeight).toBe(o[`--fs-font-${a}-line-height`]),await i(parseFloat(l.letterSpacing)||0).toBe(parseFloat(o[`--fs-font-${a}-letter-spacing`]))}}},N=["Default","Fonts"];var f,m,d;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Pumping station, north building"
  }
}`,...(d=(m=s.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var c,x,b;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(TextFonts),
  parameters: { controls: { disable: true }, docs: { source: { code: TextFontsSource } } },
  play: async ({ canvas }) => {
    const sizes: Record<string, string> = useBreakpoints().fontStyles.value;
    const fonts = [["Heading 1", "h1"], ["Heading 2", "h2"], ["Heading 3", "h3"], ["Body", "body"], ["Button", "button"], ["Overline", "overline"], ["Formula", "formula"]];
    for (const [label, font] of fonts) {
      const style = getComputedStyle(await canvas.findByText(label));
      await expect(style.fontSize).toBe(sizes[\`--fs-font-\${font}-font-size\`]);
      await expect(style.lineHeight).toBe(sizes[\`--fs-font-\${font}-line-height\`]);
      // Chromium écrit « normal » pour un espacement nul.
      await expect(parseFloat(style.letterSpacing) || 0).toBe(parseFloat(sizes[\`--fs-font-\${font}-letter-spacing\`]));
    }
  }
}`,...(b=(x=r.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};export{s as Default,r as Fonts,N as __namedExportsOrder,M as default};
