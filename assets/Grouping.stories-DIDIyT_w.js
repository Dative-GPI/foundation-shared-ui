import{a as S,b as y}from"./properties-Bh9z9y1n.js";import{F as i}from"./FSGroupingTileUI-CFbw3_bf.js";import{F}from"./FSTile-B9WV7c2o.js";import{ag as T,R as G,ah as C,ai as l,m as v,an as I,ao as s}from"./iframe-BH4-ANPI.js";import{F as V}from"./FSLoadTile-vtjzxSGb.js";import{a as $}from"./useGroupings-BDZ_jHox.js";import"./FSEntityCountBadge-DwHJeA5-.js";import"./FSColor-CU2ftEzs.js";import"./FSCard-BXDuTvED.js";import"./FSRow-CYsqV3ei.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./FSRouterLink-E2Jh4vVX.js";import"./useColors-b9iW5NUu.js";import"./VProgressCircular-C61OlY_a.js";import"./color-CVWm3h_d.js";import"./intersectionObserver-DaRZEz1_.js";import"./size-BHwM4Oob.js";import"./FSSpan-BL9yI-eD.js";import"./useSlots-DXLDqfrS.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CSxUdLyI.js";import"./FSIconCard-C_0Ze-Bb.js";import"./FSIcon-BychSWsL.js";import"./VIcon-0QF0XkUq.js";import"./FSImage-Bilcf2am.js";import"./FSImageUI-B_TMEzHp.js";import"./FSLoader-DQw6XwiG.js";import"./elevation-D74fCQWm.js";import"./VImg-CLc_QuuD.js";import"./rounded-Bn7wwJ26.js";import"./transition-DVqul4Lb.js";import"./index-TzuLTxkm.js";import"./useImages-D2UVarp7.js";import"./composableFactory-C-_zaoeK.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzl0hGiK.js";import"./FSCol-DN5hATBE.js";import"./FSCheckbox--LTy2tYt.js";import"./useRules-BvF8CjO6.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./density-ByJsg2Df.js";import"./index-DWfEsNbz.js";import"./VLabel-B2MRPALN.js";import"./VInput-CPA_bpAY.js";import"./index-B-Qutnfi.js";import"./preload-helper-Dp1pzeXC.js";import"./base-Una2ec1U.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:i,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:p,entity:m}}});function B(e,o,p,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(i,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([i,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
