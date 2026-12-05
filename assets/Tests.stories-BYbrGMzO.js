import e from"./FSIconField-DZhdtbdB.js";import{_ as n}from"./FSSlideGroup-BG_ScbV-.js";import{_ as a}from"./FSFadeOut-B7T5XVc4.js";import{_ as F}from"./FSButton-lJqBl8o6.js";import{_ as s}from"./FSWindow-CKTQcSSn.js";import{_ as d}from"./FSText-D647Is6L.js";import{_ as S,a as m}from"./FSTab-DoRMHPUo.js";import{F as l}from"./FSCol-DiPaTAkA.js";import"./iframe-BLABslcA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-bIgrgM2V.js";import"./FSWrapGroup-BvDeMeo5.js";import"./useSlots-o1z9LVjW.js";import"./useColors-B_RR8NxV.js";import"./css-BShYoEb2.js";import"./useBreakpoints-DEKJD3yG.js";import"./VSlideGroup-CvefnJKy.js";import"./index-bkX_RLxa.js";import"./group-CUNb5ZcD.js";import"./VIcon-GTk-gYnb.js";import"./color-B0QKD4bL.js";import"./size-NJfOwu-k.js";import"./VSlideGroupItem-C6ci6kMA.js";import"./VInput-L9ZyA0n9.js";import"./transition-CNQ9Vglj.js";import"./density-C8-U44e3.js";import"./FSTextField-Cm5COgPR.js";import"./FSBaseField-SWgEGULj.js";import"./FSSpan-C-67PSUF.js";import"./FSRow-BXWANU1p.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BGkPUZXz.js";import"./VField-CM1lz4sd.js";import"./VLabel-LUv6YQrx.js";import"./loader-2NQ5w6tM.js";import"./VProgressLinear-DbY5UScF.js";import"./intersectionObserver-BeJaePnW.js";import"./anchor-BJnWncwy.js";import"./rounded-COCIalTU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CFkVDe4h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CBT8kLnQ.js";import"./FSIcon-DohsfEt7.js";import"./FSButtonNextIcon-BOOOOT1p.js";import"./FSRouterLink-BNi9GFNO.js";import"./FSCard-CHBr1EHn.js";import"./VProgressCircular-CxhHH9LR.js";import"./VWindowItem-CVwpM9M2.js";import"./lazy-CyIZ6XPL.js";import"./VBtn-DfOsgOOv.js";import"./border-MkgD_E7k.js";import"./elevation-B8Ao1zoo.js";import"./variant-Ckpdt4t8.js";import"./position-CmTDaCMH.js";import"./router-jS55-256.js";import"./index-ImEa95Qn.js";import"./scopeId-IvSaPffR.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
