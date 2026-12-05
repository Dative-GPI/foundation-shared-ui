import{aa as c,S as u,af as S,ag as y,ai as g,m as f,am as M,b as F}from"./iframe-m08o5kpZ.js";import{F as s}from"./FSSelectField-sol0eaKP.js";import{_ as l}from"./FSIcon--LO4mLZP.js";import{M as r}from"./map-yNu9Ql5X.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-B9HeTslu.js";import"./FSCard-DX_IczFk.js";import"./FSRow-B-YPupWd.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./FSRouterLink-B5YKTMa9.js";import"./useColors-VFE5FEy3.js";import"./VProgressCircular-Dez56JIs.js";import"./color-0cJ2hAOZ.js";import"./intersectionObserver-DKEwcNCo.js";import"./size-BGGIitHm.js";import"./FSCol-DAjYLgeg.js";import"./VDialog-8uW94rY1.js";import"./VOverlay-BUTXUBx9.js";import"./easing-DY7PVvcf.js";import"./anchor-DFSB0mSO.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./transition-CFNV2pCy.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-De5zUlqo.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./FSSlideGroup-DhViSbW5.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./FSButton-h8Qpb26F.js";import"./FSText-CgOKhj6k.js";import"./useSlots-BVLtknpd.js";import"./FSSpan-DvAfbAg3.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BexqpcJi.js";import"./index-CUJJFIT2.js";import"./group-B6tj1D2u.js";import"./VIcon-D6xuc32a.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSToggleSet-Cp4GWxvJ.js";import"./FSWrapGroup-CvBK7AfS.js";import"./VInput-CW1Ju9Ae.js";import"./density-ZsICmP2G.js";import"./FSBaseField-DRIwrBIo.js";import"./FSTextField-D2Ee3iEd.js";import"./useRules-BY99r-tG.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./VLabel-CZmQ-LkE.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./rounded-Cm2f7gqg.js";import"./index-gl0j5S3a.js";import"./FSCheckbox-B-WfJmRB.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./index-CT1GKIer.js";import"./FSFadeOut-BH871G6E.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./FSRadio-B0yucCAZ.js";import"./VSelect-COVOmyCC.js";import"./VList-9d069jEf.js";import"./border-BUoDaK1f.js";import"./variant-Dd6_Hvhf.js";import"./VImg-CzW4H3h-.js";import"./VMenu-D-sXyAKW.js";const V=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:o}=u(),m=[{id:r.Map,icon:"mdi-map",label:o("ui.map-layer.map","Map")},{id:r.OpenStreetMap,icon:"mdi-map-plus",label:o("ui.map-layer.open-street-map","Open Street Map")},{id:r.Imagery,icon:"mdi-satellite",label:o("ui.map-layer.imagery","Imagery")},{id:r.Snow,icon:"mdi-snowflake",label:o("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,o,m,_,b,C){return M(),y(s,f({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":g(({item:p})=>[F(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(V,[["render",L]]),Te={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},t={args:{modelValue:r.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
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
