import n from"./FSIconField-3ahCxGfW.js";import{_ as a}from"./FSSlideGroup-COLyeAiC.js";import{_ as s}from"./FSFadeOut-D_aY6XOv.js";import{F}from"./FSButton-KNHNJCt6.js";import{_ as d}from"./FSWindow-DJgk6GMd.js";import{F as S}from"./FSText-D7oq31NB.js";import{_ as l,a as p}from"./FSTab-gfbrx_Y-.js";import{F as c}from"./FSCol-DsQBcOF1.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CrmvYCAB.js";import"./FSWrapGroup-VVMRxZQ6.js";import"./useSlots-198ZAz2t.js";import"./useColors-DoMEMiiA.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./VSlideGroup-BLW3G-H1.js";import"./index-BKzF_qPE.js";import"./group-DfpjW3zB.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./VSlideGroupItem-LwcG536P.js";import"./VInput-PIBurckS.js";import"./transition-D8CuXEPr.js";import"./density-CwoznOpw.js";import"./FSTextField-CfNRjohq.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSSpan-B4FaiMu-.js";import"./FSRow-DXg4tkDj.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./VLabel-ClZrJ-dm.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./anchor-BH1qGRT6.js";import"./rounded-FgSGa9rN.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B9PItuzT.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B8NMjeEA.js";import"./FSIcon-VHWSg40z.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./VWindowItem-D60mrvbT.js";import"./lazy-ChmA0NFJ.js";import"./VBtn-D-LhJ3dz.js";import"./border-ehC9FR05.js";import"./elevation-ElXkXt10.js";import"./variant-D0RrrqNC.js";import"./position-DEQ_0uLx.js";import"./router-DZE3r695.js";import"./index-CMzvHKHp.js";import"./scopeId-DoDtofjg.js";const bo={title:"Shared/Components/Tests",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:(m,{argTypes:e})=>({components:{FSTabs:p,FSTab:l,FSText:S,FSWindow:d,FSCol:c,FSFadeOut:s,FSSlideGroup:a,FSButton:F,FSIconField:n},props:Object.keys(e),setup(){return{...m}},template:`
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
    `})},_o=["Variations"];var t,r,i;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    args: {
      tab1: 0,
      tab2: 0
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTabs, FSTab, FSText, FSWindow, FSCol, FSFadeOut, FSSlideGroup, FSButton, FSIconField },
    props: Object.keys(argTypes),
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
}`,...(i=(r=o.parameters)==null?void 0:r.docs)==null?void 0:i.source}}};export{o as Variations,_o as __namedExportsOrder,bo as default};
