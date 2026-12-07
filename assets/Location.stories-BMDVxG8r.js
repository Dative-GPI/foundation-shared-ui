import{F as f}from"./FSTile-CjfnwC_3.js";import{F as a}from"./FSLocationTileUI-C0vnjVnf.js";import{ag as g,R as y,ah as V,ai as p,m as b,an as F,ao as l}from"./iframe-Dq1Ehh4q.js";import{F as c}from"./FSLoadTile-BIvelWg1.js";import{a as S}from"./useLocations-CSoONGKD.js";import{a as T,b as L}from"./properties-BMq2UD_t.js";import"./FSCard-Clo5ybFh.js";import"./FSRow-DCXGlgzb.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./FSRouterLink-D8AawwqJ.js";import"./useColors-DxKxWZRM.js";import"./VProgressCircular-inKIda1-.js";import"./color-C6JC4OL3.js";import"./intersectionObserver-BG2eFXjj.js";import"./size-Drv_KcCh.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./FSIcon-BmVDCr68.js";import"./VIcon-aOXE7672.js";import"./FSSpan-Cl21WZfD.js";import"./useSlots-BgZlUOGR.js";import"./FSCol-DCvxQM3q.js";import"./useRules-TualVcx4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./density-RscNfGJd.js";import"./index-ClEsxbkz.js";import"./VLabel-Fj21kCeb.js";import"./VInput-Df3DLbaP.js";import"./index-Bnthc0We.js";import"./transition-CRPs7TJ0.js";import"./FSEntityCountBadge-CZFGBqtk.js";import"./FSColor-B4axZ8xz.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-C0LpdQS3.js";import"./FSIconCard-B8zE3oja.js";import"./FSImage-CWY5aIRr.js";import"./FSImageUI-DI8j9GSZ.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./VImg-B1d_uma7.js";import"./rounded-BXJJwnBn.js";import"./index-DR_ZhA5S.js";import"./useImages-OcZxsXJT.js";import"./composableFactory-Dx2oMZtY.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DwNNfRcv.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-6IIJyVbA.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
