import{a as T,b as y}from"./properties-Qw-O9fbT.js";import{F as S}from"./FSGroupingTileUI-CEoArIyx.js";import{F as G}from"./FSTile-D1hlQUaP.js";import{aa as C,Q as I,ag as v,ah as l,m as $,am as U,an as m,ao as s}from"./iframe-DlyuLlRf.js";import{F as k}from"./FSLoadTile-DrtHembu.js";import{a as B}from"./useGroupings-8mD9blQk.js";import"./FSEntityCountBadge-BEzVAbXw.js";import"./FSColor-BAhJv2RB.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSRouterLink-EjJeIo1b.js";import"./useColors-DM2uc4hv.js";import"./VProgressCircular-CiEv4GLy.js";import"./color-Cc7hPuSA.js";import"./intersectionObserver-CUWXNr_f.js";import"./size-BRtepytB.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BeniS4fv.js";import"./FSIconCard-DkaC9tyb.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./FSImage-CIjApbRI.js";import"./FSImageUI-ClS-Pgwn.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./VImg-BZ0w_P65.js";import"./rounded-D8D6MXVY.js";import"./transition-DHy3m992.js";import"./index-9C63Hyvt.js";import"./useImages-CfY4_wou.js";import"./composableFactory-BQZCttSA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ycIj4La3.js";import"./FSCol-CyS6Xbs4.js";import"./FSCheckbox-CBr7kngP.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./density-CYCKSToe.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./index-USpEXbTj.js";import"./preload-helper-Dp1pzeXC.js";import"./base-C3ObeiEv.js";const q=C({name:"FSGroupingTile",components:{FSGroupingTileUI:S,FSLoadTile:k},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:p}=B();return I(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:p}}});function L(e,o,i,p,A,D){const V=m("FSLoadTile"),F=m("FSGroupingTileUI");return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(F,$({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):U("",!0)}const r=v(q,[["render",L]]),qe={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([S,G],r),...T(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"1"}},n={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"2",selectable:!0}},Le=["Default","Selectable"];var u,d,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(b=(f=n.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{t as Default,n as Selectable,Le as __namedExportsOrder,qe as default};
