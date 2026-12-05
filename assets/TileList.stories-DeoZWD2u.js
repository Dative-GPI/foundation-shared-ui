import{a as l,b as a}from"./properties-Qw-O9fbT.js";import{F as o}from"./FSTileList-B7-WdITJ.js";import{F as d}from"./FSSimpleTileUI-CbEZOJ8a.js";import{r as c}from"./iframe-BZxavCRf.js";import{C as e}from"./useColors-BLLxtA7t.js";import"./FSCol-CUsSAbns.js";import"./css-E5CjE1ac.js";import"./useBreakpoints-Tne4Lq1B.js";import"./FSLoader-CMqd1ENa.js";import"./color-C9_cIWFp.js";import"./elevation-M7cRaBQE.js";import"./FSFadeOut-CbXTwfjp.js";import"./FSSlideGroup-o7j4Tdow.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./FSButton-DNCgQfvQ.js";import"./FSRouterLink-CI7iuyml.js";import"./FSText-BAeVnxsh.js";import"./useSlots-DsjYBm-Z.js";import"./FSSpan-BCBhT3KO.js";import"./FSIcon-BcAJg67h.js";import"./VIcon-BI2tm2Vi.js";import"./size-NRX1d6RP.js";import"./FSCard--bR-FrhF.js";import"./FSRow-CY84yEQi.js";import"./VProgressCircular-DTs9W1xD.js";import"./intersectionObserver-CbNC3_ba.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-YBkeJ-PR.js";import"./index-CiE2Z3PH.js";import"./group-CKOpnvAN.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./FSSearchField-7Uyby4vH.js";import"./FSTextField-B51kAfcL.js";import"./FSBaseField-B5nHxDqw.js";import"./useRules-CFsXxy-b.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./transition-xNGgt7aB.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./density-D5kwS2sX.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./anchor-DdgIBpXv.js";import"./rounded-DOIC99Ya.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BBa1aQ21.js";import"./lists-Dmp0D7yf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSIconCard-Dfoj1Lmn.js";import"./FSImage-TjU0hctg.js";import"./FSImageUI-C3jRlVh-.js";import"./VImg-CaiQLn-k.js";import"./useImages-l9TsweMD.js";import"./composableFactory-Ck5ARvwu.js";import"./base-CmdGny12.js";import"./useAppAuthToken-uhkXMxPA.js";import"./FSTile-Bmfkm0uS.js";import"./FSCheckbox-D2V0bl9_.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./index-BcEGx48X.js";import"./preload-helper-Dp1pzeXC.js";const vt={title:"Shared/Components/Lists/TileList",component:o,tags:["autodocs"],argTypes:{...a([d],o),...l(o)}},t={render:n=>({components:{FSTileList:o},setup(){const s=c([]);return{args:n,selectedIds:s,getTileProps:r=>({leftColor:r.id==="1"?e.Error:null,bottomColor:r.id==="3"?e.Primary:null})}},template:`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      `}),args:{items:[{id:"1",imageId:"1",label:"Test 1"},{id:"2",imageId:"2",label:"Test 2"},{id:"3",icon:"mdi-account",label:"Test 3",code:"Code 3"},{id:"4",label:"Test 4"}],searchable:!0,selectable:!0}},ht=["Default"];var i,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as Default,ht as __namedExportsOrder,vt as default};
