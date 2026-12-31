import{ah as N,am as na,at as la,an as oa,ap as P,b as ia,r as ca,au as da,av as ua,B as sa,bx as pa,s as ma}from"./iframe-Bla3ysyI.js";import{u as O,v as wa}from"./visibility-C6mkFrcc.js";import{c as m,a as i}from"./selection-IBKuuJVE.js";import{_}from"./FSVirtualTableUI-CNvlsfWl.js";import{C as j}from"./useColors-CvWdWTD-.js";import{_ as va}from"./FSChip-CpwnFh0S.js";import{_ as ya}from"./FSText-BSwaf2eJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSHeaderButton-BG9rtHNM.js";import"./FSRow-BpQ6HypM.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./FSCol-DWOHqMvw.js";import"./FSTile-DAOtwa9K.js";import"./FSCard-DXDTY8wP.js";import"./FSRouterLink-BV1bG_Nk.js";import"./VProgressCircular-BO2luBtg.js";import"./color-C8tM1JjY.js";import"./intersectionObserver-jrYND8Ec.js";import"./size-SHR7cyV3.js";import"./FSCheckbox-DYwLJhHe.js";import"./FSIcon-BDu9pm0c.js";import"./VIcon-QyYTs4DH.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useRules-B2xozqXz.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./density-Bkl6-puU.js";import"./index-BXs9pQTN.js";import"./VLabel-BX9n1WbK.js";import"./VInput-ykbSfnxz.js";import"./index-C7u_LPZA.js";import"./transition-B_sWmcWN.js";import"./FSSearchField-DptnknMd.js";import"./FSTextField-CeUTI5zm.js";import"./FSBaseField-BSCN0f2M.js";import"./FSButton-CcbGG3Av.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DThSxL_X.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dm-oDpf6.js";import"./props-CkbQL5BV.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSDivider-gLepnCiM.js";import"./FSMenu-BF5xV87u.js";import"./VMenu-CORnpgvo.js";import"./VOverlay-BVLGwn0y.js";import"./lazy-DLaO-BZs.js";import"./router-BMmDtuRO.js";import"./scopeId-BmINJOpA.js";import"./dialog-transition-BZ_eh2pD.js";import"./FSVirtualGrid-Czo-x-ZM.js";import"./cssVars-Cc3PFByd.js";import"./index-Cau5ZHq9.js";import"./FSVirtualWrap-BLqqYC9n.js";import"./FSOptionGroup-DKYz0lF-.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./VSlideGroup-BDtNOgzf.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSWrapGroup-yol8n6RG.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";const Ba=N({name:"VirtualTableCellSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Status",value:"status",index:1,hidden:!1,width:160}],t=Array.from({length:200},(n,l)=>({id:l.toString(),label:`Device ${l+1}`,status:l%3===0?"Offline":"Online",statusColor:l%3===0?j.Error:j.Success}));return{headers:e,devices:t}}});function ha(e,t,n,l,d,u){return la(),oa(_,{headers:e.headers,items:e.devices,height:400},{"item.status":P(({item:c})=>[ia(va,{label:c.status,color:c.statusColor},null,8,["label","color"])]),_:1},8,["headers","items"])}const xa=na(Ba,[["render",ha]]),ba=`<template>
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
`,ga=N({name:"VirtualTableFilterSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Model",value:"model",index:1,hidden:!1,filterable:!0}],t=Array.from({length:200},(d,u)=>({id:u.toString(),label:`Device ${u+1}`,model:u%2===0?"Pump":"Valve"})),n=ca({model:[{value:"Pump",text:"Pump",hidden:!1},{value:"Valve",text:"Valve",hidden:!1}]});return{headers:e,devices:t,filters:n,labels:{Pump:"Pump, 100 devices",Valve:"Valve, 100 devices"}}}});function fa(e,t,n,l,d,u){return la(),oa(_,{headers:e.headers,items:e.devices,height:400,showFilters:!0,filters:e.filters,"onUpdate:filters":t[0]||(t[0]=c=>e.filters=c)},{"filter.model":P(({filter:c})=>[ia(ya,null,{default:P(()=>[da(ua(e.labels[c.value]),1)]),_:2},1024)]),_:1},8,["headers","items","filters"])}const Ca=na(ga,[["render",fa]]),ka=`<template>
  <FSVirtualTableUI
    :headers="headers"
    :items="devices"
    :height="400"
    :showFilters="true"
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
`;ma();const{expect:a,fn:o,screen:p,spyOn:$,waitFor:w}=__STORYBOOK_MODULE_TEST__,Ta=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1}],r=Array.from({length:1e3},(e,t)=>({id:t.toString(),label:`Device ${t+1}`,code:`D-${t+1}`,model:t%2===0?"Pump":"Valve"})),M=[{text:"Label",value:"label",index:0,hidden:!1,sortable:!0},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1,filterable:!0}],ra={model:[{value:"Pump",text:"Pump",hidden:!1},{value:"Valve",text:"Valve",hidden:!1}]},Gt={title:"Shared/Components/Lists/VirtualTable",component:_,tags:["autodocs","!manifest"],args:{headers:Ta,items:r,height:400}},y={args:{"onUpdate:range":o()},play:async({canvas:e,args:t})=>{await a(await e.findByText("Device 1")).toBeVisible(),await a(e.queryByText("Device 1000")).toBeNull(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","1001"),await w(()=>a(t["onUpdate:range"]).toHaveBeenLastCalledWith({first:0,end:e.getAllByRole("row").length-1}))}},B={args:{items:[],loading:!0},play:async({canvas:e})=>{await a(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull()}},h={args:{items:[]},play:async({canvas:e})=>{await a(e.getByText("No data")).toBeVisible(),await a(e.getAllByRole("columnheader")).toHaveLength(4)}},x={args:{items:r.map((e,t)=>t>1&&t<6?null:e),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=(await e.findByText("Device 7")).closest("[role=row]");await a(l).toHaveAttribute("aria-rowindex","8"),await a(e.getAllByRole("row",{busy:!0})).toHaveLength(4),await a(e.queryAllByRole("alert")).toEqual([]),await n.click(e.getAllByRole("row",{busy:!0})[0]),await a(t["onClick:row"]).not.toHaveBeenCalled()}},b={args:{headers:[{text:"Label",value:"label",index:1,hidden:!1},{text:"Code",value:"code",index:2,hidden:!0},{text:"Model",value:"model",index:0,hidden:!1}]},play:async({canvas:e})=>{await a(e.getAllByRole("columnheader").map(t=>{var n;return(n=t.textContent)==null?void 0:n.trim()})).toEqual(["","Model","Label"])}},g={render:()=>N({inheritAttrs:!1,render:()=>sa(xa)}),parameters:{controls:{disable:!0},docs:{source:{code:ba}}},play:async({canvas:e})=>{await a((await e.findAllByText("Offline"))[0]).toBeVisible()}},f={args:{headers:M,items:r.slice(0,100),filters:ra,showFilters:!0,"onUpdate:search":o(),"onUpdate:filters":o(),"onUpdate:sortBy":o(),"onUpdate:range":o(),"onUpdate:modelValue":o(),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=()=>e.getAllByRole("row").slice(1).map(v=>v.textContent),d=await e.findByText("Device 1"),u=l();await n.type(e.getByRole("textbox"),"7"),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:search"]).toHaveBeenCalledWith("7"),await n.click(e.getByRole("button",{name:"Model: All visible"})),await n.click(await O(await p.findByRole("button",{name:"Valve"}))),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledWith({model:[{value:"Pump",text:"Pump",hidden:!0},{value:"Valve",text:"Valve",hidden:!1}]}),await n.keyboard("{Escape}"),await a(await e.findByRole("button",{name:"Model: 1 visible"})).toBeVisible();const c=e.getByRole("button",{name:"Label"});await n.click(c),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"asc"}),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","ascending"),await n.click(c),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"}),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await n.click(c),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3),await a(e.getAllByRole("columnheader")[1]).not.toHaveAttribute("aria-sort"),await a(l()).toEqual(u),wa(d).scrollTop=2e3,await w(()=>a(e.queryByText("Device 1")).toBeNull()),await a(t["onUpdate:range"]).not.toHaveBeenLastCalledWith(a.objectContaining({first:0})),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3)}},C={args:{headers:M,filters:ra,showFilters:!0},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Model: All visible"})),await w(()=>a(p.getByRole("button",{name:"Pump"})).toBeVisible()),await a(p.getByRole("button",{name:"Valve"})).toBeVisible(),await a(p.getByRole("button",{name:"All values"})).toBeVisible()}},k={render:()=>N({inheritAttrs:!1,render:()=>sa(Ca)}),parameters:{controls:{disable:!0},docs:{source:{code:ka}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Model: All visible"})),await w(()=>a(p.getByText("Pump, 100 devices")).toBeVisible()),await a(p.getByText("Valve, 100 devices")).toBeVisible()}},s=e=>e.getAllByRole("row").slice(1),T={args:{items:r.slice(0,100),modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1");const l=i(e.getAllByRole("columnheader")[0]);await a(m(l)).toBe("unchecked"),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await n.click(i(s(e)[2])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0","2"]),await a(m(i(s(e)[2]))).toBe("checked"),await a(m(i(s(e)[1]))).toBe("unchecked"),await a(m(i(e.getAllByRole("columnheader")[0]))).toBe("indeterminate"),await a(e.getByText("2 element(s) selected")).toBeVisible(),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]),await a(e.getByText("1 element(s) selected")).toBeVisible(),await a(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(3)}},S={args:{items:r.slice(0,3),modelValue:["0","1","2"],"onUpdate:modelValue":o(),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(m(i(e.getAllByRole("columnheader")[0]))).toBe("checked"),await a(e.getByText("All elements selected")).toBeVisible(),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledWith([]),await a(t["onSelect:all"]).not.toHaveBeenCalled(),await w(()=>a(e.queryByText("All elements selected")).toBeNull())}},V={args:{items:r.slice(0,100),singleSelect:!0,modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(e.getAllByRole("columnheader")[0].querySelector(".fs-checkbox")).toBeNull(),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await n.click(i(s(e)[1])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["1"]),await a(m(i(s(e)[0]))).toBe("unchecked")}},H={args:{items:r.slice(0,501),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1");const l=i(e.getAllByRole("columnheader")[0]);await n.click(l),await a(t["onSelect:all"]).not.toHaveBeenCalled(),await n.hover(l),await w(()=>a(p.getByText("Select all is limited to 500 elements")).toBeVisible())}},R={args:{items:r.slice(0,500),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).toHaveBeenCalledTimes(1)}},U={args:{items:r.slice(0,100),loading:!0,"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).not.toHaveBeenCalled()}},A={args:{items:r.slice(0,100),"onClick:row":o(),"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await n.click(await e.findByText("Device 3")),await a(t["onClick:row"]).toHaveBeenCalledTimes(1),await a(t["onClick:row"]).toHaveBeenCalledWith(r[2]),await n.click(i(s(e)[3])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledWith(["3"]),await a(t["onClick:row"]).toHaveBeenCalledTimes(1)}},L={args:{items:r.slice(0,100),itemTo:e=>({name:"Home",query:{device:e.id}}),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=$(pa,"push").mockImplementation(async()=>{}),d=$(window,"open").mockImplementation(()=>null);try{const u=await e.findByText("Device 3");await n.click(u),await a(l).toHaveBeenCalledWith({name:"Home",query:{device:"2"}}),await n.keyboard("{Control>}"),await n.click(u),await n.keyboard("{/Control}"),await a(d).toHaveBeenCalledWith("/?device=2","_blank"),await a(l).toHaveBeenCalledTimes(1),await a(t["onClick:row"]).not.toHaveBeenCalled()}finally{l.mockRestore(),d.mockRestore()}}},E={args:{selectable:!1},play:async({canvas:e,canvasElement:t})=>{await e.findByText("Device 1"),await a(e.getAllByRole("columnheader").map(n=>{var l;return(l=n.textContent)==null?void 0:l.trim()})).toEqual(["Label","Code","Model"]),await a(t.querySelector(".fs-checkbox")).toBeNull()}},Sa=e=>e.getAllByRole("columnheader").slice(1).map(t=>{var n;return(n=t.textContent)==null?void 0:n.trim()}),D={args:{headers:[...M,{text:"Status",value:"status",index:3,hidden:!0}],filters:{model:[{value:"Pump",text:"Pump",hidden:!0},{value:"Valve",text:"Valve",hidden:!1}]},"onUpdate:headers":o(),"onUpdate:filters":o(),"onUpdate:showFilters":o(),"onUpdate:mode":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(Sa(e)).toEqual(["Label","Code","Model"]);const l=d=>e.getAllByRole("button",{name:"Options for this column"})[d];await n.click(e.getByRole("button",{name:"Filters"})),await a(t["onUpdate:showFilters"]).toHaveBeenCalledWith(!0),await n.click(l(0)),await a(p.queryByRole("button",{name:"Move to the left"})).toBeNull(),await n.click(await O(await p.findByRole("button",{name:"Move to the right"}))),await a(t["onUpdate:headers"]).toHaveBeenLastCalledWith([a.objectContaining({value:"code",index:0}),a.objectContaining({value:"label",index:1}),a.objectContaining({value:"model",index:2}),a.objectContaining({value:"status",index:3,hidden:!0})]),await n.keyboard("{Escape}"),await n.click(l(2)),await n.click(await O(await p.findByRole("button",{name:"Hide column"}))),await a(t["onUpdate:headers"]).toHaveBeenLastCalledWith(a.arrayContaining([a.objectContaining({value:"model",hidden:!0})])),await a(t["onUpdate:filters"]).toHaveBeenCalledWith({model:[{value:"Pump",text:"Pump",hidden:!1},{value:"Valve",text:"Valve",hidden:!1}]}),await n.keyboard("{Escape}"),await n.click(e.getByRole("button",{name:"2 hidden column(s)"})),await n.click(await O(await p.findByRole("button",{name:"Status"}))),await a(t["onUpdate:headers"]).toHaveBeenLastCalledWith(a.arrayContaining([a.objectContaining({value:"status",hidden:!1})])),await n.keyboard("{Escape}"),await n.click(e.getByRole("button",{name:"Tiles"})),await a(t["onUpdate:mode"]).toHaveBeenCalledWith("iterator"),await a(t["onUpdate:headers"]).toHaveBeenCalledTimes(3)}},W={args:{items:[...r.filter(e=>e.model==="Pump"),...r.filter(e=>e.model==="Valve")],groupBy:{key:"model",order:"asc"},modelValue:[],"onUpdate:modelValue":o(),"onUpdate:range":o(),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{var d;const l=()=>s(e).map(u=>{var c,v;return(v=(c=u.querySelectorAll("[role=cell]")[1])==null?void 0:c.textContent)==null?void 0:v.trim()});await e.findByText("Device 1"),await a(l().slice(0,3)).toEqual(["Pump","Device 1","Device 3"]),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","1003"),await a(t["onUpdate:range"]).toHaveBeenLastCalledWith(a.objectContaining({first:0})),await n.click(s(e)[0]),await a(t["onClick:row"]).not.toHaveBeenCalled(),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await a((d=t["onUpdate:modelValue"].mock.lastCall)==null?void 0:d[0]).toHaveLength(500),await a(m(i(s(e)[0]))).toBe("checked"),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith([])}},q={args:{items:r.slice(0,10),groupBy:{key:"model",order:"asc"},selectableGroups:!1},play:async({canvas:e})=>{await e.findByText("Device 1"),await a(s(e)[0].querySelector(".fs-checkbox")).toBeNull(),await a(i(s(e)[1])).toBeVisible()}},F={args:{mode:"iterator",sneakyHeaders:["code"],modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e})=>{await a(await e.findByText("Device 1")).toBeVisible(),await a(e.queryByRole("table")).toBeNull(),await a(e.queryByText("D-1")).toBeNull(),await a(e.queryByText("Device 1000")).toBeNull(),await a(e.getAllByText("Model").length).toBeGreaterThan(0)}},Kt=["Default","Loading","Empty","RowsNotReceived","HiddenAndMovedColumns","CellSlot","Events","FilterValues","FilterSlot","Selection","AllSelected","SingleSelect","SelectAllLimit","SelectAllAllowed","SelectAllWhileLoading","RowClick","ItemTo","NotSelectable","ColumnsAndDisplay","Groups","GroupsWithoutSelection","Tiles"];var I,G,K;y.parameters={...y.parameters,docs:{...(I=y.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    "onUpdate:range": fn()
  },
  play: async ({ canvas, args }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1001");
    await waitFor(() => expect(args["onUpdate:range"]).toHaveBeenLastCalledWith({ first: 0, end: canvas.getAllByRole("row").length - 1 }));
  }
}`,...(K=(G=y.parameters)==null?void 0:G.docs)==null?void 0:K.source}}};var Y,z,J;B.parameters={...B.parameters,docs:{...(Y=B.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    items: [],
    loading: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
  }
}`,...(J=(z=B.parameters)==null?void 0:z.docs)==null?void 0:J.source}}};var Q,X,Z;h.parameters={...h.parameters,docs:{...(Q=h.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    items: []
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No data")).toBeVisible();
    // Les cases à cocher, puis les trois colonnes.
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(4);
  }
}`,...(Z=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,ae,te;x.parameters={...x.parameters,docs:{...(ee=x.parameters)==null?void 0:ee.docs,source:{originalSource:`{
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
}`,...(te=(ae=x.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};var ne,le,oe;b.parameters={...b.parameters,docs:{...(ne=b.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(oe=(le=b.parameters)==null?void 0:le.docs)==null?void 0:oe.source}}};var ie,se,re;g.parameters={...g.parameters,docs:{...(ie=g.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableCellSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableCellSlotSource } } },
  play: async ({ canvas }) => {
    await expect((await canvas.findAllByText("Offline"))[0]).toBeVisible();
  }
}`,...(re=(se=g.parameters)==null?void 0:se.docs)==null?void 0:re.source}}};var ce,de,ue;f.parameters={...f.parameters,docs:{...(ce=f.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    items: devices.slice(0, 100),
    filters: modelFilters,
    showFilters: true,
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
}`,...(ue=(de=f.parameters)==null?void 0:de.docs)==null?void 0:ue.source}}};var pe,me,we;C.parameters={...C.parameters,docs:{...(pe=C.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    showFilters: true
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Model: All visible" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Pump" })).toBeVisible());
    await expect(screen.getByRole("button", { name: "Valve" })).toBeVisible();
    await expect(screen.getByRole("button", { name: "All values" })).toBeVisible();
  }
}`,...(we=(me=C.parameters)==null?void 0:me.docs)==null?void 0:we.source}}};var ve,ye,Be;k.parameters={...k.parameters,docs:{...(ve=k.parameters)==null?void 0:ve.docs,source:{originalSource:`{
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
}`,...(Be=(ye=k.parameters)==null?void 0:ye.docs)==null?void 0:Be.source}}};var he,xe,be;T.parameters={...T.parameters,docs:{...(he=T.parameters)==null?void 0:he.docs,source:{originalSource:`{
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
}`,...(be=(xe=T.parameters)==null?void 0:xe.docs)==null?void 0:be.source}}};var ge,fe,Ce;S.parameters={...S.parameters,docs:{...(ge=S.parameters)==null?void 0:ge.docs,source:{originalSource:`{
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
}`,...(Ce=(fe=S.parameters)==null?void 0:fe.docs)==null?void 0:Ce.source}}};var ke,Te,Se;V.parameters={...V.parameters,docs:{...(ke=V.parameters)==null?void 0:ke.docs,source:{originalSource:`{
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
}`,...(Se=(Te=V.parameters)==null?void 0:Te.docs)==null?void 0:Se.source}}};var Ve,He,Re;H.parameters={...H.parameters,docs:{...(Ve=H.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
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
}`,...(Re=(He=H.parameters)==null?void 0:He.docs)==null?void 0:Re.source}}};var Ue,Ae,Le;R.parameters={...R.parameters,docs:{...(Ue=R.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 500),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).toHaveBeenCalledTimes(1);
  }
}`,...(Le=(Ae=R.parameters)==null?void 0:Ae.docs)==null?void 0:Le.source}}};var Ee,De,We;U.parameters={...U.parameters,docs:{...(Ee=U.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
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
}`,...(We=(De=U.parameters)==null?void 0:De.docs)==null?void 0:We.source}}};var qe,Fe,Oe;A.parameters={...A.parameters,docs:{...(qe=A.parameters)==null?void 0:qe.docs,source:{originalSource:`{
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
}`,...(Oe=(Fe=A.parameters)==null?void 0:Fe.docs)==null?void 0:Oe.source}}};var Ne,Pe,_e;L.parameters={...L.parameters,docs:{...(Ne=L.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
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
}`,...(_e=(Pe=L.parameters)==null?void 0:Pe.docs)==null?void 0:_e.source}}};var Me,je,$e;E.parameters={...E.parameters,docs:{...(Me=E.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  args: {
    selectable: false
  },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["Label", "Code", "Model"]);
    await expect(canvasElement.querySelector(".fs-checkbox")).toBeNull();
  }
}`,...($e=(je=E.parameters)==null?void 0:je.docs)==null?void 0:$e.source}}};var Ie,Ge,Ke;D.parameters={...D.parameters,docs:{...(Ie=D.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  args: {
    headers: [...criteriaHeaders, { text: "Status", value: "status", index: 3, hidden: true }],
    filters: { model: [{ value: "Pump", text: "Pump", hidden: true }, { value: "Valve", text: "Valve", hidden: false }] },
    "onUpdate:headers": fn(),
    "onUpdate:filters": fn(),
    "onUpdate:showFilters": fn(),
    "onUpdate:mode": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(columnNames(canvas)).toEqual(["Label", "Code", "Model"]);
    const optionsOf = (index: number) => canvas.getAllByRole("button", { name: "Options for this column" })[index];
    // Le bouton des filtres n'est là que pour une colonne affichée qui a un filtre : ici, « Model ».
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
    await expect(args["onUpdate:showFilters"]).toHaveBeenCalledWith(true);

    await userEvent.click(optionsOf(0));
    await expect(screen.queryByRole("button", { name: "Move to the left" })).toBeNull();
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Move to the right" })));
    await expect(args["onUpdate:headers"]).toHaveBeenLastCalledWith([
      expect.objectContaining({ value: "code", index: 0 }),
      expect.objectContaining({ value: "label", index: 1 }),
      expect.objectContaining({ value: "model", index: 2 }),
      expect.objectContaining({ value: "status", index: 3, hidden: true })
    ]);
    await userEvent.keyboard("{Escape}");

    await userEvent.click(optionsOf(2));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Hide column" })));
    await expect(args["onUpdate:headers"]).toHaveBeenLastCalledWith(expect.arrayContaining([expect.objectContaining({ value: "model", hidden: true })]));
    await expect(args["onUpdate:filters"]).toHaveBeenCalledWith({
      model: [{ value: "Pump", text: "Pump", hidden: false }, { value: "Valve", text: "Valve", hidden: false }]
    });
    await userEvent.keyboard("{Escape}");

    // La story tient lieu de v-model : la colonne masquée s'ajoute à celle qui l'était déjà.
    await userEvent.click(canvas.getByRole("button", { name: "2 hidden column(s)" }));
    await userEvent.click(await untilClickable(await screen.findByRole("button", { name: "Status" })));
    await expect(args["onUpdate:headers"]).toHaveBeenLastCalledWith(expect.arrayContaining([expect.objectContaining({ value: "status", hidden: false })]));
    await userEvent.keyboard("{Escape}");

    await userEvent.click(canvas.getByRole("button", { name: "Tiles" }));
    await expect(args["onUpdate:mode"]).toHaveBeenCalledWith("iterator");
    await expect(args["onUpdate:headers"]).toHaveBeenCalledTimes(3);
  }
}`,...(Ke=(Ge=D.parameters)==null?void 0:Ge.docs)==null?void 0:Ke.source}}};var Ye,ze,Je;W.parameters={...W.parameters,docs:{...(Ye=W.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  args: {
    items: [...devices.filter(device => device.model === "Pump"), ...devices.filter(device => device.model === "Valve")],
    groupBy: { key: "model", order: "asc" },
    modelValue: [],
    "onUpdate:modelValue": fn(),
    "onUpdate:range": fn(),
    "onClick:row": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    const firstCells = () => bodyRows(canvas).map(row => row.querySelectorAll("[role=cell]")[1]?.textContent?.trim());
    await canvas.findByText("Device 1");
    await expect(firstCells().slice(0, 3)).toEqual(["Pump", "Device 1", "Device 3"]);
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1003");
    await expect(args["onUpdate:range"]).toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));

    await userEvent.click(bodyRows(canvas)[0]);
    await expect(args["onClick:row"]).not.toHaveBeenCalled();

    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect((args["onUpdate:modelValue"] as ReturnType<typeof fn>).mock.lastCall?.[0]).toHaveLength(500);
    await expect(checkboxState(checkboxOf(bodyRows(canvas)[0]))).toBe("checked");
    await userEvent.click(checkboxOf(bodyRows(canvas)[0]));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([]);
  }
}`,...(Je=(ze=W.parameters)==null?void 0:ze.docs)==null?void 0:Je.source}}};var Qe,Xe,Ze;q.parameters={...q.parameters,docs:{...(Qe=q.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 10),
    groupBy: { key: "model", order: "asc" },
    selectableGroups: false
  },
  play: async ({ canvas }) => {
    await canvas.findByText("Device 1");
    await expect(bodyRows(canvas)[0].querySelector(".fs-checkbox")).toBeNull();
    await expect(checkboxOf(bodyRows(canvas)[1])).toBeVisible();
  }
}`,...(Ze=(Xe=q.parameters)==null?void 0:Xe.docs)==null?void 0:Ze.source}}};var ea,aa,ta;F.parameters={...F.parameters,docs:{...(ea=F.parameters)==null?void 0:ea.docs,source:{originalSource:`{
  args: {
    mode: "iterator",
    sneakyHeaders: ["code"],
    modelValue: [],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByRole("table")).toBeNull();
    await expect(canvas.queryByText("D-1")).toBeNull();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getAllByText("Model").length).toBeGreaterThan(0);
  }
}`,...(ta=(aa=F.parameters)==null?void 0:aa.docs)==null?void 0:ta.source}}};export{S as AllSelected,g as CellSlot,D as ColumnsAndDisplay,y as Default,h as Empty,f as Events,k as FilterSlot,C as FilterValues,W as Groups,q as GroupsWithoutSelection,b as HiddenAndMovedColumns,L as ItemTo,B as Loading,E as NotSelectable,A as RowClick,x as RowsNotReceived,R as SelectAllAllowed,H as SelectAllLimit,U as SelectAllWhileLoading,T as Selection,V as SingleSelect,F as Tiles,Kt as __namedExportsOrder,Gt as default};
