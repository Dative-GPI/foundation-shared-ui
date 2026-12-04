import{F as y}from"./FSTile-CW1_cCT1.js";import{F as c}from"./FSLocationTileUI-BjHN2ZaO.js";import{ad as F,Q as S,ae as T,af as m,m as V,ak as b,al as l,am as p}from"./iframe-DGrE3sco.js";import{F as L}from"./FSLoadTile-BqdUj1Fb.js";import{a as C}from"./useLocations-CNCDXeri.js";import{a as I,b as $}from"./properties-Qw-O9fbT.js";import"./FSCard-BNvHxZT9.js";import"./FSRow-Ccnaq1UN.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./FSRouterLink-BA5iOh5w.js";import"./useColors-aktergZq.js";import"./VProgressCircular-DMX7k46v.js";import"./color-DsfGJZ6Z.js";import"./intersectionObserver-R5_4huu0.js";import"./size-DTposuRR.js";import"./FSCheckbox-CgqEEmTd.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./FSSpan-C9ZQ8dZv.js";import"./useSlots-C5a0tuM-.js";import"./FSCol-B4lut_Yk.js";import"./useRules-C5gkZ8R5.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./density-DyGLdfAA.js";import"./index-BzPQW7Tv.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./index-CWwdxThY.js";import"./transition-lEJicoeG.js";import"./FSEntityCountBadge-DhxSzB0X.js";import"./FSColor-DnqNTB1N.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-B0W7CHDR.js";import"./FSIconCard-Dr4XmsWV.js";import"./FSImage-BgUtvRc0.js";import"./FSImageUI-rzHXHdpm.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./VImg-DHf39lJ6.js";import"./rounded-D6dLEKrX.js";import"./index-CWr6aFMC.js";import"./useImages-NJ5T1qis.js";import"./composableFactory-B8Qo0fHg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTciF7P2.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-C4ijpkyU.js";const v=F({name:"FSLocationTile",components:{FSLocationTileUI:c,FSLoadTile:L},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:n}=C();return S(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{getting:i,entity:n}}});function k(e,o,i,n,U,B){const f=l("FSLoadTile"),g=l("FSLocationTileUI");return e.getting?(p(),m(f,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(p(),m(g,V({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):b("",!0)}const r=T(v,[["render",k]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...$([c,y],r),...I(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
      <FSLocationTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{locationId:"1"}},ke=["Default"];var s,d,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,ke as __namedExportsOrder,ve as default};
