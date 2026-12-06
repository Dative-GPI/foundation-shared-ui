import{a as V,b as y}from"./properties-Bh9z9y1n.js";import{F as a}from"./FSSubgroupingTileUI-DUsBNo3-.js";import{F}from"./FSTile-Cvx5bCMg.js";import{ag as T,R as v,ah as C,ai as s,m as I,an as $,ao as m}from"./iframe-DoguCnDT.js";import{F as f}from"./FSLoadTile-Bd9GEdzC.js";import{a as k}from"./useSubgroupings-CI6X0QQc.js";import"./FSEntityCountBadge-bnysOX0O.js";import"./FSColor-DBFqyHSX.js";import"./FSCard-rCJyisEe.js";import"./FSRow-Co8OG1sE.js";import"./css-BaKaIkvX.js";import"./useBreakpoints-COo5Tgpo.js";import"./FSRouterLink-T9G6uijv.js";import"./useColors-Nn-Ebeul.js";import"./VProgressCircular-DCqkCBcB.js";import"./color-lOOmyu8T.js";import"./intersectionObserver-Cakl-7bM.js";import"./size-DSbP_aIf.js";import"./FSSpan-BeejNnHE.js";import"./useSlots-ByY0l9lo.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BEaVSvgO.js";import"./FSIconCard--Od1gIGb.js";import"./FSIcon-nyFs8vn8.js";import"./VIcon-CPT8_Anq.js";import"./FSImage-B01iZr0-.js";import"./FSImageUI-nJRVuI66.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./VImg-CPW-KmJl.js";import"./rounded-C3YCgItP.js";import"./transition-C0LXpayv.js";import"./index-Bhxp-mXz.js";import"./useImages-1MzoP-n7.js";import"./composableFactory-BIDma-qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D1ECYwRG.js";import"./FSCol-DuOouvE0.js";import"./FSCheckbox-CWcqkxt7.js";import"./useRules-Cke-WDiv.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./density-N5OpSi91.js";import"./index-D-C7L1PN.js";import"./VLabel-C71MA_Rx.js";import"./VInput-BGMwlsgs.js";import"./index-cQ2iVleI.js";import"./preload-helper-Dp1pzeXC.js";import"./subgroupingInfos-CBtJpNmo.js";import"./base-DDnHGEjP.js";const B=T({name:"FSSubgroupingTile",components:{FSSubgroupingTileUI:a,FSLoadTile:f},props:{subgroupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:l}=k();return v(()=>e.subgroupingId,()=>{o(e.subgroupingId)},{immediate:!0}),{props:e,getting:p,entity:l}}});function L(e,o,p,l,O,q){return e.getting?(m(),s(f,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(m(),s(a,I({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,groupingLabel:e.entity.groupingLabel,groupingIcon:e.entity.groupingIcon,groupingColor:e.entity.groupingColor,deviceOrganisationsCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount","selectable","modelValue"])):$("",!0)}const r=C(B,[["render",L]]),Le={title:"Core/Components/Tiles/Subgrouping",component:r,tags:["autodocs"],argTypes:{...y([a,F],r),...V(r)}},t={render:e=>({components:{FSSubgroupingTile:r},setup(){return{args:e}},template:`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,subgroupingId:"1"}},n={render:e=>({components:{FSSubgroupingTile:r},setup(){return{args:e}},template:`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,subgroupingId:"2",selectable:!0}},Oe=["Default","Selectable"];var u,g,d;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
    subgroupingId: '1',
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
    subgroupingId: '2',
    selectable: true,
  },
}`,...(S=(c=n.parameters)==null?void 0:c.docs)==null?void 0:S.source}}};export{t as Default,n as Selectable,Oe as __namedExportsOrder,Le as default};
