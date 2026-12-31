import e from"./FSIconField-DUYai-tQ.js";import{_ as n}from"./FSSlideGroup-CN6hvplC.js";import{_ as a}from"./FSFadeOut-DspUgE_n.js";import{_ as F}from"./FSButton-YORmWKyJ.js";import{_ as s}from"./FSWindow-CLawmpEh.js";import{_ as d}from"./FSText-D3E8ajF9.js";import{_ as S,a as m}from"./FSTab-BXpuAKnW.js";import{F as l}from"./FSCol-DMOCFiX8.js";import"./iframe-QyqT_2C4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-C2104QPA.js";import"./FSWrapGroup-IlkWhtVJ.js";import"./useSlots-DXyfLvAW.js";import"./useColors-ZRmFGePm.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./VSlideGroup-CLlwZa_P.js";import"./index-BJpyORQ1.js";import"./group-Cl8bIyWd.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./VSlideGroupItem-BPC892Vd.js";import"./VInput-CcJGcy18.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useTextFonts-BI8h0ufG.js";import"./FSRow-xJ-qW8-Z.js";import"./useRules-DQKIhHe6.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./intersectionObserver-1kdTzm0k.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./FSIcon-DWFB6_mQ.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSCard-DScNKM0y.js";import"./VProgressCircular-BqwXfPEn.js";import"./VWindowItem-DIMIn98H.js";import"./lazy-C1D2Du4o.js";import"./VBtn-BKA0HRFs.js";import"./border-CWBXqozT.js";import"./elevation-BoErLJ_a.js";import"./variant-DnV325QX.js";import"./position-BaCKu1Px.js";import"./router-4a0_ZTME.js";import"./index-BTb9hcEt.js";import"./scopeId-y_gqY-u-.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
    `})},go=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,go as __namedExportsOrder,fo as default};
