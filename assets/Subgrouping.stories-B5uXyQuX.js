import{a as V,b as y}from"./properties-Bh9z9y1n.js";import{F as a}from"./FSSubgroupingTileUI-B_sDE-yA.js";import{F}from"./FSTile-45hhgRqR.js";import{ag as T,Q as v,ah as C,ai as s,m as I,an as $,ao as m}from"./iframe-NOOuIVJP.js";import{F as f}from"./FSLoadTile-CTUbLXil.js";import{a as k}from"./useSubgroupings-BwGFOlHj.js";import"./FSEntityCountBadge-BnsBpTor.js";import"./FSColor-Bmq-WNIz.js";import"./FSCard-GHn5GFDo.js";import"./FSRow-CSBPuudd.js";import"./css-D9NnPETD.js";import"./useBreakpoints-CfpCe0NK.js";import"./FSRouterLink-DTf7F-eB.js";import"./useColors-C6HoPENk.js";import"./VProgressCircular-DqV_n_Pr.js";import"./color-DOKUdgvp.js";import"./intersectionObserver-B0YJ_XsX.js";import"./size-Ct91e7g0.js";import"./FSSpan-D97HOzGb.js";import"./useSlots-CU67mdLL.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DzVKBCEo.js";import"./FSIconCard-DE53om4w.js";import"./FSIcon-DFcSGj-g.js";import"./VIcon-C3YxqTUP.js";import"./FSImage-DyMRlqQX.js";import"./FSImageUI-BvaDbFas.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./VImg-cYISC_l7.js";import"./rounded-qLpUP04I.js";import"./transition-CbLADWSe.js";import"./index-Cf2gz_yp.js";import"./useImages-DzqCkxsC.js";import"./composableFactory-CEV_0DGi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CisiTwJd.js";import"./FSCol-DTvp4F8g.js";import"./FSCheckbox-CYgt_ITW.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./density-Df1sjp5q.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./index-BS_pflUw.js";import"./preload-helper-Dp1pzeXC.js";import"./subgroupingInfos-CBtJpNmo.js";import"./base-Cn1YkkGX.js";const B=T({name:"FSSubgroupingTile",components:{FSSubgroupingTileUI:a,FSLoadTile:f},props:{subgroupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:p,entity:l}=k();return v(()=>e.subgroupingId,()=>{o(e.subgroupingId)},{immediate:!0}),{props:e,getting:p,entity:l}}});function L(e,o,p,l,O,q){return e.getting?(m(),s(f,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(m(),s(a,I({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,groupingLabel:e.entity.groupingLabel,groupingIcon:e.entity.groupingIcon,groupingColor:e.entity.groupingColor,deviceOrganisationsCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount","selectable","modelValue"])):$("",!0)}const r=C(B,[["render",L]]),Le={title:"Core/Components/Tiles/Subgrouping",component:r,tags:["autodocs"],argTypes:{...y([a,F],r),...V(r)}},t={render:e=>({components:{FSSubgroupingTile:r},setup(){return{args:e}},template:`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,subgroupingId:"1"}},n={render:e=>({components:{FSSubgroupingTile:r},setup(){return{args:e}},template:`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,subgroupingId:"2",selectable:!0}},Oe=["Default","Selectable"];var u,g,d;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSubgroupingTile },
    setup() {
      return { args };
    },
    template: \`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    subgroupingId: '1',
  },
}`,...(d=(g=t.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};var b,c,S;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSubgroupingTile },
    setup() {
      return { args };
    },
    template: \`
      <FSSubgroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    subgroupingId: '2',
    selectable: true,
  },
}`,...(S=(c=n.parameters)==null?void 0:c.docs)==null?void 0:S.source}}};export{t as Default,n as Selectable,Oe as __namedExportsOrder,Le as default};
