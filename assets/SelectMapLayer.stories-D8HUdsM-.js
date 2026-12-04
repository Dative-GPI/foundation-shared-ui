import{af as d,a4 as c,ag as u,ah as S,aj as F,m as y,an as g,ao as f,b as M}from"./iframe-C6XcUpek.js";import{F as V}from"./FSSelectField-CRAqsBuX.js";import{F as n}from"./FSIcon-BJ6xlTRl.js";import{M as o}from"./map-CTWJFtvV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-Du2tv76z.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSRouterLink-C1FAT5Cs.js";import"./useColors-B7w7mNm3.js";import"./VProgressCircular-DwdRW7VI.js";import"./color-tFOZ4N26.js";import"./intersectionObserver-3urkT1sl.js";import"./size-7DzDip6s.js";import"./FSCol-D0cfG9wp.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./anchor-DV1FndHI.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./transition-CmB_j7Dq.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./FSButton-B20F41Dg.js";import"./FSText-ByvVNocT.js";import"./useSlots-q4jxVzfx.js";import"./FSSpan-CZVQP_Q4.js";import"./VSlideGroup-CQDjKM_t.js";import"./index-CQnHMG20.js";import"./group-BZ-gnG0e.js";import"./VIcon-CP--Ny1S.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSToggleSet-uVJu7AKE.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./VInput-C4uvAjLJ.js";import"./density-BkucZmPB.js";import"./FSBaseField-BGcmCVNx.js";import"./FSTextField-CtG38UfA.js";import"./useRules-BEprJMJf.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./VLabel-oNnt0eYQ.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./rounded-BWTlvFTj.js";import"./index-CuNRufVb.js";import"./FSCheckbox-BmW6Tfkg.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./index-V1uoEC5M.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./FSRadio-fSTxarwk.js";import"./VSelect-WlgpYCHf.js";import"./VList-BwrI6rR0.js";import"./border-cN0-EFWs.js";import"./variant-D_kav9zF.js";import"./VImg-CSoXHrHq.js";import"./VDivider-Cnr9FD91.js";import"./VMenu-DkO-z7uz.js";const C=d({name:"FSSelectMapLayer",components:{FSIcon:n,FSSelectField:V},props:{modelValue:{type:[String,Array],required:!1}},emits:["update:modelValue"],setup(){const{$tr:e}=c();return{items:[{id:o.Map,icon:"mdi-map",label:e("ui.map-layer.map","Map")},{id:o.OpenStreetMap,icon:"mdi-map-plus",label:e("ui.map-layer.open-street-map","Open Street Map")},{id:o.Imagery,icon:"mdi-satellite",label:e("ui.map-layer.imagery","Imagery")},{id:o.Snow,icon:"mdi-snowflake",label:e("ui.map-layer.snow","Snow ski map")}]}}});function L(e,r,$,b,_,v){const l=g("FSSelectField");return f(),S(l,y({items:e.items,modelValue:e.$props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=p=>e.$emit("update:modelValue",p))},e.$attrs),{"item-prepend":F(({item:p})=>[M(n,{icon:p.icon},null,8,["icon"])]),_:1},16,["items","modelValue"])}const s=u(C,[["render",L]]),Ue={title:"Shared/Components/Selects/SelectMapLayer",component:s,tags:["autodocs"]},t={args:{modelValue:o.Map,multiple:!1},render:e=>({components:{FSSelectedMapLayer:s},setup(){return{args:e}},template:`
    <FSCol>
      <FSSelectedMapLayer
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},ze=["Variations"];var m,i,a;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(a=(i=t.parameters)==null?void 0:i.docs)==null?void 0:a.source}}};export{t as Variations,ze as __namedExportsOrder,Ue as default};
