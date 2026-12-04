import e from"./FSIconField-C8DRqb8a.js";import{_ as n}from"./FSSlideGroup-BGutp82Q.js";import{_ as a}from"./FSFadeOut-D-qUiHQN.js";import{F}from"./FSButton-Dr79wryi.js";import{_ as s}from"./FSWindow-BM-_MNV1.js";import{F as d}from"./FSText-vlW3Hdvx.js";import{_ as S,a as m}from"./FSTab-ZBpurz7o.js";import{F as l}from"./FSCol-BkhUY45U.js";import"./iframe-BA4YvDXV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DQxmv4ti.js";import"./FSWrapGroup-B9P7ZWms.js";import"./useSlots-DGj2SLml.js";import"./useColors-Qw2_e5NM.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./VSlideGroup-B0fOBuHd.js";import"./index-TAvX5UWw.js";import"./group-BmeYL8ST.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./VSlideGroupItem-Db8xreso.js";import"./VInput-AALbDZC4.js";import"./transition-9__N8JpF.js";import"./density-DK8SSnBf.js";import"./FSTextField-DLxNFMCw.js";import"./FSBaseField-9KDtNB4R.js";import"./FSSpan-C8ID-C0D.js";import"./FSRow-CXpG3h5N.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./VLabel-zolNNKkz.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./intersectionObserver-DXqyntog.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";import"./FSIcon-BAj-WuY7.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSCard-6ZmDQv0w.js";import"./VProgressCircular-BHSwQN8w.js";import"./VWindowItem-bLaSydD_.js";import"./lazy-CAKVSqNo.js";import"./VBtn-BdIopoZY.js";import"./border-CO7FqMSb.js";import"./elevation-BazApoNK.js";import"./variant-DI8eInup.js";import"./position--Qi8EWXm.js";import"./router-LPP0-oQ6.js";import"./index-BDQp_OpT.js";import"./scopeId-Dc9qcj6a.js";const To={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
    `})},_o=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,_o as __namedExportsOrder,To as default};
