import e from"./FSIconField-FH3G1dYK.js";import{_ as n}from"./FSSlideGroup-o7j4Tdow.js";import{_ as a}from"./FSFadeOut-CbXTwfjp.js";import{_ as F}from"./FSButton-DNCgQfvQ.js";import{_ as s}from"./FSWindow-CTwWZxZR.js";import{_ as d}from"./FSText-BAeVnxsh.js";import{_ as S,a as m}from"./FSTab-BeB1eYPv.js";import{F as l}from"./FSCol-CUsSAbns.js";import"./iframe-BZxavCRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-BlXt0Eik.js";import"./FSWrapGroup-dZNNEWqR.js";import"./useSlots-DsjYBm-Z.js";import"./useColors-BLLxtA7t.js";import"./css-E5CjE1ac.js";import"./useBreakpoints-Tne4Lq1B.js";import"./VSlideGroup-YBkeJ-PR.js";import"./index-CiE2Z3PH.js";import"./group-CKOpnvAN.js";import"./VIcon-BI2tm2Vi.js";import"./color-C9_cIWFp.js";import"./size-NRX1d6RP.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./VInput-JVfkYZK0.js";import"./transition-xNGgt7aB.js";import"./density-D5kwS2sX.js";import"./FSTextField-B51kAfcL.js";import"./FSBaseField-B5nHxDqw.js";import"./FSSpan-BCBhT3KO.js";import"./FSRow-CY84yEQi.js";import"./useRules-CFsXxy-b.js";import"./attrs-MHE5gvkP.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./VLabel-QUihaUxW.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./intersectionObserver-CbNC3_ba.js";import"./anchor-DdgIBpXv.js";import"./rounded-DOIC99Ya.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BBa1aQ21.js";import"./FSIcon-BcAJg67h.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./FSRouterLink-CI7iuyml.js";import"./FSCard--bR-FrhF.js";import"./VProgressCircular-DTs9W1xD.js";import"./VWindowItem-DofuLa7G.js";import"./lazy-ZE2MeIL8.js";import"./VBtn-oByymuGr.js";import"./border-Cp85zVvy.js";import"./elevation-M7cRaBQE.js";import"./variant-CmLOZOkn.js";import"./position-Cl-R8QNS.js";import"./router-CHQ2X4T-.js";import"./index-BcEGx48X.js";import"./scopeId-Dc0iMhT3.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
