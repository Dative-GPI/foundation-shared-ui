import e from"./FSIconField-C3swTYGo.js";import{_ as n}from"./FSSlideGroup-Y7fMeMGX.js";import{_ as a}from"./FSFadeOut-PafrrtYq.js";import{F}from"./FSButton-DWPN6ylZ.js";import{_ as s}from"./FSWindow-C2W7wy25.js";import{F as d}from"./FSText-BQXKAHto.js";import{_ as S,a as m}from"./FSTab-D9xWvf_z.js";import{F as l}from"./FSCol-BbYZQNrG.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./useSlots-BbVg3zx4.js";import"./useColors-DVdtQ7FF.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./VSlideGroup-DAUkZ3eS.js";import"./index-DjGoTPr7.js";import"./group-8JIuoJiM.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./VInput-CqaP9v1g.js";import"./transition-zBH6gLA1.js";import"./density-D6dIbi6y.js";import"./FSTextField-Nd_tPNVP.js";import"./FSBaseField-ChbcRiMv.js";import"./FSSpan-5deBeXaD.js";import"./FSRow-DNEYkt72.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./VLabel-De0wznIc.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./intersectionObserver-BzXSzSP9.js";import"./anchor-CvqH9JUs.js";import"./rounded-ClCisKvx.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C-jEX435.js";import"./FSIcon-CZJwt2jm.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSCard-D6zrEzCn.js";import"./VProgressCircular-BFtFwPSB.js";import"./VWindowItem-swqp9a2T.js";import"./lazy-RonyF57a.js";import"./VBtn-CgxPacH6.js";import"./border-DxkjDhO0.js";import"./elevation-HIVNgnQq.js";import"./variant-CfiBIABN.js";import"./position-BAtZm6P0.js";import"./router-xr1CfVad.js";import"./index-Deb6ziTb.js";import"./scopeId-B2G4rueF.js";const _o={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,fo as __namedExportsOrder,_o as default};
