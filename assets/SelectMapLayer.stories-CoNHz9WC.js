import{ag as c,S as u,ah as S,ai as y,ak as f,m as g,ao as M,b as V}from"./iframe-CTGJ999y.js";import{F as s}from"./FSSelectField-Cy9BkzD9.js";import{_ as l}from"./FSIcon-DBs46x4g.js";import{M as t}from"./map-BzT69gwz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CsDV6v7V.js";import"./FSCard-hSklYW75.js";import"./FSRow-CLxBRoty.js";import"./css-IlWIxs4w.js";import"./useBreakpoints-D8HUYyiC.js";import"./FSRouterLink-BCp2XJD5.js";import"./useColors-DMbWQhWE.js";import"./VProgressCircular-CNqPFnao.js";import"./color-CrtKpKh_.js";import"./intersectionObserver-CRRJyIGA.js";import"./size-EMVy5Yhj.js";import"./FSCol-CyzNIZtc.js";import"./VDialog-jcMHEpwC.js";import"./VOverlay-CfVoqppg.js";import"./easing-DY7PVvcf.js";import"./anchor-DfzNPNkh.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./transition-tS_9Udhu.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DKwObtlr.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./FSButton-D-Lpw9Qj.js";import"./FSText-DyHD-Cuu.js";import"./useSlots-Ddz-sUtT.js";import"./FSSpan-DjgYHPTN.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Co-hwGYY.js";import"./index-BI76OI2z.js";import"./group-Dw12Lgju.js";import"./VIcon-sFfiDdBu.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./VInput-OrlgBXV-.js";import"./density-DuAIjBIs.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSTextField-seKhnypE.js";import"./useRules-CErDn-1w.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./VLabel-mndI3ltD.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./rounded-D3Z7T7lV.js";import"./index-C1DMMsgz.js";import"./FSCheckbox-C_wQJrZ5.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./index-B-ZQox0K.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./FSRadio-BY_rwNXz.js";import"./VSelect-QwCruI6O.js";import"./VList-D8MowK1t.js";import"./border-CrIG6yb7.js";import"./variant-DVY32myd.js";import"./VImg-BhO_DhkL.js";import"./VMenu-DNPCrgL-.js";const F=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:r}=u(),m=[{id:t.Map,icon:"mdi-map",label:r("ui.map-layer.map","Map")},{id:t.OpenStreetMap,icon:"mdi-map-plus",label:r("ui.map-layer.open-street-map","Open Street Map")},{id:t.Imagery,icon:"mdi-satellite",label:r("ui.map-layer.imagery","Imagery")},{id:t.Snow,icon:"mdi-snowflake",label:r("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,r,m,_,b,$){return M(),y(s,g({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":f(({item:p})=>[V(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(F,[["render",L]]),Pe={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},o={args:{modelValue:t.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
    <FSSelectedMapLayer
      v-model="args.modelValue"
      v-bind="args"
    />`})},Te=["Default"];var a,i,n;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=o.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{o as Default,Te as __namedExportsOrder,Pe as default};
