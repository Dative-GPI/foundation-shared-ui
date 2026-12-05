import{aa as c,S as u,af as S,ag as y,ai as g,m as f,am as M,b as F}from"./iframe-BEjr9Jrn.js";import{F as s}from"./FSSelectField-woh5MoT-.js";import{_ as l}from"./FSIcon-CsSYTmlT.js";import{M as r}from"./map-BTgaRlWw.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-ZRYAyBEz.js";import"./FSCard-BqR5Ikmn.js";import"./FSRow-CidnvX9G.js";import"./css-9XU4WNqn.js";import"./useBreakpoints-B1Speyhg.js";import"./FSRouterLink-BHz7LGRE.js";import"./useColors-DF2cp--9.js";import"./VProgressCircular-CjyVkpo2.js";import"./color-DkzM4BZK.js";import"./intersectionObserver-ChXYUXMg.js";import"./size-BgQefr7L.js";import"./FSCol-MXFGcN6y.js";import"./VDialog-Bdxnjaox.js";import"./VOverlay-Bt2V94JK.js";import"./easing-DY7PVvcf.js";import"./anchor-C-uNoFhf.js";import"./lazy-BJ59rguB.js";import"./router-PYtsBSFe.js";import"./scopeId-J_GceeaT.js";import"./transition-D5tC_p1s.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DXSdA-11.js";import"./VDefaultsProvider-CrejH4xE.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSButton-Et_c61wd.js";import"./FSText-Dbmnhgod.js";import"./useSlots-CjlgMs9k.js";import"./FSSpan-bth_NFrE.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CnRGMFk-.js";import"./index-DjJH9mRB.js";import"./group-byemQkqw.js";import"./VIcon-C5DkFJ4b.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSToggleSet-C-N-2YUJ.js";import"./FSWrapGroup-D0DIrwAo.js";import"./VInput-CUHRP9Kg.js";import"./density-B6Tx7dh6.js";import"./FSBaseField-D1HAAoFt.js";import"./FSTextField-DMUzqt8O.js";import"./useRules-ChP5bpfu.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./VLabel-zgAdmLbW.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./rounded-kbkWuFJ2.js";import"./index-IKzGsZbb.js";import"./FSCheckbox-1S03vbaH.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./index-CUDh5PNa.js";import"./FSFadeOut-CK84LcnF.js";import"./FSLoader-DWQaxJ45.js";import"./elevation-EwNqkIlJ.js";import"./FSRadio-CDVo0AKc.js";import"./VSelect-BsplnJyD.js";import"./VList-CUWKxkby.js";import"./border-C7iYXTwq.js";import"./variant-ttMihVZ3.js";import"./VImg-5iBLpJQd.js";import"./VMenu-DZTQPc5k.js";const V=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:o}=u(),m=[{id:r.Map,icon:"mdi-map",label:o("ui.map-layer.map","Map")},{id:r.OpenStreetMap,icon:"mdi-map-plus",label:o("ui.map-layer.open-street-map","Open Street Map")},{id:r.Imagery,icon:"mdi-satellite",label:o("ui.map-layer.imagery","Imagery")},{id:r.Snow,icon:"mdi-snowflake",label:o("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,o,m,_,b,C){return M(),y(s,f({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":g(({item:p})=>[F(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(V,[["render",L]]),Te={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},t={args:{modelValue:r.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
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
