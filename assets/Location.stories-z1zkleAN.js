import{F as f}from"./FSTile-Cvx5bCMg.js";import{F as a}from"./FSLocationTileUI-C4TS9gq5.js";import{ag as g,R as y,ah as V,ai as p,m as b,an as F,ao as l}from"./iframe-DoguCnDT.js";import{F as c}from"./FSLoadTile-Bd9GEdzC.js";import{a as S}from"./useLocations-C19PbKcW.js";import{a as T,b as L}from"./properties-Bh9z9y1n.js";import"./FSCard-rCJyisEe.js";import"./FSRow-Co8OG1sE.js";import"./css-BaKaIkvX.js";import"./useBreakpoints-COo5Tgpo.js";import"./FSRouterLink-T9G6uijv.js";import"./useColors-Nn-Ebeul.js";import"./VProgressCircular-DCqkCBcB.js";import"./color-lOOmyu8T.js";import"./intersectionObserver-Cakl-7bM.js";import"./size-DSbP_aIf.js";import"./FSCheckbox-CWcqkxt7.js";import"./FSIcon-nyFs8vn8.js";import"./VIcon-CPT8_Anq.js";import"./FSSpan-BeejNnHE.js";import"./useSlots-ByY0l9lo.js";import"./FSCol-DuOouvE0.js";import"./useRules-Cke-WDiv.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./density-N5OpSi91.js";import"./index-D-C7L1PN.js";import"./VLabel-C71MA_Rx.js";import"./VInput-BGMwlsgs.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./FSEntityCountBadge-bnysOX0O.js";import"./FSColor-DBFqyHSX.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BEaVSvgO.js";import"./FSIconCard--Od1gIGb.js";import"./FSImage-B01iZr0-.js";import"./FSImageUI-nJRVuI66.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./VImg-CPW-KmJl.js";import"./rounded-C3YCgItP.js";import"./index-Bhxp-mXz.js";import"./useImages-1MzoP-n7.js";import"./composableFactory-BIDma-qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D1ECYwRG.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-DDnHGEjP.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
