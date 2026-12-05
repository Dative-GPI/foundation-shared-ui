import{a as S,b as y}from"./properties-Bh9z9y1n.js";import{F as i}from"./FSGroupingTileUI-Cxdj1D3q.js";import{F}from"./FSTile-DfI_ct_d.js";import{ag as T,Q as G,ah as C,ai as l,m as v,an as I,ao as s}from"./iframe-CTGJ999y.js";import{F as V}from"./FSLoadTile-CYcNmH1U.js";import{a as $}from"./useGroupings-GuK2W92-.js";import"./FSEntityCountBadge-DxDkMUVO.js";import"./FSColor-Dzukon6w.js";import"./FSCard-hSklYW75.js";import"./FSRow-CLxBRoty.js";import"./css-IlWIxs4w.js";import"./useBreakpoints-D8HUYyiC.js";import"./FSRouterLink-BCp2XJD5.js";import"./useColors-DMbWQhWE.js";import"./VProgressCircular-CNqPFnao.js";import"./color-CrtKpKh_.js";import"./intersectionObserver-CRRJyIGA.js";import"./size-EMVy5Yhj.js";import"./FSSpan-DjgYHPTN.js";import"./useSlots-Ddz-sUtT.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-iiv20BsH.js";import"./FSIconCard-BPR4u7Kf.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./FSImage-DyhxPlNJ.js";import"./FSImageUI-BpqK-xlQ.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./VImg-BhO_DhkL.js";import"./rounded-D3Z7T7lV.js";import"./transition-tS_9Udhu.js";import"./index-C1DMMsgz.js";import"./useImages-EUeAn5Qw.js";import"./composableFactory-BKJ4MQ5N.js";import"./base-CmdGny12.js";import"./useAppAuthToken-SNj9OxyH.js";import"./FSCol-CyzNIZtc.js";import"./FSCheckbox-C_wQJrZ5.js";import"./useRules-CErDn-1w.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./density-DuAIjBIs.js";import"./index-B-ZQox0K.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./index-BI76OI2z.js";import"./preload-helper-Dp1pzeXC.js";import"./base-zvXfQ6fG.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:i,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:p,entity:m}}});function B(e,o,p,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(i,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),ke={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([i,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
