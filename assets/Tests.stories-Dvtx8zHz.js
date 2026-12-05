import e from"./FSIconField-DT8SWLqd.js";import{_ as n}from"./FSSlideGroup-DhViSbW5.js";import{_ as a}from"./FSFadeOut-BH871G6E.js";import{_ as F}from"./FSButton-h8Qpb26F.js";import{_ as s}from"./FSWindow-yzNtLsVy.js";import{_ as d}from"./FSText-CgOKhj6k.js";import{_ as S,a as m}from"./FSTab-DJOnaHk6.js";import{F as l}from"./FSCol-DAjYLgeg.js";import"./iframe-m08o5kpZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-Cp4GWxvJ.js";import"./FSWrapGroup-CvBK7AfS.js";import"./useSlots-BVLtknpd.js";import"./useColors-VFE5FEy3.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./VSlideGroup-BexqpcJi.js";import"./index-CUJJFIT2.js";import"./group-B6tj1D2u.js";import"./VIcon-D6xuc32a.js";import"./color-0cJ2hAOZ.js";import"./size-BGGIitHm.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./VInput-CW1Ju9Ae.js";import"./transition-CFNV2pCy.js";import"./density-ZsICmP2G.js";import"./FSTextField-D2Ee3iEd.js";import"./FSBaseField-DRIwrBIo.js";import"./FSSpan-DvAfbAg3.js";import"./FSRow-B-YPupWd.js";import"./useRules-BY99r-tG.js";import"./attrs-MHE5gvkP.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./VLabel-CZmQ-LkE.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./intersectionObserver-DKEwcNCo.js";import"./anchor-DFSB0mSO.js";import"./rounded-Cm2f7gqg.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gl0j5S3a.js";import"./FSIcon--LO4mLZP.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./FSRouterLink-B5YKTMa9.js";import"./FSCard-DX_IczFk.js";import"./VProgressCircular-Dez56JIs.js";import"./VWindowItem-Du6PAb29.js";import"./lazy-ESDJ5Hjw.js";import"./VBtn-Dv01Sm9K.js";import"./border-BUoDaK1f.js";import"./elevation-17sRFhIL.js";import"./variant-Dd6_Hvhf.js";import"./position-CqAqlwdF.js";import"./router-Cmqb5Smr.js";import"./index-CT1GKIer.js";import"./scopeId-DWEHBu2S.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
