import{F as f}from"./FSTile-dp1rWbbs.js";import{F as a}from"./FSLocationTileUI-B2tWzrr8.js";import{ah as g,K as y,am as V,an as p,m as b,as as F,at as l}from"./iframe-DMYeYGUI.js";import{F as c}from"./FSLoadTile-BraZfDqf.js";import{a as S}from"./useLocations-CRe2_9xM.js";import{a as T,b as L}from"./properties-BMq2UD_t.js";import"./FSCard-BT4pBvj7.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSRouterLink-BAtKjC-j.js";import"./useColors-DPZe6YlA.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./FSCheckbox-YALrUOol.js";import"./FSIcon-BOJAtHr8.js";import"./VIcon-BdErpwYE.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSCol-BAoOJJGY.js";import"./useRules-C1gKk26w.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./density-bXHmPrqM.js";import"./index-BSYlTBKE.js";import"./VLabel-A79vZljK.js";import"./VInput-DZksS4DW.js";import"./index-CpWU_abl.js";import"./transition-DgG61vSp.js";import"./FSEntityCountBadge-xS33gup1.js";import"./FSColor-_d9W3ZxJ.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Bo_ustQx.js";import"./FSIconCard-DdpP5Ymu.js";import"./FSImage-BCu6y7t7.js";import"./FSImageUI-D3VA2eFa.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./VImg-DJXOUpAT.js";import"./rounded-BH-_3Qwa.js";import"./index-ChzSqQ1s.js";import"./useImages-B2OhKy2p.js";import"./composableFactory-B00h1xWb.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7DyZnWb.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-BOZbPj4p.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),Ie={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
      <FSLocationTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{locationId:"1"}},$e=["Default"];var s,d,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,$e as __namedExportsOrder,Ie as default};
