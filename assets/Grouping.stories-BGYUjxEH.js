import{a as S,b as y}from"./properties-BMq2UD_t.js";import{F as p}from"./FSGroupingTileUI-C1ZYkcg9.js";import{F}from"./FSTile-DvZdVBom.js";import{ag as T,K as G,al as C,am as l,m as v,ar as I,as as s}from"./iframe-CHdT1Dsh.js";import{F as V}from"./FSLoadTile-DAefFH8j.js";import{a as $}from"./useGroupings-DiojsYWd.js";import"./FSEntityCountBadge-BJIugM2Z.js";import"./FSColor-Bo29iXfY.js";import"./FSCard-DR1Ecsgv.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSRouterLink-5wM8jwoh.js";import"./useColors-DcO9tLdB.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CKW8K2GC.js";import"./FSIconCard-Bczqj_ge.js";import"./FSIcon-CVpC2YIh.js";import"./VIcon-B6j4Vz2Z.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./VImg-yNZvnhdu.js";import"./rounded-CgkkBhiK.js";import"./transition-DigiY9AW.js";import"./index-BK0plS3N.js";import"./useImages-Bope4cdv.js";import"./composableFactory-CYU2rHlA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSCol-TykoByYv.js";import"./FSCheckbox--TL5otHD.js";import"./useRules-BvobiXJL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./density-nJawhpsL.js";import"./index-YDQUipiA.js";import"./VLabel-Cv-ZJtce.js";import"./VInput-mSPIOScr.js";import"./index-CBbud8R4.js";import"./preload-helper-Dp1pzeXC.js";import"./base-MBHtFBH9.js";const k=T({name:"FSGroupingTile",components:{FSGroupingTileUI:p,FSLoadTile:V},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:m}=$();return G(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:m}}});function B(e,o,i,m,q,U){return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(p,v({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):I("",!0)}const r=C(k,[["render",B]]),Be={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([p,F],r),...S(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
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
