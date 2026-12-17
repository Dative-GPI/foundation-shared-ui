import e from"./FSIconField-C-7f-0YX.js";import{_ as n}from"./FSSlideGroup-BTJPcOjB.js";import{_ as a}from"./FSFadeOut-Di6Qmclo.js";import{_ as F}from"./FSButton-D42lPUoY.js";import{_ as s}from"./FSWindow-CWfCHhor.js";import{_ as d}from"./FSText-CKBDuNBO.js";import{_ as S,a as m}from"./FSTab-CC9Se5RQ.js";import{F as l}from"./FSCol-BZAyVGY5.js";import"./iframe-B2tmmtrZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-1LyIk_HQ.js";import"./FSWrapGroup-C2X7-Gdq.js";import"./useSlots-DjUAJY28.js";import"./useColors-CjOonG2V.js";import"./css-CxUcJr3i.js";import"./useBreakpoints-BgKkZEs2.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./VInput-BF5cV1lj.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./FSTextField-BBgF_lrl.js";import"./FSBaseField-53jy7ulj.js";import"./FSSpan-TFmrMckI.js";import"./FSRow-D6vQm9fv.js";import"./useRules-0auqTLxy.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./intersectionObserver-BrlPWFk0.js";import"./anchor-Bog-mXrk.js";import"./rounded-B7yX6N47.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BhzperQm.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C2k4QwqR.js";import"./FSIcon-NesiT0Qb.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSCard-DYwToATe.js";import"./VProgressCircular-B96aqRDH.js";import"./VWindowItem-hd3Zuol1.js";import"./lazy-D97vqFh2.js";import"./VBtn-DvtzVRRj.js";import"./border-PimBN43Z.js";import"./elevation-DWJKMoZ7.js";import"./variant-CO6FEdyG.js";import"./position-BagPsdaV.js";import"./router-C8Wtp_U4.js";import"./index-D_wKekIb.js";import"./scopeId-DYV3gx-_.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
