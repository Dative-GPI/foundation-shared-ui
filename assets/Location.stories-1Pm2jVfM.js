import{F as f}from"./FSTile-CmJ6mmh5.js";import{F as a}from"./FSLocationTileUI-CzU0Mx00.js";import{ag as g,R as y,ah as V,ai as p,m as b,an as F,ao as l}from"./iframe-Duwswhw1.js";import{F as c}from"./FSLoadTile-DT7ZDRLa.js";import{a as S}from"./useLocations-DO1Xa5kk.js";import{a as T,b as L}from"./properties-BMq2UD_t.js";import"./FSCard-Q5nX02Yp.js";import"./FSRow-CyEp6LcL.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./FSRouterLink-BGcZDD54.js";import"./useColors-DsH6avu4.js";import"./VProgressCircular-Q6l0bLoG.js";import"./color-BQIPoXNI.js";import"./intersectionObserver-Cz50ouP1.js";import"./size-Bhstv1GU.js";import"./FSCheckbox-uHHks2Mg.js";import"./FSIcon-BQceSjse.js";import"./VIcon-9wuBKOGH.js";import"./FSSpan-CqXvgxxs.js";import"./useSlots-vaak-Ik_.js";import"./FSCol-BiSBu27b.js";import"./useRules-CDOpGWQI.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./density-CNnMn6h2.js";import"./index-SRdjOBjP.js";import"./VLabel-CeWYnHPz.js";import"./VInput-D4JaZ_2l.js";import"./index-Cg95I4zE.js";import"./transition-v4NxO7R3.js";import"./FSEntityCountBadge-k0Yjmsr8.js";import"./FSColor-ypuefL5T.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Dxr-4D9x.js";import"./FSIconCard-B2EDncH1.js";import"./FSImage-CspKCZ63.js";import"./FSImageUI-DhqJa9Xj.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./VImg-rfkyEeN7.js";import"./rounded-DVdwWEfm.js";import"./index-BMb19Gtn.js";import"./useImages-DtU1Qufr.js";import"./composableFactory-BqeNWlJv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CcjkZDRp.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-DedxH9DQ.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
