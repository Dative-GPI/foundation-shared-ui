import e from"./FSIconField-CCcT_hwR.js";import{_ as n}from"./FSSlideGroup-B3k4r1Oq.js";import{_ as a}from"./FSFadeOut-C3KIs8RU.js";import{_ as F}from"./FSButton-BP_GE6yv.js";import{_ as s}from"./FSWindow-DsOyD5qi.js";import{_ as d}from"./FSText-KUhZRMY_.js";import{_ as S,a as m}from"./FSTab-BoQFZiGS.js";import{F as l}from"./FSCol-Dhfbj6jn.js";import"./iframe-D-Lm1ZSB.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-Bn7tDTTW.js";import"./FSWrapGroup-CxBGpwUu.js";import"./useSlots-CGiAkX1m.js";import"./useColors-7DlMpR-s.js";import"./css-WAlZBjis.js";import"./useBreakpoints-BDWaL2c-.js";import"./VSlideGroup-DX8KDi6W.js";import"./index-DTDTfZix.js";import"./group-D50vDqz0.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./VInput-C-cFOsq3.js";import"./transition-oDenVfbm.js";import"./density-CLLpncyX.js";import"./FSTextField-CQnVw9ug.js";import"./FSBaseField-C7ATNmjV.js";import"./FSSpan-D1Gg2fZl.js";import"./FSRow-BbuXmPKh.js";import"./useRules-DstKq576.js";import"./attrs-MHE5gvkP.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./VLabel-VnTgF_Sj.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./intersectionObserver-Dh3z5og5.js";import"./anchor-RG79y_xj.js";import"./rounded-CtzIO5kl.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DmbtDRSw.js";import"./FSIcon-3DroAcs3.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./FSRouterLink-fvZvQwqw.js";import"./FSCard-BGN562bP.js";import"./VProgressCircular-2GgbkSvj.js";import"./VWindowItem-HrOggoz2.js";import"./lazy-DxYvXh6p.js";import"./VBtn-Dz3g9vOj.js";import"./border-_jP9IVAV.js";import"./elevation-fU45MskV.js";import"./variant-Ce_A6UMl.js";import"./position-y70WVV6i.js";import"./router-B8aW_YU5.js";import"./index-5TXHSCBV.js";import"./scopeId-ozRD-iDR.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
