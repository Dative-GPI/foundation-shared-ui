import e from"./FSIconField-DkcGO-qO.js";import{_ as n}from"./FSSlideGroup-DeDkKPC5.js";import{_ as a}from"./FSFadeOut-BYrK3E-v.js";import{_ as F}from"./FSButton-D-jQhIIy.js";import{_ as s}from"./FSWindow-B5hKx_bG.js";import{_ as d}from"./FSText-LAMX95Ai.js";import{_ as S,a as m}from"./FSTab-8cFkGoe4.js";import{F as l}from"./FSCol-DCvxQM3q.js";import"./iframe-Dq1Ehh4q.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./useSlots-BgZlUOGR.js";import"./useColors-DxKxWZRM.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./VSlideGroup-Bwy46KNo.js";import"./index-Bnthc0We.js";import"./group-D1avFdnx.js";import"./VIcon-aOXE7672.js";import"./color-C6JC4OL3.js";import"./size-Drv_KcCh.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./VInput-Df3DLbaP.js";import"./transition-CRPs7TJ0.js";import"./density-RscNfGJd.js";import"./FSTextField-BY01MaMW.js";import"./FSBaseField-SQ7FYpq6.js";import"./FSSpan-Cl21WZfD.js";import"./FSRow-DCXGlgzb.js";import"./useRules-TualVcx4.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./intersectionObserver-BG2eFXjj.js";import"./anchor-Blcq0h28.js";import"./rounded-BXJJwnBn.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-3hTfohez.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DR_ZhA5S.js";import"./FSIcon-BmVDCr68.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./FSRouterLink-D8AawwqJ.js";import"./FSCard-Clo5ybFh.js";import"./VProgressCircular-inKIda1-.js";import"./VWindowItem-BcqEs0xz.js";import"./lazy-CWGSIwL6.js";import"./VBtn-CreCWYX8.js";import"./border-DAHdZIq2.js";import"./elevation-DRsS3IpH.js";import"./variant-BMOsf8k7.js";import"./position-D4ew7KAM.js";import"./router-C2bVSAjt.js";import"./index-ClEsxbkz.js";import"./scopeId-eRyiOSUB.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
