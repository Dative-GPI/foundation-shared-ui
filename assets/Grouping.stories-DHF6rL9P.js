import{a as S,b as y}from"./properties-BMq2UD_t.js";import{F as p}from"./FSGroupingTileUI-CkPEWoBj.js";import{F}from"./FSTile-ho6pHa8E.js";import{ah as T,K as G,am as C,an as l,m as v,as as I,at as s}from"./iframe-Bg2LHfbk.js";import{F as V}from"./FSLoadTile-DbwpfdHi.js";import{a as $}from"./useGroupings-BSfe1svV.js";import"./FSEntityCountBadge-8HOsRcIl.js";import"./FSColor-BqaC5ANw.js";import"./FSCard-BnBuM8J3.js";import"./FSRow-BXcZH9Yg.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./FSRouterLink-K3jD-Apa.js";import"./useColors-D9zcCcLj.js";import"./VProgressCircular-CX-ksFPS.js";import"./color-DBZ401Qc.js";import"./intersectionObserver-CfzksODW.js";import"./size-BcjBLUuf.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-C69xKIId.js";import"./FSIconCard-D5YwFRKK.js";import"./FSIcon-DgVXcX6T.js";import"./VIcon-Cyg6lLFJ.js";import"./FSImage-9zukxFkU.js";import"./FSImageUI-PZV8llbU.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./VImg-B8O2Rfkt.js";import"./rounded-uxzZ7CDI.js";import"./transition-C5t6RN5C.js";import"./index-CeMmhNdC.js";import"./useImages-BocUr17x.js";import"./composableFactory-CO8lbYrC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BMTakxF3.js";import"./FSCol-B-fQlsqm.js";import"./FSCheckbox-CuBZTVlv.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./density-DbeSM5FU.js";import"./index-CDQf8tef.js";import"./VLabel-Bf3QwykE.js";import"./VInput-Aamkoi3v.js";import"./index-BL6Fe43C.js";import"./preload-helper-Dp1pzeXC.js";import"./base-C5IwzoqL.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:p,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:m}}});function B(e,o,i,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(p,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),Be={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([p,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"1"}},n={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"2",selectable:!0}},qe=["Default","Selectable"];var u,d,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSGroupingTile },
    setup() {
      return { args };
    },
    template: \`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    groupingId: "1",
  },
}`,...(g=(d=t.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var c,f,b;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSGroupingTile },
    setup() {
      return { args };
    },
    template: \`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    groupingId: "2",
    selectable: true,
  },
}`,...(b=(f=n.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{t as Default,n as Selectable,qe as __namedExportsOrder,Be as default};
