import{aa as c,a4 as u,ag as S,ah as y,aj as g,m as M,an as f,b as F}from"./iframe-B-aTjdgU.js";import{F as s}from"./FSSelectField-CzEWFysK.js";import{F as l}from"./FSIcon-kYxhQpBa.js";import{M as o}from"./map--4Uag_sr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./useColors-CjhsT2PJ.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSCol-CbFaK-Y1.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSButton-CnMC0QuD.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSSpan-C0hD_rtU.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-D1WRucuF.js";import"./index-DFnmWODV.js";import"./group-DXpaBL_F.js";import"./VIcon-pB5lRje4.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./VInput-D4_Ml9uG.js";import"./density-CdvoM63E.js";import"./FSBaseField-DTaVVJzy.js";import"./FSTextField-CFF1H_s6.js";import"./useRules-JJhMymbD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./VLabel-B-9cqiXH.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./rounded-Da_MCWre.js";import"./index-X_8bFy3h.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./index-CE-Aj58t.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";const V=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:r}=u(),m=[{id:o.Map,icon:"mdi-map",label:r("ui.map-layer.map","Map")},{id:o.OpenStreetMap,icon:"mdi-map-plus",label:r("ui.map-layer.open-street-map","Open Street Map")},{id:o.Imagery,icon:"mdi-satellite",label:r("ui.map-layer.imagery","Imagery")},{id:o.Snow,icon:"mdi-snowflake",label:r("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,r,m,b,C,$){return f(),y(s,M({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":g(({item:p})=>[F(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(V,[["render",L]]),Te={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},t={args:{modelValue:o.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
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
