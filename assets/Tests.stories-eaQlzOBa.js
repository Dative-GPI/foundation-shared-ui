import e from"./FSIconField-tZQVgBm6.js";import{_ as n}from"./FSSlideGroup-DuOnX67f.js";import{_ as a}from"./FSFadeOut-DQpD8SKh.js";import{_ as F}from"./FSButton-BMjJkItZ.js";import{_ as s}from"./FSWindow-BHU9E3ro.js";import{_ as d}from"./FSText-jFLrOBk9.js";import{_ as S,a as m}from"./FSTab-BcYGBZKL.js";import{F as l}from"./FSCol-COe1NFk4.js";import"./iframe-ChWg1bO0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CG2c8TXw.js";import"./FSWrapGroup-B_k_hfdr.js";import"./useSlots-DBH3ABeW.js";import"./useColors-is7B3m9j.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./VSlideGroup-DsiII2Cc.js";import"./index-rGAyaoUO.js";import"./group-DT13Ga8j.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./VInput-qaCOmFrR.js";import"./transition-DD5wxsg9.js";import"./density-OKRASUA3.js";import"./FSTextField-BGq8d6Ay.js";import"./FSBaseField-DFU7FU2i.js";import"./FSSpan-77fyAZvC.js";import"./FSRow-BXp5ti0G.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./VLabel-8FdqaVPU.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./intersectionObserver-D-TFQjrw.js";import"./anchor-CQZdfAWC.js";import"./rounded-BtWJHexY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C3GIxot4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DPanDaW9.js";import"./FSIcon-Bp3sTx73.js";import"./FSButtonNextIcon-BDvP7Ief.js";import"./FSRouterLink-CF3ryPgf.js";import"./FSCard-B5u5-E6q.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./VWindowItem-Bk7qHn0-.js";import"./lazy-BBSqAJOU.js";import"./VBtn-D3vmwqrO.js";import"./border-aqeOBM0u.js";import"./elevation-DiSDk9It.js";import"./variant-CLeNVKZN.js";import"./position-BUB_-Yez.js";import"./router-3JlcL8q3.js";import"./index-DhraZP1z.js";import"./scopeId-Dxhno8kZ.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
