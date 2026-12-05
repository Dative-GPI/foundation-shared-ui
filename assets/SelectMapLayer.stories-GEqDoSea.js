import{aa as c,a4 as u,af as S,ag as y,ai as g,m as f,am as M,b as F}from"./iframe-De564Lvy.js";import{F as s}from"./FSSelectField-Br99Vkbg.js";import{_ as l}from"./FSIcon-jJ3SMmGH.js";import{M as r}from"./map-DRizQ72h.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CxiZ8j07.js";import"./FSCard-Czht5O4F.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./FSRouterLink-DPG4bpex.js";import"./useColors-BWhAc6hj.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./FSCol-DWYCFRJ_.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./anchor-CCs4m8hj.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./transition-CF66bC4x.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./VDefaultsProvider-CykbZMRH.js";import"./FSSlideGroup-vr5ut--Z.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./FSButton-g4jUB-bX.js";import"./FSText-CNxgkCgG.js";import"./useSlots-BcFBxyLv.js";import"./FSSpan-NdrW4Ufv.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-C7jIwNI5.js";import"./index-VQR60qMC.js";import"./group-ChN9oS04.js";import"./VIcon-CSI-R79Y.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSToggleSet-u0ax1n2o.js";import"./FSWrapGroup-BIfx22VH.js";import"./VInput-DewRWV_j.js";import"./density-Bl9AYoQi.js";import"./FSBaseField-pEuhmNA0.js";import"./FSTextField-BcWANB9A.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./VLabel-sK8Ev69S.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./rounded-CAyt5aWE.js";import"./index-3iFR3_JY.js";import"./FSCheckbox-CMJTx6IY.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./index-CvTcGn1x.js";import"./FSFadeOut-BYwklNOo.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./FSRadio-BOhByRU8.js";import"./VSelect-DSUyZTLI.js";import"./VList-Cct5S5Eq.js";import"./border-xqhRW8E0.js";import"./variant-dau4E0HH.js";import"./VImg-CaNpXLnj.js";import"./VMenu-DO-Omwql.js";const V=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:o}=u(),m=[{id:r.Map,icon:"mdi-map",label:o("ui.map-layer.map","Map")},{id:r.OpenStreetMap,icon:"mdi-map-plus",label:o("ui.map-layer.open-street-map","Open Street Map")},{id:r.Imagery,icon:"mdi-satellite",label:o("ui.map-layer.imagery","Imagery")},{id:r.Snow,icon:"mdi-snowflake",label:o("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,o,m,_,b,C){return M(),y(s,f({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":g(({item:p})=>[F(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(V,[["render",L]]),Te={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},t={args:{modelValue:r.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
    <FSCol>
      <FSSelectedMapLayer
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},Ue=["Variations"];var a,i,n;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=t.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{t as Variations,Ue as __namedExportsOrder,Te as default};
