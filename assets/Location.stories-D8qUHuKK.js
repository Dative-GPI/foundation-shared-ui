import{F as f}from"./FSTile-CrSdrGDx.js";import{F as a}from"./FSLocationTileUI-DGscvGXb.js";import{ai as g,K as y,an as V,ao as p,m as b,at as F,au as l}from"./iframe-BZsqeLBb.js";import{F as c}from"./FSLoadTile-EK3BBorq.js";import{a as S}from"./useLocations-CCaJqoDq.js";import{a as T,b as L}from"./properties-BMq2UD_t.js";import"./FSCard-CncrDUIk.js";import"./FSRow-vPS4VLa_.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSRouterLink-CMJTjIuI.js";import"./useColors-DeJ_VLVt.js";import"./VProgressCircular-D8NyXSEG.js";import"./color-BCnpn5Lp.js";import"./intersectionObserver-jHE1q2RO.js";import"./size-CEsXzqhL.js";import"./FSCheckbox-DMLQo9QW.js";import"./FSIcon-DWZ01_in.js";import"./VIcon-Ca1xMDHy.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSCol-8MuK0pJp.js";import"./useRules-plm0XYDq.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./density-C-i1mD14.js";import"./index-vtpbm-lE.js";import"./VLabel-C_FSsjRk.js";import"./VInput-BjY9aN0e.js";import"./index-CcIoK1Hz.js";import"./transition-C0CBrYGi.js";import"./FSEntityCountBadge-3VY7fHrH.js";import"./FSColor-Cuf1usdS.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Crx4OFQT.js";import"./FSIconCard-BCYeGhEa.js";import"./FSImage-DBzHUe-e.js";import"./FSImageUI-CuY6qEyF.js";import"./useEagerImages-av7ABuOg.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./VImg-BIJCW5vd.js";import"./rounded-CFzkBKl-.js";import"./index-CZwCX5d2.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./base-Brf6TVDP.js";const C=g({name:"FSLocationTile",components:{FSLocationTileUI:a,FSLoadTile:c},props:{locationId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:m,entity:n}=S();return y(()=>e.locationId,()=>{o(e.locationId)},{immediate:!0}),{props:e,getting:m,entity:n}}});function v(e,o,m,n,I,$){return e.getting?(l(),p(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),p(a,b({key:1,icon:e.entity.icon,label:e.entity.label,code:e.entity.code,color:e.entity.color,address:e.entity.address.formattedAddress,deviceCount:e.entity.deviceOrganisationsCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["icon","label","code","color","address","deviceCount","selectable","modelValue"])):F("",!0)}const r=V(C,[["render",v]]),$e={title:"Core/Components/Tiles/Location",component:r,tags:["autodocs"],argTypes:{...L([a,f],r),...T(r),locationId:{control:"select",options:["1","2","3"]}}},t={render:e=>({components:{FSLocationTile:r},setup(){return{args:e}},template:`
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
    locationId: "1",
  },
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,ke as __namedExportsOrder,$e as default};
