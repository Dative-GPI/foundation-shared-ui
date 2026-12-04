import e from"./FSIconField-BN6k2kX0.js";import{_ as n}from"./FSSlideGroup-CbOkHVP7.js";import{_ as a}from"./FSFadeOut-BFFTSpvg.js";import{F}from"./FSButton-AWxWEMZe.js";import{_ as s}from"./FSWindow-4Wo1idOf.js";import{F as d}from"./FSText-nAnQandJ.js";import{_ as S,a as m}from"./FSTab-B7Gvbbfv.js";import{F as l}from"./FSCol-BOD_w1bJ.js";import"./iframe-Mi2eNX2m.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./useSlots-SJVUhN_d.js";import"./useColors-ID7wYEyi.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./VSlideGroup-Ojf8MK3G.js";import"./index-DzpMdIL-.js";import"./group-1Segt5IE.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./VSlideGroupItem-De83fOls.js";import"./VInput-FfklJrH8.js";import"./transition-Bz-WQG0V.js";import"./density-DwCNQOys.js";import"./FSTextField-D4hvv6fX.js";import"./FSBaseField-hVnOEn1q.js";import"./FSSpan-BB0fkNzc.js";import"./FSRow-DwHOXwQy.js";import"./useRules-C18I3UL8.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./VLabel-USvNaPl3.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./intersectionObserver-CjPH3Pov.js";import"./anchor-q-uUiDsq.js";import"./rounded-SLYbuqW-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D61k8P8W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-KutvwFBR.js";import"./FSIcon-y6WkFsx5.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSCard-Bi3yHnRH.js";import"./VProgressCircular-BxvNHW1P.js";import"./VWindowItem-CPSK6sVw.js";import"./lazy-CkC6JbMR.js";import"./VBtn-Y9b4XKRs.js";import"./border-DYxzXx1r.js";import"./elevation-DkMsEqSF.js";import"./variant-C74Ubfkk.js";import"./position-DXF1JlLo.js";import"./router-BfjfGIyX.js";import"./index-Ds3Rk0Uz.js";import"./scopeId-BBUTI6pF.js";const To={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
