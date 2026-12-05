import{a as c,b as S}from"./properties-Bh9z9y1n.js";import{F}from"./FSDataTable-D1Zs0Gjq.js";import r from"./FSBaseGroupingsList-BFfyyDjD.js";import"./iframe-oAv8dEFM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-B8gu8hjI.js";import"./useBreakpoints-6lQKgfvh.js";import"./useColors-eGSZYKOI.js";import"./css-igWhbTIH.js";import"./color-LjPVRfow.js";import"./elevation-BULy9RU2.js";import"./FSCol-Fo5HCwXK.js";import"./FSRow-CRUcO92-.js";import"./FSDataTableUI-CWwKIU5U.js";import"./FSText-t5kZgSLR.js";import"./useSlots-ouNS1fsA.js";import"./FSTile-DN9MnEsN.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./VProgressCircular-DNtaXojr.js";import"./intersectionObserver-BX5KGs6d.js";import"./size-U9D4Kv4N.js";import"./FSCheckbox-BsnONK3X.js";import"./FSIcon-BK3rZzTK.js";import"./VIcon-BJBJIl9v.js";import"./FSSpan-CYzsXPBG.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./density-DpSC4mCc.js";import"./index-DsnIUS7s.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./index-CAsRS_M4.js";import"./transition-COAzpLhB.js";import"./FSSearchField-DTVTWQN5.js";import"./FSTextField-Dl6qw9d_.js";import"./FSBaseField-BPmuipAs.js";import"./FSButton-DaV9d4P0.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-De9HNF_A.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BOvjl7Xe.js";import"./props-CkbQL5BV.js";import"./FSSelectField-CF0TUW8t.js";import"./FSDialogMenu-CP2Uy8pp.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./dialog-transition-pIioGp8Z.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./VSlideGroup-Du0sy0sA.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSToggleSet-DpFwrKpP.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./FSFadeOut-BXXfyasS.js";import"./FSRadio-DdKMLyh7.js";import"./VSelect-CL9jcazU.js";import"./VList-B5Y98ti5.js";import"./border-Cyp14hOr.js";import"./variant-84WWR8Mc.js";import"./VImg-C-KWeV-r.js";import"./VMenu-Zz7coeTt.js";import"./FSDivider-CeT9rKyS.js";import"./FSChip-C4Y_C0Zl.js";import"./FSMenu-DrhLr4TB.js";import"./FSOptionGroup-H8lHvGke.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-BueX1EAf.js";import"./position-Du7vFPXD.js";import"./filter-Bg__fOxl.js";import"./composableFactory-Db6-qJ2Z.js";import"./base-NAFu9BGf.js";import"./FSGroupingTileUI-BkOpDBNT.js";import"./FSEntityCountBadge-DgdLQUKq.js";import"./FSColor-DxUHeHzJ.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BHcq4dGD.js";import"./FSIconCard-DJHtJCK0.js";import"./FSImage-CuH29N-T.js";import"./FSImageUI-0YnwpsQx.js";import"./useImages-JIkmuVwF.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CjrUKUQo.js";import"./useGroupings-D8aZJE5N.js";const it={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{}}},e={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0}},p={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0,singleSelect:!0}},mt=["Default","Selectable","SingleSelect"];var i,m,s;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {}
  },
}`,...(s=(m=o.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};var n,a,l;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {},
    selectable: true,
  },
}`,...(l=(a=e.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};var u,g,d;p.parameters={...p.parameters,docs:{...(u=p.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {},
    selectable: true,
    singleSelect: true,
  },
}`,...(d=(g=p.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{o as Default,e as Selectable,p as SingleSelect,mt as __namedExportsOrder,it as default};
