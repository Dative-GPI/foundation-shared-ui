import{ap as c,r as d,aw as u,d as v,aD as f,ax as V,az as x,b as r,w as C,B as g,s as y}from"./iframe-DE0PSNpF.js";import{v as w}from"./cssVars-B8c3-Xuj.js";import{C as h}from"./useColors-Fl1lmcuN.js";import{s as _}from"./css-Vx_gdQ6_.js";import{_ as b}from"./FSCard-DTGX-Qok.js";import{F as S}from"./FSCol-SFln5q6S.js";import{_ as P}from"./FSSlider-DnNNzTgo.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSRow-4-fufKzE.js";import"./FSRouterLink-peYKLZ9L.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useRules-BZhNjTTp.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./attrs-MHE5gvkP.js";import"./VSlider-XtvV537S.js";import"./VSliderTrack-Cli8tD1g.js";import"./elevation-DGIbz1Az.js";import"./index-DQCVmCfB.js";import"./rounded-DdyJDo-i.js";import"./VLabel-B2mtnjlP.js";const B=c({name:"CssVarsPosition",directives:{cssVars:w},setup(){const o=d(0);return{ColorEnum:h,position:o,positionVars:()=>({"--position":_(o.value)})}}});function E(o,t,e,R,k,$){const m=v("css-vars");return f(),V(S,{gap:"16px"},{default:x(()=>[r(P,{label:o.$tr("ui.css-vars.position","Position"),min:0,max:300,step:10,modelValue:o.position,"onUpdate:modelValue":t[0]||(t[0]=l=>o.position=l)},null,8,["label","modelValue"]),C(r(b,{"data-testid":"moved-box",variant:"full",width:"64px",height:"64px",color:o.ColorEnum.Primary,style:{transform:"translateX(var(--position))"}},null,8,["color"]),[[m,o.positionVars]])]),_:1})}const F=u(B,[["render",E]]),T=`<template>
  <FSCol
    gap="16px"
  >
    <FSSlider
      :label="$tr('ui.css-vars.position', 'Position')"
      :min="0"
      :max="300"
      :step="10"
      v-model="position"
    />
    <!-- La position change à chaque déplacement du curseur : \`v-css-vars\` l'écrit sur l'élément sans re-rendre l'exemple. -->
    <FSCard
      v-css-vars="positionVars"
      data-testid="moved-box"
      variant="full"
      width="64px"
      height="64px"
      :color="ColorEnum.Primary"
      style="transform: translateX(var(--position))"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { vCssVars } from "@dative-gpi/foundation-shared-components/directives";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { sizeToVar } from "@dative-gpi/foundation-shared-components/utils";

export default defineComponent({
  name: "CssVarsPosition",
  directives: {
    cssVars: vCssVars
  },
  setup() {
    const position = ref(0);

    // Les variables à poser : la directive suit \`position\` et les réécrit, sans re-rendre l'exemple.
    const positionVars = () => ({ "--position": sizeToVar(position.value) });

    return {
      ColorEnum,
      position,
      positionVars
    };
  }
});
<\/script>
`;y();const{expect:i,waitFor:D}=__STORYBOOK_MODULE_TEST__,vo={title:"Shared/Directives/CssVars",tags:["autodocs"]},s={render:()=>g(F),parameters:{controls:{disable:!0},docs:{source:{code:T}}},play:async({canvas:o,userEvent:t})=>{const e=o.getByTestId("moved-box");await i(e.style.getPropertyValue("--position")).toBe("0px"),await t.click(o.getByRole("slider")),await t.keyboard("{Home}{ArrowRight}{ArrowRight}"),await D(()=>i(e.style.getPropertyValue("--position")).toBe("20px"))}},fo=["Default"];var n,a,p;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => h(CssVarsPosition),
  parameters: { controls: { disable: true }, docs: { source: { code: CssVarsPositionSource } } },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByTestId("moved-box");
    await expect(box.style.getPropertyValue("--position")).toBe("0px");

    await userEvent.click(canvas.getByRole("slider"));
    await userEvent.keyboard("{Home}{ArrowRight}{ArrowRight}");
    await waitFor(() => expect(box.style.getPropertyValue("--position")).toBe("20px"));
  }
}`,...(p=(a=s.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{s as Default,fo as __namedExportsOrder,vo as default};
