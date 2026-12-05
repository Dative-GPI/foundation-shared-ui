import e from"./FSIconField-Bkje7Qsy.js";import{_ as n}from"./FSSlideGroup-CCCJcvGX.js";import{_ as a}from"./FSFadeOut-mPGfDtM9.js";import{_ as F}from"./FSButton-CXvVxdTp.js";import{_ as s}from"./FSWindow-CX0NvQO2.js";import{_ as d}from"./FSText-BhZEvkyh.js";import{_ as S,a as m}from"./FSTab-BHsqLd_M.js";import{F as l}from"./FSCol-CW9w_jFJ.js";import"./iframe-DCShB-YT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DznGkzbJ.js";import"./FSWrapGroup-Bia2GT6y.js";import"./useSlots-BCTY6I8h.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./VSlideGroup-BowKuZQZ.js";import"./index-BWWq-r2K.js";import"./group-D7Bet1N3.js";import"./VIcon-DENSUaUO.js";import"./color-D-eh9wYE.js";import"./size-BeVhU3ol.js";import"./VSlideGroupItem-DFcWIViM.js";import"./VInput-wklDkECJ.js";import"./transition-zT-vWVdu.js";import"./density-SMNsfjKz.js";import"./FSTextField-3PvWni6A.js";import"./FSBaseField-BPTLlCSs.js";import"./FSSpan-BmIWtC-4.js";import"./FSRow-BRUz8C5e.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./VLabel-UyGS8-Mo.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./intersectionObserver-BEsCRQVN.js";import"./anchor-B8Qnrq2Q.js";import"./rounded-D7XKqZwP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./forwardRefs-C-GTDzx5.js";import"./index-UiRQittj.js";import"./FSIcon-BMPa4YUc.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSCard-BX1Lphlb.js";import"./VProgressCircular-Cge7DoVz.js";import"./VWindowItem-Dvmji_YP.js";import"./lazy-CVTjXEbE.js";import"./VBtn-CEMYX4Vq.js";import"./border-BFSXOvKu.js";import"./elevation-cW7DwKlx.js";import"./variant-B2FcwuGG.js";import"./position-CYoph8Bw.js";import"./router-zEdBB9lq.js";import"./index-B_6q26Ko.js";import"./scopeId-8_ulc5q_.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
