import{F as f}from"./FSTile-CRjjG7r7.js";import{F as i}from"./FSLocationTileUI-CS2eGBg7.js";import{aa as g,Q as y,af as V,ag as p,m as b,al as F,am as l}from"./iframe-BLABslcA.js";import{F as c}from"./FSLoadTile-O6DhEp0s.js";import{a as S}from"./useLocations-DvBf9joo.js";import{a as T,b as L}from"./properties-Qw-O9fbT.js";import"./FSCard-CHBr1EHn.js";import"./FSRow-BXWANU1p.js";import"./css-BShYoEb2.js";import"./useBreakpoints-DEKJD3yG.js";import"./FSRouterLink-BNi9GFNO.js";import"./useColors-B_RR8NxV.js";import"./VProgressCircular-CxhHH9LR.js";import"./color-B0QKD4bL.js";import"./intersectionObserver-BeJaePnW.js";import"./size-NJfOwu-k.js";import"./FSCheckbox-Cq08HnBr.js";import"./FSIcon-DohsfEt7.js";import"./VIcon-GTk-gYnb.js";import"./FSSpan-C-67PSUF.js";import"./useSlots-o1z9LVjW.js";import"./FSCol-DiPaTAkA.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-H3vzT63d.js";import"./VSelectionControl-CvhkjUWg.js";import"./density-C8-U44e3.js";import"./index-ImEa95Qn.js";import"./VLabel-LUv6YQrx.js";import"./VInput-L9ZyA0n9.js";import"./index-bkX_RLxa.js";import"./transition-CNQ9Vglj.js";import"./FSEntityCountBadge-wYhn4sOW.js";import"./FSColor-BRt2A7cj.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DP5jFSUG.js";import"./FSIconCard-CCuN8vtZ.js";import"./FSImage-gGBGy6Oy.js";import"./FSImageUI-C4OUSJN6.js";import"./FSLoader-BTkQBooF.js";import"./elevation-B8Ao1zoo.js";import"./VImg-Gu8ZvylG.js";import"./rounded-COCIalTU.js";import"./index-CBT8kLnQ.js";import"./useImages-DNnGH9DP.js";import"./composableFactory-CwtsEmWU.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BebDCnCr.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-CPR7AnGy.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:i,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(l(),p(i,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([i,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
