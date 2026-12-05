import e from"./FSIconField-CRWqEgSG.js";import{_ as n}from"./FSSlideGroup-CSUay-zV.js";import{_ as a}from"./FSFadeOut-BXXfyasS.js";import{_ as F}from"./FSButton-DaV9d4P0.js";import{_ as s}from"./FSWindow-AW0aT4YU.js";import{_ as d}from"./FSText-t5kZgSLR.js";import{_ as S,a as m}from"./FSTab-Dt0O3fVt.js";import{F as l}from"./FSCol-Fo5HCwXK.js";import"./iframe-oAv8dEFM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DpFwrKpP.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./useSlots-ouNS1fsA.js";import"./useColors-eGSZYKOI.js";import"./css-igWhbTIH.js";import"./useBreakpoints-6lQKgfvh.js";import"./VSlideGroup-Du0sy0sA.js";import"./index-CAsRS_M4.js";import"./group-BRDJEbRy.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./VSlideGroupItem-C95Nq05n.js";import"./VInput-CsYHE2C6.js";import"./transition-COAzpLhB.js";import"./density-DpSC4mCc.js";import"./FSTextField-Dl6qw9d_.js";import"./FSBaseField-BPmuipAs.js";import"./FSSpan-CYzsXPBG.js";import"./FSRow-CRUcO92-.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./VLabel-DExzdbov.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./intersectionObserver-BX5KGs6d.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-De9HNF_A.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BOvjl7Xe.js";import"./FSIcon-BK3rZzTK.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./FSRouterLink-CI9owGAj.js";import"./FSCard-T9mqilgC.js";import"./VProgressCircular-DNtaXojr.js";import"./VWindowItem-BUoSkN5p.js";import"./lazy-VM6Nyvd9.js";import"./VBtn-BueX1EAf.js";import"./border-Cyp14hOr.js";import"./elevation-BULy9RU2.js";import"./variant-84WWR8Mc.js";import"./position-Du7vFPXD.js";import"./router-BGxYELLb.js";import"./index-DsnIUS7s.js";import"./scopeId-D9vUVxif.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
