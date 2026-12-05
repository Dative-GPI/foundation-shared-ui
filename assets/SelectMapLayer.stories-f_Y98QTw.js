import{aa as c,S as u,af as S,ag as y,ai as g,m as f,am as M,b as F}from"./iframe-D66aMssq.js";import{F as s}from"./FSSelectField-DKOSt-X5.js";import{_ as l}from"./FSIcon-BOKikhNu.js";import{M as r}from"./map-kykQ75s0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-wyKu3pGt.js";import"./FSCard-BSSNnuQR.js";import"./FSRow-lMkV5MGu.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./FSRouterLink-CHcsiFxb.js";import"./useColors-CBh8UXXb.js";import"./VProgressCircular-BtIpFCUL.js";import"./color-BGBH_ofn.js";import"./intersectionObserver-DmWHhma8.js";import"./size-CHb9InAl.js";import"./FSCol-ZQsvlvlu.js";import"./VDialog-CPsG7Or1.js";import"./VOverlay-Bw8unFmu.js";import"./easing-DY7PVvcf.js";import"./anchor-3Q5UAXgw.js";import"./lazy-2IhTRjKR.js";import"./router-DJaftVBW.js";import"./scopeId-a60ZMqCU.js";import"./transition-lGG7H3s-.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-U439HbJa.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./FSSlideGroup-D8iXgnty.js";import"./FSButtonNextIcon-T5oJhxWT.js";import"./FSButton-BqXFFlkY.js";import"./FSText-DuJMK2v2.js";import"./useSlots-DYTPHP8z.js";import"./FSSpan-5ne5ewzW.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-ndNF53wm.js";import"./index-BWRjBuYh.js";import"./group-D2vfIZci.js";import"./VIcon-cu7EpKkS.js";import"./VSlideGroupItem-BRPaS6gS.js";import"./FSToggleSet-DskR3zHf.js";import"./FSWrapGroup-OvIYOfsF.js";import"./VInput-D9j8lXs_.js";import"./density-Dpw5K7Y6.js";import"./FSBaseField-Db74vm8i.js";import"./FSTextField-DKepci-n.js";import"./useRules-DNolPdez.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./VLabel-9o3cZGzS.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./rounded-C1bO1qni.js";import"./index-B3D3jRU_.js";import"./FSCheckbox-BsdjMYht.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./index-gRDotd2t.js";import"./FSFadeOut-B6zgWQx0.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./FSRadio-DO6ikW5S.js";import"./VSelect-0U-VgNcN.js";import"./VList-3rbLDfRW.js";import"./border-Ua3jKm5W.js";import"./variant-DzbJDwLD.js";import"./VImg-DuMd95wV.js";import"./VMenu-C3rRjNHs.js";const V=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:o}=u(),m=[{id:r.Map,icon:"mdi-map",label:o("ui.map-layer.map","Map")},{id:r.OpenStreetMap,icon:"mdi-map-plus",label:o("ui.map-layer.open-street-map","Open Street Map")},{id:r.Imagery,icon:"mdi-satellite",label:o("ui.map-layer.imagery","Imagery")},{id:r.Snow,icon:"mdi-snowflake",label:o("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,o,m,_,b,C){return M(),y(s,f({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":g(({item:p})=>[F(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(V,[["render",L]]),Te={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},t={args:{modelValue:r.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
    <FSCol>
      <FSSelectedMapLayer
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},Ue=["Variations"];var i,a,n;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    modelValue: MapLayers.Map,
    multiple: false,
  },
  render: (args) => ({
    components: { FSSelectedMapLayer },
    setup() {
      return { args };
    },
    template: \`
    <FSCol>
      <FSSelectedMapLayer
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>\`
  })
}`,...(n=(a=t.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{t as Variations,Ue as __namedExportsOrder,Te as default};
