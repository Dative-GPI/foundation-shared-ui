import e from"./FSIconField-BzQGbup1.js";import{_ as n}from"./FSSlideGroup-CtrjymAw.js";import{_ as a}from"./FSFadeOut-CK84LcnF.js";import{_ as F}from"./FSButton-Et_c61wd.js";import{_ as s}from"./FSWindow-DvKnee-D.js";import{_ as d}from"./FSText-Dbmnhgod.js";import{_ as S,a as m}from"./FSTab-Cmo54zeM.js";import{F as l}from"./FSCol-MXFGcN6y.js";import"./iframe-BEjr9Jrn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-C-N-2YUJ.js";import"./FSWrapGroup-D0DIrwAo.js";import"./useSlots-CjlgMs9k.js";import"./useColors-DF2cp--9.js";import"./css-9XU4WNqn.js";import"./useBreakpoints-B1Speyhg.js";import"./VSlideGroup-CnRGMFk-.js";import"./index-DjJH9mRB.js";import"./group-byemQkqw.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./VInput-CUHRP9Kg.js";import"./transition-D5tC_p1s.js";import"./density-B6Tx7dh6.js";import"./FSTextField-DMUzqt8O.js";import"./FSBaseField-D1HAAoFt.js";import"./FSSpan-bth_NFrE.js";import"./FSRow-CidnvX9G.js";import"./useRules-ChP5bpfu.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./VLabel-zgAdmLbW.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./intersectionObserver-ChXYUXMg.js";import"./anchor-C-uNoFhf.js";import"./rounded-kbkWuFJ2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CrejH4xE.js";import"./forwardRefs-C-GTDzx5.js";import"./index-IKzGsZbb.js";import"./FSIcon-CsSYTmlT.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSCard-BqR5Ikmn.js";import"./VProgressCircular-CjyVkpo2.js";import"./VWindowItem-BloqYpCT.js";import"./lazy-BJ59rguB.js";import"./VBtn-B4aY8RWN.js";import"./border-C7iYXTwq.js";import"./elevation-EwNqkIlJ.js";import"./variant-ttMihVZ3.js";import"./position-iviV8G1n.js";import"./router-PYtsBSFe.js";import"./index-CUDh5PNa.js";import"./scopeId-J_GceeaT.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
