import{ac as c,r as d,ah as l,d as u,ao as v,ai as f,ak as x,b as V,w as g,az as b,B as h,s as y}from"./iframe-CZvzSczF.js";import{v as w}from"./cssVars-BWJ7ORRt.js";import{s as _}from"./css-Cv83MFiy.js";import{F as C}from"./FSCol-CLCV9I-L.js";import{_ as B}from"./FSSlider-COFVwz0D.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-BcnbFaOV.js";import"./vuetify-CTP8_15k.js";import"./FSRow-BiHuUjTd.js";import"./FSBaseField-DIOmbNTi.js";import"./FSSpan-DFQUkiZb.js";import"./useSlots-BZcqdxTB.js";import"./useRules-BpTpQiaU.js";import"./useColors-DzcpmsPr.js";import"./VInput-BmH2EQHT.js";import"./VIcon-5EbARBDh.js";import"./color-GuHiTvfA.js";import"./size-C6G_bHus.js";import"./index-mr02Il3N.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./attrs-MHE5gvkP.js";import"./VSlider-Ct8NRMmo.js";import"./VSliderTrack-DVwS7NRX.js";import"./elevation-BYBJa_Vl.js";import"./index-BCbvzlH2.js";import"./rounded-DFOzOPj2.js";import"./VLabel-C5WE9YmI.js";const S=c({name:"CssVarsPosition",directives:{cssVars:w},setup(){return{position:d(0),sizeToVar:_}}}),P={"data-testid":"moved-box",style:{width:"64px",height:"64px","border-radius":"8px",background:"#1E88E5",transform:"translateX(var(--position))"}};function T(o,t,e,R,z,D){const p=u("css-vars");return v(),f(C,{gap:"16px"},{default:x(()=>[V(B,{label:o.$tr("ui.css-vars.position","Position"),min:0,max:300,step:10,modelValue:o.position,"onUpdate:modelValue":t[0]||(t[0]=m=>o.position=m)},null,8,["label","modelValue"]),g(b("div",P,null,512),[[p,()=>({"--position":o.sizeToVar(o.position)})]])]),_:1})}const k=l(S,[["render",T]]),E=`<template>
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
    <div
      v-css-vars="() => ({ '--position': sizeToVar(position) })"
      data-testid="moved-box"
      style="width: 64px; height: 64px; border-radius: 8px; background: #1E88E5; transform: translateX(var(--position));"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { vCssVars } from "@dative-gpi/foundation-shared-components/directives";
import { sizeToVar } from "@dative-gpi/foundation-shared-components/utils";

export default defineComponent({
  name: "CssVarsPosition",
  directives: {
    cssVars: vCssVars
  },
  setup() {
    const position = ref(0);

    return {
      position,
      sizeToVar
    };
  }
});
<\/script>
`;y();const{expect:r,waitFor:F}=__STORYBOOK_MODULE_TEST__,mo={title:"Shared/Directives/CssVars",tags:["autodocs"]},s={render:()=>h(k),parameters:{controls:{disable:!0},docs:{source:{code:E}}},play:async({canvas:o,userEvent:t})=>{const e=o.getByTestId("moved-box");await r(e.style.getPropertyValue("--position")).toBe("0px"),await t.click(o.getByRole("slider")),await t.keyboard("{Home}{ArrowRight}{ArrowRight}"),await F(()=>r(e.style.getPropertyValue("--position")).toBe("20px"))}},co=["Default"];var i,n,a;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => h(CssVarsPosition),
  parameters: { controls: { disable: true }, docs: { source: { code: CssVarsPositionSource } } },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByTestId("moved-box");
    await expect(box.style.getPropertyValue("--position")).toBe("0px");

    await userEvent.click(canvas.getByRole("slider"));
    await userEvent.keyboard("{Home}{ArrowRight}{ArrowRight}");
    await waitFor(() => expect(box.style.getPropertyValue("--position")).toBe("20px"));
  }
}`,...(a=(n=s.parameters)==null?void 0:n.docs)==null?void 0:a.source}}};export{s as Default,co as __namedExportsOrder,mo as default};
