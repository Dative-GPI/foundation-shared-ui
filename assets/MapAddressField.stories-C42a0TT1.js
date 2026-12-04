import{af as v,r as c,c as C,Q as k,ag as $,ah as V,aj as f,an as F,ao as M,b as n,m as h,am as P}from"./iframe-BA4YvDXV.js";import{a as q}from"./properties-Qw-O9fbT.js";import{F as U,u as T}from"./FSAutoCompleteAddress-Cn_kMIgs.js";import j from"./FSNumberField-BLfayddN.js";import{a as O,F as B}from"./FSMap-Belyln3y.js";import{F as y}from"./FSRow-CXpG3h5N.js";import{F as b}from"./FSCol-BkhUY45U.js";import{N as E}from"./rules-C08CLADI.js";import{M as W}from"./map-I6VP8-Fw.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./FSAutocompleteField-CY_tekhM.js";import"./FSSearchField-BfwWL2AK.js";import"./FSTextField-DLxNFMCw.js";import"./FSBaseField-9KDtNB4R.js";import"./FSSpan-C8ID-C0D.js";import"./useBreakpoints-uE1swXB9.js";import"./useSlots-DGj2SLml.js";import"./useColors-Qw2_e5NM.js";import"./FSButton-Dr79wryi.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./FSIcon-BAj-WuY7.js";import"./css-Dv8y04Ht.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./index-TAvX5UWw.js";import"./transition-9__N8JpF.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./density-DK8SSnBf.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";import"./FSDialogMenu-Coa6YlMq.js";import"./VDialog-HXq2c-k3.js";import"./VOverlay-C7yA1o7r.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./dialog-transition-0CrSdrYN.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./VSlideGroup-B0fOBuHd.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSToggleSet-DQxmv4ti.js";import"./FSWrapGroup-B9P7ZWms.js";import"./FSCheckbox-CUbUlTBh.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./index-BDQp_OpT.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./FSRadio-mVKfT0-p.js";import"./VSelect-qHV6nsSn.js";import"./VList-9fCtfHhM.js";import"./border-CO7FqMSb.js";import"./variant-DI8eInup.js";import"./VImg-BcS9Qjd9.js";import"./VDivider-B0LXxBVY.js";import"./VMenu-aX5G9uH9.js";import"./filter-CD4OMRSh.js";import"./useAutocomplete-BlqdntrD.js";import"./FSDialog-BH6Zg2Hn.js";import"./time-1C_CspYN.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-CijxMPA1.js";import"./startOfDay-C4pDH4rb.js";function Z(e,o){let t=null,a=null;return(...m)=>(t&&(clearTimeout(t),t=null),a&&(a("debounced"),a=null),new Promise(l=>{new Promise((p,u)=>{t=setTimeout(p,o),a=u}).then(async()=>{l(await e(...m))})}))}const z=v({name:"FSMapAddressField",components:{FSAutoCompleteAddress:U,FSNumberField:j,FSMapMarker:B,FSMap:O,FSRow:y,FSCol:b},emits:["update:modelValue"],props:{label:{type:String,required:!0},icon:{type:String,required:!0},modelValue:{type:Object,required:!1}},setup(e,{emit:o}){const{reverseSearch:t}=T(),a=c(!1),m=c(null),l=c(null),s=c(W.Map),p=C(()=>e.modelValue?[e.modelValue.latitude,e.modelValue.longitude]:null),u=Z(t,500),d=async(r,i,R)=>{if(typeof r=="string"&&(r=parseFloat(r),isNaN(r))||typeof i=="string"&&(i=parseFloat(i),isNaN(i)))return;m.value=r,l.value=i;let S;if(a.value=!0,R)try{S=await u(r,i)}catch{return}else S=await t(r,i);o("update:modelValue",{...S,latitude:m.value,longitude:l.value}),a.value=!1};return k(()=>e.modelValue,r=>{r&&(m.value=r.latitude,l.value=r.longitude)},{immediate:!0}),{props:e,center:p,mapLayer:s,NumberRules:E,actualLatitude:m,actualLongitude:l,onNewLatLng:d}}});function D(e,o,t,a,m,l){const s=F("FSMapMarker"),p=F("FSMap"),u=F("FSAutoCompleteAddress"),d=F("FSNumberField");return M(),V(b,null,{default:f(()=>[n(p,h({lockZoomOnFlyTo:!0,center:e.center,"onUpdate:center":o[0]||(o[0]=r=>e.center=r),enableScrollWheelZoom:!0,showMyLocation:!0,zoom:5,currentLayer:e.mapLayer,"onUpdate:currentLayer":o[1]||(o[1]=r=>e.mapLayer=r),"onClick:latlng":o[2]||(o[2]=r=>e.onNewLatLng(r.lat,r.lng,!1))},e.$attrs),{default:f(()=>[e.actualLatitude&&e.actualLongitude?(M(),V(s,{key:0,label:e.props.label,icon:e.props.icon,latlng:{lat:e.actualLatitude,lng:e.actualLongitude},selected:!0},null,8,["label","icon","latlng"])):P("",!0)]),_:1},16,["center","currentLayer"]),n(b,null,{default:f(()=>[n(u,{maxWidth:null,modelValue:e.props.modelValue,"onUpdate:modelValue":o[3]||(o[3]=r=>e.$emit("update:modelValue",r))},null,8,["modelValue"]),n(y,null,{default:f(()=>[n(d,{label:e.$tr("ui.location.latitude","Latitude"),modelValue:e.actualLatitude,clearable:!1,rules:[e.NumberRules.max(90),e.NumberRules.min(-90),e.NumberRules.required()],"onUpdate:modelValue":o[4]||(o[4]=r=>e.onNewLatLng(r,e.actualLongitude??0,!0))},null,8,["label","modelValue","rules"]),n(d,{label:e.$tr("ui.location.longitude","Longitude"),modelValue:e.actualLongitude,clearable:!1,rules:[e.NumberRules.max(180),e.NumberRules.min(-180),e.NumberRules.required()],"onUpdate:modelValue":o[5]||(o[5]=r=>e.onNewLatLng(e.actualLatitude??0,r,!0))},null,8,["label","modelValue","rules"])]),_:1})]),_:1})]),_:1})}const L=$(z,[["render",D]]),yr={title:"Shared/Components/MapAddressField",component:L,tags:["autodocs"],argTypes:{...q(L)}},g={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>v({components:{FSMapAddressField:L,FSRow:y},inheritAttrs:!1,setup(){return{args:e}},template:`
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
