import{ag as c,U as u,ah as S,ai as y,ak as f,m as g,ao as M,b as V}from"./iframe-CpDIKE2Z.js";import{F as s}from"./FSSelectField-D99HLFPL.js";import{_ as l}from"./FSIcon-Cv5b5_mw.js";import{M as t}from"./map-CUwiJ7fn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-TnD9Fu3j.js";import"./FSCard-Ds5lcq4K.js";import"./FSRow-D5S1YHua.js";import"./css-jWT5Crki.js";import"./useBreakpoints-DKl2tYbW.js";import"./FSRouterLink-Dks8Xst3.js";import"./useColors-XCLOboem.js";import"./VProgressCircular-C-2cwn3Q.js";import"./color-BSsA12K0.js";import"./intersectionObserver-CXRPiDim.js";import"./size-Ch-ygs-7.js";import"./FSCol-DM-J39u1.js";import"./VDialog-DVDVuzKx.js";import"./VOverlay-BbSDkhdW.js";import"./easing-DY7PVvcf.js";import"./anchor-uh2kJOsq.js";import"./lazy-C2Ebb5Qb.js";import"./router-CtJoThph.js";import"./scopeId-DyA9QDIL.js";import"./transition-BWXIfkkm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-asC3KTIY.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./FSButton-BBG0Vx0J.js";import"./FSText-BYQC3Ic2.js";import"./useSlots-DX8zQT0g.js";import"./FSSpan-BxheYAw6.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-B0ZZC1ea.js";import"./index-DKawZ-AP.js";import"./group-Yu_s0qwh.js";import"./VIcon-CmS8jMLd.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSToggleSet-CyGP23wJ.js";import"./FSWrapGroup-BfNYhfLG.js";import"./VInput-DIv0MFvC.js";import"./density-mEOx1O6m.js";import"./FSBaseField-BBLEgP6r.js";import"./useRules-Br0PdBxG.js";import"./FSTextField-DEzcnsux.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./rounded-Bk_lWwAF.js";import"./index-D8nFqSiv.js";import"./FSCheckbox-EH6KnLE1.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./index-wFYRIKRa.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./FSRadio-CYJjJZsj.js";import"./VSelect-XmCefNUN.js";import"./VList-BNtbePWE.js";import"./border-D4RMkb9B.js";import"./variant-D6nKxsqG.js";import"./VImg-B9p2f7Ku.js";import"./VMenu-D8AKSLLQ.js";const F=c({name:"FSSelectMapLayer",components:{FSIcon:l,FSSelectField:s},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(e){const{$tr:r}=u(),m=[{id:t.Map,icon:"mdi-map",label:r("ui.map-layer.map","Map")},{id:t.OpenStreetMap,icon:"mdi-map-plus",label:r("ui.map-layer.open-street-map","Open Street Map")},{id:t.Imagery,icon:"mdi-satellite",label:r("ui.map-layer.imagery","Imagery")},{id:t.Snow,icon:"mdi-snowflake",label:r("ui.map-layer.snow","Snow ski map")}];return{props:e,items:m}}});function L(e,r,m,_,b,$){return M(),y(s,g({items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":f(({item:p})=>[V(l,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const d=S(F,[["render",L]]),Ne={title:"Shared/Components/Selects/SelectMapLayer",component:d,tags:["autodocs"]},o={args:{modelValue:t.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:d},setup(){return{args:e}},template:`
    <FSSelectedMapLayer
      v-model="args.modelValue"
      v-bind="args"
    />`})},Pe=["Default"];var a,i,n;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=o.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{o as Default,Pe as __namedExportsOrder,Ne as default};
