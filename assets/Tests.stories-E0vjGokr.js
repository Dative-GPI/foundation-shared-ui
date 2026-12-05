import e from"./FSIconField-BKGGxsB5.js";import{_ as n}from"./FSSlideGroup-GnR-cfFw.js";import{_ as a}from"./FSFadeOut-DyhT_Iqj.js";import{_ as F}from"./FSButton-D-Lpw9Qj.js";import{_ as s}from"./FSWindow-CG5f3rnV.js";import{_ as d}from"./FSText-DyHD-Cuu.js";import{_ as S,a as m}from"./FSTab-CxC3Sn8N.js";import{F as l}from"./FSCol-CyzNIZtc.js";import"./iframe-CTGJ999y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./useSlots-Ddz-sUtT.js";import"./useColors-DMbWQhWE.js";import"./css-IlWIxs4w.js";import"./useBreakpoints-D8HUYyiC.js";import"./VSlideGroup-Co-hwGYY.js";import"./index-BI76OI2z.js";import"./group-Dw12Lgju.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./VSlideGroupItem-CjDatIFR.js";import"./VInput-OrlgBXV-.js";import"./transition-tS_9Udhu.js";import"./density-DuAIjBIs.js";import"./FSTextField-seKhnypE.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSSpan-DjgYHPTN.js";import"./FSRow-CLxBRoty.js";import"./useRules-CErDn-1w.js";import"./attrs-MHE5gvkP.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./VLabel-mndI3ltD.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./intersectionObserver-CRRJyIGA.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C1DMMsgz.js";import"./FSIcon-DBs46x4g.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSCard-hSklYW75.js";import"./VProgressCircular-CNqPFnao.js";import"./VWindowItem-BA3Neu5I.js";import"./lazy-DBWlOFNv.js";import"./VBtn-BfXk30cC.js";import"./border-CrIG6yb7.js";import"./elevation-CHOzWQ59.js";import"./variant-DVY32myd.js";import"./position-Bb-wFA7S.js";import"./router-DeCoamTe.js";import"./index-B-ZQox0K.js";import"./scopeId-DpCZgRWV.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
