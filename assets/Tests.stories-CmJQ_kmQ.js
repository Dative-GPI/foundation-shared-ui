import e from"./FSIconField-ZC2FA1Bp.js";import{_ as n}from"./FSSlideGroup-B-HH0sn2.js";import{_ as a}from"./FSFadeOut-BZKVEkd3.js";import{_ as F}from"./FSButton-DI7BRigq.js";import{_ as s}from"./FSWindow-GKOv7G3b.js";import{_ as d}from"./FSText-2XczAiWf.js";import{_ as S,a as m}from"./FSTab-CijkcXSY.js";import{F as l}from"./FSCol-DyMOPWAa.js";import"./iframe-DRYd8-rE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./useSlots-C-JOfHb7.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./VSlideGroup-udGy0Er5.js";import"./index-ClOxyLka.js";import"./group-ChuQJhr4.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./VInput-BfctrBtS.js";import"./transition-BDc_bc7I.js";import"./density--IXOrkWl.js";import"./FSTextField-X-ox9_qP.js";import"./FSBaseField-4PjvRxbN.js";import"./FSSpan-Dih4vwh9.js";import"./FSRow-C30c82we.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./VLabel-DHBCZRLN.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./intersectionObserver-tlzbhX34.js";import"./anchor-DcLjiaPz.js";import"./rounded-D4gONot-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DVw7Hg4U.js";import"./FSIcon-CKa2dZht.js";import"./FSButtonNextIcon-BPi617PT.js";import"./FSRouterLink-uYsjdOmH.js";import"./FSCard-schC8JFg.js";import"./VProgressCircular-CzDIcpQs.js";import"./VWindowItem-B2B4SqhT.js";import"./lazy-KHo24J4Z.js";import"./VBtn-DTJXET0X.js";import"./border-C3aagDxB.js";import"./elevation-qSDz8bRc.js";import"./variant-ytOc7xQC.js";import"./position-Dzay84tJ.js";import"./router-B2aUiXPD.js";import"./index-DqUDtr7i.js";import"./scopeId-DCjQ1-6a.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
