import{a as S,b as y}from"./properties-BMq2UD_t.js";import{F as p}from"./FSGroupingTileUI-ZAC2vAWv.js";import{F}from"./FSTile-DdDCeKXQ.js";import{ag as T,K as G,al as C,am as l,m as v,ar as I,as as s}from"./iframe-CkBeCRg1.js";import{F as V}from"./FSLoadTile-DqwQeYTa.js";import{a as $}from"./useGroupings-BJtB9ocn.js";import"./FSEntityCountBadge-CDISfN5g.js";import"./FSColor--h_WNwl-.js";import"./FSCard-B4zJhfCb.js";import"./FSRow-pvQOH7xM.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSRouterLink-CsvEWju6.js";import"./useColors-DXDGzb1e.js";import"./VProgressCircular-BU66BvjH.js";import"./color-Ct6aOhJY.js";import"./intersectionObserver-CbgPjvW6.js";import"./size-DKGPRplY.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BxBdolHY.js";import"./FSIconCard-B3EzreIO.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./FSImage-aOXe8exT.js";import"./FSImageUI-Dblg55ql.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./VImg-iqPmkQz6.js";import"./rounded-5pa_Yr3u.js";import"./transition-DIJeF4Y_.js";import"./index-Dc-Krd6_.js";import"./useImages-DC15DTlR.js";import"./composableFactory-Cf8i2qw1.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CaGxWAHu.js";import"./FSCol-DuxGvjN4.js";import"./FSCheckbox-C3rMB51p.js";import"./useRules-C3IZK6GJ.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./density-CmXovJGs.js";import"./index-CnZgQ0jw.js";import"./VLabel-fAt9ms3k.js";import"./VInput-CStiaVpG.js";import"./index-CDns08Hh.js";import"./preload-helper-Dp1pzeXC.js";import"./base-C_IxgXkK.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:p,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:m}}});function B(e,o,i,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(p,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),Be={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([p,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"1"}},n={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"2",selectable:!0}},qe=["Default","Selectable"];var u,d,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
    groupingId: "1",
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
    groupingId: "2",
    selectable: true,
  },
}`,...(b=(f=n.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{t as Default,n as Selectable,qe as __namedExportsOrder,Be as default};
