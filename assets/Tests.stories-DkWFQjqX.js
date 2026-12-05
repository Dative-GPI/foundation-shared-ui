import e from"./FSIconField-D0I4BQpQ.js";import{_ as n}from"./FSSlideGroup-CYz0MAee.js";import{_ as a}from"./FSFadeOut-rsE1CZRl.js";import{_ as F}from"./FSButton-C7hepGYw.js";import{_ as s}from"./FSWindow-C3EaKebM.js";import{_ as d}from"./FSText-59EQn7HA.js";import{_ as S,a as m}from"./FSTab-B1DoGTq0.js";import{F as l}from"./FSCol-CCdNWctZ.js";import"./iframe-BjKqRKjf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-OnPsv24d.js";import"./FSWrapGroup-ygtgCwxo.js";import"./useSlots-_VsQYTYt.js";import"./useColors-8Q79w0Aq.js";import"./css-CxSVYPaV.js";import"./useBreakpoints-DAjHR5jx.js";import"./VSlideGroup-gFlpt_9Z.js";import"./index-DLxzKD-b.js";import"./group-B6tWHnpc.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./VSlideGroupItem-CzNvuByq.js";import"./VInput-CHGPHqv7.js";import"./transition-DYJ_HvHG.js";import"./density-DFlYXXFG.js";import"./FSTextField-pnRmGB5F.js";import"./FSBaseField-DhCOOgo7.js";import"./FSSpan-CptWd6s3.js";import"./FSRow-db5Savue.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./VLabel-CFp-shOv.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./intersectionObserver-CnXGshdi.js";import"./anchor-yCZ_Od4W.js";import"./rounded-ClhruRe4.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p-48zu_S.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dx9YzAaq.js";import"./FSIcon-DiTzNv1a.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./FSRouterLink-DR1lI0mp.js";import"./FSCard-QsgI82m7.js";import"./VProgressCircular-BM9FaBBs.js";import"./VWindowItem-DCosZWM8.js";import"./lazy-nedrOgTl.js";import"./VBtn-BbH5Jp1C.js";import"./border-DpMXtjfv.js";import"./elevation-hXkfG4lr.js";import"./variant-KYUdknnb.js";import"./position-BGJ0qUhx.js";import"./router-r_MgOrPY.js";import"./index-7YoCBqbs.js";import"./scopeId-Dw-daf99.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
