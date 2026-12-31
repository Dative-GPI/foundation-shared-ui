import{a as l,b as a}from"./properties-BMq2UD_t.js";import{F as o}from"./FSTileList-DDT74w6J.js";import{F as d}from"./FSSimpleTileUI-C69xKIId.js";import{r as c}from"./iframe-Bg2LHfbk.js";import{C as e}from"./useColors-D9zcCcLj.js";import"./FSCol-B-fQlsqm.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./FSLoader-BsUUol5X.js";import"./color-DBZ401Qc.js";import"./elevation-xB319f6L.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./FSButton-IOjgFtgv.js";import"./FSRouterLink-K3jD-Apa.js";import"./FSText-BrIEZV9y.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSSpan-CHn65PXH.js";import"./FSIcon-DgVXcX6T.js";import"./VIcon-Cyg6lLFJ.js";import"./size-BcjBLUuf.js";import"./FSCard-BnBuM8J3.js";import"./FSRow-BXcZH9Yg.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BVFpSSpR.js";import"./index-BL6Fe43C.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSSearchField-CizmVuxP.js";import"./FSTextField-BzW_7zut.js";import"./FSBaseField-Dmhu1o2Y.js";import"./useRules-CuMqfMco.js";import"./VInput-Aamkoi3v.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CeMmhNdC.js";import"./props-CkbQL5BV.js";import"./lists-Dmp0D7yf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSIconCard-D5YwFRKK.js";import"./FSImage-9zukxFkU.js";import"./FSImageUI-PZV8llbU.js";import"./VImg-B8O2Rfkt.js";import"./useImages-BocUr17x.js";import"./composableFactory-CO8lbYrC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BMTakxF3.js";import"./FSTile-ho6pHa8E.js";import"./FSCheckbox-CuBZTVlv.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./index-CDQf8tef.js";import"./preload-helper-Dp1pzeXC.js";const xt={title:"Shared/Components/Lists/TileList",component:o,tags:["autodocs"],argTypes:{...a([d],o),...l(o)}},t={render:n=>({components:{FSTileList:o},setup(){const s=c([]);return{args:n,selectedIds:s,getTileProps:r=>({leftColor:r.id==="1"?e.Error:null,bottomColor:r.id==="3"?e.Primary:null})}},template:`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      `}),args:{items:[{id:"1",imageId:"1",label:"Test 1"},{id:"2",imageId:"2",label:"Test 2"},{id:"3",icon:"mdi-account",label:"Test 3",code:"Code 3"},{id:"4",label:"Test 4"}],searchable:!0,selectable:!0}},Dt=["Default"];var i,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTileList },
    setup() {
      const selectedIds = ref<string[]>([]);

      const getTileProps = (item: any) => ({
        leftColor: item.id === "1" ? ColorEnum.Error : null,
        bottomColor: item.id === "3" ? ColorEnum.Primary : null,
      });
      return { args, selectedIds, getTileProps };
    },
    template: \`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      \`,
  }),
  args: {
    items: [
      {
        id: "1",
        imageId: "1",
        label: "Test 1"
      },
      {
        id: "2",
        imageId: "2",
        label: "Test 2"
      },
      {
        id: "3",
        icon: "mdi-account",
        label: "Test 3",
        code: "Code 3"
      },
      {
        id: "4",
        label: "Test 4"
      },
    ],
    searchable: true,
    selectable: true,
  },
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as Default,Dt as __namedExportsOrder,xt as default};
