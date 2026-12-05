import e from"./FSIconField-BgL1pP2M.js";import{_ as n}from"./FSSlideGroup-vr5ut--Z.js";import{_ as a}from"./FSFadeOut-BYwklNOo.js";import{_ as F}from"./FSButton-g4jUB-bX.js";import{_ as s}from"./FSWindow-DRGhZosd.js";import{_ as d}from"./FSText-CNxgkCgG.js";import{_ as S,a as m}from"./FSTab-BNcBtD1k.js";import{F as l}from"./FSCol-DWYCFRJ_.js";import"./iframe-De564Lvy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-u0ax1n2o.js";import"./FSWrapGroup-BIfx22VH.js";import"./useSlots-BcFBxyLv.js";import"./useColors-BWhAc6hj.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./VSlideGroup-C7jIwNI5.js";import"./index-VQR60qMC.js";import"./group-ChN9oS04.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./VInput-DewRWV_j.js";import"./transition-CF66bC4x.js";import"./density-Bl9AYoQi.js";import"./FSTextField-BcWANB9A.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSpan-NdrW4Ufv.js";import"./FSRow-Bc1yQcyV.js";import"./useRules-Djw0cvfd.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./VLabel-sK8Ev69S.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./intersectionObserver-CGOawXOz.js";import"./anchor-CCs4m8hj.js";import"./rounded-CAyt5aWE.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CykbZMRH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-3iFR3_JY.js";import"./FSIcon-jJ3SMmGH.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./FSRouterLink-DPG4bpex.js";import"./FSCard-Czht5O4F.js";import"./VProgressCircular-BLQwFda8.js";import"./VWindowItem-s89EQne1.js";import"./lazy-BzoR2zsH.js";import"./VBtn-CHsOhFQP.js";import"./border-xqhRW8E0.js";import"./elevation-CXA75yB2.js";import"./variant-dau4E0HH.js";import"./position-CtsBhOvI.js";import"./router-h-H0GcNS.js";import"./index-CvTcGn1x.js";import"./scopeId-DinhqSzg.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
