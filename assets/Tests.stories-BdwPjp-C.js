import e from"./FSIconField-BE19ZJkL.js";import{_ as n}from"./FSSlideGroup-DQMZPUqQ.js";import{_ as a}from"./FSFadeOut-jxmk5c1m.js";import{_ as F}from"./FSButton-ByS4w4re.js";import{_ as s}from"./FSWindow-DXP3MSsF.js";import{_ as d}from"./FSText-DtkbyUf5.js";import{_ as S,a as m}from"./FSTab-u2Gsz61i.js";import{F as l}from"./FSCol-BAoOJJGY.js";import"./iframe-DMYeYGUI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-C0Aunw5S.js";import"./FSWrapGroup-DaM_tMpK.js";import"./useSlots-B3T6hWKP.js";import"./useColors-DPZe6YlA.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./VSlideGroup-trmmPi5N.js";import"./index-CpWU_abl.js";import"./group-wHAUaqiu.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./VSlideGroupItem-GjbaJINH.js";import"./VInput-DZksS4DW.js";import"./transition-DgG61vSp.js";import"./density-bXHmPrqM.js";import"./FSTextField-BtIgteeK.js";import"./FSBaseField-B_yJFUU3.js";import"./FSSpan-x0yq0j6-.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSRow-C_o03QhH.js";import"./useRules-C1gKk26w.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./VLabel-A79vZljK.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./intersectionObserver-CPraYNp9.js";import"./anchor-BY-X7c2p.js";import"./rounded-BH-_3Qwa.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./forwardRefs-C-GTDzx5.js";import"./index-ChzSqQ1s.js";import"./FSIcon-BOJAtHr8.js";import"./FSButtonNextIcon-DK23asq4.js";import"./FSRouterLink-BAtKjC-j.js";import"./FSCard-BT4pBvj7.js";import"./VProgressCircular-tUgnyFMv.js";import"./VWindowItem-BoXhWdGt.js";import"./lazy-BMi9WkTF.js";import"./VBtn-CrDp_ciy.js";import"./border-BD0_9vYZ.js";import"./elevation-yPmQR0yC.js";import"./variant-B6DrS7vZ.js";import"./position-DfA27yTV.js";import"./router-DbTamx6a.js";import"./index-BSYlTBKE.js";import"./scopeId-DKvIwVra.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
