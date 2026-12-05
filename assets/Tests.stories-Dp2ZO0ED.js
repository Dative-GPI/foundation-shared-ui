import e from"./FSIconField-PnVk77mY.js";import{_ as n}from"./FSSlideGroup-CRdCUwSj.js";import{_ as a}from"./FSFadeOut-Ry7pW9yW.js";import{_ as F}from"./FSButton-DnvorPLM.js";import{_ as s}from"./FSWindow-CEh33uDJ.js";import{_ as d}from"./FSText-BnJiFy9S.js";import{_ as S,a as m}from"./FSTab-D4od2qCp.js";import{F as l}from"./FSCol-CRfJNEao.js";import"./iframe-gJb_tfno.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./useSlots-CBOFDV7Z.js";import"./useColors-Vs2IEe9j.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./VSlideGroup-hB7nw8oN.js";import"./index-CDgzm9bu.js";import"./group-BiQ6MY7f.js";import"./VIcon-C4B1HlwY.js";import"./color-BISg-wJ0.js";import"./size-DClJ0Y2o.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./VInput-wAcnv9jX.js";import"./transition-Cn4y-kzG.js";import"./density-idTtANSd.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./FSSpan-aX1ONj3t.js";import"./FSRow-INmIKFdh.js";import"./useRules-x0QjY4Q1.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./VLabel-Csx90f7h.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./intersectionObserver-84nt5_EF.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3ZgTeAF.js";import"./FSIcon-B3gFqD9v.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./FSRouterLink-CFF_QY12.js";import"./FSCard-BptRxQKu.js";import"./VProgressCircular-Cb6PuPBj.js";import"./VWindowItem-wUKrN2Qi.js";import"./lazy-D0lTZLJY.js";import"./VBtn-CKpCxvMr.js";import"./border-CAV1mT-d.js";import"./elevation-BemG7pDp.js";import"./variant-NANEeSka.js";import"./position-DE4W2-UM.js";import"./router-Dmv4gmX-.js";import"./index-CDlFKbNm.js";import"./scopeId-UCw_jipm.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
