import{ai as c,r as d,an as u,d as v,au as f,ao as V,aq as x,b as r,w as C,B as g,s as y}from"./iframe-BNPwdpDM.js";import{v as h}from"./cssVars-DfOYnPft.js";import{C as w}from"./useColors-E_Q6oA-h.js";import{s as _}from"./css-Cp3D1Kes.js";import{_ as b}from"./FSCard-DPHiPHiA.js";import{F as S}from"./FSCol-XFdQJ_Q2.js";import{_ as P}from"./FSSlider-yvyH57bX.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-eb6EQl02.js";import"./FSRow-C7DTK866.js";import"./FSRouterLink-CAS2BZex.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./FSBaseField-CB9ixHq7.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useRules-BaEZxeq_.js";import"./VInput-VadDcZ20.js";import"./VIcon-0fn6ndsg.js";import"./index-u4cVXQkS.js";import"./transition-cS2hT4Jz.js";import"./density-DodmD8N_.js";import"./attrs-MHE5gvkP.js";import"./VSlider-B16ZO0Pb.js";import"./VSliderTrack-B1SyZ6oJ.js";import"./elevation-BRAlpqDz.js";import"./index-CW-9kUM4.js";import"./rounded-BrsMGifT.js";import"./VLabel-BN-VgCSR.js";const B=c({name:"CssVarsPosition",directives:{cssVars:h},setup(){const o=d(0);return{ColorEnum:w,position:o,positionVars:()=>({"--position":_(o.value)})}}});function E(o,t,e,k,D,$){const m=v("css-vars");return f(),V(S,{gap:"16px"},{default:x(()=>[r(P,{label:o.$tr("ui.css-vars.position","Position"),min:0,max:300,step:10,modelValue:o.position,"onUpdate:modelValue":t[0]||(t[0]=l=>o.position=l)},null,8,["label","modelValue"]),C(r(b,{"data-testid":"moved-box",variant:"full",width:"64px",height:"64px",color:o.ColorEnum.Primary,style:{transform:"translateX(var(--position))"}},null,8,["color"]),[[m,o.positionVars]])]),_:1})}const F=u(B,[["render",E]]),T=`<template>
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
`;y();const{expect:i,waitFor:R}=__STORYBOOK_MODULE_TEST__,vo={title:"Shared/Directives/CssVars",tags:["autodocs"]},s={render:()=>g(F),parameters:{controls:{disable:!0},docs:{source:{code:T}}},play:async({canvas:o,userEvent:t})=>{const e=o.getByTestId("moved-box");await i(e.style.getPropertyValue("--position")).toBe("0px"),await t.click(o.getByRole("slider")),await t.keyboard("{Home}{ArrowRight}{ArrowRight}"),await R(()=>i(e.style.getPropertyValue("--position")).toBe("20px"))}},fo=["Default"];var n,a,p;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
