import{a as S,b as y}from"./properties-BMq2UD_t.js";import{F as i}from"./FSGroupingTileUI-BTNPxmhC.js";import{F}from"./FSTile-9411d6_D.js";import{ac as T,R as G,ah as C,ai as l,m as v,an as I,ao as s}from"./iframe-DYrOfB0-.js";import{F as V}from"./FSLoadTile-BXzMkurX.js";import{a as $}from"./useGroupings-VHw5gZeb.js";import"./FSEntityCountBadge-ogMFl0Qv.js";import"./FSColor-BYaNVtcT.js";import"./FSCard-2vAhYZlM.js";import"./FSRow-CngEgrH8.js";import"./css-DgSz3KQb.js";import"./useBreakpoints-By5wChpW.js";import"./FSRouterLink-UhHVjO7M.js";import"./useColors-Da6DB1f5.js";import"./VProgressCircular-B-ztZj6o.js";import"./color-CDLOe4ns.js";import"./intersectionObserver-DA1T39dV.js";import"./size-CwVR4NAN.js";import"./FSSpan-De6pWvYa.js";import"./useSlots-rzjKwVv1.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DEcnKt-I.js";import"./FSIconCard-BXTmxD7Y.js";import"./FSIcon-DBU9YXSn.js";import"./VIcon-By5JXaO3.js";import"./FSImage-CBM9rNlb.js";import"./FSImageUI-C492ylpT.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./VImg-DWjBSeFs.js";import"./rounded-CH54MlZ8.js";import"./transition-BBC3DTGV.js";import"./index-BAgk6rcu.js";import"./useImages-BLeIQ7EE.js";import"./composableFactory-lBWZPFt2.js";import"./base-CmdGny12.js";import"./useAppAuthToken-swEnbZfa.js";import"./FSCol-DmvFj65y.js";import"./FSCheckbox-DepDDl28.js";import"./useRules-CeVomHsU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./density-B5-Jnt1p.js";import"./index-Qb3EliSM.js";import"./VLabel-Dz5LA2CW.js";import"./VInput-B-4dh-n6.js";import"./index-BZmU3gUN.js";import"./preload-helper-Dp1pzeXC.js";import"./base-YnABMk0q.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:i,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:p,entity:m}}});function B(e,o,p,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(i,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([i,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"1"}},n={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"2",selectable:!0}},Be=["Default","Selectable"];var u,d,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
    groupingId: '1',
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
    groupingId: '2',
    selectable: true,
  },
}`,...(b=(f=n.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{t as Default,n as Selectable,Be as __namedExportsOrder,ke as default};
