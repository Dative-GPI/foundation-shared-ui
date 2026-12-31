import e from"./FSIconField-CkrEnPJ2.js";import{_ as n}from"./FSSlideGroup-CkLQ8SWJ.js";import{_ as a}from"./FSFadeOut-BdgjL3bs.js";import{_ as F}from"./FSButton-CuKpbHj0.js";import{_ as s}from"./FSWindow-DZOjyC6m.js";import{_ as d}from"./FSText-nVm17Fai.js";import{_ as S,a as m}from"./FSTab-BNZRt7jr.js";import{F as l}from"./FSCol-Cd028VgW.js";import"./iframe-t61Uw_wq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CnzMR7h4.js";import"./FSWrapGroup-6_kgpUWQ.js";import"./useSlots-BDyDb83v.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./VInput-DKV57nUl.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./FSTextField-Chtw2UzX.js";import"./FSBaseField-DASBNasu.js";import"./FSSpan-USu0kJ9F.js";import"./useTextFonts-DIJATcgw.js";import"./FSRow-COLt22nu.js";import"./useRules-DlGsDjNf.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./intersectionObserver-Bn79pqEF.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./forwardRefs-C-GTDzx5.js";import"./index-r4WpFvsW.js";import"./FSIcon-CIeoubGq.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSRouterLink-DfAU4slr.js";import"./FSCard-XBZ6n8AG.js";import"./VProgressCircular-BXss7C5q.js";import"./VWindowItem-BJCKZJNn.js";import"./lazy-D6dWcwXf.js";import"./VBtn-x_HabsqW.js";import"./border-DdhkMj8F.js";import"./elevation-COjrnQjq.js";import"./variant-CG48M_xs.js";import"./position-BDEi7PiC.js";import"./router-BjiUc8M1.js";import"./index-KQFaR_ET.js";import"./scopeId-DqZI3lHs.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
