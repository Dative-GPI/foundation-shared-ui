import{F as f}from"./FSTile-CxS5eceN.js";import{F as i}from"./FSLocationTileUI-B7TV5K45.js";import{aa as g,Q as y,af as V,ag as p,m as b,al as F,am as l}from"./iframe-DCShB-YT.js";import{F as c}from"./FSLoadTile-BydivpH0.js";import{a as S}from"./useLocations-ClV3DmW_.js";import{a as T,b as L}from"./properties-Qw-O9fbT.js";import"./FSCard-BX1Lphlb.js";import"./FSRow-BRUz8C5e.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./FSRouterLink-BwOfIvKL.js";import"./useColors-DV2JO-RJ.js";import"./VProgressCircular-Cge7DoVz.js";import"./color-D-eh9wYE.js";import"./intersectionObserver-BEsCRQVN.js";import"./size-BeVhU3ol.js";import"./FSCheckbox-CZgBZNn_.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./FSSpan-BmIWtC-4.js";import"./useSlots-BCTY6I8h.js";import"./FSCol-CW9w_jFJ.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./density-SMNsfjKz.js";import"./index-B_6q26Ko.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./index-BWWq-r2K.js";import"./transition-zT-vWVdu.js";import"./FSEntityCountBadge-Bk9x8j1E.js";import"./FSColor-BQESLsEe.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-f3B_RAr9.js";import"./FSIconCard-J98aUy16.js";import"./FSImage-DKqE3YO1.js";import"./FSImageUI-DE1Mp9-d.js";import"./FSLoader-DqBrYnTa.js";import"./elevation-cW7DwKlx.js";import"./VImg-n3OB9Ox1.js";import"./rounded-D7XKqZwP.js";import"./index-UiRQittj.js";import"./useImages-Dx0E8Del.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-CE7vTLiH.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:i,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(l(),p(i,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([i,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
