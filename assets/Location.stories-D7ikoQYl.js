import{F as f}from"./FSTile-Bh-X4yMz.js";import{F as i}from"./FSLocationTileUI-Dd3WDeAT.js";import{aa as g,Q as y,af as V,ag as p,m as b,al as F,am as l}from"./iframe-ppFgzJ8E.js";import{F as c}from"./FSLoadTile-CBlBxCeg.js";import{a as S}from"./useLocations-CYnH-xbW.js";import{a as T,b as L}from"./properties-Qw-O9fbT.js";import"./FSCard-Dl9topPq.js";import"./FSRow-Bpg41V8x.js";import"./css-ByeDdacI.js";import"./useBreakpoints-B_r3QWd7.js";import"./FSRouterLink-BtdQPii8.js";import"./useColors-D7kjvMUA.js";import"./VProgressCircular-Cf6KGA9m.js";import"./color-DqIjgtG9.js";import"./intersectionObserver-jaWODp6l.js";import"./size-CHQVpzsu.js";import"./FSCheckbox-CCBI43xJ.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./FSSpan-625qdm_i.js";import"./useSlots-BTEAcmOX.js";import"./FSCol-DCWHRCug.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./density-CUsFU21N.js";import"./index-B5RYUIZG.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./index-Dn5VVAVP.js";import"./transition-D2-Y7a0H.js";import"./FSEntityCountBadge-ElptplkL.js";import"./FSColor-vCckibyP.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BnAbC_n-.js";import"./FSIconCard-4KyK-ceR.js";import"./FSImage-BYIU6o3J.js";import"./FSImageUI-BFY6g4J_.js";import"./FSLoader-iWozeFrY.js";import"./elevation-CCrZPlNS.js";import"./VImg-BEsNtKHl.js";import"./rounded-CLFqG-lF.js";import"./index-tCUyo4De.js";import"./useImages-Bit_wbEp.js";import"./composableFactory-Ev4AdjbI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzeu1ZjG.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-B4hAk7v1.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:i,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(l(),p(i,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([i,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
