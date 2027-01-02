import e from"./FSIconField-DyV4x6Zc.js";import{_ as n}from"./FSSlideGroup-BJBIZ8Qy.js";import{_ as a}from"./FSFadeOut-DWZAwtgT.js";import{_ as F}from"./FSButton-C8y4Fd45.js";import{_ as s}from"./FSWindow-DS6CQtyL.js";import{_ as d}from"./FSText-BHJjQfdE.js";import{_ as S,a as m}from"./FSTab-vIy4dz6M.js";import{F as l}from"./FSCol-SFln5q6S.js";import"./iframe-DE0PSNpF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-AH5_TPDK.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./useSlots-8z78zF_U.js";import"./useColors-Fl1lmcuN.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./VSlideGroup-steRAFu2.js";import"./index-MUeCrDeF.js";import"./group-MUhr319V.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./VSlideGroupItem-CNNGemtt.js";import"./VInput-BsWhr38M.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./FSTextField-CCN-qLav.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useTextFonts-UiDDq2-4.js";import"./FSRow-4-fufKzE.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./intersectionObserver-DXovxQU9.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./FSIcon-D691SAmY.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./VWindowItem-F-GrX5if.js";import"./lazy-Bde-i1Y5.js";import"./VBtn-DKRmqglV.js";import"./border-p01P-H_n.js";import"./elevation-DGIbz1Az.js";import"./variant-8ww4ZRAC.js";import"./position-BY71hR0B.js";import"./router-DYlWxc7o.js";import"./index-DQCVmCfB.js";import"./scopeId-BYkTf7IS.js";const go={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
    `})},Wo=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,Wo as __namedExportsOrder,go as default};
