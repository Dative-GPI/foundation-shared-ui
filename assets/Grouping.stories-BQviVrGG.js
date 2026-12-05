import{a as S,b as y}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSGroupingTileUI-COjQicXl.js";import{F}from"./FSTile-Dw_6_bqO.js";import{aa as T,Q as G,af as C,ag as l,m as v,al as I,am as s}from"./iframe-CqaQTXhi.js";import{F as V}from"./FSLoadTile-CZKzJ2Bt.js";import{a as $}from"./useGroupings-DayWVLM5.js";import"./FSEntityCountBadge-CfuhX2XO.js";import"./FSColor-Da43_VVe.js";import"./FSCard-DJEuwrFk.js";import"./FSRow-KyG-G4t4.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./FSRouterLink-Bcec8x0Q.js";import"./useColors-CW83VpO0.js";import"./VProgressCircular-Bj1JBNa6.js";import"./color-uQlCN3pX.js";import"./intersectionObserver-BbWUxd57.js";import"./size-DyCck3zO.js";import"./FSSpan-Cigt6HQ5.js";import"./useSlots-j8gPBmhn.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-4MBIhhMn.js";import"./FSIconCard-I8wtYV9R.js";import"./FSIcon-BsqnJI98.js";import"./VIcon-DOwf5xO9.js";import"./FSImage-BKJEq3zw.js";import"./FSImageUI-BIMNX4JA.js";import"./FSLoader-Cn4ADndb.js";import"./elevation-DTU_jagA.js";import"./VImg-Cp6dxyK8.js";import"./rounded-DuTI7A7b.js";import"./transition-cZksfqAw.js";import"./index-Cqbt-H4n.js";import"./useImages-BzI7XPWC.js";import"./composableFactory-BlDK59NH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C1SkQV_7.js";import"./FSCol-Cwu5D1SH.js";import"./FSCheckbox-rhLLa7bD.js";import"./useRules-GoBI7Ym2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./density-HjwagAH_.js";import"./index-CMGC8Mb5.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./index-GbsXjlHU.js";import"./preload-helper-Dp1pzeXC.js";import"./base-BD9mHHcQ.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:p,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:m}}});function B(e,o,i,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(p,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([p,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
