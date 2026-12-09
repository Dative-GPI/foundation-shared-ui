import e from"./FSIconField-aF9gSfh0.js";import{_ as n}from"./FSSlideGroup-DOfxBeV6.js";import{_ as a}from"./FSFadeOut-BJF8IKUS.js";import{_ as F}from"./FSButton-AWeELm6Z.js";import{_ as s}from"./FSWindow-9RwexAww.js";import{_ as d}from"./FSText-CIoynTuL.js";import{_ as S,a as m}from"./FSTab-CEooNN--.js";import{F as l}from"./FSCol-CZSh5uzs.js";import"./iframe-CKilQI4c.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DeL0hF7H.js";import"./FSWrapGroup-0BU4zIcq.js";import"./useSlots-D1QMvMfv.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./VSlideGroup-DBM_t-_x.js";import"./index-BRZHt_Jf.js";import"./group-h-2EUSXq.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./VSlideGroupItem-BqeVRitb.js";import"./VInput-DvrF___V.js";import"./transition-BdvIprwd.js";import"./density-D8Fs-fK0.js";import"./FSTextField-DILkgZzN.js";import"./FSBaseField-yFApXu8A.js";import"./FSSpan-Cua4FIjD.js";import"./FSRow-DCBHNBHG.js";import"./useRules-D-fbIG61.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./VLabel-v9l0qirZ.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./intersectionObserver-BEEqzo2X.js";import"./anchor-iU8-btvJ.js";import"./rounded-BtzQ90Ch.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gWD5sSY8.js";import"./FSIcon-BRKRp60x.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./FSRouterLink-Cdem03Sr.js";import"./FSCard-CRAiuq5y.js";import"./VProgressCircular-KSA_5I51.js";import"./VWindowItem-DMPVVTq_.js";import"./lazy-PnGfbgRm.js";import"./VBtn-DrNAqljT.js";import"./border-CeE1D1f8.js";import"./elevation-C_WM1T65.js";import"./variant-rBWI3Fdk.js";import"./position-CdoTKsy7.js";import"./router-BfYA4_7P.js";import"./index-C9d3CDR-.js";import"./scopeId-CTwmbqMg.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
