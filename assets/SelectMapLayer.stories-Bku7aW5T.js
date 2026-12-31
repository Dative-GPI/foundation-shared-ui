import{ah as c,V as u,am as S,an as y,ap as f,m as g,at as M,b as V}from"./iframe-QyqT_2C4.js";import{F as s}from"./FSSelectField-CdwTEbqX.js";import{_ as l}from"./FSIcon-DWFB6_mQ.js";import{M as t}from"./map-BIaBreQc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-Ddivi6QP.js";import"./FSCard-DScNKM0y.js";import"./FSRow-xJ-qW8-Z.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSRouterLink-5sxPwtsQ.js";import"./useColors-ZRmFGePm.js";import"./VProgressCircular-BqwXfPEn.js";import"./color-D9QnzjdJ.js";import"./intersectionObserver-1kdTzm0k.js";import"./size-DIT7cU7l.js";import"./FSCol-DMOCFiX8.js";import"./VDialog-BjoJluIG.js";import"./VOverlay-DccJRVLm.js";import"./easing-DY7PVvcf.js";import"./anchor-Dyu46PMu.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./transition-CjAUwc8X.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D20JI_Hb.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./FSButton-YORmWKyJ.js";import"./FSText-D3E8ajF9.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSSpan-xQAFXdYG.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLlwZa_P.js";import"./index-BJpyORQ1.js";import"./group-Cl8bIyWd.js";import"./VIcon-BxpqLi_P.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSToggleSet-C2104QPA.js";import"./FSWrapGroup-IlkWhtVJ.js";import"./VInput-CcJGcy18.js";import"./density-Dcin4X7K.js";import"./FSBaseField-CAiNz-mM.js";import"./useRules-DQKIhHe6.js";import"./FSTextField-BjafCj9E.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./rounded-DV--YyXZ.js";import"./index-7uazTp-I.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./FSFadeOut-DspUgE_n.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./FSRadio-CUa_SBQR.js";import"./VSelect-C1J3GYlS.js";import"./VList-BoHtmriz.js";import"./border-CWBXqozT.js";import"./variant-DnV325QX.js";import"./VImg-fqzqBs6j.js";import"./VMenu-BMC8dCZK.js";const F=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:r}=u(),m=[{id:t.Map,icon:"mdi-map",label:r("ui.map-layer.map","Map")},{id:t.OpenStreetMap,icon:"mdi-map-plus",label:r("ui.map-layer.open-street-map","Open Street Map")},{id:t.Imagery,icon:"mdi-satellite",label:r("ui.map-layer.imagery","Imagery")},{id:t.Snow,icon:"mdi-snowflake",label:r("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,r,m,_,b,$){return M(),y(s,g({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":f(({item:p})=>[V(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(F,[["render",L]]),Te={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},o={args:{modelValue:t.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
    <FSSelectedMapLayer
      v-model="args.modelValue"
      v-bind="args"
    />`})},Ue=["Default"];var a,i,n;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
    <FSSelectedMapLayer
      v-model="args.modelValue"
      v-bind="args"
    />\`
  })
}`,...(n=(i=o.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{o as Default,Ue as __namedExportsOrder,Te as default};
