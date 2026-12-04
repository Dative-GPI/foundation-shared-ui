import{af as v,r as c,c as C,Q as $,ag as k,ah as V,aj as f,an as F,ao as M,b as n,m as h,am as P}from"./iframe-Mi2eNX2m.js";import{a as q}from"./properties-Qw-O9fbT.js";import{F as U,u as T}from"./FSAutoCompleteAddress-Bcfe_L1j.js";import j from"./FSNumberField-BJVho2aT.js";import{a as O,F as B}from"./FSMap-iukSX2Nx.js";import{F as y}from"./FSRow-DwHOXwQy.js";import{F as b}from"./FSCol-BOD_w1bJ.js";import{N as E}from"./rules-BEFElvYU.js";import{M as W}from"./map-BA7yQcx4.js";import"./preload-helper-Dp1pzeXC.js";import"./address-CE2z3AEI.js";import"./FSAutocompleteField-K55yVdsJ.js";import"./FSSearchField-DEKxMiYQ.js";import"./FSTextField-D4hvv6fX.js";import"./FSBaseField-hVnOEn1q.js";import"./FSSpan-BB0fkNzc.js";import"./useBreakpoints-C_woxSra.js";import"./useSlots-SJVUhN_d.js";import"./useColors-ID7wYEyi.js";import"./FSButton-AWxWEMZe.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSText-nAnQandJ.js";import"./FSIcon-y6WkFsx5.js";import"./css-CPtEQI-m.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./FSCard-Bi3yHnRH.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./useRules-C18I3UL8.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./index-DzpMdIL-.js";import"./transition-Bz-WQG0V.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./density-DwCNQOys.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./anchor-q-uUiDsq.js";import"./rounded-SLYbuqW-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D61k8P8W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-KutvwFBR.js";import"./FSDialogMenu-15kfPiBA.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./dialog-transition-DVzKEBXs.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./VSlideGroup-Ojf8MK3G.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./filter-wUlvuFHk.js";import"./useAutocomplete-9Xs_JFyr.js";import"./FSDialog-CPo28q0K.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-0wJUjE-G.js";import"./startOfDay-C4pDH4rb.js";function Z(e,o){let t=null,a=null;return(...m)=>(t&&(clearTimeout(t),t=null),a&&(a("debounced"),a=null),new Promise(l=>{new Promise((p,u)=>{t=setTimeout(p,o),a=u}).then(async()=>{l(await e(...m))})}))}const z=v({name:"FSMapAddressField",components:{FSAutoCompleteAddress:U,FSNumberField:j,FSMapMarker:B,FSMap:O,FSRow:y,FSCol:b},emits:["update:modelValue"],props:{label:{type:String,required:!0},icon:{type:String,required:!0},modelValue:{type:Object,required:!1}},setup(e,{emit:o}){const{reverseSearch:t}=T(),a=c(!1),m=c(null),l=c(null),s=c(W.Map),p=C(()=>e.modelValue?[e.modelValue.latitude,e.modelValue.longitude]:null),u=Z(t,500),d=async(r,i,R)=>{if(typeof r=="string"&&(r=parseFloat(r),isNaN(r))||typeof i=="string"&&(i=parseFloat(i),isNaN(i)))return;m.value=r,l.value=i;let S;if(a.value=!0,R)try{S=await u(r,i)}catch{return}else S=await t(r,i);o("update:modelValue",{...S,latitude:m.value,longitude:l.value}),a.value=!1};return $(()=>e.modelValue,r=>{r&&(m.value=r.latitude,l.value=r.longitude)},{immediate:!0}),{center:p,mapLayer:s,NumberRules:E,actualLatitude:m,actualLongitude:l,onNewLatLng:d}}});function D(e,o,t,a,m,l){const s=F("FSMapMarker"),p=F("FSMap"),u=F("FSAutoCompleteAddress"),d=F("FSNumberField");return M(),V(b,null,{default:f(()=>[n(p,h({lockZoomOnFlyTo:!0,center:e.center,"onUpdate:center":o[0]||(o[0]=r=>e.center=r),enableScrollWheelZoom:!0,showMyLocation:!0,zoom:5,currentLayer:e.mapLayer,"onUpdate:currentLayer":o[1]||(o[1]=r=>e.mapLayer=r),"onClick:latlng":o[2]||(o[2]=r=>e.onNewLatLng(r.lat,r.lng,!1))},e.$attrs),{default:f(()=>[e.actualLatitude&&e.actualLongitude?(M(),V(s,{key:0,label:e.$props.label,icon:e.$props.icon,latlng:{lat:e.actualLatitude,lng:e.actualLongitude},selected:!0},null,8,["label","icon","latlng"])):P("",!0)]),_:1},16,["center","currentLayer"]),n(b,null,{default:f(()=>[n(u,{maxWidth:null,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[3]||(o[3]=r=>e.$emit("update:modelValue",r))},null,8,["modelValue"]),n(y,null,{default:f(()=>[n(d,{label:e.$tr("ui.location.latitude","Latitude"),modelValue:e.actualLatitude,clearable:!1,rules:[e.NumberRules.max(90),e.NumberRules.min(-90),e.NumberRules.required()],"onUpdate:modelValue":o[4]||(o[4]=r=>e.onNewLatLng(r,e.actualLongitude??0,!0))},null,8,["label","modelValue","rules"]),n(d,{label:e.$tr("ui.location.longitude","Longitude"),modelValue:e.actualLongitude,clearable:!1,rules:[e.NumberRules.max(180),e.NumberRules.min(-180),e.NumberRules.required()],"onUpdate:modelValue":o[5]||(o[5]=r=>e.onNewLatLng(e.actualLatitude??0,r,!0))},null,8,["label","modelValue","rules"])]),_:1})]),_:1})]),_:1})}const L=k(z,[["render",D]]),yr={title:"Shared/Components/MapAddressField",component:L,tags:["autodocs"],argTypes:{...q(L)}},g={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>v({components:{FSMapAddressField:L,FSRow:y},inheritAttrs:!1,setup(){return{args:e}},template:`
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
