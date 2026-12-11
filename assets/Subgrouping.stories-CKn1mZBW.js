import{a as V,b as y}from"./properties-BMq2UD_t.js";import{F as a}from"./FSSubgroupingTileUI-CXzOKVHB.js";import{F}from"./FSTile-9411d6_D.js";import{ac as T,R as v,ah as C,ai as s,m as I,an as $,ao as m}from"./iframe-DYrOfB0-.js";import{F as f}from"./FSLoadTile-BXzMkurX.js";import{a as k}from"./useSubgroupings-BWbpxo5W.js";import"./FSEntityCountBadge-ogMFl0Qv.js";import"./FSColor-BYaNVtcT.js";import"./FSCard-2vAhYZlM.js";import"./FSRow-CngEgrH8.js";import"./css-DgSz3KQb.js";import"./useBreakpoints-By5wChpW.js";import"./FSRouterLink-UhHVjO7M.js";import"./useColors-Da6DB1f5.js";import"./VProgressCircular-B-ztZj6o.js";import"./color-CDLOe4ns.js";import"./intersectionObserver-DA1T39dV.js";import"./size-CwVR4NAN.js";import"./FSSpan-De6pWvYa.js";import"./useSlots-rzjKwVv1.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DEcnKt-I.js";import"./FSIconCard-BXTmxD7Y.js";import"./FSIcon-DBU9YXSn.js";import"./VIcon-By5JXaO3.js";import"./FSImage-CBM9rNlb.js";import"./FSImageUI-C492ylpT.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./VImg-DWjBSeFs.js";import"./rounded-CH54MlZ8.js";import"./transition-BBC3DTGV.js";import"./index-BAgk6rcu.js";import"./useImages-BLeIQ7EE.js";import"./composableFactory-lBWZPFt2.js";import"./base-CmdGny12.js";import"./useAppAuthToken-swEnbZfa.js";import"./FSCol-DmvFj65y.js";import"./FSCheckbox-DepDDl28.js";import"./useRules-CeVomHsU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./density-B5-Jnt1p.js";import"./index-Qb3EliSM.js";import"./VLabel-Dz5LA2CW.js";import"./VInput-B-4dh-n6.js";import"./index-BZmU3gUN.js";import"./preload-helper-Dp1pzeXC.js";import"./subgroupingInfos-CBtJpNmo.js";import"./base-YnABMk0q.js";const B=T({name:"FSSubgroupingTile",components:{FSSubgroupingTileUI:a,FSLoadTile:f},props:{subgroupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:l}=k();return v(()=>e.subgroupingId,()=>{o(e.subgroupingId)},{immediate:!0}),{props:e,getting:p,entity:l}}});function L(e,o,p,l,O,q){return e.getting?(m(),s(f,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(m(),s(a,I({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,groupingLabel:e.entity.groupingLabel,groupingIcon:e.entity.groupingIcon,groupingColor:e.entity.groupingColor,deviceOrganisationsCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount","selectable","modelValue"])):$("",!0)}const r=C(B,[["render",L]]),Le={title:"Core/Components/Tiles/Subgrouping",component:r,tags:["autodocs"],argTypes:{...y([a,F],r),...V(r)}},t={render:e=>({components:{FSSubgroupingTile:r},setup(){return{args:e}},template:`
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
