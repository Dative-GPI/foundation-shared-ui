import{a as S,b as y}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSGroupingTileUI-CszWVSN0.js";import{F}from"./FSTile-CRjjG7r7.js";import{aa as T,Q as G,af as C,ag as l,m as v,al as I,am as s}from"./iframe-BLABslcA.js";import{F as V}from"./FSLoadTile-O6DhEp0s.js";import{a as $}from"./useGroupings-BF5ufXij.js";import"./FSEntityCountBadge-wYhn4sOW.js";import"./FSColor-BRt2A7cj.js";import"./FSCard-CHBr1EHn.js";import"./FSRow-BXWANU1p.js";import"./css-BShYoEb2.js";import"./useBreakpoints-DEKJD3yG.js";import"./FSRouterLink-BNi9GFNO.js";import"./useColors-B_RR8NxV.js";import"./VProgressCircular-CxhHH9LR.js";import"./color-B0QKD4bL.js";import"./intersectionObserver-BeJaePnW.js";import"./size-NJfOwu-k.js";import"./FSSpan-C-67PSUF.js";import"./useSlots-o1z9LVjW.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DP5jFSUG.js";import"./FSIconCard-CCuN8vtZ.js";import"./FSIcon-DohsfEt7.js";import"./VIcon-GTk-gYnb.js";import"./FSImage-gGBGy6Oy.js";import"./FSImageUI-C4OUSJN6.js";import"./FSLoader-BTkQBooF.js";import"./elevation-B8Ao1zoo.js";import"./VImg-Gu8ZvylG.js";import"./rounded-COCIalTU.js";import"./transition-CNQ9Vglj.js";import"./index-CBT8kLnQ.js";import"./useImages-DNnGH9DP.js";import"./composableFactory-CwtsEmWU.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BebDCnCr.js";import"./FSCol-DiPaTAkA.js";import"./FSCheckbox-Cq08HnBr.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-H3vzT63d.js";import"./VSelectionControl-CvhkjUWg.js";import"./density-C8-U44e3.js";import"./index-ImEa95Qn.js";import"./VLabel-LUv6YQrx.js";import"./VInput-L9ZyA0n9.js";import"./index-bkX_RLxa.js";import"./preload-helper-Dp1pzeXC.js";import"./base-CPR7AnGy.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:p,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:m}}});function B(e,o,i,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(p,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([p,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
