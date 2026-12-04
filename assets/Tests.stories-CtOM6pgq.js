import e from"./FSIconField-B7UW7T5n.js";import{_ as n}from"./FSSlideGroup-4ok6jlZD.js";import{_ as a}from"./FSFadeOut-jZUJ09kn.js";import{F}from"./FSButton-CtM9feb2.js";import{_ as s}from"./FSWindow-CFbssnny.js";import{F as d}from"./FSText-DPNvdYH1.js";import{_ as S,a as m}from"./FSTab-C44gTyTS.js";import{F as l}from"./FSCol-B4lut_Yk.js";import"./iframe-DGrE3sco.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CmbH95c0.js";import"./FSWrapGroup-BxqswMh2.js";import"./useSlots-C5a0tuM-.js";import"./useColors-aktergZq.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./VSlideGroup-BCMsx4se.js";import"./index-CWwdxThY.js";import"./group-nORMLEI4.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./VSlideGroupItem-BvmhvPWw.js";import"./VInput-CmJbNFlQ.js";import"./transition-lEJicoeG.js";import"./density-DyGLdfAA.js";import"./FSTextField-BMvfRZ8P.js";import"./FSBaseField-D_dO2cBO.js";import"./FSSpan-C9ZQ8dZv.js";import"./FSRow-Ccnaq1UN.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./VLabel-DEzKMAP_.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./intersectionObserver-R5_4huu0.js";import"./anchor-DhP_U-tY.js";import"./rounded-D6dLEKrX.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUeChZyb.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CWr6aFMC.js";import"./FSIcon-CR-ALsl0.js";import"./FSButtonNextIcon-DNnEGI8p.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSCard-BNvHxZT9.js";import"./VProgressCircular-DMX7k46v.js";import"./VWindowItem-BKXaONxx.js";import"./lazy-DWM--laN.js";import"./VBtn-BA26REih.js";import"./border-blijoKr6.js";import"./elevation-B7lIuU2x.js";import"./variant-Bl43epWL.js";import"./position-D11EMko2.js";import"./router-_AjY-pdN.js";import"./index-BzPQW7Tv.js";import"./scopeId-Daeg8USE.js";const To={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
