import e from"./FSIconField-D6vk06-j.js";import{_ as n}from"./FSSlideGroup-BKLEguuS.js";import{_ as a}from"./FSFadeOut-DL-LxH1P.js";import{_ as F}from"./FSButton-n08zyHoS.js";import{_ as s}from"./FSWindow-DM5_EYzQ.js";import{_ as d}from"./FSText-Cn0lP3yO.js";import{_ as S,a as m}from"./FSTab-EabP18IP.js";import{F as l}from"./FSCol-BvyOe-yP.js";import"./iframe-B8YepOro.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./useSlots-CRV3_pPB.js";import"./useColors-B6TlYfGH.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";import"./VSlideGroup-BvOfKodl.js";import"./index-D66PGx9_.js";import"./group-CxM5OJRx.js";import"./VIcon-D-RiFyjn.js";import"./color-CUj4VDfd.js";import"./size-CamllrmH.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./VInput-CI6pL4Fs.js";import"./transition-ConSulZV.js";import"./density--4t82qc_.js";import"./FSTextField-BUn0FN5x.js";import"./FSBaseField-C6KCvYAE.js";import"./FSSpan-CziVWfZl.js";import"./FSRow-CiLrY2wG.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./VLabel-DfuMeJEv.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./intersectionObserver-A8LIiICj.js";import"./anchor-Cbs8B6hd.js";import"./rounded-CmagqhO7.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DLTru_BU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-8DiCeQLw.js";import"./FSIcon-DKZEoRu2.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./FSRouterLink-DGi3i_jk.js";import"./FSCard-CLFG7mfo.js";import"./VProgressCircular-DlpKDaJe.js";import"./VWindowItem-c5c-n07c.js";import"./lazy-mnF_dDUX.js";import"./VBtn-D4-zC13p.js";import"./border-EFjuCKA6.js";import"./elevation-BvmG6Eal.js";import"./variant-B2xcEujI.js";import"./position-CmwinQ3l.js";import"./router-DSFsmOgy.js";import"./index-DMotR1rk.js";import"./scopeId-DgEbyaWM.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
