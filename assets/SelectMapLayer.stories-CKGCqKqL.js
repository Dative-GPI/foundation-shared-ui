import{aa as c,S as u,af as S,ag as f,ai as y,m as g,am as M,b as V}from"./iframe-KZFTAGMf.js";import{F as s}from"./FSSelectField-DL7QFBeE.js";import{_ as l}from"./FSIcon-BLA9u7Nx.js";import{M as t}from"./map-8o1TkEEV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-C6u2qmbn.js";import"./FSCard-LqSVA9TF.js";import"./FSRow-DVcnl2k7.js";import"./css-CVvFac3y.js";import"./useBreakpoints-7nK3XIqQ.js";import"./FSRouterLink--h6V-zAw.js";import"./useColors-C8eBSsqS.js";import"./VProgressCircular-29htHq2y.js";import"./color-DmKNYxq8.js";import"./intersectionObserver-syuOUpaR.js";import"./size-B6BMzTEx.js";import"./FSCol-CzZjqlUv.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./anchor-D_5xqt-F.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./transition-C2AracA3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./FSSlideGroup-DAIxHd9P.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./FSButton-CMhSTukt.js";import"./FSText-Ca9jLGbY.js";import"./useSlots-qGqrcwWi.js";import"./FSSpan-CIM7kD4T.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CrRcS0dW.js";import"./index-CVbvLUfJ.js";import"./group-BkbS6jLU.js";import"./VIcon-Bwb25Jjs.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./FSToggleSet-Cq4djG_w.js";import"./FSWrapGroup-WpMiwScQ.js";import"./VInput-CTdXMZc1.js";import"./density-DV2rsm8C.js";import"./FSBaseField-De38zAqj.js";import"./FSTextField-CU3c0uHo.js";import"./useRules-Bp52OV5s.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./VLabel-CIXHvRK9.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./rounded-Cr2z7dM5.js";import"./index-D7lp_nxB.js";import"./FSCheckbox-DDyIluf4.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./index-BPAdyE_c.js";import"./FSFadeOut-BD6t33PG.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./FSRadio-BKNXvH9G.js";import"./VSelect-Be5VttC5.js";import"./VList-DkWYCSoE.js";import"./border-C461qkgJ.js";import"./variant-DTSXvY1x.js";import"./VImg-4Iou7Fyq.js";import"./VMenu-DuByQwcd.js";const F=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:r}=u(),m=[{id:t.Map,icon:"mdi-map",label:r("ui.map-layer.map","Map")},{id:t.OpenStreetMap,icon:"mdi-map-plus",label:r("ui.map-layer.open-street-map","Open Street Map")},{id:t.Imagery,icon:"mdi-satellite",label:r("ui.map-layer.imagery","Imagery")},{id:t.Snow,icon:"mdi-snowflake",label:r("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,r,m,_,b,$){return M(),f(s,g({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":y(({item:p})=>[V(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(F,[["render",L]]),Pe={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},o={args:{modelValue:t.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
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
