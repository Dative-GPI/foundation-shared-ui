import{a as S,b as y}from"./properties-BMq2UD_t.js";import{F as i}from"./FSGroupingTileUI-CbQ06j-H.js";import{F}from"./FSTile-CmJ6mmh5.js";import{ag as T,R as G,ah as C,ai as l,m as v,an as I,ao as s}from"./iframe-Duwswhw1.js";import{F as V}from"./FSLoadTile-DT7ZDRLa.js";import{a as $}from"./useGroupings-Bxuv9Mpe.js";import"./FSEntityCountBadge-k0Yjmsr8.js";import"./FSColor-ypuefL5T.js";import"./FSCard-Q5nX02Yp.js";import"./FSRow-CyEp6LcL.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./FSRouterLink-BGcZDD54.js";import"./useColors-DsH6avu4.js";import"./VProgressCircular-Q6l0bLoG.js";import"./color-BQIPoXNI.js";import"./intersectionObserver-Cz50ouP1.js";import"./size-Bhstv1GU.js";import"./FSSpan-CqXvgxxs.js";import"./useSlots-vaak-Ik_.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Dxr-4D9x.js";import"./FSIconCard-B2EDncH1.js";import"./FSIcon-BQceSjse.js";import"./VIcon-9wuBKOGH.js";import"./FSImage-CspKCZ63.js";import"./FSImageUI-DhqJa9Xj.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./VImg-rfkyEeN7.js";import"./rounded-DVdwWEfm.js";import"./transition-v4NxO7R3.js";import"./index-BMb19Gtn.js";import"./useImages-DtU1Qufr.js";import"./composableFactory-BqeNWlJv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CcjkZDRp.js";import"./FSCol-BiSBu27b.js";import"./FSCheckbox-uHHks2Mg.js";import"./useRules-CDOpGWQI.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./density-CNnMn6h2.js";import"./index-SRdjOBjP.js";import"./VLabel-CeWYnHPz.js";import"./VInput-D4JaZ_2l.js";import"./index-Cg95I4zE.js";import"./preload-helper-Dp1pzeXC.js";import"./base-DedxH9DQ.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:i,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:p,entity:m}}});function B(e,o,p,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(i,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([i,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
