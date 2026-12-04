import n from"./FSIconField-CL8K6t7W.js";import{_ as a}from"./FSSlideGroup-BPOte5xP.js";import{_ as s}from"./FSFadeOut-Ch8GedMV.js";import{F}from"./FSButton-k88LjDrh.js";import{_ as d}from"./FSWindow-LANMmFA9.js";import{F as S}from"./FSText-CvrXZ9l8.js";import{_ as l,a as p}from"./FSTab-B2zc_1EJ.js";import{F as c}from"./FSCol-Xbj7V-5e.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./useSlots-DAYNJ7Da.js";import"./useColors-DbidNPa-.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./VSlideGroup-D9-qW5T3.js";import"./index-KqrmgjWc.js";import"./group-CNg0JH4X.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./VInput-B-gvObcH.js";import"./transition-9tt8Ko_E.js";import"./density-DjRrwrpK.js";import"./FSTextField-ucnxP3l7.js";import"./FSBaseField-CicpQd_5.js";import"./FSSpan-Bp9Bjgpc.js";import"./FSRow-BXvpFw5b.js";import"./useRules-A47m6nC8.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./VLabel-rvESlPiW.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./intersectionObserver-DE_1t0jw.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cb9y5HRs.js";import"./FSIcon-DgFNltrl.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSCard-C4Y7iaLs.js";import"./VProgressCircular-C78jtxRu.js";import"./VWindowItem-CgDLno-U.js";import"./lazy-B4swKXLK.js";import"./VBtn-DLe-xWoa.js";import"./border-BfjkqN4K.js";import"./elevation-BvyDh-WW.js";import"./variant-CHfqLUYb.js";import"./position-sG3bcYow.js";import"./router-CtsEK4aj.js";import"./index-Dphu82nd.js";import"./scopeId-DehnU50u.js";const bo={title:"Shared/Components/Tests",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:(m,{argTypes:e})=>({components:{FSTabs:p,FSTab:l,FSText:S,FSWindow:d,FSCol:c,FSFadeOut:s,FSSlideGroup:a,FSButton:F,FSIconField:n},props:Object.keys(e),setup(){return{...m}},template:`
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
    `})},_o=["Variations"];var t,r,i;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    args: {
      tab1: 0,
      tab2: 0
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTabs, FSTab, FSText, FSWindow, FSCol, FSFadeOut, FSSlideGroup, FSButton, FSIconField },
    props: Object.keys(argTypes),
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
}`,...(i=(r=o.parameters)==null?void 0:r.docs)==null?void 0:i.source}}};export{o as Variations,_o as __namedExportsOrder,bo as default};
