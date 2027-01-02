import{s as C}from"./iframe-BNPwdpDM.js";import{_ as E}from"./FSStatusesCarousel-vG88NIVn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButton-If7Tyrs8.js";import"./FSRouterLink-CAS2BZex.js";import"./FSText-DeWK1YgR.js";import"./useColors-E_Q6oA-h.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useBreakpoints-eb6EQl02.js";import"./FSSpan-BkweY3rZ.js";import"./FSIcon-jVq2Stqv.js";import"./css-Cp3D1Kes.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./FSCard-DPHiPHiA.js";import"./FSRow-C7DTK866.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./FSCol-XFdQJ_Q2.js";import"./attrs-MHE5gvkP.js";import"./FSWindow-BU9zw14x.js";import"./VWindowItem-C4ZIYQeR.js";import"./group-BzeQckm9.js";import"./lazy-VRuvpWwm.js";import"./transition-cS2hT4Jz.js";import"./VBtn-BzQ9_tZh.js";import"./border-DXv5noI3.js";import"./density-DodmD8N_.js";import"./elevation-BRAlpqDz.js";import"./rounded-BrsMGifT.js";import"./variant-C0YOlNu4.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./position-BQ34b7QR.js";import"./router-CT941tmh.js";import"./index-CW-9kUM4.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSStatus-Dlg1nNZq.js";import"./FSChip-BtcAUQMe.js";import"./useDateFormat-BXyvkYEW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-CK8HbQa5.js";import"./FSMenu-DSvChK88.js";import"./VMenu-DE7lflCJ.js";import"./VOverlay-CoPB58nf.js";import"./easing-DY7PVvcf.js";import"./scopeId-C6Tcm7w0.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C04SYrL5.js";C();const{expect:t,waitFor:l}=__STORYBOOK_MODULE_TEST__,v=[{id:"power",label:"Power",index:0,groupById:null,showDefault:!0,iconDefault:"mdi-power-standby",colorDefault:"#33FF33",visible:!0},{id:"door",label:"Door",index:1,groupById:null,showDefault:!0,iconDefault:"mdi-door-closed",colorDefault:"#3366FF",visible:!0},{id:"battery",label:"Battery",index:2,groupById:null,showDefault:!0,iconDefault:"mdi-battery-high",colorDefault:"#33CC66",visible:!0},{id:"light",label:"Light",index:3,groupById:null,showDefault:!0,iconDefault:"mdi-lightbulb-on",colorDefault:"#FFCC33",visible:!0}],x={id:"temperature",label:"Temperature",index:4,groupById:"zone",groupByLabel:"Zone",showDefault:!1,iconDefault:null,colorDefault:null,visible:!0},F=[{modelStatusId:"temperature",statusGroups:[{label:"Zone A",groupByValue:"A",value:"21",unit:"°C",icon:"mdi-thermometer",color:"#33CC66"},{label:"Zone B",groupByValue:"B",value:"35",unit:"°C",icon:"mdi-thermometer-alert",color:"#FF3333"},{label:"Zone C",groupByValue:"C",value:"4",unit:"°C",icon:"mdi-thermometer-low",color:"#3366FF"},{label:"Zone D",groupByValue:"D",value:"28",unit:"°C",icon:"mdi-thermometer-high",color:"#FFCC33"},{label:"Zone E",groupByValue:"E",value:null,unit:"°C",icon:"mdi-thermometer-off",color:"#999999"}]}],_e={title:"Shared/Components/DeviceOrganisations/StatusesCarousel",component:E,tags:["autodocs"],args:{modelStatuses:[...v,x],deviceStatuses:F}},i={},a={args:{statusesPerPage:3},decorators:[()=>({template:'<div data-status-cell style="width: 150px; overflow: hidden"><story /></div>'})],play:async({canvasElement:o,userEvent:n})=>{const r=e=>o.querySelector(`.${e}`),m=o.querySelector("[data-status-cell]"),c=()=>["mdi-chevron-left","mdi-chevron-right"].map(e=>Math.round(r(e).closest("button").getBoundingClientRect().x)),u=[["mdi-power-standby","mdi-door-closed","mdi-battery-high"],["mdi-lightbulb-on"],["mdi-thermometer","mdi-thermometer-alert","mdi-thermometer-low"],["mdi-thermometer-high","mdi-thermometer-off"]];for(const e of u[0])await l(()=>t(r(e)).toBeVisible());const B=c();for(const e of u.slice(1)){await n.click(r("mdi-chevron-right").closest("button"));for(const D of e)await l(()=>t(r(D)).toBeVisible());await l(()=>t(getComputedStyle(o.querySelector(".fs-window")).overflow).toBe("visible")),await t(m.scrollWidth).toBe(m.clientWidth),await t(c()).toEqual(B)}}},s={args:{modelStatuses:v.slice(0,3),deviceStatuses:[],statusesPerPage:3},play:async({canvasElement:o})=>{for(const n of["mdi-power-standby","mdi-door-closed","mdi-battery-high"])await t(o.querySelector(`.${n}`)).toBeVisible();await t(o.querySelector(".mdi-chevron-left, .mdi-chevron-right")).toBeNull()}},qe=["Default","StatusesPerPage","StatusesOnOnePage"];var d,p,h;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(h=(p=i.parameters)==null?void 0:p.docs)==null?void 0:h.source}}};var g,f,w;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    statusesPerPage: 3
  },
  decorators: [() => ({ template: \`<div data-status-cell style="width: 150px; overflow: hidden"><story /></div>\` })],
  play: async ({ canvasElement, userEvent }) => {
    const icon = (name: string) => canvasElement.querySelector(\`.\${name}\`);
    const cell = canvasElement.querySelector<HTMLElement>("[data-status-cell]")!;
    // Les statuts sont aussi des boutons (ils ouvrent leur menu) : les flèches se trouvent par leur chevron.
    const arrows = () => ["mdi-chevron-left", "mdi-chevron-right"].map(name => Math.round(icon(name)!.closest("button")!.getBoundingClientRect().x));
    const pages = [
      ["mdi-power-standby", "mdi-door-closed", "mdi-battery-high"],
      ["mdi-lightbulb-on"],
      ["mdi-thermometer", "mdi-thermometer-alert", "mdi-thermometer-low"],
      ["mdi-thermometer-high", "mdi-thermometer-off"]
    ];

    for (const name of pages[0]) {
      await waitFor(() => expect(icon(name)).toBeVisible());
    }
    const firstArrows = arrows();
    for (const names of pages.slice(1)) {
      await userEvent.click(icon("mdi-chevron-right")!.closest("button")!);
      for (const name of names) {
        await waitFor(() => expect(icon(name)).toBeVisible());
      }
      // \`FSWindow\` cache ce qui dépasse le temps de changer de page : une page trop large ne déborde qu'ensuite.
      await waitFor(() => expect(getComputedStyle(canvasElement.querySelector(".fs-window")!).overflow).toBe("visible"));
      await expect(cell.scrollWidth).toBe(cell.clientWidth);
      await expect(arrows()).toEqual(firstArrows);
    }
  }
}`,...(w=(f=a.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};var b,y,S;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(S=(y=s.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};export{i as Default,s as StatusesOnOnePage,a as StatusesPerPage,qe as __namedExportsOrder,_e as default};
