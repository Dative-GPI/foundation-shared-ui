import e from"./FSIconField-htbFS8m4.js";import{_ as n}from"./FSSlideGroup-ZEHB6RxZ.js";import{_ as a}from"./FSFadeOut-DCHLZkbs.js";import{_ as F}from"./FSButton-DibsBrvU.js";import{_ as s}from"./FSWindow-5C8ldUF1.js";import{_ as d}from"./FSText-CyKReT4f.js";import{_ as S,a as m}from"./FSTab-DyZ5Mlr4.js";import{F as l}from"./FSCol-DuxGvjN4.js";import"./iframe-CkBeCRg1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DQrYcJUh.js";import"./FSWrapGroup-C6MTPZwp.js";import"./useSlots-BabiXxuS.js";import"./useColors-DXDGzb1e.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./VSlideGroup-CY3ob_ic.js";import"./index-CDns08Hh.js";import"./group-Butnmyzx.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./VInput-CStiaVpG.js";import"./transition-DIJeF4Y_.js";import"./density-CmXovJGs.js";import"./FSTextField-Bvg3PDbf.js";import"./FSBaseField-CP8PArWt.js";import"./FSSpan-DBfiF-xO.js";import"./useTextFonts-JIGyrvfD.js";import"./FSRow-pvQOH7xM.js";import"./useRules-C3IZK6GJ.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./VLabel-fAt9ms3k.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./intersectionObserver-CbgPjvW6.js";import"./anchor-CeiV1w57.js";import"./rounded-5pa_Yr3u.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dc-Krd6_.js";import"./FSIcon-rdcTBtW6.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./FSRouterLink-CsvEWju6.js";import"./FSCard-B4zJhfCb.js";import"./VProgressCircular-BU66BvjH.js";import"./VWindowItem-D3f5loxa.js";import"./lazy-DaoKV79x.js";import"./VBtn-D9El6D-2.js";import"./border-BXlwZ-YJ.js";import"./elevation-CKTqC80q.js";import"./variant-DgP50nPh.js";import"./position-CA_7mKIn.js";import"./router-CdDLp_WU.js";import"./index-CnZgQ0jw.js";import"./scopeId-VOBto022.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
