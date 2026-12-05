import e from"./FSIconField-DrN_UyiV.js";import{_ as n}from"./FSSlideGroup-DFA1sMf8.js";import{_ as a}from"./FSFadeOut-TuKQc4Tg.js";import{_ as F}from"./FSButton-DCNW1ZiI.js";import{_ as s}from"./FSWindow-B7gJ19Id.js";import{_ as d}from"./FSText-D37cMHUP.js";import{_ as S,a as m}from"./FSTab-C-s2AZfw.js";import{F as l}from"./FSCol-Cwu5D1SH.js";import"./iframe-CqaQTXhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-BXxMcn-N.js";import"./FSWrapGroup-BX7fND-5.js";import"./useSlots-j8gPBmhn.js";import"./useColors-CW83VpO0.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./VSlideGroup-BwcSqDQX.js";import"./index-GbsXjlHU.js";import"./group-CV58SCwO.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./VInput-CUxohOSp.js";import"./transition-cZksfqAw.js";import"./density-HjwagAH_.js";import"./FSTextField-CyLMPtJU.js";import"./FSBaseField-DvrmTAzk.js";import"./FSSpan-Cigt6HQ5.js";import"./FSRow-KyG-G4t4.js";import"./useRules-GoBI7Ym2.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./VLabel-B1MvBBM5.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./intersectionObserver-BbWUxd57.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cqbt-H4n.js";import"./FSIcon-BsqnJI98.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSCard-DJEuwrFk.js";import"./VProgressCircular-Bj1JBNa6.js";import"./VWindowItem-ceHmTjc4.js";import"./lazy-C8epJqyf.js";import"./VBtn-BqhmqllD.js";import"./border-BjmTW0h-.js";import"./elevation-DTU_jagA.js";import"./variant-CpBki0WJ.js";import"./position-Dbqmfta8.js";import"./router-D6I3ueXX.js";import"./index-CMGC8Mb5.js";import"./scopeId-DjJhUbGJ.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
