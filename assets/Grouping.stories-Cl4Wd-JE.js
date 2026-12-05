import{a as S,b as y}from"./properties-Qw-O9fbT.js";import{F as i}from"./FSGroupingTileUI-CSpO77Gd.js";import{F}from"./FSTile-C7QRE12D.js";import{ac as T,Q as G,ah as C,ai as l,m as v,an as I,ao as s}from"./iframe-BWkz3moe.js";import{F as V}from"./FSLoadTile-bMdBM445.js";import{a as $}from"./useGroupings-BjXD4wlX.js";import"./FSEntityCountBadge-BM1VchcJ.js";import"./FSColor-Cq8YmRG7.js";import"./FSCard-x9TF_mlB.js";import"./FSRow-BVT90Aq6.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./FSRouterLink-BKlGeId2.js";import"./useColors-BZLP6eyM.js";import"./VProgressCircular-7Xm89zxN.js";import"./color-DNw7zZea.js";import"./intersectionObserver-C_gYZRgl.js";import"./size-MudPYcKk.js";import"./FSSpan-DNuaPEmR.js";import"./useSlots-fY0k5LI2.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DRP-RMHT.js";import"./FSIconCard-C85mNiai.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./FSImage-DoGK3GMn.js";import"./FSImageUI-D4q3SFyX.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./VImg-l5EkgzGt.js";import"./rounded-E0l9Ck73.js";import"./transition-Du38m7OC.js";import"./index-Bd-Te2RF.js";import"./useImages-Cx518tZx.js";import"./composableFactory-TiGgp6mQ.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BQ7PJ087.js";import"./FSCol-DNgwMTem.js";import"./FSCheckbox-K534x01d.js";import"./useRules-CQH34zgf.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./density-D00MT1Gd.js";import"./index-ChQ5F09q.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./index-CxnwP1z-.js";import"./preload-helper-Dp1pzeXC.js";import"./base-vxZwiQVZ.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:i,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:p,entity:m}}});function B(e,o,p,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(i,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([i,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
