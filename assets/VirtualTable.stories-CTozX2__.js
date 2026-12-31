import{ah as h,am as X,at as Z,an as ee,ap as x,b as te,r as ie,au as re,av as se,B as ae,s as de}from"./iframe-t61Uw_wq.js";import{u as ce,v as pe}from"./visibility-435H74pI.js";import{_ as g}from"./FSVirtualTableUI-CS6KwClb.js";import{C as T}from"./useColors-CDZmJYrK.js";import{_ as ue}from"./FSChip-G8ZJsiq2.js";import{_ as me}from"./FSText-nVm17Fai.js";import"./preload-helper-Dp1pzeXC.js";import"./FSVirtualGrid-BZp1bV3s.js";import"./FSFadeOut-BdgjL3bs.js";import"./useBreakpoints-DEqbQhD1.js";import"./css-BSHvCbFd.js";import"./FSCol-Cd028VgW.js";import"./cssVars-Df80_vAn.js";import"./index-sRNaK4U3.js";import"./FSFilterButton-c3rxmKJk.js";import"./FSSearchField-C5wJ3yoM.js";import"./FSTextField-Chtw2UzX.js";import"./FSBaseField-DASBNasu.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSRow-COLt22nu.js";import"./useRules-DlGsDjNf.js";import"./VInput-DKV57nUl.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./index-DlWtMRhC.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./FSButton-CuKpbHj0.js";import"./FSRouterLink-DfAU4slr.js";import"./FSIcon-CIeoubGq.js";import"./FSCard-XBZ6n8AG.js";import"./VProgressCircular-BXss7C5q.js";import"./intersectionObserver-Bn79pqEF.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./forwardRefs-C-GTDzx5.js";import"./index-r4WpFvsW.js";import"./props-CkbQL5BV.js";import"./FSDivider-Di3KAhkh.js";import"./FSMenu-CmDdMMV7.js";import"./VMenu-B65fJ57W.js";import"./VOverlay-D2rmqGIU.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./dialog-transition-Cy5oGBWX.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";const ve=h({name:"VirtualTableCellSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Status",value:"status",index:1,hidden:!1,width:160}],t=Array.from({length:200},(n,l)=>({id:l.toString(),label:`Device ${l+1}`,status:l%3===0?"Offline":"Online",statusColor:l%3===0?T.Error:T.Success}));return{headers:e,devices:t}}});function we(e,t,n,l,d,i){return Z(),ee(g,{headers:e.headers,items:e.devices,height:400},{"item.status":x(({item:o})=>[te(ue,{label:o.status,color:o.statusColor},null,8,["label","color"])]),_:1},8,["headers","items"])}const be=X(ve,[["render",we]]),fe=`<template>
  <FSVirtualTableUI
    :headers="headers"
    :items="devices"
    :height="400"
  >
    <template
      #item.status="{ item }"
    >
      <FSChip
        :label="item.status"
        :color="item.statusColor"
      />
    </template>
  </FSVirtualTableUI>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum, type FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualTableCellSlot",
  setup() {
    const headers: FSDataTableColumn[] = [
      { text: "Label", value: "label", index: 0, hidden: false },
      { text: "Status", value: "status", index: 1, hidden: false, width: 160 }
    ];
    const devices = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: \`Device \${index + 1}\`,
      status: index % 3 === 0 ? "Offline" : "Online",
      statusColor: index % 3 === 0 ? ColorEnum.Error : ColorEnum.Success
    }));

    return {
      headers,
      devices
    };
  }
});
<\/script>
`,ye=h({name:"VirtualTableFilterSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Model",value:"model",index:1,hidden:!1,filterable:!0}],t=Array.from({length:200},(d,i)=>({id:i.toString(),label:`Device ${i+1}`,model:i%2===0?"Pump":"Valve"})),n=ie({model:[{value:"Pump",text:"Pump",hidden:!1},{value:"Valve",text:"Valve",hidden:!1}]});return{headers:e,devices:t,filters:n,labels:{Pump:"Pump, 100 devices",Valve:"Valve, 100 devices"}}}});function he(e,t,n,l,d,i){return Z(),ee(g,{headers:e.headers,items:e.devices,height:400,filters:e.filters,"onUpdate:filters":t[0]||(t[0]=o=>e.filters=o)},{"filter.model":x(({filter:o})=>[te(me,null,{default:x(()=>[re(se(e.labels[o.value]),1)]),_:2},1024)]),_:1},8,["headers","items","filters"])}const Be=X(ye,[["render",he]]),xe=`<template>
  <FSVirtualTableUI
    :headers="headers"
    :items="devices"
    :height="400"
    v-model:filters="filters"
  >
    <template
      #filter.model="{ filter }"
    >
      <FSText>
        {{ labels[filter.value] }}
      </FSText>
    </template>
  </FSVirtualTableUI>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import type { TableFilters } from "@dative-gpi/foundation-shared-components/composables";

export default defineComponent({
  name: "VirtualTableFilterSlot",
  setup() {
    const headers: FSDataTableColumn[] = [
      { text: "Label", value: "label", index: 0, hidden: false },
      { text: "Model", value: "model", index: 1, hidden: false, filterable: true }
    ];
    const devices = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: \`Device \${index + 1}\`,
      model: index % 2 === 0 ? "Pump" : "Valve"
    }));

    // Les valeurs du filtre, que la liste fournit, et ce que le slot affiche pour chacune.
    const filters = ref<TableFilters>({
      model: [{ value: "Pump", text: "Pump", hidden: false }, { value: "Valve", text: "Valve", hidden: false }]
    });
    const labels: Record<string, string> = {
      Pump: "Pump, 100 devices",
      Valve: "Valve, 100 devices"
    };

    return {
      headers,
      devices,
      filters,
      labels
    };
  }
});
<\/script>
`;de();const{expect:a,fn:s,screen:r,waitFor:B}=__STORYBOOK_MODULE_TEST__,ge=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1}],C=Array.from({length:1e3},(e,t)=>({id:t.toString(),label:`Device ${t+1}`,code:`D-${t+1}`,model:t%2===0?"Pump":"Valve"})),ne=[{text:"Label",value:"label",index:0,hidden:!1,sortable:!0},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1,filterable:!0}],le={model:[{value:"Pump",text:"Pump",hidden:!1},{value:"Valve",text:"Valve",hidden:!1}]},At={title:"Shared/Components/Lists/VirtualTable",component:g,tags:["autodocs","!manifest"],args:{headers:ge,items:C,height:400}},c={args:{"onUpdate:range":s()},play:async({canvas:e,args:t})=>{await a(await e.findByText("Device 1")).toBeVisible(),await a(e.queryByText("Device 1000")).toBeNull(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","1001"),await B(()=>a(t["onUpdate:range"]).toHaveBeenLastCalledWith({first:0,end:e.getAllByRole("row").length-1}))}},p={args:{items:[],loading:!0},play:async({canvas:e})=>{await a(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull()}},u={args:{items:[]},play:async({canvas:e})=>{await a(e.getByText("No data")).toBeVisible(),await a(e.getAllByRole("columnheader")).toHaveLength(3)}},m={args:{items:C.map((e,t)=>t>1&&t<6?null:e)},play:async({canvas:e})=>{const t=(await e.findByText("Device 7")).closest("[role=row]");await a(t).toHaveAttribute("aria-rowindex","8"),await a(e.getAllByRole("row",{busy:!0})).toHaveLength(4),await a(e.queryAllByRole("alert")).toEqual([])}},v={args:{headers:[{text:"Label",value:"label",index:1,hidden:!1},{text:"Code",value:"code",index:2,hidden:!0},{text:"Model",value:"model",index:0,hidden:!1}]},play:async({canvas:e})=>{await a(e.getAllByRole("columnheader").map(t=>{var n;return(n=t.textContent)==null?void 0:n.trim()})).toEqual(["Model","Label"])}},w={render:()=>h({inheritAttrs:!1,render:()=>ae(be)}),parameters:{controls:{disable:!0},docs:{source:{code:fe}}},play:async({canvas:e})=>{await a((await e.findAllByText("Offline"))[0]).toBeVisible()}},b={args:{headers:ne,items:C.slice(0,100),filters:le,"onUpdate:search":s(),"onUpdate:filters":s(),"onUpdate:sortBy":s(),"onUpdate:range":s()},play:async({canvas:e,args:t,userEvent:n})=>{const l=()=>e.getAllByRole("row").slice(1).map(oe=>oe.textContent),d=await e.findByText("Device 1"),i=l();await n.type(e.getByRole("textbox"),"7"),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:search"]).toHaveBeenCalledWith("7"),await n.click(e.getByRole("button",{name:"Model: All visible"})),await n.click(await ce(await r.findByRole("button",{name:"Valve"}))),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledWith({model:[{value:"Pump",text:"Pump",hidden:!0},{value:"Valve",text:"Valve",hidden:!1}]}),await n.keyboard("{Escape}"),await a(await e.findByRole("button",{name:"Model: 1 visible"})).toBeVisible();const o=e.getByRole("button",{name:"Label"});await n.click(o),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"asc"}),await a(e.getAllByRole("columnheader")[0]).toHaveAttribute("aria-sort","ascending"),await n.click(o),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"}),await a(e.getAllByRole("columnheader")[0]).toHaveAttribute("aria-sort","descending"),await n.click(o),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3),await a(e.getAllByRole("columnheader")[0]).not.toHaveAttribute("aria-sort"),await a(l()).toEqual(i),pe(d).scrollTop=2e3,await B(()=>a(e.queryByText("Device 1")).toBeNull()),await a(t["onUpdate:range"]).not.toHaveBeenLastCalledWith(a.objectContaining({first:0})),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1)}},f={args:{headers:ne,filters:le},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Model: All visible"})),await B(()=>a(r.getByRole("button",{name:"Pump"})).toBeVisible()),await a(r.getByRole("button",{name:"Valve"})).toBeVisible(),await a(r.getByRole("button",{name:"All values"})).toBeVisible()}},y={render:()=>h({inheritAttrs:!1,render:()=>ae(Be)}),parameters:{controls:{disable:!0},docs:{source:{code:xe}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Model: All visible"})),await B(()=>a(r.getByText("Pump, 100 devices")).toBeVisible()),await a(r.getByText("Valve, 100 devices")).toBeVisible()}},Ht=["Default","Loading","Empty","RowsNotReceived","HiddenAndMovedColumns","CellSlot","Events","FilterValues","FilterSlot"];var V,S,R;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    "onUpdate:range": fn()
  },
  play: async ({ canvas, args }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1001");
    await waitFor(() => expect(args["onUpdate:range"]).toHaveBeenLastCalledWith({ first: 0, end: canvas.getAllByRole("row").length - 1 }));
  }
}`,...(R=(S=c.parameters)==null?void 0:S.docs)==null?void 0:R.source}}};var A,H,U;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    items: [],
    loading: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
  }
}`,...(U=(H=p.parameters)==null?void 0:H.docs)==null?void 0:U.source}}};var F,L,_;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    items: []
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No data")).toBeVisible();
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(3);
  }
}`,...(_=(L=u.parameters)==null?void 0:L.docs)==null?void 0:_.source}}};var E,k,D;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    items: devices.map((device, index) => index > 1 && index < 6 ? null : device)
  },
  play: async ({ canvas }) => {
    const row = (await canvas.findByText("Device 7")).closest("[role=row]");
    await expect(row).toHaveAttribute("aria-rowindex", "8");
    await expect(canvas.getAllByRole("row", { busy: true })).toHaveLength(4);
    // Un lecteur d'écran n'annonce pas une alerte de chargement par ligne.
    await expect(canvas.queryAllByRole("alert")).toEqual([]);
  }
}`,...(D=(k=m.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var P,M,q;v.parameters={...v.parameters,docs:{...(P=v.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    headers: [
      { text: "Label", value: "label", index: 1, hidden: false },
      { text: "Code", value: "code", index: 2, hidden: true },
      { text: "Model", value: "model", index: 0, hidden: false }
    ]
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["Model", "Label"]);
  }
}`,...(q=(M=v.parameters)==null?void 0:M.docs)==null?void 0:q.source}}};var $,N,W;w.parameters={...w.parameters,docs:{...($=w.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableCellSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableCellSlotSource } } },
  play: async ({ canvas }) => {
    await expect((await canvas.findAllByText("Offline"))[0]).toBeVisible();
  }
}`,...(W=(N=w.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var O,I,j;b.parameters={...b.parameters,docs:{...(O=b.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    items: devices.slice(0, 100),
    filters: modelFilters,
    "onUpdate:search": fn(),
    "onUpdate:filters": fn(),
    "onUpdate:sortBy": fn(),
    "onUpdate:range": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const shownRows = () => canvas.getAllByRole("row").slice(1).map(row => row.textContent);
    const firstRow = await canvas.findByText("Device 1");
    const rows = shownRows();

    await userEvent.type(canvas.getByRole("textbox"), "7");
    await expect(args["onUpdate:search"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:search"]).toHaveBeenCalledWith("7");

    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Valve" })));
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledWith({
      model: [{ value: "Pump", text: "Pump", hidden: true }, { value: "Valve", text: "Valve", hidden: false }]
    });
    await userEvent.keyboard("{Escape}");
    await expect(await canvas.findByRole("button", { name: "Model: 1 visible" })).toBeVisible();

    // Croissant, décroissant, puis sans tri.
    const sortButton = canvas.getByRole("button", { name: "Label" });
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "asc" });
    await expect(canvas.getAllByRole("columnheader")[0]).toHaveAttribute("aria-sort", "ascending");
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "desc" });
    await expect(canvas.getAllByRole("columnheader")[0]).toHaveAttribute("aria-sort", "descending");
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null);
    await expect(args["onUpdate:sortBy"]).toHaveBeenCalledTimes(3);
    await expect(canvas.getAllByRole("columnheader")[0]).not.toHaveAttribute("aria-sort");

    await expect(shownRows()).toEqual(rows);

    // Le défilement, lui, lève un événement à chaque fois que les lignes affichées changent.
    verticalScroller(firstRow).scrollTop = 2000;
    await waitFor(() => expect(canvas.queryByText("Device 1")).toBeNull());
    await expect(args["onUpdate:range"]).not.toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));
    await expect(args["onUpdate:search"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);
  }
}`,...(j=(I=b.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var K,Y,z;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: modelFilters
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Pump" })).toBeVisible());
    await expect(screen.getByRole("button", { name: "Valve" })).toBeVisible();
    await expect(screen.getByRole("button", { name: "All values" })).toBeVisible();
  }
}`,...(z=(Y=f.parameters)==null?void 0:Y.docs)==null?void 0:z.source}}};var G,J,Q;y.parameters={...y.parameters,docs:{...(G=y.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableFilterSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableFilterSlotSource } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await waitFor(() => expect(screen.getByText("Pump, 100 devices")).toBeVisible());
    await expect(screen.getByText("Valve, 100 devices")).toBeVisible();
  }
}`,...(Q=(J=y.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};export{w as CellSlot,c as Default,u as Empty,b as Events,y as FilterSlot,f as FilterValues,v as HiddenAndMovedColumns,p as Loading,m as RowsNotReceived,Ht as __namedExportsOrder,At as default};
