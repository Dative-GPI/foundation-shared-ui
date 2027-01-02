import{ap as G,r as Z,aw as j,aD as b,ax as E,az as m,aB as M,F as H,aL as K,b as v,aE as Y,aF as J,n as Q,B as X,s as ee}from"./iframe-DE0PSNpF.js";import{u as te,_ as U}from"./FSStatusesCarousel-ET4WNuTo.js";import{F as _}from"./FSCol-SFln5q6S.js";import{_ as oe}from"./FSRow-4-fufKzE.js";import{_ as ne}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSStatus-BNbMsHCc.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./useColors-Fl1lmcuN.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./FSChip-KV5fKH1L.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSColor-C4Zz93R7.js";import"./FSMenu-CVtC-E_d.js";import"./VMenu-BeNx_Y0H.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./transition-CCN_XYGc.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSButton-C8y4Fd45.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-DS6CQtyL.js";import"./VWindowItem-F-GrX5if.js";import"./group-MUhr319V.js";import"./VBtn-DKRmqglV.js";import"./border-p01P-H_n.js";import"./density-D8tUBPLx.js";import"./elevation-DGIbz1Az.js";import"./rounded-DdyJDo-i.js";import"./variant-8ww4ZRAC.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./position-BY71hR0B.js";import"./index-DQCVmCfB.js";const se=[{id:"power",label:"Power",icon:"mdi-power-standby",color:"#33FF33"},{id:"door",label:"Door",icon:"mdi-door-closed",color:"#3366FF"},{id:"battery",label:"Battery",icon:"mdi-battery-high",color:"#33CC66"},{id:"light",label:"Light",icon:"mdi-lightbulb-on",color:"#FFCC33"}],y=(e,n,t)=>({label:e,modelStatuses:[...se.slice(0,n).map((s,r)=>({id:s.id,label:s.label,index:r,groupById:null,showDefault:!0,iconDefault:s.icon,colorDefault:s.color})),{id:"temperature",label:"Temperature",index:n,groupById:"zone",showDefault:!1}],deviceStatuses:t===0?[]:[{modelStatusId:"temperature",statusGroups:Array.from({length:t},(s,r)=>({label:`Zone ${r+1}`,groupByValue:`${r+1}`,icon:"mdi-thermometer",color:"#FF9933"}))}]}),re=G({name:"StatusesCarouselSize",setup(){const e=Z([y("Valve",2,0),y("Pump",4,5),y("Oven",1,8)]),{statusesPerPage:n,carouselWidth:t}=te(()=>e.value,6);return{statusesPerPage:n,carouselWidth:t,devices:e}}});function ae(e,n,t,s,r,u){return b(),E(_,{gap:"8px"},{default:m(()=>[(b(!0),M(H,null,K(e.devices,a=>(b(),E(oe,{align:"center-left",gap:"16px",wrap:!1,key:a.label},{default:m(()=>[v(_,{"data-carousel":"",style:{flex:"none"},width:e.carouselWidth},{default:m(()=>[v(U,{modelStatuses:a.modelStatuses,deviceStatuses:a.deviceStatuses,statusesPerPage:e.statusesPerPage},null,8,["modelStatuses","deviceStatuses","statusesPerPage"])]),_:2},1032,["width"]),v(ne,null,{default:m(()=>[Y(J(a.label),1)]),_:2},1024)]),_:2},1024))),128))]),_:1})}const ie=j(re,[["render",ae]]),le=`<template>
  <!-- Des équipements qui n'ont pas autant de statuts : leurs carrousels ont tous la place dont le plus large a besoin. -->
  <FSCol
    gap="8px"
  >
    <FSRow
      v-for="device in devices"
      align="center-left"
      gap="16px"
      :wrap="false"
      :key="device.label"
    >
      <FSCol
        data-carousel
        style="flex: none"
        :width="carouselWidth"
      >
        <FSStatusesCarousel
          :modelStatuses="device.modelStatuses"
          :deviceStatuses="device.deviceStatuses"
          :statusesPerPage="statusesPerPage"
        />
      </FSCol>
      <FSText>
        {{ device.label }}
      </FSText>
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { FSDeviceStatus, FSModelStatus } from "@dative-gpi/foundation-shared-components/models";
import { useStatusesCarouselSize } from "@dative-gpi/foundation-shared-components/composables";

