import e from"./FSIconField-DQTKgoeQ.js";import{_ as n}from"./FSSlideGroup-DcWNaZkM.js";import{_ as a}from"./FSFadeOut-D7EOxyM8.js";import{_ as F}from"./FSButton-3JpaznIr.js";import{_ as s}from"./FSWindow-CeGkeL2X.js";import{_ as d}from"./FSText-CukNoJWl.js";import{_ as S,a as m}from"./FSTab-Dwbpd5EN.js";import{F as l}from"./FSCol-SbtrZ6o0.js";import"./iframe-Bao-OUmR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-ChqoEKo4.js";import"./FSWrapGroup-hHTYSIZN.js";import"./useSlots-CUugBx_z.js";import"./useColors-Cp5QIfjM.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./VSlideGroup-2i2Y0TrG.js";import"./index-DQ9etba8.js";import"./group-DkLTWEKd.js";import"./VIcon-Cn-eaUuZ.js";import"./color-DI0vkQ8V.js";import"./size-C7C4LaU-.js";import"./VSlideGroupItem-DshMSwMe.js";import"./VInput-Cw97jCaM.js";import"./transition-Fuy7__FD.js";import"./density-CN0LT2zM.js";import"./FSTextField-BZNWBAs9.js";import"./FSBaseField-BbSOz2li.js";import"./FSSpan-CTB0u2bP.js";import"./FSRow-CuOoJEzT.js";import"./useRules-Bb6RMKS4.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C4ZyHKKV.js";import"./VField-DzAPgObk.js";import"./VLabel-zSl7MVbt.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./intersectionObserver-DGaMNDBi.js";import"./anchor-BrmyqoI7.js";import"./rounded-Cd5QwxpS.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BZl4WbYa.js";import"./FSIcon-DqizC1PF.js";import"./FSButtonNextIcon-CUpRrQIt.js";import"./FSRouterLink-Dv5nvmjp.js";import"./FSCard-EzdnbMrk.js";import"./VProgressCircular-Chfbgu5C.js";import"./VWindowItem-CNndoJAv.js";import"./lazy-Dk1T64JE.js";import"./VBtn-CtVQTpLJ.js";import"./border-DA_O84aK.js";import"./elevation-Dkr9eXxt.js";import"./variant-B5ExPrKg.js";import"./position-Bgxxz9fE.js";import"./router-CvR4Pr1D.js";import"./index-Cpy24sHI.js";import"./scopeId-Cretrb9o.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
