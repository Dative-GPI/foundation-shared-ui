import{ad as v,r as c,c as C,Q as k,ae as $,af as V,ah as f,al as F,am as M,b as n,m as h,ak as P}from"./iframe-BA_5j3Yx.js";import{a as q}from"./properties-Qw-O9fbT.js";import{F as U,u as T}from"./FSAutoCompleteAddress-7AEiROxp.js";import O from"./FSNumberField-DJOlcFaK.js";import{a as j,F as B}from"./FSMap-BxopLipU.js";import{F as y}from"./FSRow-DXg4tkDj.js";import{F as b}from"./FSCol-DsQBcOF1.js";import{N as E}from"./rules-D0fAihRB.js";import{M as W}from"./map-pAmhXZx_.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./FSAutocompleteField-DsvAthjB.js";import"./FSSearchField-Bth37n9l.js";import"./FSTextField-CfNRjohq.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSSpan-B4FaiMu-.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./useColors-DoMEMiiA.js";import"./FSButton-KNHNJCt6.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSText-D7oq31NB.js";import"./FSIcon-VHWSg40z.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./index-BKzF_qPE.js";import"./transition-D8CuXEPr.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./density-CwoznOpw.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./anchor-BH1qGRT6.js";import"./rounded-FgSGa9rN.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B9PItuzT.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B8NMjeEA.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./dialog-transition-DRNlfdWm.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./VSlideGroup-BLW3G-H1.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSToggleSet-CrmvYCAB.js";import"./FSWrapGroup-VVMRxZQ6.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./index-CMzvHKHp.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./FSRadio-gHQ-ylu4.js";import"./VSelect-6cULGaKs.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VMenu-uGQ08lLr.js";import"./filter-DiBv2Dzq.js";import"./useAutocomplete-CBxaYYg5.js";import"./FSDialog-DDis1LZv.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-CSG9dFK0.js";import"./startOfDay-C4pDH4rb.js";function Z(e,o){let t=null,a=null;return(...l)=>(t&&(clearTimeout(t),t=null),a&&(a("debounced"),a=null),new Promise(m=>{new Promise((p,u)=>{t=setTimeout(p,o),a=u}).then(async()=>{m(await e(...l))})}))}const z=v({name:"FSMapAddressField",components:{FSAutoCompleteAddress:U,FSNumberField:O,FSMapMarker:B,FSMap:j,FSRow:y,FSCol:b},emits:["update:modelValue"],props:{label:{type:String,required:!0},icon:{type:String,required:!0},modelValue:{type:Object,required:!1}},setup(e,{emit:o}){const{reverseSearch:t}=T(),a=c(!1),l=c(null),m=c(null),s=c(W.Map),p=C(()=>e.modelValue?[e.modelValue.latitude,e.modelValue.longitude]:null),u=Z(t,500),d=async(r,i,R)=>{if(typeof r=="string"&&(r=parseFloat(r),isNaN(r))||typeof i=="string"&&(i=parseFloat(i),isNaN(i)))return;l.value=r,m.value=i;let S;if(a.value=!0,R)try{S=await u(r,i)}catch{return}else S=await t(r,i);o("update:modelValue",{...S,latitude:l.value,longitude:m.value}),a.value=!1};return k(()=>e.modelValue,r=>{r&&(l.value=r.latitude,m.value=r.longitude)},{immediate:!0}),{center:p,mapLayer:s,NumberRules:E,actualLatitude:l,actualLongitude:m,onNewLatLng:d}}});function D(e,o,t,a,l,m){const s=F("FSMapMarker"),p=F("FSMap"),u=F("FSAutoCompleteAddress"),d=F("FSNumberField");return M(),V(b,null,{default:f(()=>[n(p,h({lockZoomOnFlyTo:!0,center:e.center,"onUpdate:center":o[0]||(o[0]=r=>e.center=r),enableScrollWheelZoom:!0,showMyLocation:!0,zoom:5,currentLayer:e.mapLayer,"onUpdate:currentLayer":o[1]||(o[1]=r=>e.mapLayer=r),"onClick:latlng":o[2]||(o[2]=r=>e.onNewLatLng(r.lat,r.lng,!1))},e.$attrs),{default:f(()=>[e.actualLatitude&&e.actualLongitude?(M(),V(s,{key:0,label:e.$props.label,icon:e.$props.icon,latlng:{lat:e.actualLatitude,lng:e.actualLongitude},selected:!0},null,8,["label","icon","latlng"])):P("",!0)]),_:1},16,["center","currentLayer"]),n(b,null,{default:f(()=>[n(u,{maxWidth:null,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[3]||(o[3]=r=>e.$emit("update:modelValue",r))},null,8,["modelValue"]),n(y,null,{default:f(()=>[n(d,{label:e.$tr("ui.location.latitude","Latitude"),modelValue:e.actualLatitude,clearable:!1,rules:[e.NumberRules.max(90),e.NumberRules.min(-90),e.NumberRules.required()],"onUpdate:modelValue":o[4]||(o[4]=r=>e.onNewLatLng(r,e.actualLongitude??0,!0))},null,8,["label","modelValue","rules"]),n(d,{label:e.$tr("ui.location.longitude","Longitude"),modelValue:e.actualLongitude,clearable:!1,rules:[e.NumberRules.max(180),e.NumberRules.min(-180),e.NumberRules.required()],"onUpdate:modelValue":o[5]||(o[5]=r=>e.onNewLatLng(e.actualLatitude??0,r,!0))},null,8,["label","modelValue","rules"])]),_:1})]),_:1})]),_:1})}const L=$(z,[["render",D]]),yr={title:"Shared/Components/MapAddressField",component:L,tags:["autodocs"],argTypes:{...q(L)}},g={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>v({components:{FSMapAddressField:L,FSRow:y},inheritAttrs:!1,setup(){return{args:e}},template:`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      `})},Vr=["MapAddressField"];var N,A,w;g.parameters={...g.parameters,docs:{...(N=g.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    label: "",
    icon: "mdi-map-marker",
    color: "primary",
    modelValue: null
  },
  render: (args) =>
    defineComponent({
      components: { 
        FSMapAddressField,
        FSRow
      },
      inheritAttrs: false,
      setup() {
        return { args };
      },
      template: \`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      \`,
    }),
}`,...(w=(A=g.parameters)==null?void 0:A.docs)==null?void 0:w.source}}};export{g as MapAddressField,Vr as __namedExportsOrder,yr as default};