const STATUSES = [
  { id: "power", label: "Power", icon: "mdi-power-standby", color: "#33FF33" },
  { id: "door", label: "Door", icon: "mdi-door-closed", color: "#3366FF" },
  { id: "battery", label: "Battery", icon: "mdi-battery-high", color: "#33CC66" },
  { id: "light", label: "Light", icon: "mdi-lightbulb-on", color: "#FFCC33" }
];

// Les statuts sans \`groupBy\` de l'équipement, puis sa température dans chacune de ses zones.
const deviceOf = (label: string, singles: number, zones: number) => ({
  label,
  modelStatuses: [
    ...STATUSES.slice(0, singles).map((status, index): FSModelStatus => ({
      id: status.id, label: status.label, index, groupById: null, showDefault: true, iconDefault: status.icon, colorDefault: status.color
    })),
    { id: "temperature", label: "Temperature", index: singles, groupById: "zone", showDefault: false }
  ],
  deviceStatuses: zones === 0 ? [] : [{
    modelStatusId: "temperature",
    statusGroups: Array.from({ length: zones }, (_, index) => ({
      label: \`Zone \${index + 1}\`, groupByValue: \`\${index + 1}\`, icon: "mdi-thermometer", color: "#FF9933"
    }))
  }] as FSDeviceStatus[]
});

export default defineComponent({
  name: "StatusesCarouselSize",
  setup() {
    const devices = ref([deviceOf("Valve", 2, 0), deviceOf("Pump", 4, 5), deviceOf("Oven", 1, 8)]);

    // Six statuts côte à côte au plus : les huit zones de « Oven » prennent deux pages.
    const { statusesPerPage, carouselWidth } = useStatusesCarouselSize(() => devices.value, 6);

    return {
      statusesPerPage,
      carouselWidth,
      devices
    };
  }
});
<\/script>
`;ee();const{expect:o,waitFor:x}=__STORYBOOK_MODULE_TEST__,R=[{id:"power",label:"Power",index:0,groupById:null,showDefault:!0,iconDefault:"mdi-power-standby",colorDefault:"#33FF33",visible:!0},{id:"door",label:"Door",index:1,groupById:null,showDefault:!0,iconDefault:"mdi-door-closed",colorDefault:"#3366FF",visible:!0},{id:"battery",label:"Battery",index:2,groupById:null,showDefault:!0,iconDefault:"mdi-battery-high",colorDefault:"#33CC66",visible:!0},{id:"light",label:"Light",index:3,groupById:null,showDefault:!0,iconDefault:"mdi-lightbulb-on",colorDefault:"#FFCC33",visible:!0}],ce={id:"temperature",label:"Temperature",index:4,groupById:"zone",groupByLabel:"Zone",showDefault:!1,iconDefault:null,colorDefault:null,visible:!0},ue=[{modelStatusId:"temperature",statusGroups:[{label:"Zone A",groupByValue:"A",value:"21",unit:"°C",icon:"mdi-thermometer",color:"#33CC66"},{label:"Zone B",groupByValue:"B",value:"35",unit:"°C",icon:"mdi-thermometer-alert",color:"#FF3333"},{label:"Zone C",groupByValue:"C",value:"4",unit:"°C",icon:"mdi-thermometer-low",color:"#3366FF"},{label:"Zone D",groupByValue:"D",value:"28",unit:"°C",icon:"mdi-thermometer-high",color:"#FFCC33"},{label:"Zone E",groupByValue:"E",value:null,unit:"°C",icon:"mdi-thermometer-off",color:"#999999"}]}],lt={title:"Shared/Components/DeviceOrganisations/StatusesCarousel",component:U,tags:["autodocs"],args:{modelStatuses:[...R,ce],deviceStatuses:ue}},p={},h={args:{statusesPerPage:3},play:async({canvasElement:e,userEvent:n})=>{const t=r=>e.querySelector(`.${r}`),s=[["mdi-power-standby","mdi-door-closed","mdi-battery-high"],["mdi-lightbulb-on"],["mdi-thermometer","mdi-thermometer-alert","mdi-thermometer-low"],["mdi-thermometer-high","mdi-thermometer-off"]];for(const[r,u]of s.entries()){for(const a of u)await x(()=>o(t(a)).toBeVisible());for(const a of s[r+1]??[])await o(t(a)).toBeNull();await n.click(t("mdi-chevron-right").closest("button"))}}},f={render:()=>X(ie),parameters:{controls:{disable:!0},docs:{source:{code:le}}},play:async({canvasElement:e,userEvent:n})=>{const t=[...e.querySelectorAll("[data-carousel]")],s=[[2],[4,5],[1,6,2]],r=l=>[...l].map(i=>i.getBoundingClientRect()).filter(i=>i.width>0),u=l=>["mdi-chevron-left","mdi-chevron-right"].map(i=>l.querySelector(`.${i}`).closest("button")),a=Object.getOwnPropertyDescriptor(window,"outerWidth"),B=l=>{Object.defineProperty(window,"outerWidth",l),window.dispatchEvent(new Event("resize"))},g=[];try{for(const l of[1400,414]){B({configurable:!0,value:l}),await Q(),g.push(t[0].clientWidth),await o(new Set(t.map(i=>i.clientWidth)).size).toBe(1),await o(t[0].querySelector(".mdi-chevron-right")).toBeNull();for(const[i,C]of s.entries()){const c=t[i],F=()=>u(c).map(d=>d.getBoundingClientRect().x),P=C.length>1?F():null;for(const d of C){const w=()=>r(c.querySelectorAll(".fs-color-icon"));if(await x(()=>o(w()).toHaveLength(d)),P!=null){const D=c.querySelector(".fs-window");await x(()=>o(getComputedStyle(D).overflow).toBe("visible")),await o(F()).toEqual(P),d===6&&await o(w().at(-1).right-w()[0].left).toBe(D.clientWidth),await n.click(u(c)[1])}await o(c.scrollWidth).toBe(c.clientWidth)}}}}finally{B(a)}await o(g[0]).toBeGreaterThan(g[1])}},S={args:{modelStatuses:R.slice(0,3),deviceStatuses:[],statusesPerPage:3},play:async({canvasElement:e})=>{for(const n of["mdi-power-standby","mdi-door-closed","mdi-battery-high"])await o(e.querySelector(`.${n}`)).toBeVisible();await o(e.querySelector(".mdi-chevron-left, .mdi-chevron-right")).toBeNull()}},ct=["Default","StatusesPerPage","CommonSize","StatusesOnOnePage"];var T,q,z;p.parameters={...p.parameters,docs:{...(T=p.parameters)==null?void 0:T.docs,source:{originalSource:"{}",...(z=(q=p.parameters)==null?void 0:q.docs)==null?void 0:z.source}}};var W,O,L;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    statusesPerPage: 3
  },
  play: async ({ canvasElement, userEvent }) => {
    const icon = (name: string) => canvasElement.querySelector(\`.\${name}\`);
    const pages = [
      ["mdi-power-standby", "mdi-door-closed", "mdi-battery-high"],
      ["mdi-lightbulb-on"],
      ["mdi-thermometer", "mdi-thermometer-alert", "mdi-thermometer-low"],
      ["mdi-thermometer-high", "mdi-thermometer-off"]
    ];
    for (const [index, names] of pages.entries()) {
      for (const name of names) {
        await waitFor(() => expect(icon(name)).toBeVisible());
      }
      // Une page n'est rendue qu'une fois affichée : la suivante n'existe pas encore.
      for (const name of pages[index + 1] ?? []) {
        await expect(icon(name)).toBeNull();
      }
      // Les statuts sont aussi des boutons (ils ouvrent leur menu) : la flèche se trouve par son chevron.
      await userEvent.click(icon("mdi-chevron-right")!.closest("button")!);
    }
  }
}`,...(L=(O=h.parameters)==null?void 0:O.docs)==null?void 0:L.source}}};var I,V,A;f.parameters={...f.parameters,docs:{...(I=f.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(StatusesCarouselSize),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusesCarouselSizeSource } } },
  play: async ({ canvasElement, userEvent }) => {
    const carousels = [...canvasElement.querySelectorAll<HTMLElement>("[data-carousel]")];
    // Le nombre de statuts de chaque page de chaque équipement, six au plus.
    const pages = [[2], [4, 5], [1, 6, 2]];

    const boxes = (elements: Iterable<Element>) => [...elements].map(element => element.getBoundingClientRect()).filter(box => box.width > 0);
    const arrows = (carousel: Element) => ["mdi-chevron-left", "mdi-chevron-right"].map(name => carousel.querySelector(\`.\${name}\`)!.closest("button")!);

    // La taille des icônes suit la largeur extérieure de la fenêtre (\`useBreakpoints\`), que l'on simule.
    const outerWidth = Object.getOwnPropertyDescriptor(window, "outerWidth")!;
    const resizeScreen = (descriptor: PropertyDescriptor) => {
      Object.defineProperty(window, "outerWidth", descriptor);
      window.dispatchEvent(new Event("resize"));
    };

    const widths: number[] = [];
    try {
      for (const screenWidth of [1400, 414]) {
        resizeScreen({ configurable: true, value: screenWidth });
        await nextTick();
        widths.push(carousels[0].clientWidth);
        await expect(new Set(carousels.map(carousel => carousel.clientWidth)).size).toBe(1);
        await expect(carousels[0].querySelector(".mdi-chevron-right")).toBeNull();

        for (const [index, counts] of pages.entries()) {
          const carousel = carousels[index];
          const positions = () => arrows(carousel).map(arrow => arrow.getBoundingClientRect().x);
          const firstPositions = counts.length > 1 ? positions() : null;
          for (const count of counts) {
            const statuses = () => boxes(carousel.querySelectorAll(".fs-color-icon"));
            await waitFor(() => expect(statuses()).toHaveLength(count));
            if (firstPositions != null) {
              const slider = carousel.querySelector(".fs-window")!;
              // \`FSWindow\` cache ce qui dépasse le temps de changer de page : une page trop large ne déborde qu'ensuite.
              await waitFor(() => expect(getComputedStyle(slider).overflow).toBe("visible"));
              await expect(positions()).toEqual(firstPositions);
              if (count === 6) {
                await expect(statuses().at(-1)!.right - statuses()[0].left).toBe(slider.clientWidth);
              }
              await userEvent.click(arrows(carousel)[1]);
            }
            await expect(carousel.scrollWidth).toBe(carousel.clientWidth);
          }
        }
      }
    }
    finally {
      resizeScreen(outerWidth);
    }
    // Les icônes ont bien changé de taille avec l'écran.
    await expect(widths[0]).toBeGreaterThan(widths[1]);
  }
}`,...(A=(V=f.parameters)==null?void 0:V.docs)==null?void 0:A.source}}};var $,k,N;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    modelStatuses: SINGLE_STATUSES.slice(0, 3),
    deviceStatuses: [],
    statusesPerPage: 3
  },
  play: async ({ canvasElement }) => {
    for (const name of ["mdi-power-standby", "mdi-door-closed", "mdi-battery-high"]) {
      await expect(canvasElement.querySelector(\`.\${name}\`)).toBeVisible();
    }
    await expect(canvasElement.querySelector(".mdi-chevron-left, .mdi-chevron-right")).toBeNull();
  }
}`,...(N=(k=S.parameters)==null?void 0:k.docs)==null?void 0:N.source}}};export{f as CommonSize,p as Default,S as StatusesOnOnePage,h as StatusesPerPage,ct as __namedExportsOrder,lt as default};
