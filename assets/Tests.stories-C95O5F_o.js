import e from"./FSIconField-C9aTqNAO.js";import{_ as n}from"./FSSlideGroup-Bl8dM1Kr.js";import{_ as a}from"./FSFadeOut-DVFrzpvh.js";import{_ as F}from"./FSButton-Dl3kH6aE.js";import{_ as s}from"./FSWindow-KPirg2cv.js";import{_ as d}from"./FSText-vgHZ-RwU.js";import{_ as S,a as m}from"./FSTab-B-AqtDW2.js";import{F as l}from"./FSCol-Dz7iMIFH.js";import"./iframe-DroBzPkr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DhtjJ14D.js";import"./FSWrapGroup-BA8hN6qn.js";import"./useSlots-DgjIzSMg.js";import"./useColors-C-alLrGn.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./VSlideGroup-CLDo7b2Y.js";import"./index-DAqgCEPG.js";import"./group-BQOGo2Sd.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./VSlideGroupItem-CC381JtD.js";import"./VInput-B2Dw3prb.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./FSTextField-BTeXLLlw.js";import"./FSBaseField-Bz4dzW7-.js";import"./FSSpan-Cw5dnHah.js";import"./FSRow-BGc1z4Ma.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./intersectionObserver-Db-64NSk.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D_n6BQb4.js";import"./FSIcon-BgZN47n8.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./VWindowItem-CDq8d17w.js";import"./lazy-D99iZadC.js";import"./VBtn-Btl1U1AR.js";import"./border-DCdEYbwJ.js";import"./elevation-137tbTUW.js";import"./variant-CUfRobz_.js";import"./position-C8ZZ-NH1.js";import"./router-RYvRcL8K.js";import"./index-Dx5SifRc.js";import"./scopeId-CaFK2p0s.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
