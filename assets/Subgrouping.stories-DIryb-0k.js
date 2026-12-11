import{a as V,b as y}from"./properties-BMq2UD_t.js";import{F as a}from"./FSSubgroupingTileUI-0Li1Nc-Y.js";import{F}from"./FSTile-DRzkZcdO.js";import{ac as T,R as v,ah as C,ai as s,m as I,an as $,ao as m}from"./iframe-CZvzSczF.js";import{F as f}from"./FSLoadTile-DcJ6anVc.js";import{a as k}from"./useSubgroupings-CZZVnMvN.js";import"./FSEntityCountBadge-BsK_TGEk.js";import"./FSColor-BxpviI_l.js";import"./FSCard-DnwUEORs.js";import"./FSRow-BiHuUjTd.js";import"./css-Cv83MFiy.js";import"./useBreakpoints-BcnbFaOV.js";import"./FSRouterLink-BnqjnATq.js";import"./useColors-DzcpmsPr.js";import"./VProgressCircular-D893EAKF.js";import"./color-GuHiTvfA.js";import"./intersectionObserver-DO2P_26e.js";import"./size-C6G_bHus.js";import"./FSSpan-DFQUkiZb.js";import"./useSlots-BZcqdxTB.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Cl8_08Q7.js";import"./FSIconCard-DWuC5eFf.js";import"./FSIcon-ohhqx6-S.js";import"./VIcon-5EbARBDh.js";import"./FSImage-BQ3dRTwa.js";import"./FSImageUI-CiJJfBQH.js";import"./FSLoader-D0ChSUP8.js";import"./elevation-BYBJa_Vl.js";import"./VImg-COb_6i_p.js";import"./rounded-DFOzOPj2.js";import"./transition-DUqF5qpf.js";import"./index-Bfo5ZDnN.js";import"./useImages-C5lMg_Hh.js";import"./composableFactory-OjQdHFCp.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DFbyp-Af.js";import"./FSCol-CLCV9I-L.js";import"./FSCheckbox-5t9XETxu.js";import"./useRules-BpTpQiaU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./density-EQCME-3w.js";import"./index-BCbvzlH2.js";import"./VLabel-C5WE9YmI.js";import"./VInput-BmH2EQHT.js";import"./index-mr02Il3N.js";import"./preload-helper-Dp1pzeXC.js";import"./subgroupingInfos-CBtJpNmo.js";import"./base-6GWDfMcs.js";const B=T({name:"FSSubgroupingTile",components:{FSSubgroupingTileUI:a,FSLoadTile:f},props:{subgroupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:l}=k();return v(()=>e.subgroupingId,()=>{o(e.subgroupingId)},{immediate:!0}),{props:e,getting:p,entity:l}}});function L(e,o,p,l,O,q){return e.getting?(m(),s(f,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(m(),s(a,I({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,groupingLabel:e.entity.groupingLabel,groupingIcon:e.entity.groupingIcon,groupingColor:e.entity.groupingColor,deviceOrganisationsCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount","selectable","modelValue"])):$("",!0)}const r=C(B,[["render",L]]),Le={title:"Core/Components/Tiles/Subgrouping",component:r,tags:["autodocs"],argTypes:{...y([a,F],r),...V(r)}},t={render:e=>({components:{FSSubgroupingTile:r},setup(){return{args:e}},template:`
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
