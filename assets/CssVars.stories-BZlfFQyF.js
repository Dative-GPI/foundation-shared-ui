import{ah as c,r as d,am as u,d as v,at as f,an as V,ap as x,b as r,w as C,B as g,s as y}from"./iframe-t61Uw_wq.js";import{v as h}from"./cssVars-Df80_vAn.js";import{C as w}from"./useColors-CDZmJYrK.js";import{s as _}from"./css-BSHvCbFd.js";import{_ as b}from"./FSCard-XBZ6n8AG.js";import{F as S}from"./FSCol-Cd028VgW.js";import{_ as P}from"./FSSlider-BlgNHx4Z.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSRow-COLt22nu.js";import"./FSRouterLink-DfAU4slr.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./FSBaseField-DASBNasu.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./useRules-DlGsDjNf.js";import"./VInput-DKV57nUl.js";import"./VIcon-DVtzRvqD.js";import"./index-DlWtMRhC.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./attrs-MHE5gvkP.js";import"./VSlider-BV43k5G3.js";import"./VSliderTrack-t9FyPqX_.js";import"./elevation-COjrnQjq.js";import"./index-KQFaR_ET.js";import"./rounded-XVC80URW.js";import"./VLabel-i9L2j_qj.js";const B=c({name:"CssVarsPosition",directives:{cssVars:h},setup(){const o=d(0);return{ColorEnum:w,position:o,positionVars:()=>({"--position":_(o.value)})}}});function E(o,t,e,k,D,$){const m=v("css-vars");return f(),V(S,{gap:"16px"},{default:x(()=>[r(P,{label:o.$tr("ui.css-vars.position","Position"),min:0,max:300,step:10,modelValue:o.position,"onUpdate:modelValue":t[0]||(t[0]=l=>o.position=l)},null,8,["label","modelValue"]),C(r(b,{"data-testid":"moved-box",variant:"full",width:"64px",height:"64px",color:o.ColorEnum.Primary,style:{transform:"translateX(var(--position))"}},null,8,["color"]),[[m,o.positionVars]])]),_:1})}const F=u(B,[["render",E]]),T=`<template>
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
