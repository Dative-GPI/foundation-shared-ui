import e from"./FSIconField-s0HU-cJq.js";import{_ as n}from"./FSSlideGroup-SnMnfEel.js";import{_ as a}from"./FSFadeOut-iCdwo-OR.js";import{_ as F}from"./FSButton-D5PQo3XK.js";import{_ as s}from"./FSWindow-7vCrtE2y.js";import{_ as d}from"./FSText-DyAHu9ZO.js";import{_ as S,a as m}from"./FSTab-8lCvIepv.js";import{F as l}from"./FSCol-6ZnQ5Nna.js";import"./iframe-BuabV4aR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-C-n3wDOM.js";import"./FSWrapGroup-DSPKyUYq.js";import"./useSlots-CXGi5-BT.js";import"./useColors-Bp5teqI9.js";import"./css-Ct5Cx4CD.js";import"./useBreakpoints-CHtCcuGl.js";import"./VSlideGroup-CuFLQqvZ.js";import"./index-C-StIGJx.js";import"./group-BZuwE2X-.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./VInput-ClyGyYdF.js";import"./transition-zQ425ypI.js";import"./density-CJI9eDgw.js";import"./FSTextField-BJ2yJvo3.js";import"./FSBaseField-DyliRPQz.js";import"./FSSpan-P1VVDxmF.js";import"./FSRow-YYPS-wX9.js";import"./useRules-FU8jjCOW.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./VLabel-DfLRbPfk.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./intersectionObserver-BGzEi87u.js";import"./anchor-0sdB4fbN.js";import"./rounded-CqJzQq8w.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-LqNL-8N0.js";import"./FSIcon-L7xyclwD.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./FSRouterLink-DpY-GFvn.js";import"./FSCard-3HVhtEPx.js";import"./VProgressCircular-CEAjdkQu.js";import"./VWindowItem-DNeVKZHA.js";import"./lazy-hh_SHvjk.js";import"./VBtn-DTIzzUqs.js";import"./border-PFnq0NGN.js";import"./elevation-liCdYPpd.js";import"./variant-lvU1d9u-.js";import"./position-CdSEfbkM.js";import"./router-DpLTZfLb.js";import"./index-CIX_40UB.js";import"./scopeId-BkKOIfh5.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
