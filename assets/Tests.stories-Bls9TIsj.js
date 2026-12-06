import e from"./FSIconField-D1HjCEY6.js";import{_ as n}from"./FSSlideGroup-CC8SFHpE.js";import{_ as a}from"./FSFadeOut-BRnH96d_.js";import{_ as F}from"./FSButton-mHowgoy2.js";import{_ as s}from"./FSWindow-C9ndOr3C.js";import{_ as d}from"./FSText-D9OKyW96.js";import{_ as S,a as m}from"./FSTab-Chr4DG3V.js";import{F as l}from"./FSCol-DuOouvE0.js";import"./iframe-DoguCnDT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DCPFJaNK.js";import"./FSWrapGroup-DkcWTcv6.js";import"./useSlots-ByY0l9lo.js";import"./useColors-Nn-Ebeul.js";import"./css-BaKaIkvX.js";import"./useBreakpoints-COo5Tgpo.js";import"./VSlideGroup-BUaxQa5H.js";import"./index-cQ2iVleI.js";import"./group-Cc6IgI2Q.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./VSlideGroupItem-BECq_IMH.js";import"./VInput-BGMwlsgs.js";import"./transition-C0LXpayv.js";import"./density-N5OpSi91.js";import"./FSTextField-C2LmLqAW.js";import"./FSBaseField-DlE3ee2P.js";import"./FSSpan-BeejNnHE.js";import"./FSRow-Co8OG1sE.js";import"./useRules-Cke-WDiv.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BZzRQgNb.js";import"./VField-D9hNDIgc.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./intersectionObserver-Cakl-7bM.js";import"./anchor-BME67w2n.js";import"./rounded-C3YCgItP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-XV_67NoA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bhxp-mXz.js";import"./FSIcon-nyFs8vn8.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./FSRouterLink-T9G6uijv.js";import"./FSCard-rCJyisEe.js";import"./VProgressCircular-DCqkCBcB.js";import"./VWindowItem-BoeC4sy6.js";import"./lazy-BC_l1Rht.js";import"./VBtn-D1GhN73Z.js";import"./border-HU3yxSm8.js";import"./elevation-BrHeLl5T.js";import"./variant-B0t8jK5k.js";import"./position-DcuT7Kyo.js";import"./router-sl8v3z6p.js";import"./index-D-C7L1PN.js";import"./scopeId-CfjlAM0l.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
