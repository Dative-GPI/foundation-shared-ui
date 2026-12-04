import{ad as v,r as c,c as C,Q as k,ae as $,af as V,ah as f,al as F,am as M,b as n,m as h,ak as P}from"./iframe-DXtIDDGi.js";import{a as q}from"./properties-Qw-O9fbT.js";import{F as U,u as T}from"./FSAutoCompleteAddress-BmUZ3Ga_.js";import O from"./FSNumberField-D9hAfpaA.js";import{a as j,F as B}from"./FSMap-zJgvJcC7.js";import{F as y}from"./FSRow-BXvpFw5b.js";import{F as b}from"./FSCol-Xbj7V-5e.js";import{N as E}from"./rules-CxxbxMpd.js";import{M as W}from"./map-CcQ432Ex.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./FSAutocompleteField-Yd6VNC3J.js";import"./FSSearchField-D2zdwnAE.js";import"./FSTextField-ucnxP3l7.js";import"./FSBaseField-CicpQd_5.js";import"./FSSpan-Bp9Bjgpc.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./useColors-DbidNPa-.js";import"./FSButton-k88LjDrh.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSText-CvrXZ9l8.js";import"./FSIcon-DgFNltrl.js";import"./css-J5INed-7.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./FSCard-C4Y7iaLs.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./useRules-A47m6nC8.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./index-KqrmgjWc.js";import"./transition-9tt8Ko_E.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./density-DjRrwrpK.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cb9y5HRs.js";import"./FSDialogMenu-DKbIWEV3.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./dialog-transition-DtvWpDVb.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./VSlideGroup-D9-qW5T3.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./filter-CH2Jx9Qy.js";import"./useAutocomplete-C9gf1PjA.js";import"./FSDialog-DFRzElhV.js";import"./time-0W_jLT-5.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-TEzOQ1Eo.js";import"./startOfDay-C4pDH4rb.js";function Z(e,o){let t=null,a=null;return(...l)=>(t&&(clearTimeout(t),t=null),a&&(a("debounced"),a=null),new Promise(m=>{new Promise((p,u)=>{t=setTimeout(p,o),a=u}).then(async()=>{m(await e(...l))})}))}const z=v({name:"FSMapAddressField",components:{FSAutoCompleteAddress:U,FSNumberField:O,FSMapMarker:B,FSMap:j,FSRow:y,FSCol:b},emits:["update:modelValue"],props:{label:{type:String,required:!0},icon:{type:String,required:!0},modelValue:{type:Object,required:!1}},setup(e,{emit:o}){const{reverseSearch:t}=T(),a=c(!1),l=c(null),m=c(null),s=c(W.Map),p=C(()=>e.modelValue?[e.modelValue.latitude,e.modelValue.longitude]:null),u=Z(t,500),d=async(r,i,R)=>{if(typeof r=="string"&&(r=parseFloat(r),isNaN(r))||typeof i=="string"&&(i=parseFloat(i),isNaN(i)))return;l.value=r,m.value=i;let S;if(a.value=!0,R)try{S=await u(r,i)}catch{return}else S=await t(r,i);o("update:modelValue",{...S,latitude:l.value,longitude:m.value}),a.value=!1};return k(()=>e.modelValue,r=>{r&&(l.value=r.latitude,m.value=r.longitude)},{immediate:!0}),{center:p,mapLayer:s,NumberRules:E,actualLatitude:l,actualLongitude:m,onNewLatLng:d}}});function D(e,o,t,a,l,m){const s=F("FSMapMarker"),p=F("FSMap"),u=F("FSAutoCompleteAddress"),d=F("FSNumberField");return M(),V(b,null,{default:f(()=>[n(p,h({lockZoomOnFlyTo:!0,center:e.center,"onUpdate:center":o[0]||(o[0]=r=>e.center=r),enableScrollWheelZoom:!0,showMyLocation:!0,zoom:5,currentLayer:e.mapLayer,"onUpdate:currentLayer":o[1]||(o[1]=r=>e.mapLayer=r),"onClick:latlng":o[2]||(o[2]=r=>e.onNewLatLng(r.lat,r.lng,!1))},e.$attrs),{default:f(()=>[e.actualLatitude&&e.actualLongitude?(M(),V(s,{key:0,label:e.$props.label,icon:e.$props.icon,latlng:{lat:e.actualLatitude,lng:e.actualLongitude},selected:!0},null,8,["label","icon","latlng"])):P("",!0)]),_:1},16,["center","currentLayer"]),n(b,null,{default:f(()=>[n(u,{maxWidth:null,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[3]||(o[3]=r=>e.$emit("update:modelValue",r))},null,8,["modelValue"]),n(y,null,{default:f(()=>[n(d,{label:e.$tr("ui.location.latitude","Latitude"),modelValue:e.actualLatitude,clearable:!1,rules:[e.NumberRules.max(90),e.NumberRules.min(-90),e.NumberRules.required()],"onUpdate:modelValue":o[4]||(o[4]=r=>e.onNewLatLng(r,e.actualLongitude??0,!0))},null,8,["label","modelValue","rules"]),n(d,{label:e.$tr("ui.location.longitude","Longitude"),modelValue:e.actualLongitude,clearable:!1,rules:[e.NumberRules.max(180),e.NumberRules.min(-180),e.NumberRules.required()],"onUpdate:modelValue":o[5]||(o[5]=r=>e.onNewLatLng(e.actualLatitude??0,r,!0))},null,8,["label","modelValue","rules"])]),_:1})]),_:1})]),_:1})}const L=$(z,[["render",D]]),yr={title:"Shared/Components/MapAddressField",component:L,tags:["autodocs"],argTypes:{...q(L)}},g={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>v({components:{FSMapAddressField:L,FSRow:y},inheritAttrs:!1,setup(){return{args:e}},template:`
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
