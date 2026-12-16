import e from"./FSIconField-eTBYxQYT.js";import{_ as n}from"./FSSlideGroup-CFQZMCd2.js";import{_ as a}from"./FSFadeOut-AVZkGDTU.js";import{_ as F}from"./FSButton-Bwbj26pX.js";import{_ as s}from"./FSWindow-4v-dzppY.js";import{_ as d}from"./FSText-BdWKA7sD.js";import{_ as S,a as m}from"./FSTab-n2OHxV56.js";import{F as l}from"./FSCol-Bs5xjseE.js";import"./iframe-N_eZX91G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./useSlots-BQMmUBEX.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./VSlideGroup-DKKjo6Gh.js";import"./index-D7R-gjYM.js";import"./group-DGuShm_D.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./VSlideGroupItem-B6mUn909.js";import"./VInput-D5Ac0r-T.js";import"./transition-CSCRBuTx.js";import"./density-CGzq8DKi.js";import"./FSTextField-e7WXZuTj.js";import"./FSBaseField-DuRXDtZI.js";import"./FSSpan-CxZdmX1U.js";import"./FSRow-Cr7N7pe6.js";import"./useRules-D7ZJnK71.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./intersectionObserver-BiGmHNAq.js";import"./anchor-D411j8ez.js";import"./rounded-sbOa14q5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B9wc0nUu.js";import"./FSIcon-CWXYB0Ys.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSCard-Ci3-P-3B.js";import"./VProgressCircular-CFEaSesD.js";import"./VWindowItem-DvmHe8qE.js";import"./lazy-EebY3Qgy.js";import"./VBtn-B0R88T3D.js";import"./border-UxPqMvk7.js";import"./elevation-Bc4__Yqa.js";import"./variant-9VfTcORH.js";import"./position-DiOTyEgo.js";import"./router-CNMQSaeg.js";import"./index-BxcPz0vl.js";import"./scopeId-DwtMSXKN.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
