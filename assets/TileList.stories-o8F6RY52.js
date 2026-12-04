import{a as l,b as a}from"./properties-Qw-O9fbT.js";import{F as o}from"./FSTileList-BjXbBYra.js";import{F as d}from"./FSSimpleTileUI-9WwFcRqc.js";import{r as c}from"./iframe-Bns9NQvz.js";import{C as e}from"./useColors-DMslDC7c.js";import"./FSCol-BisTvxip.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSLoader-BpePMl0Q.js";import"./color-CsOgBmzK.js";import"./elevation--aePn05g.js";import"./FSFadeOut-C3ICZZWc.js";import"./FSSlideGroup-56Hk-Ipe.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./FSButton-Cxf3xCJ4.js";import"./FSRouterLink--Gzry7sP.js";import"./FSText-BTB6CV5U.js";import"./useSlots-CBaAnHrY.js";import"./FSSpan-BnfpebKd.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./size-BQfbS-ay.js";import"./FSCard-56BXbROH.js";import"./FSRow-BXtkxrak.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./VSlideGroup-DbLMVU2T.js";import"./index-7Dv9tkVR.js";import"./group-BB8kWo1e.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./FSSearchField-DkJO4_rF.js";import"./FSTextField-CyO0HPs8.js";import"./FSBaseField-CR5JCyEZ.js";import"./useRules-DOLDUG5s.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./transition-C8IOkPaZ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./density-Ck3Cgj2J.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./anchor-DRO528L2.js";import"./rounded-DRXG9ws9.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D-xfs-_K.js";import"./lists-Dmp0D7yf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSIconCard-CnrwsoiQ.js";import"./FSImage-Cvg8h9oc.js";import"./FSImageUI-DZJaqPZU.js";import"./VImg-d5paW-Z_.js";import"./useImages-O8Ss24Q6.js";import"./composableFactory-rf5m9pV5.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CGnxABCm.js";import"./FSTile-C96jrJek.js";import"./FSCheckbox-DD0P6lia.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./index-CkJBgXCJ.js";import"./preload-helper-Dp1pzeXC.js";const yt={title:"Shared/Components/Lists/TileList",component:o,tags:["autodocs"],argTypes:{...a([d],o),...l(o)}},t={render:n=>({components:{FSTileList:o},setup(){const s=c([]);return{args:n,selectedIds:s,getTileProps:r=>({leftColor:r.id==="1"?e.Error:null,bottomColor:r.id==="3"?e.Primary:null})}},template:`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      `}),args:{items:[{id:"1",imageId:"1",label:"Test 1"},{id:"2",imageId:"2",label:"Test 2"},{id:"3",icon:"mdi-account",label:"Test 3",code:"Code 3"},{id:"4",label:"Test 4"}],searchable:!0,selectable:!0}},vt=["Default"];var i,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as Default,vt as __namedExportsOrder,yt as default};
