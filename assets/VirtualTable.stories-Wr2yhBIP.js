import{ah as O,am as sa,at as ca,an as da,ap as _,b as ua,r as wa,au as va,av as ya,B as ma,bx as Ba,s as ha}from"./iframe-DMYeYGUI.js";import{u as p,v as ga}from"./visibility-DL-WQiqG.js";import{c as w,a as i}from"./selection-BfO6hQyJ.js";import{_ as M}from"./FSVirtualTableUI-88Ruk17j.js";import{C as I}from"./useColors-DPZe6YlA.js";import{_ as xa}from"./FSChip-ppL4h7T0.js";import{_ as ba}from"./FSText-DtkbyUf5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDataIteratorItem-rNYDLgjS.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSCol-BAoOJJGY.js";import"./FSTile-dp1rWbbs.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./FSCheckbox-YALrUOol.js";import"./FSIcon-BOJAtHr8.js";import"./VIcon-BdErpwYE.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./useRules-C1gKk26w.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./density-bXHmPrqM.js";import"./index-BSYlTBKE.js";import"./VLabel-A79vZljK.js";import"./VInput-DZksS4DW.js";import"./index-CpWU_abl.js";import"./transition-DgG61vSp.js";import"./FSSearchField-l5YQYjLe.js";import"./FSTextField-BtIgteeK.js";import"./FSBaseField-B_yJFUU3.js";import"./FSButton-ByS4w4re.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./anchor-BY-X7c2p.js";import"./rounded-BH-_3Qwa.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./forwardRefs-C-GTDzx5.js";import"./index-ChzSqQ1s.js";import"./props-CkbQL5BV.js";import"./FSMenu-CkDQzseP.js";import"./VMenu-DfmMXha7.js";import"./VOverlay-BU23YekE.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./dialog-transition-BwFOtVkb.js";import"./FSDivider-BhDXGxi3.js";import"./FSVirtualGrid-KVPryrWK.js";import"./FSFadeOut-jxmk5c1m.js";import"./cssVars-JAs0VGXq.js";import"./index-xwzzkdal.js";import"./FSVirtualWrap-Cvl1AMiX.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";const fa=O({name:"VirtualTableCellSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Status",value:"status",index:1,hidden:!1,width:160}],t=Array.from({length:200},(n,l)=>({id:l.toString(),label:`Device ${l+1}`,status:l%3===0?"Offline":"Online",statusColor:l%3===0?I.Error:I.Success}));return{headers:e,devices:t}}});function ka(e,t,n,l,m,c){return ca(),da(M,{headers:e.headers,items:e.devices,height:400},{"item.status":_(({item:d})=>[ua(xa,{label:d.status,color:d.statusColor},null,8,["label","color"])]),_:1},8,["headers","items"])}const Ca=sa(fa,[["render",ka]]),Ra=`<template>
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
`,Sa=O({name:"VirtualTableFilterSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Model",value:"model",index:1,hidden:!1,filterable:!0}],t=Array.from({length:200},(m,c)=>({id:c.toString(),label:`Device ${c+1}`,model:c%2===0?"Pump":"Valve"})),n=wa({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]});return{headers:e,devices:t,filters:n,labels:{Pump:"Pump, 100 devices",Valve:"Valve, 100 devices"}}}});function Va(e,t,n,l,m,c){return ca(),da(M,{headers:e.headers,items:e.devices,height:400,filters:e.filters,"onUpdate:filters":t[0]||(t[0]=d=>e.filters=d)},{"filter.model":_(({filter:d})=>[ua(ba,null,{default:_(()=>[va(ya(e.labels[d.value]),1)]),_:2},1024)]),_:1},8,["headers","items","filters"])}const Ta=sa(Sa,[["render",Va]]),Ha=`<template>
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
      model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: false }]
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
`;ha();const{expect:a,fn:o,screen:u,spyOn:G,waitFor:v,within:j}=__STORYBOOK_MODULE_TEST__,Ua=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1}],s=Array.from({length:1e3},(e,t)=>({id:t.toString(),label:`Device ${t+1}`,code:`D-${t+1}`,model:t%2===0?"Pump":"Valve"})),N=[{text:"Label",value:"label",index:0,hidden:!1,sortable:!0},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1,filterable:!0}],$={model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]},$t={title:"Shared/Components/Lists/VirtualTable",component:M,tags:["autodocs","!manifest"],args:{headers:Ua,items:s,height:400}},y={args:{"onUpdate:range":o()},play:async({canvas:e,args:t})=>{await a(await e.findByText("Device 1")).toBeVisible(),await a(e.queryByText("Device 1000")).toBeNull(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","1001"),await v(()=>a(t["onUpdate:range"]).toHaveBeenLastCalledWith({first:0,end:e.getAllByRole("row").length-1}))}},B={args:{items:[],loading:!0},play:async({canvas:e})=>{await a(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull()}},h={args:{items:[]},play:async({canvas:e})=>{await a(e.getByText("No data")).toBeVisible(),await a(e.getAllByRole("columnheader")).toHaveLength(4)}},g={args:{items:s.map((e,t)=>t>1&&t<6?null:e),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=(await e.findByText("Device 7")).closest("[role=row]");await a(l).toHaveAttribute("aria-rowindex","8"),await a(e.getAllByRole("row",{busy:!0})).toHaveLength(4),await a(e.queryAllByRole("alert")).toEqual([]),await n.click(e.getAllByRole("row",{busy:!0})[0]),await a(t["onClick:row"]).not.toHaveBeenCalled()}},x={args:{headers:[{text:"Label",value:"label",index:1,hidden:!1},{text:"Code",value:"code",index:2,hidden:!0},{text:"Model",value:"model",index:0,hidden:!1}]},play:async({canvas:e})=>{await a(e.getAllByRole("columnheader").map(t=>{var n;return(n=t.textContent)==null?void 0:n.trim()})).toEqual(["","Model","Label"])}},b={render:()=>O({inheritAttrs:!1,render:()=>ma(Ca)}),parameters:{controls:{disable:!0},docs:{source:{code:Ra}}},play:async({canvas:e})=>{await a((await e.findAllByText("Offline"))[0]).toBeVisible()}},f={args:{headers:N,items:s.slice(0,100),filters:$,"onUpdate:search":o(),"onUpdate:filters":o(),"onUpdate:sortBy":o(),"onUpdate:range":o(),"onUpdate:modelValue":o(),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=()=>e.getAllByRole("row").slice(1).map(pa=>pa.textContent),m=await e.findByText("Device 1"),c=l();await n.type(e.getByRole("textbox"),"7"),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:search"]).toHaveBeenCalledWith("7"),await n.click(e.getByRole("button",{name:"Filter Model"})),await n.click(await p(await u.findByRole("menuitemcheckbox",{name:"Valve"}))),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!0}]}),await n.keyboard("{Escape}");const d=e.getByRole("button",{name:"Label"});await n.click(d),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"asc"}),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","ascending"),await n.click(d),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"}),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await n.click(d),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3),await a(e.getAllByRole("columnheader")[1]).not.toHaveAttribute("aria-sort"),await a(l()).toEqual(c),ga(m).scrollTop=2e3,await v(()=>a(e.queryByText("Device 1")).toBeNull()),await a(t["onUpdate:range"]).not.toHaveBeenLastCalledWith(a.objectContaining({first:0})),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3)}},k={args:{headers:N,filters:$},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Filter Model"})),await v(()=>a(u.getByRole("menuitemcheckbox",{name:"Pump"})).toBeVisible()),await a(u.getByRole("menuitemcheckbox",{name:"Valve"})).toBeVisible(),await a(u.getByRole("button",{name:"Select all"})).toBeVisible()}},C={render:()=>O({inheritAttrs:!1,render:()=>ma(Ta)}),parameters:{controls:{disable:!0},docs:{source:{code:Ha}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Filter Model"})),await v(()=>a(u.getByText("Pump, 100 devices")).toBeVisible()),await a(u.getByText("Valve, 100 devices")).toBeVisible()}},r=e=>e.getAllByRole("row").slice(1),R={args:{items:s.slice(0,100),modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1");const l=i(e.getAllByRole("columnheader")[0]);await a(w(l)).toBe("unchecked"),await n.click(i(r(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await n.click(i(r(e)[2])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0","2"]),await a(w(i(r(e)[2]))).toBe("checked"),await a(w(i(r(e)[1]))).toBe("unchecked"),await a(w(i(e.getAllByRole("columnheader")[0]))).toBe("indeterminate"),await n.click(i(r(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]),await a(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(3)}},S={args:{items:s.slice(0,3),modelValue:["0","1","2"],"onUpdate:modelValue":o(),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(w(i(e.getAllByRole("columnheader")[0]))).toBe("checked"),await a(e.getByText("Warning: all elements are selected (3 elements)")).toBeVisible(),await a(e.queryByRole("button",{name:"Label"})).toBeNull(),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledWith([]),await a(t["onSelect:all"]).not.toHaveBeenCalled(),await v(()=>a(e.queryByText(/all elements are selected/)).toBeNull())}},V={args:{items:s.slice(0,100),singleSelect:!0,modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(e.getAllByRole("columnheader")[0].querySelector(".fs-checkbox")).toBeNull(),await n.click(i(r(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await n.click(i(r(e)[1])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["1"]),await a(w(i(r(e)[0]))).toBe("unchecked")}},T={args:{items:s.slice(0,501),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1");const l=i(e.getAllByRole("columnheader")[0]);await n.click(l),await a(t["onSelect:all"]).not.toHaveBeenCalled(),await n.hover(l),await v(()=>a(u.getByText("Select all is limited to 500 elements")).toBeVisible())}},H={args:{items:s.slice(0,500),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).toHaveBeenCalledTimes(1)}},U={args:{items:s.slice(0,100),loading:!0,"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).not.toHaveBeenCalled()}},A={args:{items:s.slice(0,100),"onClick:row":o(),"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await n.click(await e.findByText("Device 3")),await a(t["onClick:row"]).toHaveBeenCalledTimes(1),await a(t["onClick:row"]).toHaveBeenCalledWith(s[2]),await n.click(i(r(e)[3])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledWith(["3"]),await a(t["onClick:row"]).toHaveBeenCalledTimes(1)}},L={args:{items:s.slice(0,100),itemTo:e=>({name:"Home",query:{device:e.id}}),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=G(Ba,"push").mockImplementation(async()=>{}),m=G(window,"open").mockImplementation(()=>null);try{const c=await e.findByText("Device 3");await n.click(c),await a(l).toHaveBeenCalledWith({name:"Home",query:{device:"2"}}),await n.keyboard("{Control>}"),await n.click(c),await n.keyboard("{/Control}"),await a(m).toHaveBeenCalledWith("/?device=2","_blank"),await a(l).toHaveBeenCalledTimes(1),await a(t["onClick:row"]).not.toHaveBeenCalled()}finally{l.mockRestore(),m.mockRestore()}}},E={args:{selectable:!1},play:async({canvas:e,canvasElement:t})=>{await e.findByText("Device 1"),await a(e.getAllByRole("columnheader").map(n=>{var l;return(l=n.textContent)==null?void 0:l.trim()})).toEqual(["Label","Code","Model"]),await a(t.querySelector(".fs-checkbox")).toBeNull()}},D={args:{headers:N,filters:$,"onUpdate:filters":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(e.getByRole("button",{name:"Filter Model"}));const l=j(await u.findByRole("dialog",{name:"Model"}));await n.click(await p(l.getByRole("button",{name:"Select all"}))),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!0},{value:"Valve",text:"Valve",checked:!0}]}),await n.click(await p(l.getByRole("button",{name:"Clear filters"}))),await n.click(await p(l.getByRole("menuitemcheckbox",{name:"Pump"}))),await n.keyboard("{Escape}"),await a(await e.findByRole("button",{name:"Remove Pump"})).toBeVisible(),await a(e.getByRole("button",{name:"Filter Model"})).toHaveTextContent("1"),await n.click(e.getByRole("button",{name:/^Filter\b(?! Model)/})),await n.click(await p(j(await u.findByRole("dialog",{name:"Filter the content"})).getByRole("button",{name:/^Model/}))),await n.click(await p(await u.findByRole("menuitemcheckbox",{name:"Valve"}))),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!0},{value:"Valve",text:"Valve",checked:!0}]}),await n.keyboard("{Escape}"),await n.click(e.getByRole("button",{name:"Remove Pump"})),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!0}]}),await n.click(e.getByRole("button",{name:"Clear filters"})),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]}),await v(()=>a(e.queryByRole("button",{name:"Clear filters"})).toBeNull())}},F={args:{"onUpdate:mode":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(e.getByRole("button",{name:"Table"})).toHaveAttribute("aria-pressed","true"),await n.click(e.getByRole("button",{name:"Tiles"})),await a(t["onUpdate:mode"]).toHaveBeenCalledWith("iterator")}},W={args:{items:[...s.filter(e=>e.model==="Pump"),...s.filter(e=>e.model==="Valve")],groupBy:{key:"model",order:"asc"},selectableGroups:!0,modelValue:[],"onUpdate:modelValue":o(),"onUpdate:range":o(),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{var m;const l=()=>r(e).map(c=>{var d;return(d=(c.querySelectorAll("[role=cell]")[1]??c).textContent)==null?void 0:d.trim()});await e.findByText("Device 1"),await a(l().slice(0,3)).toEqual(["Pump","Device 1","Device 3"]),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","1003"),await a(t["onUpdate:range"]).toHaveBeenLastCalledWith(a.objectContaining({first:0})),await a(r(e)[0].getBoundingClientRect().height).toBe(48),await a(r(e)[1].getBoundingClientRect().height).toBe(40),await a(r(e)[1].getBoundingClientRect().top-r(e)[0].getBoundingClientRect().top).toBe(48),await n.click(r(e)[0]),await a(t["onClick:row"]).not.toHaveBeenCalled(),await n.click(i(r(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await a((m=t["onUpdate:modelValue"].mock.lastCall)==null?void 0:m[0]).toHaveLength(500),await a(w(i(r(e)[0]))).toBe("checked"),await n.click(i(r(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith([])}},q={args:{items:s.slice(0,10),groupBy:{key:"model",order:"asc"}},play:async({canvas:e})=>{await e.findByText("Device 1"),await a(r(e)[0].querySelector(".fs-checkbox")).toBeNull(),await a(i(r(e)[1])).toBeVisible()}},P={args:{headers:N,mode:"iterator",sneakyHeaders:["code"],sortBy:{key:"label",order:"asc"},"onUpdate:sortBy":o()},play:async({canvas:e,args:t,userEvent:n})=>{await a(await e.findByText("Device 1")).toBeVisible(),await a(e.queryByRole("table")).toBeNull(),await a(e.queryByText("D-1")).toBeNull(),await a(e.queryByText("Device 1000")).toBeNull(),await n.click(e.getByRole("button",{name:"Sort"})),await a(await u.findByRole("menuitemradio",{name:"Label"})).toHaveAttribute("aria-checked","true"),await n.click(await p(u.getByRole("menuitemradio",{name:"From Z to A"}))),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"})}},It=["Default","Loading","Empty","RowsNotReceived","HiddenAndMovedColumns","CellSlot","Events","FilterValues","FilterSlot","Selection","AllSelected","SingleSelect","SelectAllLimit","SelectAllAllowed","SelectAllWhileLoading","RowClick","ItemTo","NotSelectable","Filters","Display","Groups","GroupsWithoutSelection","Tiles"];var Z,K,Y;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    "onUpdate:range": fn()
  },
  play: async ({ canvas, args }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1001");
    await waitFor(() => expect(args["onUpdate:range"]).toHaveBeenLastCalledWith({ first: 0, end: canvas.getAllByRole("row").length - 1 }));
  }
}`,...(Y=(K=y.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var z,J,Q;B.parameters={...B.parameters,docs:{...(z=B.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    items: [],
    loading: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
  }
}`,...(Q=(J=B.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,ee,ae;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    items: []
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No data")).toBeVisible();
    // Les cases à cocher, puis les trois colonnes.
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(4);
  }
}`,...(ae=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,ne,le;g.parameters={...g.parameters,docs:{...(te=g.parameters)==null?void 0:te.docs,source:{originalSource:`{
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
}`,...(le=(ne=g.parameters)==null?void 0:ne.docs)==null?void 0:le.source}}};var oe,ie,re;x.parameters={...x.parameters,docs:{...(oe=x.parameters)==null?void 0:oe.docs,source:{originalSource:`{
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
}`,...(re=(ie=x.parameters)==null?void 0:ie.docs)==null?void 0:re.source}}};var se,ce,de;b.parameters={...b.parameters,docs:{...(se=b.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableCellSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableCellSlotSource } } },
  play: async ({ canvas }) => {
    await expect((await canvas.findAllByText("Offline"))[0]).toBeVisible();
  }
}`,...(de=(ce=b.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var ue,me,pe;f.parameters={...f.parameters,docs:{...(ue=f.parameters)==null?void 0:ue.docs,source:{originalSource:`{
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

    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    await userEvent.click(await untilClickable(await screen.findByRole("menuitemcheckbox", { name: "Valve" })));
    await expect(args["onUpdate:filters"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:filters"]).toHaveBeenCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: true }]
    });
    await userEvent.keyboard("{Escape}");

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
}`,...(pe=(me=f.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var we,ve,ye;k.parameters={...k.parameters,docs:{...(we=k.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: modelFilters
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    await waitFor(() => expect(screen.getByRole("menuitemcheckbox", { name: "Pump" })).toBeVisible());
    await expect(screen.getByRole("menuitemcheckbox", { name: "Valve" })).toBeVisible();
    await expect(screen.getByRole("button", { name: "Select all" })).toBeVisible();
  }
}`,...(ye=(ve=k.parameters)==null?void 0:ve.docs)==null?void 0:ye.source}}};var Be,he,ge;C.parameters={...C.parameters,docs:{...(Be=C.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableFilterSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableFilterSlotSource } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    await waitFor(() => expect(screen.getByText("Pump, 100 devices")).toBeVisible());
    await expect(screen.getByText("Valve, 100 devices")).toBeVisible();
  }
}`,...(ge=(he=C.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};var xe,be,fe;R.parameters={...R.parameters,docs:{...(xe=R.parameters)==null?void 0:xe.docs,source:{originalSource:`{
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

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(3);
  }
}`,...(fe=(be=R.parameters)==null?void 0:be.docs)==null?void 0:fe.source}}};var ke,Ce,Re;S.parameters={...S.parameters,docs:{...(ke=S.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 3),
    modelValue: ["0", "1", "2"],
    "onUpdate:modelValue": fn(),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(checkboxState(checkboxOf(canvas.getAllByRole("columnheader")[0]))).toBe("checked");
    await expect(canvas.getByText("Warning: all elements are selected (3 elements)")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Label" })).toBeNull();

    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith([]);
    await expect(args["onSelect:all"]).not.toHaveBeenCalled();
    await waitFor(() => expect(canvas.queryByText(/all elements are selected/)).toBeNull());
  }
}`,...(Re=(Ce=S.parameters)==null?void 0:Ce.docs)==null?void 0:Re.source}}};var Se,Ve,Te;V.parameters={...V.parameters,docs:{...(Se=V.parameters)==null?void 0:Se.docs,source:{originalSource:`{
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
}`,...(Te=(Ve=V.parameters)==null?void 0:Ve.docs)==null?void 0:Te.source}}};var He,Ue,Ae;T.parameters={...T.parameters,docs:{...(He=T.parameters)==null?void 0:He.docs,source:{originalSource:`{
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
}`,...(Ae=(Ue=T.parameters)==null?void 0:Ue.docs)==null?void 0:Ae.source}}};var Le,Ee,De;H.parameters={...H.parameters,docs:{...(Le=H.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 500),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).toHaveBeenCalledTimes(1);
  }
}`,...(De=(Ee=H.parameters)==null?void 0:Ee.docs)==null?void 0:De.source}}};var Fe,We,qe;U.parameters={...U.parameters,docs:{...(Fe=U.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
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
}`,...(qe=(We=U.parameters)==null?void 0:We.docs)==null?void 0:qe.source}}};var Pe,Oe,Ne;A.parameters={...A.parameters,docs:{...(Pe=A.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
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
}`,...(Ne=(Oe=A.parameters)==null?void 0:Oe.docs)==null?void 0:Ne.source}}};var _e,Me,$e;L.parameters={...L.parameters,docs:{...(_e=L.parameters)==null?void 0:_e.docs,source:{originalSource:`{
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
}`,...($e=(Me=L.parameters)==null?void 0:Me.docs)==null?void 0:$e.source}}};var Ie,Ge,je;E.parameters={...E.parameters,docs:{...(Ie=E.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  args: {
    selectable: false
  },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["Label", "Code", "Model"]);
    await expect(canvasElement.querySelector(".fs-checkbox")).toBeNull();
  }
}`,...(je=(Ge=E.parameters)==null?void 0:Ge.docs)==null?void 0:je.source}}};var Ze,Ke,Ye;D.parameters={...D.parameters,docs:{...(Ze=D.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    "onUpdate:filters": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    const menu = within(await screen.findByRole("dialog", { name: "Model" }));
    await userEvent.click(await untilClickable(menu.getByRole("button", { name: "Select all" })));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: true }, { value: "Valve", text: "Valve", checked: true }]
    });
    // Tout coché, le lien efface les filtres.
    await userEvent.click(await untilClickable(menu.getByRole("button", { name: "Clear filters" })));
    await userEvent.click(await untilClickable(menu.getByRole("menuitemcheckbox", { name: "Pump" })));
    await userEvent.keyboard("{Escape}");

    // Le rappel sous la recherche, et le nombre de valeurs cochées sur l'entonnoir.
    await expect(await canvas.findByRole("button", { name: "Remove Pump" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Filter Model" })).toHaveTextContent("1");

    await userEvent.click(canvas.getByRole("button", { name: /^Filter\\b(?! Model)/ }));
    await userEvent.click(await untilClickable(within(await screen.findByRole("dialog", { name: "Filter the content" })).getByRole("button", { name: /^Model/ })));
    await userEvent.click(await untilClickable(await screen.findByRole("menuitemcheckbox", { name: "Valve" })));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: true }, { value: "Valve", text: "Valve", checked: true }]
    });
    await userEvent.keyboard("{Escape}");

    await userEvent.click(canvas.getByRole("button", { name: "Remove Pump" }));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: true }]
    });
    await userEvent.click(canvas.getByRole("button", { name: "Clear filters" }));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: false }, { value: "Valve", text: "Valve", checked: false }]
    });
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Clear filters" })).toBeNull());
  }
}`,...(Ye=(Ke=D.parameters)==null?void 0:Ke.docs)==null?void 0:Ye.source}}};var ze,Je,Qe;F.parameters={...F.parameters,docs:{...(ze=F.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    "onUpdate:mode": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getByRole("button", { name: "Table" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Tiles" }));
    await expect(args["onUpdate:mode"]).toHaveBeenCalledWith("iterator");
  }
}`,...(Qe=(Je=F.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Xe,ea,aa;W.parameters={...W.parameters,docs:{...(Xe=W.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  args: {
    items: [...devices.filter(device => device.model === "Pump"), ...devices.filter(device => device.model === "Valve")],
    groupBy: { key: "model", order: "asc" },
    selectableGroups: true,
    modelValue: [],
    "onUpdate:modelValue": fn(),
    "onUpdate:range": fn(),
    "onClick:row": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const firstCells = () => bodyRows(canvas).map(row => (row.querySelectorAll("[role=cell]")[1] ?? row).textContent?.trim());
    await canvas.findByText("Device 1");
    await expect(firstCells().slice(0, 3)).toEqual(["Pump", "Device 1", "Device 3"]);
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1003");
    await expect(args["onUpdate:range"]).toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));
    // Le séparateur fait 48 px, une ligne 40 (maquette) : la grille place chaque ligne selon sa hauteur.
    await expect(bodyRows(canvas)[0].getBoundingClientRect().height).toBe(48);
    await expect(bodyRows(canvas)[1].getBoundingClientRect().height).toBe(40);
    await expect(bodyRows(canvas)[1].getBoundingClientRect().top - bodyRows(canvas)[0].getBoundingClientRect().top).toBe(48);

    await userEvent.click(bodyRows(canvas)[0]);
    await expect(args["onClick:row"]).not.toHaveBeenCalled();

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect((args["onUpdate:modelValue"] as ReturnType<typeof fn>).mock.lastCall?.[0]).toHaveLength(500);
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[0]))).toBe("checked");
    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([]);
  }
}`,...(aa=(ea=W.parameters)==null?void 0:ea.docs)==null?void 0:aa.source}}};var ta,na,la;q.parameters={...q.parameters,docs:{...(ta=q.parameters)==null?void 0:ta.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 10),
    groupBy: { key: "model", order: "asc" }
  },
  play: async ({ canvas }) => {
    await canvas.findByText("Device 1");
    await expect(bodyRows(canvas)[0].querySelector(".fs-checkbox")).toBeNull();
    await expect(checkboxOf(bodyRows(canvas)[1])).toBeVisible();
  }
}`,...(la=(na=q.parameters)==null?void 0:na.docs)==null?void 0:la.source}}};var oa,ia,ra;P.parameters={...P.parameters,docs:{...(oa=P.parameters)==null?void 0:oa.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    mode: "iterator",
    sneakyHeaders: ["code"],
    sortBy: { key: "label", order: "asc" },
    "onUpdate:sortBy": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByRole("table")).toBeNull();
    await expect(canvas.queryByText("D-1")).toBeNull();
    await expect(canvas.queryByText("Device 1000")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Sort" }));
    await expect(await screen.findByRole("menuitemradio", { name: "Label" })).toHaveAttribute("aria-checked", "true");
    await userEvent.click(await untilClickable(screen.getByRole("menuitemradio", { name: "From Z to A" })));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "desc" });
  }
}`,...(ra=(ia=P.parameters)==null?void 0:ia.docs)==null?void 0:ra.source}}};export{S as AllSelected,b as CellSlot,y as Default,F as Display,h as Empty,f as Events,C as FilterSlot,k as FilterValues,D as Filters,W as Groups,q as GroupsWithoutSelection,x as HiddenAndMovedColumns,L as ItemTo,B as Loading,E as NotSelectable,A as RowClick,g as RowsNotReceived,H as SelectAllAllowed,T as SelectAllLimit,U as SelectAllWhileLoading,R as Selection,V as SingleSelect,P as Tiles,It as __namedExportsOrder,$t as default};
