import{ag as c,S as u,ah as S,ai as y,ak as f,m as g,ao as M,b as V}from"./iframe-NOOuIVJP.js";import{F as s}from"./FSSelectField-CHh760QF.js";import{_ as l}from"./FSIcon-DFcSGj-g.js";import{M as t}from"./map-D1jaIQsm.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DToSUKZ3.js";import"./FSCard-GHn5GFDo.js";import"./FSRow-CSBPuudd.js";import"./css-D9NnPETD.js";import"./useBreakpoints-CfpCe0NK.js";import"./FSRouterLink-DTf7F-eB.js";import"./useColors-C6HoPENk.js";import"./VProgressCircular-DqV_n_Pr.js";import"./color-DOKUdgvp.js";import"./intersectionObserver-B0YJ_XsX.js";import"./size-Ct91e7g0.js";import"./FSCol-DTvp4F8g.js";import"./VDialog-t_d4cKGZ.js";import"./VOverlay-D-zfc0yy.js";import"./easing-DY7PVvcf.js";import"./anchor-Bx57N36O.js";import"./lazy-gPqAm9q-.js";import"./router-rhnz5ukw.js";import"./scopeId-D4Vcdz7m.js";import"./transition-CbLADWSe.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DiV9jh_6.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./FSSlideGroup-D94IRfZr.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./FSButton-iHA6xtM_.js";import"./FSText-CCa8W54v.js";import"./useSlots-CU67mdLL.js";import"./FSSpan-D97HOzGb.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DTDrPNIu.js";import"./index-BS_pflUw.js";import"./group-0sj8x2E-.js";import"./VIcon-C3YxqTUP.js";import"./VSlideGroupItem-EHK_xcwG.js";import"./FSToggleSet-DxK1Y2vA.js";import"./FSWrapGroup-3rklwckF.js";import"./VInput-BxhlSq6N.js";import"./density-Df1sjp5q.js";import"./FSBaseField-BkOwd1uu.js";import"./FSTextField-yxpzpg68.js";import"./useRules-D4-NOEXG.js";import"./VTextField-gHlW_0gV.js";import"./VField-CoKPyKCp.js";import"./VLabel-DJLauuIs.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./rounded-qLpUP04I.js";import"./index-Cf2gz_yp.js";import"./FSCheckbox-CYgt_ITW.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./index-IJo9QhLB.js";import"./FSFadeOut-DshEFHmU.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./FSRadio-B90MuacX.js";import"./VSelect-DYKgTZuz.js";import"./VList-DXMgK-VI.js";import"./border-Ku6wUD3-.js";import"./variant-DUzHwkW3.js";import"./VImg-cYISC_l7.js";import"./VMenu-BjaxdD8N.js";const F=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:r}=u(),m=[{id:t.Map,icon:"mdi-map",label:r("ui.map-layer.map","Map")},{id:t.OpenStreetMap,icon:"mdi-map-plus",label:r("ui.map-layer.open-street-map","Open Street Map")},{id:t.Imagery,icon:"mdi-satellite",label:r("ui.map-layer.imagery","Imagery")},{id:t.Snow,icon:"mdi-snowflake",label:r("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,r,m,_,b,$){return M(),y(s,g({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":f(({item:p})=>[V(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(F,[["render",L]]),Pe={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},o={args:{modelValue:t.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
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
