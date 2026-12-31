import e from"./FSIconField-BhqDPV8R.js";import{_ as n}from"./FSSlideGroup-mYGFmBNc.js";import{_ as a}from"./FSFadeOut-D4dDLL3V.js";import{_ as F}from"./FSButton-IOjgFtgv.js";import{_ as s}from"./FSWindow-DteQZtT7.js";import{_ as d}from"./FSText-BrIEZV9y.js";import{_ as S,a as m}from"./FSTab-Bu-k57OF.js";import{F as l}from"./FSCol-B-fQlsqm.js";import"./iframe-Bg2LHfbk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DB14Vr_5.js";import"./FSWrapGroup-Dwja3nYn.js";import"./useSlots-BY5ciB7c.js";import"./useColors-D9zcCcLj.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./VSlideGroup-BVFpSSpR.js";import"./index-BL6Fe43C.js";import"./group-CsIgG3wi.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./VInput-Aamkoi3v.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./FSTextField-BzW_7zut.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSSpan-CHn65PXH.js";import"./useTextFonts-s_LcCzLB.js";import"./FSRow-BXcZH9Yg.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./intersectionObserver-CfzksODW.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CeMmhNdC.js";import"./FSIcon-DgVXcX6T.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./FSRouterLink-K3jD-Apa.js";import"./FSCard-BnBuM8J3.js";import"./VProgressCircular-CX-ksFPS.js";import"./VWindowItem-CD-qR2aN.js";import"./lazy-BkR7gRkd.js";import"./VBtn-BJCouO8G.js";import"./border-CHyTgpqB.js";import"./elevation-xB319f6L.js";import"./variant-D_dPUd-D.js";import"./position-Dk_ryqf2.js";import"./router-D1oVUHuh.js";import"./index-CDQf8tef.js";import"./scopeId-DrXc3xPE.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
    `})},go=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,go as __namedExportsOrder,fo as default};
