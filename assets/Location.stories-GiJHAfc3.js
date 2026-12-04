import{F as y}from"./FSTile-C96jrJek.js";import{F as c}from"./FSLocationTileUI-gzk0jZBP.js";import{ad as F,Q as S,ae as T,af as m,m as V,ak as b,al as l,am as p}from"./iframe-Bns9NQvz.js";import{F as L}from"./FSLoadTile-DBFWL9tS.js";import{a as C}from"./useLocations-kQq1xrXx.js";import{a as I,b as $}from"./properties-Qw-O9fbT.js";import"./FSCard-56BXbROH.js";import"./FSRow-BXtkxrak.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSRouterLink--Gzry7sP.js";import"./useColors-DMslDC7c.js";import"./VProgressCircular-qEQFvE5y.js";import"./color-CsOgBmzK.js";import"./intersectionObserver-BY0nEVbd.js";import"./size-BQfbS-ay.js";import"./FSCheckbox-DD0P6lia.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./FSCol-BisTvxip.js";import"./useRules-DOLDUG5s.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./density-Ck3Cgj2J.js";import"./index-CkJBgXCJ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./index-7Dv9tkVR.js";import"./transition-C8IOkPaZ.js";import"./FSEntityCountBadge-C0gXCFsD.js";import"./FSColor-Bg6z1PN6.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-9WwFcRqc.js";import"./FSIconCard-CnrwsoiQ.js";import"./FSImage-Cvg8h9oc.js";import"./FSImageUI-DZJaqPZU.js";import"./FSLoader-BpePMl0Q.js";import"./elevation--aePn05g.js";import"./VImg-d5paW-Z_.js";import"./rounded-DRXG9ws9.js";import"./index-D-xfs-_K.js";import"./useImages-O8Ss24Q6.js";import"./composableFactory-rf5m9pV5.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CGnxABCm.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-CpwnInk9.js";const v=F({name:"FSLocationTile",components:{FSLocationTileUI:c,FSLoadTile:L},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:n}=C();return S(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{getting:i,entity:n}}});function k(e,o,i,n,U,B){const f=l("FSLoadTile"),g=l("FSLocationTileUI");return e.getting?(p(),m(f,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(p(),m(g,V({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):b("",!0)}const r=T(v,[["render",k]]),ve={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...$([c,y],r),...I(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
