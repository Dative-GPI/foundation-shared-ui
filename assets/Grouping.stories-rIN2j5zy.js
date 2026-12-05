import{a as S,b as y}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSGroupingTileUI-DiPm3U87.js";import{F}from"./FSTile-ivNwHxlb.js";import{aa as T,Q as G,af as C,ag as l,m as v,al as I,am as s}from"./iframe-KZFTAGMf.js";import{F as V}from"./FSLoadTile-Cy-Ey4zq.js";import{a as $}from"./useGroupings-DQeL05l1.js";import"./FSEntityCountBadge-CW0KXm1K.js";import"./FSColor-dUCDqKYF.js";import"./FSCard-LqSVA9TF.js";import"./FSRow-DVcnl2k7.js";import"./css-CVvFac3y.js";import"./useBreakpoints-7nK3XIqQ.js";import"./FSRouterLink--h6V-zAw.js";import"./useColors-C8eBSsqS.js";import"./VProgressCircular-29htHq2y.js";import"./color-DmKNYxq8.js";import"./intersectionObserver-syuOUpaR.js";import"./size-B6BMzTEx.js";import"./FSSpan-CIM7kD4T.js";import"./useSlots-qGqrcwWi.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DfJpMi_V.js";import"./FSIconCard-CsDGnd-f.js";import"./FSIcon-BLA9u7Nx.js";import"./VIcon-Bwb25Jjs.js";import"./FSImage-DXHdQlD8.js";import"./FSImageUI-33TAhBdL.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./VImg-4Iou7Fyq.js";import"./rounded-Cr2z7dM5.js";import"./transition-C2AracA3.js";import"./index-D7lp_nxB.js";import"./useImages-cSsvCamv.js";import"./composableFactory-DbKIpVTR.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7fHdGhs.js";import"./FSCol-CzZjqlUv.js";import"./FSCheckbox-DDyIluf4.js";import"./useRules-Bp52OV5s.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./density-DV2rsm8C.js";import"./index-BPAdyE_c.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./index-CVbvLUfJ.js";import"./preload-helper-Dp1pzeXC.js";import"./base-BVx0RwHx.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:p,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:m}}});function B(e,o,i,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(p,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([p,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
