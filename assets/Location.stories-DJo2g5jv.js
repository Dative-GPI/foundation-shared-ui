import{F as f}from"./FSTile-45hhgRqR.js";import{F as a}from"./FSLocationTileUI-CAATC8jP.js";import{ag as g,Q as y,ah as V,ai as p,m as b,an as F,ao as l}from"./iframe-NOOuIVJP.js";import{F as c}from"./FSLoadTile-CTUbLXil.js";import{a as S}from"./useLocations-DzGHO35Z.js";import{a as T,b as L}from"./properties-Bh9z9y1n.js";import"./FSCard-GHn5GFDo.js";import"./FSRow-CSBPuudd.js";import"./css-D9NnPETD.js";import"./useBreakpoints-CfpCe0NK.js";import"./FSRouterLink-DTf7F-eB.js";import"./useColors-C6HoPENk.js";import"./VProgressCircular-DqV_n_Pr.js";import"./color-DOKUdgvp.js";import"./intersectionObserver-B0YJ_XsX.js";import"./size-Ct91e7g0.js";import"./FSCheckbox-CYgt_ITW.js";import"./FSIcon-DFcSGj-g.js";import"./VIcon-C3YxqTUP.js";import"./FSSpan-D97HOzGb.js";import"./useSlots-CU67mdLL.js";import"./FSCol-DTvp4F8g.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./density-Df1sjp5q.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./index-BS_pflUw.js";import"./transition-CbLADWSe.js";import"./FSEntityCountBadge-BnsBpTor.js";import"./FSColor-Bmq-WNIz.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DzVKBCEo.js";import"./FSIconCard-DE53om4w.js";import"./FSImage-DyMRlqQX.js";import"./FSImageUI-BvaDbFas.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./VImg-cYISC_l7.js";import"./rounded-qLpUP04I.js";import"./index-Cf2gz_yp.js";import"./useImages-DzqCkxsC.js";import"./composableFactory-CEV_0DGi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CisiTwJd.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-Cn1YkkGX.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
