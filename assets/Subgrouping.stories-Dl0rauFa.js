import{a as V,b as y}from"./properties-BMq2UD_t.js";import{F as a}from"./FSSubgroupingTileUI-BALhJge0.js";import{F}from"./FSTile-dp1rWbbs.js";import{ah as T,K as v,am as C,an as s,m as I,as as $,at as l}from"./iframe-DMYeYGUI.js";import{F as f}from"./FSLoadTile-BraZfDqf.js";import{a as k}from"./useSubgroupings-BVJ5RnOo.js";import"./FSEntityCountBadge-xS33gup1.js";import"./FSColor-_d9W3ZxJ.js";import"./FSCard-BT4pBvj7.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSRouterLink-BAtKjC-j.js";import"./useColors-DPZe6YlA.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Bo_ustQx.js";import"./FSIconCard-DdpP5Ymu.js";import"./FSIcon-BOJAtHr8.js";import"./VIcon-BdErpwYE.js";import"./FSImage-BCu6y7t7.js";import"./FSImageUI-D3VA2eFa.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./VImg-DJXOUpAT.js";import"./rounded-BH-_3Qwa.js";import"./transition-DgG61vSp.js";import"./index-ChzSqQ1s.js";import"./useImages-B2OhKy2p.js";import"./composableFactory-B00h1xWb.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7DyZnWb.js";import"./FSCol-BAoOJJGY.js";import"./FSCheckbox-YALrUOol.js";import"./useRules-C1gKk26w.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./density-bXHmPrqM.js";import"./index-BSYlTBKE.js";import"./VLabel-A79vZljK.js";import"./VInput-DZksS4DW.js";import"./index-CpWU_abl.js";import"./preload-helper-Dp1pzeXC.js";import"./subgroupingInfos-CBtJpNmo.js";import"./base-BOZbPj4p.js";const B=T({name:"FSSubgroupingTile",components:{FSSubgroupingTileUI:a,FSLoadTile:f},props:{subgroupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:m}=k();return v(()=>e.subgroupingId,()=>{o(e.subgroupingId)},{immediate:!0}),{props:e,getting:p,entity:m}}});function L(e,o,p,m,O,q){return e.getting?(l(),s(f,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),s(a,I({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,groupingLabel:e.entity.groupingLabel,groupingIcon:e.entity.groupingIcon,groupingColor:e.entity.groupingColor,deviceOrganisationsCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount","selectable","modelValue"])):$("",!0)}const r=C(B,[["render",L]]),Oe={title:"Core/Components/Tiles/Subgrouping",component:r,tags:["autodocs"],argTypes:{...y([a,F],r),...V(r)}},t={render:e=>({components:{FSSubgroupingTile:r},setup(){return{args:e}},template:`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,subgroupingId:"1"}},n={render:e=>({components:{FSSubgroupingTile:r},setup(){return{args:e}},template:`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,subgroupingId:"2",selectable:!0}},qe=["Default","Selectable"];var u,g,d;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSubgroupingTile },
    setup() {
      return { args };
    },
    template: \`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    subgroupingId: "1",
  },
}`,...(d=(g=t.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};var b,c,S;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSubgroupingTile },
    setup() {
      return { args };
    },
    template: \`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    subgroupingId: "2",
    selectable: true,
  },
}`,...(S=(c=n.parameters)==null?void 0:c.docs)==null?void 0:S.source}}};export{t as Default,n as Selectable,qe as __namedExportsOrder,Oe as default};
