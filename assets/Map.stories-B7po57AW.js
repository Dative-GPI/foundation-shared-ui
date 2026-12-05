import{aa as v,r as i,E as ee,bv as G,aw as ne,Y as ae,af as L,ar as oe,am as p,ag as y,ai as t,b as s,ak as $,F as A,au as R,an as h,ao as E,av as re,A as P}from"./iframe-m08o5kpZ.js";import{a as te}from"./properties-Qw-O9fbT.js";import{c as le,M as se,a as g,F as b}from"./FSMap-DrIz3SbM.js";import{_}from"./FSRow-B-YPupWd.js";import{C as M}from"./useColors-VFE5FEy3.js";import{a as f,M as u}from"./map-yNu9Ql5X.js";import{F as x}from"./FSCol-DAjYLgeg.js";import{_ as ie}from"./FSFadeOut-BH871G6E.js";import{_ as Z}from"./FSSpan-DvAfbAg3.js";import{_ as W}from"./FSButton-h8Qpb26F.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-DX_IczFk.js";import"./FSRouterLink-B5YKTMa9.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./VProgressCircular-Dez56JIs.js";import"./color-0cJ2hAOZ.js";import"./intersectionObserver-DKEwcNCo.js";import"./size-BGGIitHm.js";import"./FSDialog-VpWKl6C7.js";import"./FSText-CgOKhj6k.js";import"./useSlots-BVLtknpd.js";import"./VDialog-8uW94rY1.js";import"./VOverlay-BUTXUBx9.js";import"./easing-DY7PVvcf.js";import"./anchor-DFSB0mSO.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./transition-CFNV2pCy.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-De5zUlqo.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./FSIcon--LO4mLZP.js";import"./VIcon-D6xuc32a.js";import"./attrs-MHE5gvkP.js";const de=[{id:"3fb7ebf0-3227-4767-bb96-001384efdd57",label:"Le Mans GERAL",address:{formattedAddress:"Bd Marie et Alexandre Oyon, 72100 Le Mans, France",locality:"Le Mans",country:"France",latitude:47.9946047,longitude:.1907672,placeId:"EjJCb3VsZXZhcmQgTWFyaWUgZXQgQWxleGFuZHJlIE95b24sIExlIE1hbnMsIEZyYW5jZSIuKiwKFAoSCZdY4sE2j-JHEfQHbY7RQXwpEhQKEgkxqvMU0ojiRxF_4H1qTF0CaQ",placeLabel:"Boulevard Marie et Alexandre Oyon, Le Mans, France"}},{id:"83963f32-6bd5-453d-b271-2b5a41672966",label:"Dative GPI",icon:"mdi-laptop",color:M.Error,address:{formattedAddress:"100 rue de norvège, Colombier Saugnieu, France",locality:"Colombier Saugnieu",country:"France",latitude:45.71175,longitude:5.071489,placeId:"",placeLabel:"Dative, France"}},{id:"44e00e4b-ef50-4f88-9fb2-d94659ee5881",label:"Gerard Perrier Industrie",icon:"mdi-home",color:M.Primary,address:{formattedAddress:"160 rue de norvège, Colombier Saugnieu, France",locality:"Colombier Saugnieu",country:"France",latitude:45.71129,longitude:5.071729,placeId:"",placeLabel:"GPI, France"}},{id:"4a3ced7a-d7e7-4004-b40a-ed57fa45615d",label:"Seirel Automatismes SAS",icon:"mdi-snowflake",color:M.Error,address:{formattedAddress:"7 Rue Galilée, 69800 Saint-Priest, France",locality:"Saint-Priest",country:"France",latitude:45.682349,longitude:4.956942,placeId:"",placeLabel:"Seirel, France"}},{id:"0598187c-3c63-413c-bc82-86c279027955",label:"D.E.S. FRIUL DI MIEC",address:{formattedAddress:"Via Ermes di Colloredo, 33040 Salt UD, Italie",locality:"Salt",country:"Italie",latitude:46.1158765,longitude:13.2881119,placeId:"EjBWaWEgRXJtZXMgZGkgQ29sbG9yZWRvLCBQb3ZvbGV0dG8sIFVkaW5lLCBJdGFsaWUiLiosChQKEgl_rhjEJEp6RxGWfpMrWhzPkBIUChIJn70qOztKekcRlT3jhsw1_cY",placeLabel:"Via Ermes di Colloredo, Povoletto, Udine, Italie"}}],ue=v({name:"MapMultiLocationMap",setup(){const e=i(u.Imagery),a=i(f.Half),o=i(null),r=i(null);return{ColorEnum:M,bounds:r,currentLayer:e,locations:de,overlayMode:a,selectedLocationId:o}}}),ce={name:"FSMapMarkerClusterGroup",props:{expectedLayers:{type:Number,default:0,required:!1},disableClusteringAtZoom:{type:Number,default:17,required:!1}},emits:["update:bounds"],setup(e,{emit:a}){const o=ee(se);let r=!1;if(!o)throw new Error("FSMapMarkerClusterGroup must be used inside a FSMap component");if(!o.value)throw new Error("FSMapMarkerClusterGroup must be used inside a FSMap component with a map");const l=i(new G.MarkerClusterGroup({spiderfyOnMaxZoom:!1,showCoverageOnHover:!1,disableClusteringAtZoom:e.disableClusteringAtZoom,iconCreateFunction:function(n){return G.divIcon({html:le(n.getChildCount()),className:"fs-map-marker fs-map-cluster-marker",iconSize:[36,36],iconAnchor:[36/2,36/2]})}}));ae("markerClusterGroup",l);const c=()=>{if(!o.value)return;const n=l.value.getLayers();if(n.length===0&&r){o.value.removeLayer(l.value),r=!1;return}if(n.length===e.expectedLayers&&!r&&(l.value.addTo(o.value),r=!0),n.length===e.expectedLayers){const d=new G.LatLngBounds([]);for(const m of n)m.getBounds?d.extend(m.getBounds()):m.getLatLng&&d.extend(m.getLatLng());a("update:bounds",n.length>0?d:null)}};l.value.on("layeradd",c),l.value.on("layerremove",c),ne(()=>{o.value&&o.value.hasLayer(l.value)&&o.value.removeLayer(l.value)})}};function pe(e,a,o,r,l,c){return oe(e.$slots,"default")}const w=L(ce,[["render",pe]]);function me(e,a,o,r,l,c){return p(),y(b,{overlayMode:e.overlayMode,"onUpdate:overlayMode":a[1]||(a[1]=n=>e.overlayMode=n),currentLayer:e.currentLayer,"onUpdate:currentLayer":a[2]||(a[2]=n=>e.currentLayer=n),selectedLocationId:e.selectedLocationId,"onUpdate:selectedLocationId":a[3]||(a[3]=n=>e.selectedLocationId=n),bounds:e.bounds},{"overlay-body":t(()=>[s(_,{padding:"8px"},{default:t(()=>[s(Z,null,{default:t(()=>[h(E(e.$tr("ui.examples.custom-overlay-with-fade-out","Custom overlay with fade out")),1)]),_:1})]),_:1}),s(x,{height:"hug",style:{"min-height":"0"}},{default:t(()=>[s(ie,{height:"100%"},{default:t(()=>[s(x,{gap:"10px",padding:"8px"},{default:t(()=>[(p(),$(A,null,R(18,n=>s(Z,{key:n},{default:t(()=>[h(E(e.$tr("ui.examples.left-overlay","Left overlay")),1)]),_:1})),64))]),_:1})]),_:1})]),_:1})]),default:t(()=>[s(w,{"expected-layers":e.locations.length,"onUpdate:bounds":a[0]||(a[0]=n=>e.bounds=n)},{default:t(()=>[(p(!0),$(A,null,R(e.locations,n=>(p(),y(g,{key:n.id,variant:"location",icon:n.icon,color:n.color||e.ColorEnum.Primary,label:n.label,latlng:{lat:n.address.latitude,lng:n.address.longitude}},null,8,["icon","color","label","latlng"]))),128))]),_:1},8,["expected-layers"])]),_:1},8,["overlayMode","currentLayer","selectedLocationId","bounds"])}const ge=L(ue,[["render",me]]),be=`<template>
  <FSMap
    v-model:overlayMode="overlayMode"
    v-model:currentLayer="currentLayer"
    v-model:selectedLocationId="selectedLocationId"
    :bounds="bounds"
  >
    <FSMapMarkerClusterGroup
      :expected-layers="locations.length"
      @update:bounds="bounds = $event"
    >
      <FSMapMarker
        v-for="location in locations"
        :key="location.id"
        variant="location"
        :icon="location.icon"
        :color="location.color || ColorEnum.Primary"
        :label="location.label"
        :latlng="{ lat: location.address.latitude, lng: location.address.longitude }"
      />
    </FSMapMarkerClusterGroup>
    <template
      #overlay-body
    >
      <FSRow
        padding="8px"
      >
        <FSSpan>
          {{ $tr("ui.examples.custom-overlay-with-fade-out", "Custom overlay with fade out") }}
        </FSSpan>
      </FSRow>
      <FSCol
        height="hug"
        style="min-height: 0"
      >
        <FSFadeOut
          height="100%"
        >
          <FSCol
            gap="10px"
            padding="8px"
          >
            <FSSpan
              v-for="index in 18"
              :key="index"
            >
              {{ $tr("ui.examples.left-overlay", "Left overlay") }}
            </FSSpan>
          </FSCol>
        </FSFadeOut>
      </FSCol>
    </template>
  </FSMap>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { LatLngBounds } from "leaflet";

import { ColorEnum, MapLayers, MapOverlayPositions } from "@dative-gpi/foundation-shared-components/models";

const locations = [
  {
    id: "3fb7ebf0-3227-4767-bb96-001384efdd57",
    label: "Le Mans GERAL",
    address: {
      formattedAddress: "Bd Marie et Alexandre Oyon, 72100 Le Mans, France",
      locality: "Le Mans",
      country: "France",
      latitude: 47.9946047,
      longitude: 0.1907672,
      placeId: "EjJCb3VsZXZhcmQgTWFyaWUgZXQgQWxleGFuZHJlIE95b24sIExlIE1hbnMsIEZyYW5jZSIuKiwKFAoSCZdY4sE2j-JHEfQHbY7RQXwpEhQKEgkxqvMU0ojiRxF_4H1qTF0CaQ",
      placeLabel: "Boulevard Marie et Alexandre Oyon, Le Mans, France"
    }
  }, {
    id: "83963f32-6bd5-453d-b271-2b5a41672966",
    label: "Dative GPI",
    icon: "mdi-laptop",
    color: ColorEnum.Error,
    address: {
      formattedAddress: "100 rue de norvège, Colombier Saugnieu, France",
      locality: "Colombier Saugnieu",
      country: "France",
      latitude: 45.71175,
      longitude: 5.071489,
      placeId: "",
      placeLabel: "Dative, France"
    }
  },
  {
    id: "44e00e4b-ef50-4f88-9fb2-d94659ee5881",
    label: "Gerard Perrier Industrie",
    icon: "mdi-home",
    color: ColorEnum.Primary,
    address: {
      formattedAddress: "160 rue de norvège, Colombier Saugnieu, France",
      locality: "Colombier Saugnieu",
      country: "France",
      latitude: 45.71129,
      longitude: 5.071729,
      placeId: "",
      placeLabel: "GPI, France"
    }
  },
  {
    id: "4a3ced7a-d7e7-4004-b40a-ed57fa45615d",
    label: "Seirel Automatismes SAS",
    icon: "mdi-snowflake",
    color: ColorEnum.Error,
    address: {
      formattedAddress: "7 Rue Galilée, 69800 Saint-Priest, France",
      locality: "Saint-Priest",
      country: "France",
      latitude: 45.682349,
      longitude: 4.956942,
      placeId: "",
      placeLabel: "Seirel, France"
    }
  },
  {
    id: "0598187c-3c63-413c-bc82-86c279027955",
    label: "D.E.S. FRIUL DI MIEC",
    address: {
      formattedAddress: "Via Ermes di Colloredo, 33040 Salt UD, Italie",
      locality: "Salt",
      country: "Italie",
      latitude: 46.1158765,
      longitude: 13.2881119,
      placeId: "EjBWaWEgRXJtZXMgZGkgQ29sbG9yZWRvLCBQb3ZvbGV0dG8sIFVkaW5lLCBJdGFsaWUiLiosChQKEgl_rhjEJEp6RxGWfpMrWhzPkBIUChIJn70qOztKekcRlT3jhsw1_cY",
      placeLabel: "Via Ermes di Colloredo, Povoletto, Udine, Italie"
    }
  }
];

export default defineComponent({
  name: "MapMultiLocationMap",
  setup() {
    const currentLayer = ref(MapLayers.Imagery);
    const overlayMode = ref(MapOverlayPositions.Half);
    const selectedLocationId = ref<string | null>(null);
    const bounds = ref<LatLngBounds | null>(null);

    return {
      ColorEnum,
      bounds,
      currentLayer,
      locations,
      overlayMode,
      selectedLocationId
    };
  }
});
<\/script>
`,Me=v({name:"MapCustomPinMap",setup(){const e=i(u.Snow),a=[u.Map,u.Imagery,u.Snow,u.OpenStreetMap],o=i(null);return{allowedLayers:a,bounds:o,currentLayer:e}}});function ye(e,a,o,r,l,c){return p(),y(b,{currentLayer:e.currentLayer,"onUpdate:currentLayer":a[1]||(a[1]=n=>e.currentLayer=n),bounds:e.bounds,allowedLayers:e.allowedLayers,grayscale:!1,enableScrollWheelZoom:!0},{default:t(()=>[s(w,{"expected-layers":2,"onUpdate:bounds":a[0]||(a[0]=n=>e.bounds=n)},{default:t(()=>[s(g,{latlng:{lat:45.904565,lng:6.423869},selected:!0,label:e.$tr("ui.examples.centre-station","Centre station"),variant:"pin",to:{name:"About"}},null,8,["label"]),s(g,{latlng:{lat:45.915748,lng:6.469506},selected:!1,label:e.$tr("ui.examples.les-confins","Les confins"),variant:"pin",to:{name:"About"}},null,8,["label"])]),_:1})]),_:1},8,["currentLayer","bounds","allowedLayers"])}const fe=L(Me,[["render",ye]]),ve=`<template>
  <FSMap
    v-model:currentLayer="currentLayer"
    :bounds="bounds"
    :allowedLayers="allowedLayers"
    :grayscale="false"
    :enableScrollWheelZoom="true"
  >
    <FSMapMarkerClusterGroup
      :expected-layers="2"
      @update:bounds="bounds = $event"
    >
      <FSMapMarker
        :latlng="{ lat: 45.904565, lng: 6.423869 }"
        :selected="true"
        :label="$tr('ui.examples.centre-station', 'Centre station')"
        variant="pin"
        :to="{ name: 'About' }"
      />
      <FSMapMarker
        :latlng="{ lat: 45.915748, lng: 6.469506 }"
        :selected="false"
        :label="$tr('ui.examples.les-confins', 'Les confins')"
        variant="pin"
        :to="{ name: 'About' }"
      />
    </FSMapMarkerClusterGroup>
  </FSMap>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { LatLngBounds } from "leaflet";

import { MapLayers } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "MapCustomPinMap",
  setup() {
    const currentLayer = ref(MapLayers.Snow);
    const allowedLayers = [MapLayers.Map, MapLayers.Imagery, MapLayers.Snow, MapLayers.OpenStreetMap];
    const bounds = ref<LatLngBounds | null>(null);

    return {
      allowedLayers,
      bounds,
      currentLayer
    };
  }
});
<\/script>
`,Le=v({name:"MapClickablePinMap",setup(){const e=i(u.Map),a=i(null),o=i(null),r=i(10),l=i(null),c=(d,m)=>{o.value=[d.lat,d.lng],l.value=m};return{ColorEnum:M,bounds:a,center:o,currentLayer:e,selectedIndex:l,zoom:r,centerOn:c,zoomOn:(d,m)=>{r.value=15,c(d,m)}}}});function Se(e,a,o,r,l,c){return p(),y(b,{currentLayer:e.currentLayer,"onUpdate:currentLayer":a[5]||(a[5]=n=>e.currentLayer=n),bounds:e.bounds,center:e.center,"onUpdate:center":a[6]||(a[6]=n=>e.center=n),zoom:e.zoom,"onUpdate:zoom":a[7]||(a[7]=n=>e.zoom=n),enableScrollWheelZoom:!0},{default:t(()=>[s(w,{"expected-layers":3,"onUpdate:bounds":a[4]||(a[4]=n=>e.bounds=n)},{default:t(()=>[s(g,{latlng:{lat:45.904565,lng:6.423869},selected:e.selectedIndex===0,label:e.$tr("ui.examples.centre-station","Centre station"),variant:"pin",onClick:a[0]||(a[0]=n=>e.zoomOn(n.latlng,0))},null,8,["selected","label"]),s(g,{latlng:{lat:45.915748,lng:6.469506},selected:e.selectedIndex===1,color:e.ColorEnum.Success,label:e.$tr("ui.examples.les-confins","Les confins"),variant:"pin",onClick:a[1]||(a[1]=n=>e.centerOn(n.latlng,1))},null,8,["selected","color","label"]),s(g,{latlng:{lat:43.915748,lng:6.469506},selected:e.selectedIndex===2,color:e.ColorEnum.Primary,label:e.$tr("ui.examples.le-sud","Le sud"),variant:"pin",onClick:a[2]||(a[2]=n=>e.zoomOn(n.latlng,2)),onAuxclick:a[3]||(a[3]=n=>e.centerOn(n.latlng,2))},null,8,["selected","color","label"])]),_:1})]),_:1},8,["currentLayer","bounds","center","zoom"])}const Fe=L(Le,[["render",Se]]),Ce=`<template>
  <FSMap
    v-model:currentLayer="currentLayer"
    :bounds="bounds"
    v-model:center="center"
    v-model:zoom="zoom"
    :enableScrollWheelZoom="true"
  >
    <FSMapMarkerClusterGroup
      :expected-layers="3"
      @update:bounds="bounds = $event"
    >
      <FSMapMarker
        :latlng="{ lat: 45.904565, lng: 6.423869 }"
        :selected="selectedIndex === 0"
        :label="$tr('ui.examples.centre-station', 'Centre station')"
        variant="pin"
        @click="zoomOn($event.latlng, 0)"
      />
      <FSMapMarker
        :latlng="{ lat: 45.915748, lng: 6.469506 }"
        :selected="selectedIndex === 1"
        :color="ColorEnum.Success"
        :label="$tr('ui.examples.les-confins', 'Les confins')"
        variant="pin"
        @click="centerOn($event.latlng, 1)"
      />
      <FSMapMarker
        :latlng="{ lat: 43.915748, lng: 6.469506 }"
        :selected="selectedIndex === 2"
        :color="ColorEnum.Primary"
        :label="$tr('ui.examples.le-sud', 'Le sud')"
        variant="pin"
        @click="zoomOn($event.latlng, 2)"
        @auxclick="centerOn($event.latlng, 2)"
      />
    </FSMapMarkerClusterGroup>
  </FSMap>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { LatLngBounds, LatLngLiteral } from "leaflet";

import { ColorEnum, MapLayers } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "MapClickablePinMap",
  setup() {
    const currentLayer = ref(MapLayers.Map);
    const bounds = ref<LatLngBounds | null>(null);
    const center = ref<number[] | null>(null);
    const zoom = ref(10);
    const selectedIndex = ref<number | null>(null);

    const centerOn = (latlng: LatLngLiteral, index: number): void => {
      center.value = [latlng.lat, latlng.lng];
      selectedIndex.value = index;
    };

    const zoomOn = (latlng: LatLngLiteral, index: number): void => {
      zoom.value = 15;
      centerOn(latlng, index);
    };

    return {
      ColorEnum,
      bounds,
      center,
      currentLayer,
      selectedIndex,
      zoom,
      centerOn,
      zoomOn
    };
  }
});
<\/script>
`,B=[{latitude:47.9946047,longitude:.1907672},{latitude:45.71175,longitude:5.071489},{latitude:45.682349,longitude:4.956942},{latitude:46.1158765,longitude:13.2881119}],Ie=v({name:"MapGeneratePinMap",setup(){const e=i(u.Map),a=i(null),o=i([]);return{ColorEnum:M,bounds:a,currentLayer:e,pins:o,addRandomPin:()=>{const n=B[Math.floor(Math.random()*B.length)];o.value.push({id:re(),label:`Pin ${o.value.length+1}`,latitude:n.latitude+Math.random()*10-5,longitude:n.longitude+Math.random()*10-5})},removeFirstPin:()=>{o.value=o.value.slice(1)},removePin:n=>{o.value=o.value.filter(d=>d.id!==n)}}}});function ke(e,a,o,r,l,c){return p(),y(b,{currentLayer:e.currentLayer,"onUpdate:currentLayer":a[1]||(a[1]=n=>e.currentLayer=n),bounds:e.bounds,enableScrollWheelZoom:!0},{"overlay-body":t(()=>[s(W,{onClick:e.addRandomPin},{default:t(()=>[h(E(e.$tr("ui.examples.add-random-pin","Add Random Pin")),1)]),_:1},8,["onClick"]),s(W,{onClick:e.removeFirstPin},{default:t(()=>[h(E(e.$tr("ui.examples.remove-first-pin","Remove First Pin")),1)]),_:1},8,["onClick"])]),default:t(()=>[s(w,{"expected-layers":e.pins.length,"onUpdate:bounds":a[0]||(a[0]=n=>e.bounds=n)},{default:t(()=>[(p(!0),$(A,null,R(e.pins,n=>(p(),y(g,{key:n.id,latlng:{lat:n.latitude,lng:n.longitude},label:n.label,variant:"pin",color:e.ColorEnum.Error,onAuxclick:d=>e.removePin(n.id)},null,8,["latlng","label","color","onAuxclick"]))),128))]),_:1},8,["expected-layers"])]),_:1},8,["currentLayer","bounds"])}const he=L(Ie,[["render",ke]]),Ee=`<template>
  <FSMap
    v-model:currentLayer="currentLayer"
    :bounds="bounds"
    :enableScrollWheelZoom="true"
  >
    <template
      #overlay-body
    >
      <FSButton
        @click="addRandomPin"
      >
        {{ $tr("ui.examples.add-random-pin", "Add Random Pin") }}
      </FSButton>
      <FSButton
        @click="removeFirstPin"
      >
        {{ $tr("ui.examples.remove-first-pin", "Remove First Pin") }}
      </FSButton>
    </template>
    <FSMapMarkerClusterGroup
      :expected-layers="pins.length"
      @update:bounds="bounds = $event"
    >
      <FSMapMarker
        v-for="pin in pins"
        :key="pin.id"
        :latlng="{ lat: pin.latitude, lng: pin.longitude }"
        :label="pin.label"
        variant="pin"
        :color="ColorEnum.Error"
        @auxclick="removePin(pin.id)"
      />
    </FSMapMarkerClusterGroup>
  </FSMap>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { LatLngBounds } from "leaflet";

import { uuidv4 } from "@dative-gpi/bones-ui";
import { ColorEnum, MapLayers } from "@dative-gpi/foundation-shared-components/models";

interface Pin {
  id: string;
  label: string;
  latitude: number;
  longitude: number;
}

const origins = [
  { latitude: 47.9946047, longitude: 0.1907672 },
  { latitude: 45.71175, longitude: 5.071489 },
  { latitude: 45.682349, longitude: 4.956942 },
  { latitude: 46.1158765, longitude: 13.2881119 }
];

export default defineComponent({
  name: "MapGeneratePinMap",
  setup() {
    const currentLayer = ref(MapLayers.Map);
    const bounds = ref<LatLngBounds | null>(null);
    const pins = ref<Pin[]>([]);

    const addRandomPin = (): void => {
      const origin = origins[Math.floor(Math.random() * origins.length)];
      pins.value.push({
        id: uuidv4(),
        label: \`Pin \${pins.value.length + 1}\`,
        latitude: origin.latitude + Math.random() * 10 - 5,
        longitude: origin.longitude + Math.random() * 10 - 5
      });
    };

    const removePin = (id: string): void => {
      pins.value = pins.value.filter((pin) => pin.id !== id);
    };

    const removeFirstPin = (): void => {
      pins.value = pins.value.slice(1);
    };

    return {
      ColorEnum,
      bounds,
      currentLayer,
      pins,
      addRandomPin,
      removeFirstPin,
      removePin
    };
  }
});
<\/script>
`,pn={title:"Shared/Components/Map",component:b,tags:["autodocs"],argTypes:{...te(b),currentLayer:{control:"select",options:[u.Map,u.Imagery,u.Snow]},overlayMode:{control:"select",options:[f.Expand,f.Half,f.Collapse]}}},Pe=[{id:"3fb7ebf0-3227-4767-bb96-001384efdd57",label:"Le Mans GERAL",address:{formattedAddress:"Bd Marie et Alexandre Oyon, 72100 Le Mans, France",locality:"Le Mans",country:"France",latitude:47.9946047,longitude:.1907672,placeId:"EjJCb3VsZXZhcmQgTWFyaWUgZXQgQWxleGFuZHJlIE95b24sIExlIE1hbnMsIEZyYW5jZSIuKiwKFAoSCZdY4sE2j-JHEfQHbY7RQXwpEhQKEgkxqvMU0ojiRxF_4H1qTF0CaQ",placeLabel:"Boulevard Marie et Alexandre Oyon, Le Mans, France"},icon:null,color:null},{id:"83963f32-6bd5-453d-b271-2b5a41672966",label:"Dative GPI",icon:"mdi-laptop",color:"#FF0000",address:{formattedAddress:"100 rue de norvège, Colombier Saugnieu, France",locality:"Colombier Saugnieu",country:"France",latitude:45.71175,longitude:5.071489,placeId:"",placeLabel:"Dative, France"}},{id:"44e00e4b-ef50-4f88-9fb2-d94659ee5881",label:"Gerard Perrier Industrie",icon:"mdi-home",color:"primary",address:{formattedAddress:"160 rue de norvège, Colombier Saugnieu, France",locality:"Colombier Saugnieu",country:"France",latitude:45.71129,longitude:5.071729,placeId:"",placeLabel:"GPI, France"}},{id:"4a3ced7a-d7e7-4004-b40a-ed57fa45615d",label:"Seirel Automatismes SAS",icon:"mdi-snowflake",color:"#FF0000",address:{formattedAddress:"7 Rue Galilée, 69800 Saint-Priest, France",locality:"Saint-Priest",country:"France",latitude:45.682349,longitude:4.956942,placeId:"",placeLabel:"Seirel, France"}},{id:"0598187c-3c63-413c-bc82-86c279027955",label:"D.E.S. FRIUL DI MIEC",address:{formattedAddress:"Via Ermes di Colloredo, 33040 Salt UD, Italie",locality:"Salt",country:"Italie",latitude:46.1158765,longitude:13.2881119,placeId:"EjBWaWEgRXJtZXMgZGkgQ29sbG9yZWRvLCBQb3ZvbGV0dG8sIFVkaW5lLCBJdGFsaWUiLiosChQKEgl_rhjEJEp6RxGWfpMrWhzPkBIUChIJn70qOztKekcRlT3jhsw1_cY",placeLabel:"Via Ermes di Colloredo, Povoletto, Udine, Italie"}}],S={args:{overlayMode:f.Collapse,currentLayer:u.Map,height:"100%",width:"100%",grayscale:!1,showMyLocation:!0,showZoomButtons:!0,enableScrollWheelZoom:!0},render:e=>v({components:{FSMap:b,FSRow:_,FSMapMarker:g},inheritAttrs:!1,setup(){const a=i(Pe[0]);return{args:e,location:a,onNewClick:r=>{console.log(r),a.value.address.latitude=r.lat,a.value.address.longitude=r.lng}}},template:`
        <FSRow height="500px">
          <FSMap
            :center="[location.address.latitude, location.address.longitude]"
            @click:latlng="onNewClick"
            v-model:overlayMode="args.overlayMode"
            v-model:currentLayer="args.currentLayer"
            v-model:selectedLocationId="args.selectedLocationId"
            v-bind="args"
          >
            <FSMapMarker
              variant="location"
              :selected="true"
              :icon="location.icon"
              :color="location.color || 'primary'"
              :label="location.label"
              :latlng="{ lat: location.address.latitude, lng: location.address.longitude }"
            />
            <template #overlay-body>
              <FSRow>
                <span>Fixed header for the overlay</span>
              </FSRow>
            </template>
          </FSMap>
        </FSRow>
      `})},F={render:()=>P(ge),parameters:{controls:{disable:!0},docs:{source:{code:be}}}},C={render:()=>P(fe),parameters:{controls:{disable:!0},docs:{source:{code:ve}}}},I={render:()=>P(Fe),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},k={render:()=>P(he),parameters:{controls:{disable:!0},docs:{source:{code:Ee}}}},mn=["SingleLocationMap","MultiLocationMap","CustomPinMap","ClickablePinMap","GeneratePinMap"];var O,U,z;S.parameters={...S.parameters,docs:{...(O=S.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    overlayMode: MapOverlayPositions.Collapse,
    currentLayer: MapLayers.Map,
    height: '100%',
    width: '100%',
    grayscale: false,
    showMyLocation: true,
    showZoomButtons: true,
    enableScrollWheelZoom: true
  },
  render: (args) =>
    defineComponent({
      components: { FSMap, FSRow, FSMapMarker },
      inheritAttrs: false,
      setup() {
        const location = ref(locations[0]);

        const onNewClick = (event: any) => {
          console.log(event);
          location.value.address.latitude = event.lat;
          location.value.address.longitude = event.lng;
        };

        return { args, location, onNewClick };
      },
      template: \`
        <FSRow height="500px">
          <FSMap
            :center="[location.address.latitude, location.address.longitude]"
            @click:latlng="onNewClick"
            v-model:overlayMode="args.overlayMode"
            v-model:currentLayer="args.currentLayer"
            v-model:selectedLocationId="args.selectedLocationId"
            v-bind="args"
          >
            <FSMapMarker
              variant="location"
              :selected="true"
              :icon="location.icon"
              :color="location.color || 'primary'"
              :label="location.label"
              :latlng="{ lat: location.address.latitude, lng: location.address.longitude }"
            />
            <template #overlay-body>
              <FSRow>
                <span>Fixed header for the overlay</span>
              </FSRow>
            </template>
          </FSMap>
        </FSRow>
      \`,
    }),
}`,...(z=(U=S.parameters)==null?void 0:U.docs)==null?void 0:z.source}}};var Q,j,J;F.parameters={...F.parameters,docs:{...(Q=F.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => h(MapMultiLocationMap),
  parameters: { controls: { disable: true }, docs: { source: { code: MapMultiLocationMapSource } } }
}`,...(J=(j=F.parameters)==null?void 0:j.docs)==null?void 0:J.source}}};var H,V,D;C.parameters={...C.parameters,docs:{...(H=C.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => h(MapCustomPinMap),
  parameters: { controls: { disable: true }, docs: { source: { code: MapCustomPinMapSource } } }
}`,...(D=(V=C.parameters)==null?void 0:V.docs)==null?void 0:D.source}}};var K,X,Y;I.parameters={...I.parameters,docs:{...(K=I.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => h(MapClickablePinMap),
  parameters: { controls: { disable: true }, docs: { source: { code: MapClickablePinMapSource } } }
}`,...(Y=(X=I.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var T,q,N;k.parameters={...k.parameters,docs:{...(T=k.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(MapGeneratePinMap),
  parameters: { controls: { disable: true }, docs: { source: { code: MapGeneratePinMapSource } } }
}`,...(N=(q=k.parameters)==null?void 0:q.docs)==null?void 0:N.source}}};export{I as ClickablePinMap,C as CustomPinMap,k as GeneratePinMap,F as MultiLocationMap,S as SingleLocationMap,mn as __namedExportsOrder,pn as default};
