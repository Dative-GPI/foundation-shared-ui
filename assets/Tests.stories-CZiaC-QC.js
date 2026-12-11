import e from"./FSIconField-0-o1pqvC.js";import{_ as n}from"./FSSlideGroup-u5aTOqLa.js";import{_ as a}from"./FSFadeOut-C99ml-C2.js";import{_ as F}from"./FSButton-gCJcwfeu.js";import{_ as s}from"./FSWindow-C0k0VIjZ.js";import{_ as d}from"./FSText-B-7ceX49.js";import{_ as S,a as m}from"./FSTab-NCn73_5S.js";import{F as l}from"./FSCol-CLCV9I-L.js";import"./iframe-CZvzSczF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-C6yTfCE-.js";import"./FSWrapGroup-C5aR7yHC.js";import"./useSlots-BZcqdxTB.js";import"./useColors-DzcpmsPr.js";import"./css-Cv83MFiy.js";import"./useBreakpoints-BcnbFaOV.js";import"./VSlideGroup-BYECd1WJ.js";import"./index-mr02Il3N.js";import"./group-DlhtRY7A.js";import"./VIcon-5EbARBDh.js";import"./color-GuHiTvfA.js";import"./size-C6G_bHus.js";import"./VSlideGroupItem-D0WTiW--.js";import"./VInput-BmH2EQHT.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./FSTextField-C2_GoINw.js";import"./FSBaseField-DIOmbNTi.js";import"./FSSpan-DFQUkiZb.js";import"./FSRow-BiHuUjTd.js";import"./useRules-BpTpQiaU.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./VLabel-C5WE9YmI.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./intersectionObserver-DO2P_26e.js";import"./anchor-Bk8QdqYZ.js";import"./rounded-DFOzOPj2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CL09IEWS.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bfo5ZDnN.js";import"./FSIcon-ohhqx6-S.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./FSRouterLink-BnqjnATq.js";import"./FSCard-DnwUEORs.js";import"./VProgressCircular-D893EAKF.js";import"./VWindowItem-C_nxwWQh.js";import"./lazy-sZCbLjvk.js";import"./VBtn-COiJTq1E.js";import"./border-D4EBdGBo.js";import"./elevation-BYBJa_Vl.js";import"./variant-BeoxDPGN.js";import"./position-NDj-2Iol.js";import"./router-Ds44hXap.js";import"./index-BCbvzlH2.js";import"./scopeId-DpJUrhj3.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
