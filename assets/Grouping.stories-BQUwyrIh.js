import{a as S,b as y}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSGroupingTileUI-CC8Xghn1.js";import{F}from"./FSTile-Bmfkm0uS.js";import{aa as T,Q as G,af as C,ag as l,m as v,al as I,am as s}from"./iframe-BZxavCRf.js";import{F as V}from"./FSLoadTile-EyFH_9f1.js";import{a as $}from"./useGroupings-DROWtq4c.js";import"./FSEntityCountBadge-Bbq4LCNB.js";import"./FSColor-BRHycRYq.js";import"./FSCard--bR-FrhF.js";import"./FSRow-CY84yEQi.js";import"./css-E5CjE1ac.js";import"./useBreakpoints-Tne4Lq1B.js";import"./FSRouterLink-CI7iuyml.js";import"./useColors-BLLxtA7t.js";import"./VProgressCircular-DTs9W1xD.js";import"./color-C9_cIWFp.js";import"./intersectionObserver-CbNC3_ba.js";import"./size-NRX1d6RP.js";import"./FSSpan-BCBhT3KO.js";import"./useSlots-DsjYBm-Z.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CbEZOJ8a.js";import"./FSIconCard-Dfoj1Lmn.js";import"./FSIcon-BcAJg67h.js";import"./VIcon-BI2tm2Vi.js";import"./FSImage-TjU0hctg.js";import"./FSImageUI-C3jRlVh-.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./VImg-CaiQLn-k.js";import"./rounded-DOIC99Ya.js";import"./transition-xNGgt7aB.js";import"./index-BBa1aQ21.js";import"./useImages-l9TsweMD.js";import"./composableFactory-Ck5ARvwu.js";import"./base-CmdGny12.js";import"./useAppAuthToken-uhkXMxPA.js";import"./FSCol-CUsSAbns.js";import"./FSCheckbox-D2V0bl9_.js";import"./useRules-CFsXxy-b.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./density-D5kwS2sX.js";import"./index-BcEGx48X.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./index-CiE2Z3PH.js";import"./preload-helper-Dp1pzeXC.js";import"./base-BLNX-LDE.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:p,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:m}}});function B(e,o,i,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(p,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([p,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
