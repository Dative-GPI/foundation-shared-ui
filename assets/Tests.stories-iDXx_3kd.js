import e from"./FSIconField-2UGjFe-Q.js";import{_ as n}from"./FSSlideGroup-Be1ARMtc.js";import{_ as a}from"./FSFadeOut-9gCNiGmc.js";import{_ as F}from"./FSButton-CrfX37jn.js";import{_ as s}from"./FSWindow-Q_4YTdqD.js";import{_ as d}from"./FSText-XDVhCmI3.js";import{_ as S,a as m}from"./FSTab-DEJEjKPR.js";import{F as l}from"./FSCol-OvhJ4lbn.js";import"./iframe-ExwPJFd7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./useSlots-fL82tTrx.js";import"./useColors-Chewymdx.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./VSlideGroup-BY65HxHy.js";import"./index-2AM6l_Cl.js";import"./group-CFhWssG4.js";import"./VIcon-CxQ2aFm1.js";import"./color-BTrFAm3n.js";import"./size-Cb5ANOj1.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./VInput-BlUYXqLm.js";import"./transition-1lzuOnyA.js";import"./density-U1A_NptW.js";import"./FSTextField-YHYXlvvx.js";import"./FSBaseField-CVvc-bdr.js";import"./FSSpan-DbrC5Ip0.js";import"./FSRow-BDUIMMGj.js";import"./useRules-C2TFlXxS.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./VLabel-WTQkzZ0o.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./intersectionObserver-CkC2d8G6.js";import"./anchor-BoHI9Jfw.js";import"./rounded-DnMIT-T1.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-FPpERqd3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbazAI_w.js";import"./FSIcon-DO5Y-l8O.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./FSRouterLink-BeiiLHHl.js";import"./FSCard-Bl0ku44n.js";import"./VProgressCircular-B7p8wHzs.js";import"./VWindowItem-s0Hd3NAC.js";import"./lazy-D17r2uDX.js";import"./VBtn-CGFAd0SI.js";import"./border-D3tAwtOc.js";import"./elevation-Cr9IrqMl.js";import"./variant-DqoLRABs.js";import"./position-DYGBLLUi.js";import"./router-DJoTXiF7.js";import"./index-BV6ewYxl.js";import"./scopeId-w18mlMsq.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSText> Two FSWindow </FSText>
        <FSWindow width="500px" :modelValue="args.tab1">
            <FSIconField />
        </FSWindow>
        <FSWindow width="500px" :modelValue="args.tab2">
            <template v-if="true">
              <FSCol>
                  <FSIconField />
              </FSCol>
            </template>
        </FSWindow>
      </div>
    `})},fo=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    args: {
      tab1: 0,
      tab2: 0
    }
  },
  render: (args) => ({
    components: { FSTabs, FSTab, FSText, FSWindow, FSCol, FSFadeOut, FSSlideGroup, FSButton, FSIconField },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSText> Two FSWindow </FSText>
        <FSWindow width="500px" :modelValue="args.tab1">
            <FSIconField />
        </FSWindow>
        <FSWindow width="500px" :modelValue="args.tab2">
            <template v-if="true">
              <FSCol>
                  <FSIconField />
              </FSCol>
            </template>
        </FSWindow>
      </div>
    \`,
  })
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,fo as __namedExportsOrder,bo as default};
