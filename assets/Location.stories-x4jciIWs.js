import{F as f}from"./FSTile-BlLzH-2l.js";import{F as i}from"./FSLocationTileUI-B_SRNlp2.js";import{aa as g,Q as y,af as V,ag as p,m as b,al as F,am as l}from"./iframe-D-Lm1ZSB.js";import{F as c}from"./FSLoadTile-bDmN3oPn.js";import{a as S}from"./useLocations-Cts4zeWK.js";import{a as T,b as L}from"./properties-Qw-O9fbT.js";import"./FSCard-BGN562bP.js";import"./FSRow-BbuXmPKh.js";import"./css-WAlZBjis.js";import"./useBreakpoints-BDWaL2c-.js";import"./FSRouterLink-fvZvQwqw.js";import"./useColors-7DlMpR-s.js";import"./VProgressCircular-2GgbkSvj.js";import"./color-Dn05MXIw.js";import"./intersectionObserver-Dh3z5og5.js";import"./size-DpIwAbtt.js";import"./FSCheckbox--XRAklh5.js";import"./FSIcon-3DroAcs3.js";import"./VIcon-Ni5f6OF3.js";import"./FSSpan-D1Gg2fZl.js";import"./useSlots-CGiAkX1m.js";import"./FSCol-Dhfbj6jn.js";import"./useRules-DstKq576.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./VSelectionControl-DU6nfXYt.js";import"./density-CLLpncyX.js";import"./index-5TXHSCBV.js";import"./VLabel-VnTgF_Sj.js";import"./VInput-C-cFOsq3.js";import"./index-DTDTfZix.js";import"./transition-oDenVfbm.js";import"./FSEntityCountBadge-BmxCamFU.js";import"./FSColor-CnXDhZam.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-wL5TdKdl.js";import"./FSIconCard-DlKkN9De.js";import"./FSImage-DKIioWSv.js";import"./FSImageUI-Ov-nNBS7.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./VImg-iUNtCste.js";import"./rounded-CtzIO5kl.js";import"./index-DmbtDRSw.js";import"./useImages-TKaeG5oG.js";import"./composableFactory-C89SsoeB.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CCnwIEvs.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-C_4oZ08e.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:i,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(l(),p(i,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([i,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
