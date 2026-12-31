import{ah as L,am as _e,at as qe,an as Ne,ap as D,b as Me,r as Ke,au as Ye,av as ze,B as Pe,bx as Ge,s as Je}from"./iframe-QyqT_2C4.js";import{u as Qe,v as Xe}from"./visibility-WGkM7GFD.js";import{c as u,a as i}from"./selection-B4yXLYS3.js";import{_ as F}from"./FSVirtualTableUI-PYRMUQmT.js";import{C as W}from"./useColors-ZRmFGePm.js";import{_ as Ze}from"./FSChip-Hguy_e8O.js";import{_ as ea}from"./FSText-D3E8ajF9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSVirtualGrid-DBM9Qrgr.js";import"./FSFadeOut-DspUgE_n.js";import"./useBreakpoints-DNvbRGDk.js";import"./css-1aRicoCy.js";import"./FSCol-DMOCFiX8.js";import"./cssVars-BvJ64LeX.js";import"./index-D7-y6oJp.js";import"./FSFilterButton-NmXuypdu.js";import"./FSSearchField-BqdP2IoP.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSRow-xJ-qW8-Z.js";import"./useRules-DQKIhHe6.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./index-BJpyORQ1.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./FSButton-YORmWKyJ.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSIcon-DWFB6_mQ.js";import"./FSCard-DScNKM0y.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./props-CkbQL5BV.js";import"./FSDivider-7h8uJh5O.js";import"./FSMenu-C42rPyRc.js";import"./VMenu-BMC8dCZK.js";import"./VOverlay-DccJRVLm.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./dialog-transition-D20JI_Hb.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";const aa=L({name:"VirtualTableCellSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Status",value:"status",index:1,hidden:!1,width:160}],t=Array.from({length:200},(l,n)=>({id:n.toString(),label:`Device ${n+1}`,status:n%3===0?"Offline":"Online",statusColor:n%3===0?W.Error:W.Success}));return{headers:e,devices:t}}});function ta(e,t,l,n,m,r){return qe(),Ne(F,{headers:e.headers,items:e.devices,height:400},{"item.status":D(({item:c})=>[Me(Ze,{label:c.status,color:c.statusColor},null,8,["label","color"])]),_:1},8,["headers","items"])}const la=_e(aa,[["render",ta]]),na=`<template>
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
`,oa=L({name:"VirtualTableFilterSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Model",value:"model",index:1,hidden:!1,filterable:!0}],t=Array.from({length:200},(m,r)=>({id:r.toString(),label:`Device ${r+1}`,model:r%2===0?"Pump":"Valve"})),l=Ke({model:[{value:"Pump",text:"Pump",hidden:!1},{value:"Valve",text:"Valve",hidden:!1}]});return{headers:e,devices:t,filters:l,labels:{Pump:"Pump, 100 devices",Valve:"Valve, 100 devices"}}}});function ia(e,t,l,n,m,r){return qe(),Ne(F,{headers:e.headers,items:e.devices,height:400,filters:e.filters,"onUpdate:filters":t[0]||(t[0]=c=>e.filters=c)},{"filter.model":D(({filter:c})=>[Me(ea,null,{default:D(()=>[Ye(ze(e.labels[c.value]),1)]),_:2},1024)]),_:1},8,["headers","items","filters"])}const sa=_e(oa,[["render",ia]]),ra=`<template>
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
`;Je();const{expect:a,fn:o,screen:p,spyOn:O,waitFor:w}=__STORYBOOK_MODULE_TEST__,ca=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1}],s=Array.from({length:1e3},(e,t)=>({id:t.toString(),label:`Device ${t+1}`,code:`D-${t+1}`,model:t%2===0?"Pump":"Valve"})),$e=[{text:"Label",value:"label",index:0,hidden:!1,sortable:!0},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1,filterable:!0}],Ie={model:[{value:"Pump",text:"Pump",hidden:!1},{value:"Valve",text:"Valve",hidden:!1}]},gt={title:"Shared/Components/Lists/VirtualTable",component:F,tags:["autodocs","!manifest"],args:{headers:ca,items:s,height:400}},v={args:{"onUpdate:range":o()},play:async({canvas:e,args:t})=>{await a(await e.findByText("Device 1")).toBeVisible(),await a(e.queryByText("Device 1000")).toBeNull(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","1001"),await w(()=>a(t["onUpdate:range"]).toHaveBeenLastCalledWith({first:0,end:e.getAllByRole("row").length-1}))}},y={args:{items:[],loading:!0},play:async({canvas:e})=>{await a(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull()}},B={args:{items:[]},play:async({canvas:e})=>{await a(e.getByText("No data")).toBeVisible(),await a(e.getAllByRole("columnheader")).toHaveLength(4)}},h={args:{items:s.map((e,t)=>t>1&&t<6?null:e),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:l})=>{const n=(await e.findByText("Device 7")).closest("[role=row]");await a(n).toHaveAttribute("aria-rowindex","8"),await a(e.getAllByRole("row",{busy:!0})).toHaveLength(4),await a(e.queryAllByRole("alert")).toEqual([]),await l.click(e.getAllByRole("row",{busy:!0})[0]),await a(t["onClick:row"]).not.toHaveBeenCalled()}},x={args:{headers:[{text:"Label",value:"label",index:1,hidden:!1},{text:"Code",value:"code",index:2,hidden:!0},{text:"Model",value:"model",index:0,hidden:!1}]},play:async({canvas:e})=>{await a(e.getAllByRole("columnheader").map(t=>{var l;return(l=t.textContent)==null?void 0:l.trim()})).toEqual(["","Model","Label"])}},g={render:()=>L({inheritAttrs:!1,render:()=>Pe(la)}),parameters:{controls:{disable:!0},docs:{source:{code:na}}},play:async({canvas:e})=>{await a((await e.findAllByText("Offline"))[0]).toBeVisible()}},b={args:{headers:$e,items:s.slice(0,100),filters:Ie,"onUpdate:search":o(),"onUpdate:filters":o(),"onUpdate:sortBy":o(),"onUpdate:range":o(),"onUpdate:modelValue":o(),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:l})=>{const n=()=>e.getAllByRole("row").slice(1).map(je=>je.textContent),m=await e.findByText("Device 1"),r=n();await l.type(e.getByRole("textbox"),"7"),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:search"]).toHaveBeenCalledWith("7"),await l.click(e.getByRole("button",{name:"Model: All visible"})),await l.click(await Qe(await p.findByRole("button",{name:"Valve"}))),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledWith({model:[{value:"Pump",text:"Pump",hidden:!0},{value:"Valve",text:"Valve",hidden:!1}]}),await l.keyboard("{Escape}"),await a(await e.findByRole("button",{name:"Model: 1 visible"})).toBeVisible();const c=e.getByRole("button",{name:"Label"});await l.click(c),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"asc"}),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","ascending"),await l.click(c),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"}),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await l.click(c),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3),await a(e.getAllByRole("columnheader")[1]).not.toHaveAttribute("aria-sort"),await a(n()).toEqual(r),Xe(m).scrollTop=2e3,await w(()=>a(e.queryByText("Device 1")).toBeNull()),await a(t["onUpdate:range"]).not.toHaveBeenLastCalledWith(a.objectContaining({first:0})),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await l.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3)}},f={args:{headers:$e,filters:Ie},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Model: All visible"})),await w(()=>a(p.getByRole("button",{name:"Pump"})).toBeVisible()),await a(p.getByRole("button",{name:"Valve"})).toBeVisible(),await a(p.getByRole("button",{name:"All values"})).toBeVisible()}},C={render:()=>L({inheritAttrs:!1,render:()=>Pe(sa)}),parameters:{controls:{disable:!0},docs:{source:{code:ra}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Model: All visible"})),await w(()=>a(p.getByText("Pump, 100 devices")).toBeVisible()),await a(p.getByText("Valve, 100 devices")).toBeVisible()}},d=e=>e.getAllByRole("row").slice(1),k={args:{items:s.slice(0,100),modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:l})=>{await e.findByText("Device 1");const n=i(e.getAllByRole("columnheader")[0]);await a(u(n)).toBe("unchecked"),await l.click(i(d(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await l.click(i(d(e)[2])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0","2"]),await a(u(i(d(e)[2]))).toBe("checked"),await a(u(i(d(e)[1]))).toBe("unchecked"),await a(u(i(e.getAllByRole("columnheader")[0]))).toBe("indeterminate"),await a(e.getByText("2 element(s) selected")).toBeVisible(),await l.click(i(d(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]),await a(e.getByText("1 element(s) selected")).toBeVisible(),await a(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(3)}},S={args:{items:s.slice(0,3),modelValue:["0","1","2"],"onUpdate:modelValue":o(),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:l})=>{await e.findByText("Device 1"),await a(u(i(e.getAllByRole("columnheader")[0]))).toBe("checked"),await a(e.getByText("All elements selected")).toBeVisible(),await l.click(i(e.getAllByRole("columnheader")[0])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledWith([]),await a(t["onSelect:all"]).not.toHaveBeenCalled(),await w(()=>a(e.queryByText("All elements selected")).toBeNull())}},T={args:{items:s.slice(0,100),singleSelect:!0,modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:l})=>{await e.findByText("Device 1"),await a(e.getAllByRole("columnheader")[0].querySelector(".fs-checkbox")).toBeNull(),await l.click(i(d(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await l.click(i(d(e)[1])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["1"]),await a(u(i(d(e)[0]))).toBe("unchecked")}},V={args:{items:s.slice(0,501),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:l})=>{await e.findByText("Device 1");const n=i(e.getAllByRole("columnheader")[0]);await l.click(n),await a(t["onSelect:all"]).not.toHaveBeenCalled(),await l.hover(n),await w(()=>a(p.getByText("Select all is limited to 500 elements")).toBeVisible())}},H={args:{items:s.slice(0,500),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:l})=>{await e.findByText("Device 1"),await l.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).toHaveBeenCalledTimes(1)}},R={args:{items:s.slice(0,100),loading:!0,"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:l})=>{await e.findByText("Device 1"),await l.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).not.toHaveBeenCalled()}},A={args:{items:s.slice(0,100),"onClick:row":o(),"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:l})=>{await l.click(await e.findByText("Device 3")),await a(t["onClick:row"]).toHaveBeenCalledTimes(1),await a(t["onClick:row"]).toHaveBeenCalledWith(s[2]),await l.click(i(d(e)[3])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledWith(["3"]),await a(t["onClick:row"]).toHaveBeenCalledTimes(1)}},U={args:{items:s.slice(0,100),itemTo:e=>({name:"Home",query:{device:e.id}}),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:l})=>{const n=O(Ge,"push").mockImplementation(async()=>{}),m=O(window,"open").mockImplementation(()=>null);try{const r=await e.findByText("Device 3");await l.click(r),await a(n).toHaveBeenCalledWith({name:"Home",query:{device:"2"}}),await l.keyboard("{Control>}"),await l.click(r),await l.keyboard("{/Control}"),await a(m).toHaveBeenCalledWith("/?device=2","_blank"),await a(n).toHaveBeenCalledTimes(1),await a(t["onClick:row"]).not.toHaveBeenCalled()}finally{n.mockRestore(),m.mockRestore()}}},E={args:{selectable:!1},play:async({canvas:e,canvasElement:t})=>{await e.findByText("Device 1"),await a(e.getAllByRole("columnheader").map(l=>{var n;return(n=l.textContent)==null?void 0:n.trim()})).toEqual(["Label","Code","Model"]),await a(t.querySelector(".fs-checkbox")).toBeNull()}},bt=["Default","Loading","Empty","RowsNotReceived","HiddenAndMovedColumns","CellSlot","Events","FilterValues","FilterSlot","Selection","AllSelected","SingleSelect","SelectAllLimit","SelectAllAllowed","SelectAllWhileLoading","RowClick","ItemTo","NotSelectable"];var _,q,N;v.parameters={...v.parameters,docs:{...(_=v.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    "onUpdate:range": fn()
  },
  play: async ({ canvas, args }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1001");
    await waitFor(() => expect(args["onUpdate:range"]).toHaveBeenLastCalledWith({ first: 0, end: canvas.getAllByRole("row").length - 1 }));
  }
}`,...(N=(q=v.parameters)==null?void 0:q.docs)==null?void 0:N.source}}};var M,P,$;y.parameters={...y.parameters,docs:{...(M=y.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    items: [],
    loading: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
  }
}`,...($=(P=y.parameters)==null?void 0:P.docs)==null?void 0:$.source}}};var I,j,K;B.parameters={...B.parameters,docs:{...(I=B.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    items: []
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No data")).toBeVisible();
    // Les cases à cocher, puis les trois colonnes.
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(4);
  }
}`,...(K=(j=B.parameters)==null?void 0:j.docs)==null?void 0:K.source}}};var Y,z,G;h.parameters={...h.parameters,docs:{...(Y=h.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    items: devices.map((device, index) => index > 1 && index < 6 ? null : device),
    "onClick:row": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const row = (await canvas.findByText("Device 7")).closest("[role=row]");
    await expect(row).toHaveAttribute("aria-rowindex", "8");
    await expect(canvas.getAllByRole("row", { busy: true })).toHaveLength(4);
    // Un lecteur d'écran n'annonce pas une alerte de chargement par ligne.
    await expect(canvas.queryAllByRole("alert")).toEqual([]);
    // Une ligne pas encore reçue n'a rien à signaler.
    await userEvent.click(canvas.getAllByRole("row", { busy: true })[0]);
    await expect(args["onClick:row"]).not.toHaveBeenCalled();
  }
}`,...(G=(z=h.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var J,Q,X;x.parameters={...x.parameters,docs:{...(J=x.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    headers: [
      { text: "Label", value: "label", index: 1, hidden: false },
      { text: "Code", value: "code", index: 2, hidden: true },
      { text: "Model", value: "model", index: 0, hidden: false }
    ]
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["", "Model", "Label"]);
  }
}`,...(X=(Q=x.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ae;g.parameters={...g.parameters,docs:{...(Z=g.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableCellSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableCellSlotSource } } },
  play: async ({ canvas }) => {
    await expect((await canvas.findAllByText("Offline"))[0]).toBeVisible();
  }
}`,...(ae=(ee=g.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,le,ne;b.parameters={...b.parameters,docs:{...(te=b.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    items: devices.slice(0, 100),
    filters: modelFilters,
    "onUpdate:search": fn(),
    "onUpdate:filters": fn(),
    "onUpdate:sortBy": fn(),
    "onUpdate:range": fn(),
    "onUpdate:modelValue": fn(),
    "onSelect:all": fn()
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
    await expect(canvas.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort", "ascending");
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "desc" });
    await expect(canvas.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort", "descending");
    await userEvent.click(sortButton);
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null);
    await expect(args["onUpdate:sortBy"]).toHaveBeenCalledTimes(3);
    await expect(canvas.getAllByRole("columnheader")[1]).not.toHaveAttribute("aria-sort");

    await expect(shownRows()).toEqual(rows);

    // Le défilement, lui, lève un événement à chaque fois que les lignes affichées changent.
    verticalScroller(firstRow).scrollTop = 2000;
    await waitFor(() => expect(canvas.queryByText("Device 1")).toBeNull());
    await expect(args["onUpdate:range"]).not.toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));
    await expect(args["onUpdate:search"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);

    // « Tout sélectionner » : la table ne sélectionne rien elle-même, c'est la liste qui le fera.
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await expect(args["onUpdate:sortBy"]).toHaveBeenCalledTimes(3);
  }
}`,...(ne=(le=b.parameters)==null?void 0:le.docs)==null?void 0:ne.source}}};var oe,ie,se;f.parameters={...f.parameters,docs:{...(oe=f.parameters)==null?void 0:oe.docs,source:{originalSource:`{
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
}`,...(se=(ie=f.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};var re,ce,de;C.parameters={...C.parameters,docs:{...(re=C.parameters)==null?void 0:re.docs,source:{originalSource:`{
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
}`,...(de=(ce=C.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var me,pe,ue;k.parameters={...k.parameters,docs:{...(me=k.parameters)==null?void 0:me.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 100),
    modelValue: [],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    const header = checkboxOf(canvas.getAllByRole("columnheader")[0]);
    await expect(checkboxState(header)).toBe("unchecked");

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]);
    await userEvent.click(checkboxOf(bodyRows(canvas)[2]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0", "2"]);
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[2]))).toBe("checked");
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[1]))).toBe("unchecked");
    await expect(checkboxState(checkboxOf(canvas.getAllByRole("columnheader")[0]))).toBe("indeterminate");
    await expect(canvas.getByText("2 element(s) selected")).toBeVisible();

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]);
    await expect(canvas.getByText("1 element(s) selected")).toBeVisible();
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(3);
  }
}`,...(ue=(pe=k.parameters)==null?void 0:pe.docs)==null?void 0:ue.source}}};var we,ve,ye;S.parameters={...S.parameters,docs:{...(we=S.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 3),
    modelValue: ["0", "1", "2"],
    "onUpdate:modelValue": fn(),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(checkboxState(checkboxOf(canvas.getAllByRole("columnheader")[0]))).toBe("checked");
    await expect(canvas.getByText("All elements selected")).toBeVisible();

    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith([]);
    await expect(args["onSelect:all"]).not.toHaveBeenCalled();
    await waitFor(() => expect(canvas.queryByText("All elements selected")).toBeNull());
  }
}`,...(ye=(ve=S.parameters)==null?void 0:ve.docs)==null?void 0:ye.source}}};var Be,he,xe;T.parameters={...T.parameters,docs:{...(Be=T.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 100),
    singleSelect: true,
    modelValue: [],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getAllByRole("columnheader")[0].querySelector(".fs-checkbox")).toBeNull();

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]);
    await userEvent.click(checkboxOf(bodyRows(canvas)[1]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["1"]);
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[0]))).toBe("unchecked");
  }
}`,...(xe=(he=T.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};var ge,be,fe;V.parameters={...V.parameters,docs:{...(ge=V.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 501),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    const header = checkboxOf(canvas.getAllByRole("columnheader")[0]);
    await userEvent.click(header);
    await expect(args["onSelect:all"]).not.toHaveBeenCalled();
    await userEvent.hover(header);
    await waitFor(() => expect(screen.getByText("Select all is limited to 500 elements")).toBeVisible());
  }
}`,...(fe=(be=V.parameters)==null?void 0:be.docs)==null?void 0:fe.source}}};var Ce,ke,Se;H.parameters={...H.parameters,docs:{...(Ce=H.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 500),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).toHaveBeenCalledTimes(1);
  }
}`,...(Se=(ke=H.parameters)==null?void 0:ke.docs)==null?void 0:Se.source}}};var Te,Ve,He;R.parameters={...R.parameters,docs:{...(Te=R.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 100),
    loading: true,
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).not.toHaveBeenCalled();
  }
}`,...(He=(Ve=R.parameters)==null?void 0:Ve.docs)==null?void 0:He.source}}};var Re,Ae,Ue;A.parameters={...A.parameters,docs:{...(Re=A.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 100),
    "onClick:row": fn(),
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await userEvent.click(await canvas.findByText("Device 3"));
    await expect(args["onClick:row"]).toHaveBeenCalledTimes(1);
    await expect(args["onClick:row"]).toHaveBeenCalledWith(devices[2]);

    await userEvent.click(checkboxOf(bodyRows(canvas)[3]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(["3"]);
    await expect(args["onClick:row"]).toHaveBeenCalledTimes(1);
  }
}`,...(Ue=(Ae=A.parameters)==null?void 0:Ae.docs)==null?void 0:Ue.source}}};var Ee,Le,De;U.parameters={...U.parameters,docs:{...(Ee=U.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 100),
    itemTo: (device: { id: string }) => ({ name: "Home", query: { device: device.id } }),
    "onClick:row": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const push = spyOn(router, "push").mockImplementation(async () => {});
    const open = spyOn(window, "open").mockImplementation(() => null);
    try {
      const row = await canvas.findByText("Device 3");
      await userEvent.click(row);
      await expect(push).toHaveBeenCalledWith({ name: "Home", query: { device: "2" } });

      await userEvent.keyboard("{Control>}");
      await userEvent.click(row);
      await userEvent.keyboard("{/Control}");
      await expect(open).toHaveBeenCalledWith("/?device=2", "_blank");
      await expect(push).toHaveBeenCalledTimes(1);
      await expect(args["onClick:row"]).not.toHaveBeenCalled();
    }
    finally {
      push.mockRestore();
      open.mockRestore();
    }
  }
}`,...(De=(Le=U.parameters)==null?void 0:Le.docs)==null?void 0:De.source}}};var Fe,We,Oe;E.parameters={...E.parameters,docs:{...(Fe=E.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  args: {
    selectable: false
  },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["Label", "Code", "Model"]);
    await expect(canvasElement.querySelector(".fs-checkbox")).toBeNull();
  }
}`,...(Oe=(We=E.parameters)==null?void 0:We.docs)==null?void 0:Oe.source}}};export{S as AllSelected,g as CellSlot,v as Default,B as Empty,b as Events,C as FilterSlot,f as FilterValues,x as HiddenAndMovedColumns,U as ItemTo,y as Loading,E as NotSelectable,A as RowClick,h as RowsNotReceived,H as SelectAllAllowed,V as SelectAllLimit,R as SelectAllWhileLoading,k as Selection,T as SingleSelect,bt as __namedExportsOrder,gt as default};
