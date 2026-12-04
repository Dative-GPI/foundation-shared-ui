import e from"./FSIconField-waEBSJ5Q.js";import{_ as n}from"./FSSlideGroup-BvUPanh2.js";import{_ as a}from"./FSFadeOut-Dc3RHuYd.js";import{F}from"./FSButton-CLru_L5p.js";import{_ as s}from"./FSWindow-DOPD0A9A.js";import{F as d}from"./FSText-D0dKs_t9.js";import{_ as S,a as m}from"./FSTab-qNDBikPa.js";import{F as l}from"./FSCol-CBBt1YBe.js";import"./iframe-o7GgpNdu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CIrxWXhC.js";import"./FSWrapGroup-CCpx1n5B.js";import"./useSlots-CjW_5Cz9.js";import"./useColors-BNi1wxOe.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./VSlideGroup-DzDDalKl.js";import"./index-gJ20pEED.js";import"./group-vCi1fCL6.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./VInput-A5Fv9amJ.js";import"./transition-D10ufFqv.js";import"./density-CZHwXjVL.js";import"./FSTextField-D3vmmlPh.js";import"./FSBaseField-CStME5XA.js";import"./FSSpan-Cp8O4g9-.js";import"./FSRow-DM2IM-Hj.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./VLabel-DAzXnBvd.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./intersectionObserver-DX81dqJW.js";import"./anchor-CyDNMOHR.js";import"./rounded-Cvb6P2KU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./forwardRefs-C-GTDzx5.js";import"./index-XlQsFLJ6.js";import"./FSIcon-isME0-an.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./FSRouterLink-BG_A7DIL.js";import"./FSCard-Ddd0yIaT.js";import"./VProgressCircular-CtxYPqn-.js";import"./VWindowItem-nY2aBIft.js";import"./lazy-CcKdUnD5.js";import"./VBtn-BBHEeRNm.js";import"./border-3XQmQahu.js";import"./elevation-B_fVqdLU.js";import"./variant-CODucLhw.js";import"./position-CssFoGFK.js";import"./router-DcfpD76d.js";import"./index-2ij-qyu-.js";import"./scopeId-Dii2pI2k.js";const _o={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,fo as __namedExportsOrder,_o as default};
