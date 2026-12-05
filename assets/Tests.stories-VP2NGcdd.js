import e from"./FSIconField-DIhH5w5a.js";import{_ as n}from"./FSSlideGroup-D8iXgnty.js";import{_ as a}from"./FSFadeOut-B6zgWQx0.js";import{_ as F}from"./FSButton-BqXFFlkY.js";import{_ as s}from"./FSWindow-dIGnZFGn.js";import{_ as d}from"./FSText-DuJMK2v2.js";import{_ as S,a as m}from"./FSTab-DEhd4V0C.js";import{F as l}from"./FSCol-ZQsvlvlu.js";import"./iframe-D66aMssq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DskR3zHf.js";import"./FSWrapGroup-OvIYOfsF.js";import"./useSlots-DYTPHP8z.js";import"./useColors-CBh8UXXb.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./VSlideGroup-ndNF53wm.js";import"./index-BWRjBuYh.js";import"./group-D2vfIZci.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./VSlideGroupItem-BRPaS6gS.js";import"./VInput-D9j8lXs_.js";import"./transition-lGG7H3s-.js";import"./density-Dpw5K7Y6.js";import"./FSTextField-DKepci-n.js";import"./FSBaseField-Db74vm8i.js";import"./FSSpan-5ne5ewzW.js";import"./FSRow-lMkV5MGu.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./VLabel-9o3cZGzS.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./intersectionObserver-DmWHhma8.js";import"./anchor-3Q5UAXgw.js";import"./rounded-C1bO1qni.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3D3jRU_.js";import"./FSIcon-BOKikhNu.js";import"./FSButtonNextIcon-T5oJhxWT.js";import"./FSRouterLink-CHcsiFxb.js";import"./FSCard-BSSNnuQR.js";import"./VProgressCircular-BtIpFCUL.js";import"./VWindowItem-DOPu4iV1.js";import"./lazy-2IhTRjKR.js";import"./VBtn-3Q0NeQa0.js";import"./border-Ua3jKm5W.js";import"./elevation-CVupcpGk.js";import"./variant-DzbJDwLD.js";import"./position-B_1rv8N7.js";import"./router-DJaftVBW.js";import"./index-gRDotd2t.js";import"./scopeId-a60ZMqCU.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
