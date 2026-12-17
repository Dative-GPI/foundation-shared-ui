import e from"./FSIconField-Bgg5YWb9.js";import{_ as n}from"./FSSlideGroup-ChLbMr1t.js";import{_ as a}from"./FSFadeOut-_MH2rMvq.js";import{_ as F}from"./FSButton-CP8xiyWj.js";import{_ as s}from"./FSWindow-C3J1zcTk.js";import{_ as d}from"./FSText-BKQzWpfn.js";import{_ as S,a as m}from"./FSTab-DmauDD3F.js";import{F as l}from"./FSCol-BoTXoxNu.js";import"./iframe-B4pK-IKK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DUkpoVJK.js";import"./FSWrapGroup-DXjpPo5S.js";import"./useSlots-_vXim9Ks.js";import"./useColors-mqfpXsmO.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./VSlideGroup-U0HgitXK.js";import"./index-nc_5LqLx.js";import"./group-CmkgsT9t.js";import"./VIcon-B_ynWHT8.js";import"./color-CYSonI7u.js";import"./size-BlSHxfGZ.js";import"./VSlideGroupItem-DLI7SCac.js";import"./VInput-ACMQU6yY.js";import"./transition-ioqhlhLR.js";import"./density-BAC7rnVs.js";import"./FSTextField-giR4Iv0n.js";import"./FSBaseField-Cjj2sVJl.js";import"./FSSpan-D__xtPXl.js";import"./useTextFonts-yUQu_fel.js";import"./FSRow-DNH4slfy.js";import"./useRules-7d5QhEFm.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./intersectionObserver-DzKo3Atn.js";import"./anchor-B_aSHcVB.js";import"./rounded-yrQoEyeS.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D_tJYghF.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dgu8HksN.js";import"./FSIcon-fd8zgc1y.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./FSRouterLink-MniU8QuP.js";import"./FSCard-Drjh_a42.js";import"./VProgressCircular-Zho1nol-.js";import"./VWindowItem-C8w-9SWU.js";import"./lazy-BUdmyeZg.js";import"./VBtn-xwA6omSL.js";import"./border-CHPbctqB.js";import"./elevation-CNhtlUtL.js";import"./variant-_Qgg_40W.js";import"./position-CvhLb3wz.js";import"./router-BZensKhh.js";import"./index-DSoKD-cV.js";import"./scopeId-zPPhnEhB.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
