import{F as f}from"./FSTile-Cfe71WLh.js";import{F as i}from"./FSLocationTileUI-D_TMEjeU.js";import{af as g,R as y,ak as V,al as p,m as b,aq as F,ar as l}from"./iframe-DroBzPkr.js";import{F as c}from"./FSLoadTile-qapVDddR.js";import{a as S}from"./useLocations-CzbOh_0s.js";import{a as T,b as L}from"./properties-BMq2UD_t.js";import"./FSCard-CQrRD5Y9.js";import"./FSRow-BGc1z4Ma.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./FSRouterLink-BxnzvJHV.js";import"./useColors-C-alLrGn.js";import"./VProgressCircular-BJkWZ1-h.js";import"./color-Do4nOKER.js";import"./intersectionObserver-Db-64NSk.js";import"./size-CkgZIkpb.js";import"./FSCheckbox-CM3LNM8q.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./FSSpan-Cw5dnHah.js";import"./useSlots-DgjIzSMg.js";import"./FSCol-Dz7iMIFH.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./density-BKysrYra.js";import"./index-Dx5SifRc.js";import"./VLabel-D81aA4U9.js";import"./VInput-B2Dw3prb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./FSEntityCountBadge-Cxfed4at.js";import"./FSColor-i5gABhlH.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-9lQdzibl.js";import"./FSIconCard-Bb-Zwvfu.js";import"./FSImage-BZ-QDXer.js";import"./FSImageUI-PrTaIGdM.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./VImg-CHM_4w1w.js";import"./rounded-OxW_wOKs.js";import"./index-D_n6BQb4.js";import"./useImages-C50KCFfS.js";import"./composableFactory-DJsn40CW.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BXWxVTjz.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-DhF1c7fH.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:i,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(l(),p(i,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([i,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
    locationId: "1",
  },
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,Ie as __namedExportsOrder,ve as default};
