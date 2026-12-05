import{aa as c,S as u,af as S,ag as y,ai as g,m as f,am as M,b as F}from"./iframe-D-Lm1ZSB.js";import{F as s}from"./FSSelectField-ChJ5_Uu_.js";import{_ as l}from"./FSIcon-3DroAcs3.js";import{M as r}from"./map-Dl3cVvAl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DdjDGhd8.js";import"./FSCard-BGN562bP.js";import"./FSRow-BbuXmPKh.js";import"./css-WAlZBjis.js";import"./useBreakpoints-BDWaL2c-.js";import"./FSRouterLink-fvZvQwqw.js";import"./useColors-7DlMpR-s.js";import"./VProgressCircular-2GgbkSvj.js";import"./color-Dn05MXIw.js";import"./intersectionObserver-Dh3z5og5.js";import"./size-DpIwAbtt.js";import"./FSCol-Dhfbj6jn.js";import"./VDialog-CEjfRRMV.js";import"./VOverlay-BrYByvNc.js";import"./easing-DY7PVvcf.js";import"./anchor-RG79y_xj.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./transition-oDenVfbm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition--9x4uNxZ.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./FSSlideGroup-B3k4r1Oq.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./FSButton-BP_GE6yv.js";import"./FSText-KUhZRMY_.js";import"./useSlots-CGiAkX1m.js";import"./FSSpan-D1Gg2fZl.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DX8KDi6W.js";import"./index-DTDTfZix.js";import"./group-D50vDqz0.js";import"./VIcon-Ni5f6OF3.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSToggleSet-Bn7tDTTW.js";import"./FSWrapGroup-CxBGpwUu.js";import"./VInput-C-cFOsq3.js";import"./density-CLLpncyX.js";import"./FSBaseField-C7ATNmjV.js";import"./FSTextField-CQnVw9ug.js";import"./useRules-DstKq576.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./VLabel-VnTgF_Sj.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./rounded-CtzIO5kl.js";import"./index-DmbtDRSw.js";import"./FSCheckbox--XRAklh5.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./VSelectionControl-DU6nfXYt.js";import"./index-5TXHSCBV.js";import"./FSFadeOut-C3KIs8RU.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./FSRadio-BPtFY5Uf.js";import"./VSelect-Bm3KSsNd.js";import"./VList-B-h5USn-.js";import"./border-_jP9IVAV.js";import"./variant-Ce_A6UMl.js";import"./VImg-iUNtCste.js";import"./VMenu-BIT6Xmha.js";const V=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:o}=u(),m=[{id:r.Map,icon:"mdi-map",label:o("ui.map-layer.map","Map")},{id:r.OpenStreetMap,icon:"mdi-map-plus",label:o("ui.map-layer.open-street-map","Open Street Map")},{id:r.Imagery,icon:"mdi-satellite",label:o("ui.map-layer.imagery","Imagery")},{id:r.Snow,icon:"mdi-snowflake",label:o("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,o,m,_,b,C){return M(),y(s,f({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":g(({item:p})=>[F(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(V,[["render",L]]),Te={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},t={args:{modelValue:r.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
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
