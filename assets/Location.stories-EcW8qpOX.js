import{F as f}from"./FSTile-DN2Kw3Ip.js";import{F as a}from"./FSLocationTileUI-DsDEcecr.js";import{ap as g,L as y,aw as V,ax as p,m as b,aC as F,aD as l}from"./iframe-DE0PSNpF.js";import{F as c}from"./FSLoadTile-hfcVt5oW.js";import{a as S}from"./useLocations-BVv8rAd-.js";import{a as T,b as L}from"./properties-BMq2UD_t.js";import"./FSCard-DTGX-Qok.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSRouterLink-peYKLZ9L.js";import"./useColors-Fl1lmcuN.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./FSCheckbox-D7zG8xv_.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSCol-SFln5q6S.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./density-D8tUBPLx.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./VInput-BsWhr38M.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./FSEntityCountBadge-DvggsNJZ.js";import"./FSColor-C4Zz93R7.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-5ChtUdJO.js";import"./FSIconCard-DgfnLEnJ.js";import"./FSImage-BDLr84Hw.js";import"./FSImageUI-Cg1VHJX8.js";import"./useEagerImages-CInM4t1o.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./VImg-D_d_1EC7.js";import"./rounded-DdyJDo-i.js";import"./index-BgljU0R7.js";import"./useImages-qBmENObf.js";import"./composableFactory-C5I9e1F_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CG3T0r92.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-DETXzOHY.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),$e={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
      <FSLocationTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{locationId:"1"}},ke=["Default"];var s,d,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSLocationTile },
    setup() {
      return { args };
    },
    template: \`
      <FSLocationTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    locationId: "1",
  },
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,ke as __namedExportsOrder,$e as default};
