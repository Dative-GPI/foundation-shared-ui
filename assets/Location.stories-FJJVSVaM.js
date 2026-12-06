import{F as f}from"./FSTile-CGg4UyhI.js";import{F as a}from"./FSLocationTileUI-bkJ414K8.js";import{ag as g,R as y,ah as V,ai as p,m as b,an as F,ao as l}from"./iframe-DbScePhi.js";import{F as c}from"./FSLoadTile-SRaXRxfW.js";import{a as S}from"./useLocations-D7Nb2uHP.js";import{a as T,b as L}from"./properties-Bh9z9y1n.js";import"./FSCard-BBWKVJLI.js";import"./FSRow-KxCttluq.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./FSRouterLink-TpoWe-yy.js";import"./useColors-DZetX1di.js";import"./VProgressCircular-CAc1zZbz.js";import"./color-C3mQ4Jzq.js";import"./intersectionObserver-ze4CBjuC.js";import"./size-Dkp-BpgF.js";import"./FSCheckbox-BSVS-zvf.js";import"./FSIcon-wxqPtTHy.js";import"./VIcon-De6Wyq1X.js";import"./FSSpan-BessVZtE.js";import"./useSlots-B0rU1NU8.js";import"./FSCol-CKZq2EvR.js";import"./useRules-Cw6e8bKE.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./density-DMBPOIZc.js";import"./index-loGY-G00.js";import"./VLabel-DrK9rMMS.js";import"./VInput-DVgxgI8E.js";import"./index-BdAzZl9u.js";import"./transition-DsZ9EWaT.js";import"./FSEntityCountBadge-BMM03SP2.js";import"./FSColor-DROPRidR.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DPpn1dN8.js";import"./FSIconCard-z79-mVHI.js";import"./FSImage-DAO3kzso.js";import"./FSImageUI-DiCEZ5-F.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./VImg-DyQAr-SV.js";import"./rounded-lfFEd5Ga.js";import"./index-BZ2Mj75K.js";import"./useImages-QOcaEGA-.js";import"./composableFactory-P9GjfhWc.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BZFx7vc7.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-Bhl0EBuN.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
