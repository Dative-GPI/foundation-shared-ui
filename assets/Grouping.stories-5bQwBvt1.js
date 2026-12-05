import{a as S,b as y}from"./properties-Bh9z9y1n.js";import{F as i}from"./FSGroupingTileUI-Bx6RnWvW.js";import{F}from"./FSTile-45hhgRqR.js";import{ag as T,Q as G,ah as C,ai as l,m as v,an as I,ao as s}from"./iframe-NOOuIVJP.js";import{F as V}from"./FSLoadTile-CTUbLXil.js";import{a as $}from"./useGroupings-BYGWuGj_.js";import"./FSEntityCountBadge-BnsBpTor.js";import"./FSColor-Bmq-WNIz.js";import"./FSCard-GHn5GFDo.js";import"./FSRow-CSBPuudd.js";import"./css-D9NnPETD.js";import"./useBreakpoints-CfpCe0NK.js";import"./FSRouterLink-DTf7F-eB.js";import"./useColors-C6HoPENk.js";import"./VProgressCircular-DqV_n_Pr.js";import"./color-DOKUdgvp.js";import"./intersectionObserver-B0YJ_XsX.js";import"./size-Ct91e7g0.js";import"./FSSpan-D97HOzGb.js";import"./useSlots-CU67mdLL.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DzVKBCEo.js";import"./FSIconCard-DE53om4w.js";import"./FSIcon-DFcSGj-g.js";import"./VIcon-C3YxqTUP.js";import"./FSImage-DyMRlqQX.js";import"./FSImageUI-BvaDbFas.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./VImg-cYISC_l7.js";import"./rounded-qLpUP04I.js";import"./transition-CbLADWSe.js";import"./index-Cf2gz_yp.js";import"./useImages-DzqCkxsC.js";import"./composableFactory-CEV_0DGi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CisiTwJd.js";import"./FSCol-DTvp4F8g.js";import"./FSCheckbox-CYgt_ITW.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./density-Df1sjp5q.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./index-BS_pflUw.js";import"./preload-helper-Dp1pzeXC.js";import"./base-Cn1YkkGX.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:i,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:p,entity:m}}});function B(e,o,p,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(i,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([i,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
