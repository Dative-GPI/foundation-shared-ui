import{aa as c,a4 as u,ag as S,ah as F,aj as y,m as g,an as M,ao as f,b as V}from"./iframe-DlyuLlRf.js";import{F as C}from"./FSSelectField-CfAWYplE.js";import{F as s}from"./FSIcon-CkifHRCh.js";import{M as r}from"./map-CgTjw0Ci.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-H3p2wm6W.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSRouterLink-EjJeIo1b.js";import"./useColors-DM2uc4hv.js";import"./VProgressCircular-CiEv4GLy.js";import"./color-Cc7hPuSA.js";import"./intersectionObserver-CUWXNr_f.js";import"./size-BRtepytB.js";import"./FSCol-CyS6Xbs4.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./FSButton-BWw-DcjC.js";import"./FSText-BA6K_Ux5.js";import"./useSlots-BcMWqHgk.js";import"./FSSpan-DCcJhXII.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DFlbS9hc.js";import"./index-USpEXbTj.js";import"./group-qwIezQ_B.js";import"./VIcon-8GWb4HvZ.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./VInput-DalkDNMl.js";import"./density-CYCKSToe.js";import"./FSBaseField-CWq941Es.js";import"./FSTextField-D0PPDsxX.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./VLabel-CHLyZ6U8.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./rounded-D8D6MXVY.js";import"./index-9C63Hyvt.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./FSRadio-M98W3yTN.js";import"./VSelect-CemEdwwD.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VMenu-BUYag6TQ.js";const L=c({name:"FSSelectMapLayer",components:{FSIcon:s,FSSelectField:C},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:o}=u(),m=[{id:r.Map,icon:"mdi-map",label:o("ui.map-layer.map","Map")},{id:r.OpenStreetMap,icon:"mdi-map-plus",label:o("ui.map-layer.open-street-map","Open Street Map")},{id:r.Imagery,icon:"mdi-satellite",label:o("ui.map-layer.imagery","Imagery")},{id:r.Snow,icon:"mdi-snowflake",label:o("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function b(e,o,m,_,$,v){const d=M("FSSelectField");return f(),F(d,g({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":y(({item:p})=>[V(s,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const l=S(L,[["render",b]]),ze={title:"Shared/Components/Selects/SelectMapLayer",component:l,tags:["autodocs"]},t={args:{modelValue:r.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:l},setup(){return{args:e}},template:`
    <FSCol>
      <FSSelectedMapLayer
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},De=["Variations"];var a,i,n;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=t.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{t as Variations,De as __namedExportsOrder,ze as default};
