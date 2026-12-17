import{ag as c,r as d,al as u,d as v,as as f,am as V,ao as x,b as e,w as C,B as g,s as y}from"./iframe-CHdT1Dsh.js";import{v as h}from"./cssVars-Dj2gSiKl.js";import{C as w}from"./useColors-DcO9tLdB.js";import{s as _}from"./css-D4F6Be9X.js";import{_ as b}from"./FSCard-DR1Ecsgv.js";import{F as S}from"./FSCol-TykoByYv.js";import{_ as P}from"./FSSlider-DpckkH9e.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSRow-C4Mzg3R8.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./vuetify-CTP8_15k.js";import"./FSBaseField-BiUOwbOl.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useRules-BvobiXJL.js";import"./VInput-mSPIOScr.js";import"./VIcon-B6j4Vz2Z.js";import"./index-CBbud8R4.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./attrs-MHE5gvkP.js";import"./VSlider-DfYqgVn-.js";import"./VSliderTrack-DpFgfuhr.js";import"./elevation-CjaLGctB.js";import"./index-YDQUipiA.js";import"./rounded-CgkkBhiK.js";import"./VLabel-Cv-ZJtce.js";const B=c({name:"CssVarsPosition",directives:{cssVars:h},setup(){const o=d(0);return{ColorEnum:w,position:o,positionVars:()=>({"--position":_(o.value)})}}});function E(o,t,r,k,D,$){const m=v("css-vars");return f(),V(S,{gap:"16px"},{default:x(()=>[e(P,{label:o.$tr("ui.css-vars.position","Position"),min:0,max:300,step:10,modelValue:o.position,"onUpdate:modelValue":t[0]||(t[0]=l=>o.position=l)},null,8,["label","modelValue"]),C(e(b,{"data-testid":"moved-box",variant:"full",width:"64px",height:"64px",color:o.ColorEnum.Primary,style:{transform:"translateX(var(--position))"}},null,8,["color"]),[[m,o.positionVars]])]),_:1})}const F=u(B,[["render",E]]),T=`<template>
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
`;y();const{expect:i,waitFor:R}=__STORYBOOK_MODULE_TEST__,fo={title:"Shared/Directives/CssVars",tags:["autodocs"]},s={render:()=>g(F),parameters:{controls:{disable:!0},docs:{source:{code:T}}},play:async({canvas:o,userEvent:t})=>{const r=o.getByTestId("moved-box");await i(r.style.getPropertyValue("--position")).toBe("0px"),await t.click(o.getByRole("slider")),await t.keyboard("{Home}{ArrowRight}{ArrowRight}"),await R(()=>i(r.style.getPropertyValue("--position")).toBe("20px"))}},Vo=["Default"];var n,a,p;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => h(CssVarsPosition),
  parameters: { controls: { disable: true }, docs: { source: { code: CssVarsPositionSource } } },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByTestId("moved-box");
    await expect(box.style.getPropertyValue("--position")).toBe("0px");

    await userEvent.click(canvas.getByRole("slider"));
    await userEvent.keyboard("{Home}{ArrowRight}{ArrowRight}");
    await waitFor(() => expect(box.style.getPropertyValue("--position")).toBe("20px"));
  }
}`,...(p=(a=s.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{s as Default,Vo as __namedExportsOrder,fo as default};
