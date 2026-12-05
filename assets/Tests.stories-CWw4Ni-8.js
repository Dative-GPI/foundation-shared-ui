import e from"./FSIconField-DoQFSrQP.js";import{_ as n}from"./FSSlideGroup-DAIxHd9P.js";import{_ as a}from"./FSFadeOut-BD6t33PG.js";import{_ as F}from"./FSButton-CMhSTukt.js";import{_ as s}from"./FSWindow-B4VJeGr_.js";import{_ as d}from"./FSText-Ca9jLGbY.js";import{_ as S,a as m}from"./FSTab-DaVBayXA.js";import{F as l}from"./FSCol-CzZjqlUv.js";import"./iframe-KZFTAGMf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-Cq4djG_w.js";import"./FSWrapGroup-WpMiwScQ.js";import"./useSlots-qGqrcwWi.js";import"./useColors-C8eBSsqS.js";import"./css-CVvFac3y.js";import"./useBreakpoints-7nK3XIqQ.js";import"./VSlideGroup-CrRcS0dW.js";import"./index-CVbvLUfJ.js";import"./group-BkbS6jLU.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./VInput-CTdXMZc1.js";import"./transition-C2AracA3.js";import"./density-DV2rsm8C.js";import"./FSTextField-CU3c0uHo.js";import"./FSBaseField-De38zAqj.js";import"./FSSpan-CIM7kD4T.js";import"./FSRow-DVcnl2k7.js";import"./useRules-Bp52OV5s.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./VLabel-CIXHvRK9.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./intersectionObserver-syuOUpaR.js";import"./anchor-D_5xqt-F.js";import"./rounded-Cr2z7dM5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D7lp_nxB.js";import"./FSIcon-BLA9u7Nx.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./FSRouterLink--h6V-zAw.js";import"./FSCard-LqSVA9TF.js";import"./VProgressCircular-29htHq2y.js";import"./VWindowItem-BfIIHiOi.js";import"./lazy-BM0yE3kK.js";import"./VBtn-CMeOZm7O.js";import"./border-C461qkgJ.js";import"./elevation-CnLPtxZh.js";import"./variant-DTSXvY1x.js";import"./position-PoBjAqkV.js";import"./router-CKNo5HS_.js";import"./index-BPAdyE_c.js";import"./scopeId-DdUs0EoG.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
