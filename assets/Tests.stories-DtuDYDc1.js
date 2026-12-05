import e from"./FSIconField-Q3woEjh_.js";import{_ as n}from"./FSSlideGroup-CYmEhgtF.js";import{_ as a}from"./FSFadeOut-wvefsOxF.js";import{_ as F}from"./FSButton-BWu-75nM.js";import{_ as s}from"./FSWindow-Baxc3yAl.js";import{_ as d}from"./FSText-C8cGhKZA.js";import{_ as S,a as m}from"./FSTab-CoMYBiLl.js";import{F as l}from"./FSCol-DNgwMTem.js";import"./iframe-BWkz3moe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./useSlots-fY0k5LI2.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./VSlideGroup-CdRwRqKp.js";import"./index-CxnwP1z-.js";import"./group-D8bX04xK.js";import"./VIcon-ni9uYMG4.js";import"./color-DNw7zZea.js";import"./size-MudPYcKk.js";import"./VSlideGroupItem-jxIzabHs.js";import"./VInput-CQOh_CcD.js";import"./transition-Du38m7OC.js";import"./density-D00MT1Gd.js";import"./FSTextField-Bu7t3PY8.js";import"./FSBaseField-N7mV4Iut.js";import"./FSSpan-DNuaPEmR.js";import"./FSRow-BVT90Aq6.js";import"./useRules-CQH34zgf.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./VLabel-DM1p1dGO.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./intersectionObserver-C_gYZRgl.js";import"./anchor-BGOO4Sn4.js";import"./rounded-E0l9Ck73.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bd-Te2RF.js";import"./FSIcon-DylxsUMw.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./FSRouterLink-BKlGeId2.js";import"./FSCard-x9TF_mlB.js";import"./VProgressCircular-7Xm89zxN.js";import"./VWindowItem-foPEmlPc.js";import"./lazy-CqqP5H-f.js";import"./VBtn-BrCbN3FO.js";import"./border-5am16LL9.js";import"./elevation-BXbr4dMt.js";import"./variant-_rBHkymP.js";import"./position-CbZ1pH02.js";import"./router-0W64Gj1q.js";import"./index-ChQ5F09q.js";import"./scopeId-CJKzNKrK.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
