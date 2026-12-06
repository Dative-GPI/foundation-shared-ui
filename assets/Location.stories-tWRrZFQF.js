import{F as f}from"./FSTile-B9WV7c2o.js";import{F as a}from"./FSLocationTileUI-dVumhCxX.js";import{ag as g,R as y,ah as V,ai as p,m as b,an as F,ao as l}from"./iframe-BH4-ANPI.js";import{F as c}from"./FSLoadTile-vtjzxSGb.js";import{a as S}from"./useLocations-DgdFCu-N.js";import{a as T,b as L}from"./properties-Bh9z9y1n.js";import"./FSCard-BXDuTvED.js";import"./FSRow-CYsqV3ei.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./FSRouterLink-E2Jh4vVX.js";import"./useColors-b9iW5NUu.js";import"./VProgressCircular-C61OlY_a.js";import"./color-CVWm3h_d.js";import"./intersectionObserver-DaRZEz1_.js";import"./size-BHwM4Oob.js";import"./FSCheckbox--LTy2tYt.js";import"./FSIcon-BychSWsL.js";import"./VIcon-0QF0XkUq.js";import"./FSSpan-BL9yI-eD.js";import"./useSlots-DXLDqfrS.js";import"./FSCol-DN5hATBE.js";import"./useRules-BvF8CjO6.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./density-ByJsg2Df.js";import"./index-DWfEsNbz.js";import"./VLabel-B2MRPALN.js";import"./VInput-CPA_bpAY.js";import"./index-B-Qutnfi.js";import"./transition-DVqul4Lb.js";import"./FSEntityCountBadge-DwHJeA5-.js";import"./FSColor-CU2ftEzs.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CSxUdLyI.js";import"./FSIconCard-C_0Ze-Bb.js";import"./FSImage-Bilcf2am.js";import"./FSImageUI-B_TMEzHp.js";import"./FSLoader-DQw6XwiG.js";import"./elevation-D74fCQWm.js";import"./VImg-CLc_QuuD.js";import"./rounded-Bn7wwJ26.js";import"./index-TzuLTxkm.js";import"./useImages-D2UVarp7.js";import"./composableFactory-C-_zaoeK.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzl0hGiK.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-Una2ec1U.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
      <FSLocationTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{locationId:"1"}},Ie=["Default"];var s,d,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
    locationId: '1',
  },
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,Ie as __namedExportsOrder,ve as default};
