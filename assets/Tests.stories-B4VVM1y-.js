import e from"./FSIconField-LTIJmOIB.js";import{_ as n}from"./FSSlideGroup-DT9QXq1I.js";import{_ as a}from"./FSFadeOut-dwHSO3Y1.js";import{_ as F}from"./FSButton-BBG0Vx0J.js";import{_ as s}from"./FSWindow-EylzYQAG.js";import{_ as d}from"./FSText-BYQC3Ic2.js";import{_ as S,a as m}from"./FSTab-CggRlnWC.js";import{F as l}from"./FSCol-DM-J39u1.js";import"./iframe-CpDIKE2Z.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CyGP23wJ.js";import"./FSWrapGroup-BfNYhfLG.js";import"./useSlots-DX8zQT0g.js";import"./useColors-XCLOboem.js";import"./css-jWT5Crki.js";import"./useBreakpoints-DKl2tYbW.js";import"./VSlideGroup-B0ZZC1ea.js";import"./index-DKawZ-AP.js";import"./group-Yu_s0qwh.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./VInput-DIv0MFvC.js";import"./transition-BWXIfkkm.js";import"./density-mEOx1O6m.js";import"./FSTextField-DEzcnsux.js";import"./FSBaseField-BBLEgP6r.js";import"./FSSpan-BxheYAw6.js";import"./FSRow-D5S1YHua.js";import"./useRules-Br0PdBxG.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./intersectionObserver-CXRPiDim.js";import"./anchor-uh2kJOsq.js";import"./rounded-Bk_lWwAF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D8nFqSiv.js";import"./FSIcon-Cv5b5_mw.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./FSRouterLink-Dks8Xst3.js";import"./FSCard-Ds5lcq4K.js";import"./VProgressCircular-C-2cwn3Q.js";import"./VWindowItem-DSUsCCFu.js";import"./lazy-C2Ebb5Qb.js";import"./VBtn-JuXVAZbc.js";import"./border-D4RMkb9B.js";import"./elevation-DDQ2H167.js";import"./variant-D6nKxsqG.js";import"./position-CgdnwzZn.js";import"./router-CtJoThph.js";import"./index-wFYRIKRa.js";import"./scopeId-DyA9QDIL.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
