import e from"./FSIconField-CSmkUxuE.js";import{_ as n}from"./FSSlideGroup-BjmCFoRA.js";import{_ as a}from"./FSFadeOut-h6KMK7YX.js";import{_ as F}from"./FSButton-If7Tyrs8.js";import{_ as s}from"./FSWindow-BU9zw14x.js";import{_ as d}from"./FSText-DeWK1YgR.js";import{_ as S,a as m}from"./FSTab-CPRMQlXg.js";import{F as l}from"./FSCol-XFdQJ_Q2.js";import"./iframe-BNPwdpDM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-BAB2wY5H.js";import"./FSWrapGroup-DFAJC66A.js";import"./useSlots-CDldhK88.js";import"./useColors-E_Q6oA-h.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./index-u4cVXQkS.js";import"./group-BzeQckm9.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./VInput-VadDcZ20.js";import"./transition-cS2hT4Jz.js";import"./density-DodmD8N_.js";import"./FSTextField-DppCt1gR.js";import"./FSBaseField-CB9ixHq7.js";import"./FSSpan-BkweY3rZ.js";import"./useTextFonts-DqeYydHx.js";import"./FSRow-C7DTK866.js";import"./useRules-BaEZxeq_.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./VLabel-BN-VgCSR.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./intersectionObserver-DbuePb3W.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./rounded-BrsMGifT.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bj9wjnnV.js";import"./FSIcon-jVq2Stqv.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./FSRouterLink-CAS2BZex.js";import"./FSCard-DPHiPHiA.js";import"./VProgressCircular-I90Uds2h.js";import"./VWindowItem-C4ZIYQeR.js";import"./lazy-VRuvpWwm.js";import"./VBtn-BzQ9_tZh.js";import"./border-DXv5noI3.js";import"./elevation-BRAlpqDz.js";import"./variant-C0YOlNu4.js";import"./position-BQ34b7QR.js";import"./router-CT941tmh.js";import"./index-CW-9kUM4.js";import"./scopeId-C6Tcm7w0.js";const go={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
