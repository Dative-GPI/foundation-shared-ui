import{a as S,b as y}from"./properties-Qw-O9fbT.js";import{F as i}from"./FSGroupingTileUI-CcXDGJWu.js";import{F}from"./FSTile-DGlXpRuG.js";import{ac as T,Q as G,ah as C,ai as l,m as v,an as I,ao as s}from"./iframe-ExwPJFd7.js";import{F as V}from"./FSLoadTile-BLbr4Z2P.js";import{a as $}from"./useGroupings-DMwGjZ3y.js";import"./FSEntityCountBadge-duAcDG2q.js";import"./FSColor-GMV4wD8s.js";import"./FSCard-Bl0ku44n.js";import"./FSRow-BDUIMMGj.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./FSRouterLink-BeiiLHHl.js";import"./useColors-Chewymdx.js";import"./VProgressCircular-B7p8wHzs.js";import"./color-BTrFAm3n.js";import"./intersectionObserver-CkC2d8G6.js";import"./size-Cb5ANOj1.js";import"./FSSpan-DbrC5Ip0.js";import"./useSlots-fL82tTrx.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DnV-syhS.js";import"./FSIconCard-CkXReHaF.js";import"./FSIcon-DO5Y-l8O.js";import"./VIcon-CxQ2aFm1.js";import"./FSImage-DmNPMN2d.js";import"./FSImageUI-ByJHvqQX.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./VImg-BIfO0Exd.js";import"./rounded-DnMIT-T1.js";import"./transition-1lzuOnyA.js";import"./index-BbazAI_w.js";import"./useImages-5ri6TyT5.js";import"./composableFactory-AS1QxYzf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DpUmSv3d.js";import"./FSCol-OvhJ4lbn.js";import"./FSCheckbox-49XB8l2y.js";import"./useRules-C2TFlXxS.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./density-U1A_NptW.js";import"./index-BV6ewYxl.js";import"./VLabel-WTQkzZ0o.js";import"./VInput-BlUYXqLm.js";import"./index-2AM6l_Cl.js";import"./preload-helper-Dp1pzeXC.js";import"./base-7BrNhPTl.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:i,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:p,entity:m}}});function B(e,o,p,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(i,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([i,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
