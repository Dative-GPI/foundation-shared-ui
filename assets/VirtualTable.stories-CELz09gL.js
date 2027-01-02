import{ap as f,aw as ne,aD as oe,ax as le,az as b,b as X,r as jt,aE as Yt,aF as Jt,c as Qt,B as ee,ah as Xt,s as ea}from"./iframe-DE0PSNpF.js";import{u as p,v as zt}from"./visibility-BMPy-HuH.js";import{a as v,c}from"./selection-DkrdnnHn.js";import{_ as te}from"./FSVirtualTableUI-Cm_7fs1z.js";import{C as ae}from"./useColors-Fl1lmcuN.js";import{_ as ta}from"./FSChip-KV5fKH1L.js";import{_ as aa}from"./FSText-BHJjQfdE.js";import{_ as na}from"./FSButton-C8y4Fd45.js";import{_ as oa}from"./FSButtonCheckbox-C0G9MaSI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDataIteratorItem-B4o_W4R0.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSCol-SFln5q6S.js";import"./FSTile-DN2Kw3Ip.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./FSCheckbox-D7zG8xv_.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./density-D8tUBPLx.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./VInput-BsWhr38M.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./FSVirtualCol-CDal5CHc.js";import"./FSFadeOut-DWZAwtgT.js";import"./index-D8VqtjGM.js";import"./useEagerImages-CInM4t1o.js";import"./FSSearchField-I55_4ZuF.js";import"./FSTextField-CCN-qLav.js";import"./FSBaseField-C0jsUpQy.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./props-CkbQL5BV.js";import"./FSLink-D-Qktlf_.js";import"./FSMenu-CVtC-E_d.js";import"./VMenu-BeNx_Y0H.js";import"./VOverlay-CcFeu1Q3.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./dialog-transition-PBeQc2dR.js";import"./FSDivider-_22DEC3e.js";import"./FSBadge-jx38D_le.js";import"./FSVirtualGrid-BRDW27GD.js";import"./FSVirtualWrap-bNWwv99w.js";import"./FSOptionGroup-CEVNvNvc.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./VSlideGroup-steRAFu2.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";const la=f({name:"VirtualTableCellSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Status",value:"status",index:1,hidden:!1,width:160}],a=Array.from({length:200},(n,o)=>({id:o.toString(),label:`Device ${o+1}`,status:o%3===0?"Offline":"Online",statusColor:o%3===0?ae.Error:ae.Success}));return{headers:e,devices:a}}});function ia(e,a,n,o,l,i){return oe(),le(te,{headers:e.headers,items:e.devices,height:400},{"item.status":b(({item:s})=>[X(ta,{label:s.status,color:s.statusColor},null,8,["label","color"])]),_:1},8,["headers","items"])}const ra=ne(la,[["render",ia]]),sa=`<template>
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
`,ca=f({name:"VirtualTableFilterSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Model",value:"model",index:1,hidden:!1,filterable:!0}],a=Array.from({length:200},(l,i)=>({id:i.toString(),label:`Device ${i+1}`,model:i%2===0?"Pump":"Valve"})),n=jt({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]});return{headers:e,devices:a,filters:n,labels:{Pump:"Pump, 100 devices",Valve:"Valve, 100 devices"}}}});function da(e,a,n,o,l,i){return oe(),le(te,{headers:e.headers,items:e.devices,height:400,filters:e.filters,"onUpdate:filters":a[0]||(a[0]=s=>e.filters=s)},{"filter.model":b(({filter:s})=>[X(aa,null,{default:b(()=>[Yt(Jt(e.labels[s.value]),1)]),_:2},1024)]),_:1},8,["headers","items","filters"])}const ua=ne(ca,[["render",da]]),ma=`<template>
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
`,pa=f({name:"VirtualTableToolbarSlots",setup(){const e=jt(!1),a=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Status",value:"status",index:1,hidden:!1,width:160}],n=Array.from({length:200},(l,i)=>({id:i.toString(),label:`Device ${i+1}`,status:i%3===0?"Offline":"Online"})),o=Qt(()=>e.value?n.filter(({status:l})=>l==="Offline"):n);return{offlineOnly:e,headers:a,items:o}}});function wa(e,a,n,o,l,i){return oe(),le(te,{headers:e.headers,items:e.items,height:400},{toolbar:b(()=>[X(oa,{label:e.$tr("ui.examples.offline-only","Offline only"),modelValue:e.offlineOnly,"onUpdate:modelValue":a[0]||(a[0]=s=>e.offlineOnly=s)},null,8,["label","modelValue"])]),"append-toolbar":b(()=>[X(na,{prependIcon:"mdi-download-outline",label:e.$tr("ui.examples.export","Export")},null,8,["label"])]),_:1},8,["headers","items"])}const ya=ne(pa,[["render",wa]]),Ba=`<template>
  <FSVirtualTableUI
    :headers="headers"
    :items="items"
    :height="400"
  >
    <template
      #toolbar
    >
      <FSButtonCheckbox
        :label="$tr('ui.examples.offline-only', 'Offline only')"
        v-model="offlineOnly"
      />
    </template>
    <template
      #append-toolbar
    >
      <FSButton
        prependIcon="mdi-download-outline"
        :label="$tr('ui.examples.export', 'Export')"
      />
    </template>
  </FSVirtualTableUI>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import type { FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualTableToolbarSlots",
  setup() {
    const offlineOnly = ref(false);

    const headers: FSDataTableColumn[] = [
      { text: "Label", value: "label", index: 0, hidden: false },
      { text: "Status", value: "status", index: 1, hidden: false, width: 160 }
    ];
    const devices = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: \`Device \${index + 1}\`,
      status: index % 3 === 0 ? "Offline" : "Online"
    }));

    const items = computed(() => offlineOnly.value ? devices.filter(({ status }) => status === "Offline") : devices);

    return {
      offlineOnly,
      headers,
      items
    };
  }
});
<\/script>
`;ea();const{expect:t,fn:r,screen:d,spyOn:ie,waitFor:y,within:w}=__STORYBOOK_MODULE_TEST__,va=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1}],m=Array.from({length:1e3},(e,a)=>({id:a.toString(),label:`Device ${a+1}`,code:`D-${a+1}`,model:a%2===0?"Pump":"Valve"})),B=[{text:"Label",value:"label",index:0,hidden:!1,sortable:!0},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1,filterable:!0}],h={model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]},$n={title:"Shared/Components/Lists/VirtualTable",component:te,tags:["autodocs","!manifest"],args:{headers:va,items:m,height:400}},x={args:{"onUpdate:range":r()},play:async({canvas:e,args:a})=>{await t(await e.findByText("Device 1")).toBeVisible(),await t(e.queryByText("Device 1000")).toBeNull(),await t(e.getByRole("table")).toHaveAttribute("aria-rowcount","1001"),await y(()=>t(a["onUpdate:range"]).toHaveBeenLastCalledWith({first:0,end:e.getAllByRole("row").length-1}))}},k={args:{items:[],loading:!0},play:async({canvas:e})=>{await t(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await t(e.queryByText("No data")).toBeNull()}},C={args:{items:[]},play:async({canvas:e})=>{await t(e.getByText("No data")).toBeVisible(),await t(e.getAllByRole("columnheader")).toHaveLength(4)}},R={args:{items:m.map((e,a)=>a>1&&a<6?null:e),"onClick:row":r()},play:async({canvas:e,args:a,userEvent:n})=>{const o=(await e.findByText("Device 7")).closest("[role=row]");await t(o).toHaveAttribute("aria-rowindex","8"),await t(e.getAllByRole("row",{busy:!0})).toHaveLength(4),await t(e.queryAllByRole("alert")).toEqual([]),await n.click(e.getAllByRole("row",{busy:!0})[0]),await t(a["onClick:row"]).not.toHaveBeenCalled()}},T={args:{headers:[{text:"Label",value:"label",index:1,hidden:!1},{text:"Code",value:"code",index:2,hidden:!0},{text:"Model",value:"model",index:0,hidden:!1}]},play:async({canvas:e})=>{await t(e.getAllByRole("columnheader").map(a=>{var n;return(n=a.textContent)==null?void 0:n.trim()})).toEqual(["","Model","Label"])}},S={render:()=>f({inheritAttrs:!1,render:()=>ee(ra)}),parameters:{controls:{disable:!0},docs:{source:{code:sa}}},play:async({canvas:e})=>{await t((await e.findAllByText("Offline"))[0]).toBeVisible()}},H={render:()=>f({inheritAttrs:!1,render:()=>ee("div",{style:{width:"800px"}},ee(ya))}),parameters:{controls:{disable:!0},docs:{source:{code:Ba}}},play:async({canvas:e,userEvent:a})=>{await e.findByText("Device 2");const n=s=>s.getBoundingClientRect(),o=e.getByRole("button",{name:"Offline only"}),l=e.getByRole("button",{name:"Export"}),i=e.getByRole("button",{name:"Tiles"});await t(n(o).left).toBeGreaterThan(n(e.getByRole("textbox")).right),await t(n(l).left).toBeGreaterThan(n(o).right),await t(n(i).left-n(l).right).toBeLessThan(20),await t(n(e.getByRole("table")).right-n(e.getByRole("button",{name:"Table"})).right).toBeLessThan(10),await t(n(l).top).toBeLessThan(n(o).bottom),await a.click(o),await y(()=>t(e.queryByText("Device 2")).toBeNull())}},V={args:{items:[0,2,4,1,3,5].map(e=>m[e]),groupBy:{key:"model",order:"asc"},rowColor:r(e=>e.model==="Pump"?ae.Error:null),rowMarked:r(e=>e.id==="0")},play:async({canvas:e,args:a})=>{await e.findByText("Device 1");const n=i=>e.getByText(i).closest("[role=row]"),o=i=>getComputedStyle(n(i)).backgroundColor,l=i=>getComputedStyle(n(i),"::before");await t(o("Device 1")).not.toBe(o("Device 2")),await t(o("Device 3")).toBe(o("Device 1")),await t(l("Device 1").width).toBe("4px"),await t(l("Device 1").backgroundColor).not.toBe(o("Device 1")),await t(l("Device 3").content).toBe("none");for(const i of[a.rowColor,a.rowMarked]){const s=i.mock.calls.map(([g])=>g.id);await t(s.every(g=>m.some(Kt=>Kt.id===g))).toBe(!0)}}},U={args:{headers:B,items:m.slice(0,100),filters:h,"onUpdate:search":r(),"onUpdate:filters":r(),"onUpdate:sortBy":r(),"onUpdate:range":r(),"onUpdate:modelValue":r(),"onSelect:all":r()},play:async({canvas:e,args:a,userEvent:n})=>{const o=()=>e.getAllByRole("row").slice(1).map(g=>g.textContent),l=await e.findByText("Device 1"),i=o();await n.type(e.getByRole("textbox"),"7"),await t(a["onUpdate:search"]).toHaveBeenCalledTimes(1),await t(a["onUpdate:search"]).toHaveBeenCalledWith("7"),await n.click(e.getByRole("button",{name:"Filter Model"})),await n.click(await p(await d.findByRole("menuitemcheckbox",{name:"Valve"}))),await t(a["onUpdate:filters"]).toHaveBeenCalledTimes(1),await t(a["onUpdate:filters"]).toHaveBeenCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!0}]}),await n.keyboard("{Escape}");const s=e.getByRole("button",{name:"Label"});await n.click(s),await t(a["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"asc"}),await t(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","ascending"),await n.click(s),await t(a["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"}),await t(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await n.click(s),await t(a["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null),await t(a["onUpdate:sortBy"]).toHaveBeenCalledTimes(3),await t(e.getAllByRole("columnheader")[1]).not.toHaveAttribute("aria-sort"),await t(o()).toEqual(i),zt(l).scrollTop=2e3,await y(()=>t(e.queryByText("Device 1")).toBeNull()),await t(a["onUpdate:range"]).not.toHaveBeenLastCalledWith(t.objectContaining({first:0})),await t(a["onUpdate:search"]).toHaveBeenCalledTimes(1),await t(a["onUpdate:filters"]).toHaveBeenCalledTimes(1),await n.click(c(e.getAllByRole("columnheader")[0])),await t(a["onSelect:all"]).toHaveBeenCalledTimes(1),await t(a["onUpdate:modelValue"]).not.toHaveBeenCalled(),await t(a["onUpdate:sortBy"]).toHaveBeenCalledTimes(3)}},A={args:{headers:B,filters:h},play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Filter Model"})),await y(()=>t(d.getByRole("menuitemcheckbox",{name:"Pump"})).toBeVisible()),await t(d.getByRole("menuitemcheckbox",{name:"Valve"})).toBeVisible(),await t(d.getByRole("button",{name:"Select all"})).toBeVisible()}},L={render:()=>f({inheritAttrs:!1,render:()=>ee(ua)}),parameters:{controls:{disable:!0},docs:{source:{code:ma}}},play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Filter Model"})),await y(()=>t(d.getByText("Pump, 100 devices")).toBeVisible()),await t(d.getByText("Valve, 100 devices")).toBeVisible()}},u=e=>e.getAllByRole("row").slice(1),D={args:{items:m.slice(0,100),modelValue:[],"onUpdate:modelValue":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1");const o=c(e.getAllByRole("columnheader")[0]);await t(v(o)).toBe("unchecked"),await n.click(c(u(e)[0])),await t(a["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await n.click(c(u(e)[2])),await t(a["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0","2"]),await t(v(c(u(e)[2]))).toBe("checked"),await t(v(c(u(e)[1]))).toBe("unchecked"),await t(v(c(e.getAllByRole("columnheader")[0]))).toBe("indeterminate"),await n.click(c(u(e)[0])),await t(a["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]),await t(a["onUpdate:modelValue"]).toHaveBeenCalledTimes(3)}},F={args:{items:m.slice(0,3),modelValue:["0","1","2"],"onUpdate:modelValue":r(),"onSelect:all":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await t(v(c(e.getAllByRole("columnheader")[0]))).toBe("checked"),await t(e.getByText("Warning: all elements are selected (3 elements)")).toBeVisible(),await t(e.queryByRole("button",{name:"Label"})).toBeNull(),await n.click(c(e.getAllByRole("columnheader")[0])),await t(a["onUpdate:modelValue"]).toHaveBeenCalledWith([]),await t(a["onSelect:all"]).not.toHaveBeenCalled(),await y(()=>t(e.queryByText(/all elements are selected/)).toBeNull())}},O={args:{items:m.slice(0,100),singleSelect:!0,modelValue:[],"onUpdate:modelValue":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await t(e.getAllByRole("columnheader")[0].querySelector(".fs-checkbox")).toBeNull(),await n.click(c(u(e)[0])),await t(a["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await n.click(c(u(e)[1])),await t(a["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["1"]),await t(v(c(u(e)[0]))).toBe("unchecked")}},E={args:{items:m.slice(0,501),"onSelect:all":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1");const o=c(e.getAllByRole("columnheader")[0]);await n.click(o),await t(a["onSelect:all"]).not.toHaveBeenCalled(),await n.hover(o),await y(()=>t(d.getByText("Select all is limited to 500 elements")).toBeVisible())}},q={args:{items:m.slice(0,500),"onSelect:all":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await n.click(c(e.getAllByRole("columnheader")[0])),await t(a["onSelect:all"]).toHaveBeenCalledTimes(1)}},W={args:{items:m.slice(0,100),loading:!0,"onSelect:all":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await n.click(c(e.getAllByRole("columnheader")[0])),await t(a["onSelect:all"]).not.toHaveBeenCalled()}},P={args:{items:m.slice(0,100),"onClick:row":r(),"onUpdate:modelValue":r()},play:async({canvas:e,args:a,userEvent:n})=>{await n.click(await e.findByText("Device 3")),await t(a["onClick:row"]).toHaveBeenCalledTimes(1),await t(a["onClick:row"]).toHaveBeenCalledWith(m[2]),await n.click(c(u(e)[3])),await t(a["onUpdate:modelValue"]).toHaveBeenCalledWith(["3"]),await t(a["onClick:row"]).toHaveBeenCalledTimes(1)}},M={args:{items:m.slice(0,100),itemTo:e=>({name:"Home",query:{device:e.id}}),"onClick:row":r()},play:async({canvas:e,args:a,userEvent:n})=>{const o=ie(Xt,"push").mockImplementation(async()=>{}),l=ie(window,"open").mockImplementation(()=>null);try{const i=await e.findByText("Device 3");await n.click(i),await t(o).toHaveBeenCalledWith({name:"Home",query:{device:"2"}}),await n.keyboard("{Control>}"),await n.click(i),await n.keyboard("{/Control}"),await t(l).toHaveBeenCalledWith("/?device=2","_blank"),await t(o).toHaveBeenCalledTimes(1),await t(a["onClick:row"]).not.toHaveBeenCalled()}finally{o.mockRestore(),l.mockRestore()}}},N={args:{selectable:!1},play:async({canvas:e,canvasElement:a})=>{await e.findByText("Device 1"),await t(e.getAllByRole("columnheader").map(o=>{var l;return(l=o.textContent)==null?void 0:l.trim()})).toEqual(["Label","Code","Model"]),await t(a.querySelector(".fs-checkbox")).toBeNull();const n=a.querySelector(".fs-virtual-grid__row").children[0];await t(n.firstElementChild.getBoundingClientRect().left-n.getBoundingClientRect().left).toBeLessThan(10)}},_={args:{headers:B,filters:h,"onUpdate:filters":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await t(e.queryByRole("button",{name:/^Filter( \d+)?$/})).toBeNull(),await n.click(e.getByRole("button",{name:"Filter Model"}));const o=w(await d.findByRole("dialog",{name:"Model"}));await n.click(await p(o.getByRole("button",{name:"Select all"}))),await t(a["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!0},{value:"Valve",text:"Valve",checked:!0}]}),await n.click(await p(o.getByRole("button",{name:"Clear filters"}))),await n.click(await p(o.getByRole("menuitemcheckbox",{name:"Pump"}))),await n.keyboard("{Escape}"),await t(e.getByRole("button",{name:"Filter Model"})).toHaveTextContent("1"),await t(e.queryByRole("button",{name:"Remove Pump"})).toBeNull()}},$={args:{headers:B,filters:h,height:null},play:async({canvas:e,userEvent:a})=>{await e.findByText("Device 1"),await a.click(e.getByRole("button",{name:"Filter Model"}));const n=w(await d.findByRole("dialog",{name:"Model"}));await a.click(await p(await n.findByRole("menuitemcheckbox",{name:"Pump"}))),await new Promise(o=>setTimeout(o,500)),await t(d.getByRole("dialog",{name:"Model"})).toBeVisible(),await a.click(await p(await n.findByRole("menuitemcheckbox",{name:"Valve"}))),await t(n.getByRole("menuitemcheckbox",{name:"Valve"})).toHaveAttribute("aria-checked","true")}},I={args:{headers:B.map(e=>e.value==="model"?{...e,icon:"mdi-water-pump",align:"center",width:80,sortable:!0}:e),filters:h,"onUpdate:filters":r(),"onUpdate:sortBy":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1");const o=e.getByRole("button",{name:"Model"});await t(w(o).queryByRole("status")).toBeNull(),await n.click(o);const l=w(await d.findByRole("dialog",{name:"Model"}));await n.click(await p(await l.findByRole("menuitemradio",{name:"From A to Z"}))),await t(a["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"model",order:"asc"}),await t(e.getAllByRole("columnheader")[3]).toHaveAttribute("aria-sort","ascending"),await t(l.getByRole("menuitemradio",{name:"From A to Z"})).toHaveAttribute("aria-checked","true"),await t(w(o).getByRole("status")).toBeVisible(),await n.click(l.getByRole("menuitemcheckbox",{name:"Pump"})),await t(a["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!0},{value:"Valve",text:"Valve",checked:!1}]}),await n.click(l.getByRole("menuitemradio",{name:"From A to Z"})),await t(a["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null),await t(e.getAllByRole("columnheader")[3]).not.toHaveAttribute("aria-sort"),await t(w(o).getByRole("status")).toBeVisible(),await n.click(l.getByRole("menuitemcheckbox",{name:"Pump"})),await y(()=>t(w(o).queryByRole("status")).toBeNull())}},re=Array.from({length:500},(e,a)=>({value:`Model ${a+1}`,text:`Model ${a+1}`,checked:!1})),Z={args:{headers:B,filters:{model:re},"onUpdate:filters":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await n.click(e.getByRole("button",{name:"Filter Model"}));const o=await d.findByRole("dialog",{name:"Model"});await w(o).findByRole("menuitemcheckbox",{name:"Model 1"});const l=o.querySelector(".fs-table-menu__options"),i=()=>w(o).queryAllByRole("menuitemcheckbox");await t(i().length).toBeGreaterThanOrEqual(Math.ceil(l.clientHeight/44)),await t(i().length).toBeLessThan(30),zt(i()[0]).scrollTop=1e5,await n.click(await p(await w(o).findByRole("menuitemcheckbox",{name:"Model 500"}))),await t(a["onUpdate:filters"]).toHaveBeenLastCalledWith({model:re.map(s=>s.value==="Model 500"?{...s,checked:!0}:s)})}},G={args:{headers:B,filters:h,mode:"iterator","onUpdate:filters":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await n.click(e.getByRole("button",{name:/^Filter( \d+)?$/})),await n.click(await p(await w(await d.findByRole("dialog",{name:"Filter the content"})).findByRole("button",{name:/^Model/}))),await n.click(await p(await d.findByRole("menuitemcheckbox",{name:"Pump"}))),await t(await e.findByRole("button",{name:"Remove Pump"})).toBeVisible(),await n.click(await p(await d.findByRole("menuitemcheckbox",{name:"Valve"}))),await t(a["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!0},{value:"Valve",text:"Valve",checked:!0}]}),await n.keyboard("{Escape}"),await n.click(e.getByRole("button",{name:"Remove Pump"})),await t(a["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!0}]}),await n.click(e.getByRole("button",{name:"Clear filters"})),await t(a["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]}),await y(()=>t(e.queryByRole("button",{name:"Clear filters"})).toBeNull())}},j={args:{"onUpdate:mode":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await t(e.getByRole("button",{name:"Table"})).toHaveAttribute("aria-pressed","true"),await n.click(e.getByRole("button",{name:"Tiles"})),await t(a["onUpdate:mode"]).toHaveBeenCalledWith("iterator")}},z={args:{items:[...m.filter(e=>e.model==="Pump"),...m.filter(e=>e.model==="Valve")],groupBy:{key:"model",order:"asc"},selectableGroups:!0,modelValue:[],"onUpdate:modelValue":r(),"onUpdate:range":r(),"onClick:row":r()},play:async({canvas:e,args:a,userEvent:n})=>{var l;const o=()=>u(e).map(i=>{var s;return(s=(i.querySelectorAll("[role=cell]")[1]??i).textContent)==null?void 0:s.trim()});await e.findByText("Device 1"),await t(o().slice(0,3)).toEqual(["Pump","Device 1","Device 3"]),await t(e.getByRole("table")).toHaveAttribute("aria-rowcount","1003"),await t(a["onUpdate:range"]).toHaveBeenLastCalledWith(t.objectContaining({first:0})),await t(u(e)[0].getBoundingClientRect().height).toBe(48),await t(u(e)[1].getBoundingClientRect().height).toBe(40),await t(u(e)[1].getBoundingClientRect().top-u(e)[0].getBoundingClientRect().top).toBe(48),await n.click(u(e)[0]),await t(a["onClick:row"]).not.toHaveBeenCalled(),await n.click(c(u(e)[0])),await t(a["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await t((l=a["onUpdate:modelValue"].mock.lastCall)==null?void 0:l[0]).toHaveLength(500),await t(v(c(u(e)[0]))).toBe("checked"),await n.click(c(u(e)[0])),await t(a["onUpdate:modelValue"]).toHaveBeenLastCalledWith([])}},K={args:{items:m.slice(0,10),groupBy:{key:"model",order:"asc"}},play:async({canvas:e})=>{await e.findByText("Device 1"),await t(u(e)[0].querySelector(".fs-checkbox")).toBeNull(),await t(c(u(e)[1])).toBeVisible()}},Y={args:{headers:B,mode:"iterator",sneakyHeaders:["code"],sortBy:{key:"label",order:"asc"},"onUpdate:sortBy":r()},play:async({canvas:e,args:a,userEvent:n})=>{await t(await e.findByText("Device 1")).toBeVisible(),await t(e.queryByRole("table")).toBeNull(),await t(e.queryByText("D-1")).toBeNull(),await t(e.queryByText("Device 1000")).toBeNull(),await n.click(e.getByRole("button",{name:"Sort"})),await t(await d.findByRole("menuitemradio",{name:"Label"})).toHaveAttribute("aria-checked","true"),await n.click(await p(d.getByRole("menuitemradio",{name:"From Z to A"}))),await t(a["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"})}},J={args:{headers:B,filters:h,mode:"iterator",showSearch:!1,disableTable:!0},play:async({canvas:e})=>{await t(await e.findByText("Device 1")).toBeVisible(),await t(e.queryByRole("textbox")).toBeNull(),await t(e.queryByRole("button")).toBeNull()}},Q={args:{headers:B,mode:"iterator","onUpdate:sortBy":r()},play:async({canvas:e,args:a,userEvent:n})=>{await e.findByText("Device 1"),await n.click(e.getByRole("button",{name:"Sort"}));const o=await d.findByRole("menuitemradio",{name:"From A to Z"});await t(o).toHaveAttribute("aria-disabled","true"),await n.click(await p(o)),await t(a["onUpdate:sortBy"]).not.toHaveBeenCalled(),await n.click(await p(d.getByRole("menuitemradio",{name:"Label"}))),await t(a["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"asc"}),await y(()=>t(d.getByRole("menuitemradio",{name:"From Z to A"})).toHaveAttribute("aria-disabled","false")),await n.click(d.getByRole("menuitemradio",{name:"From Z to A"})),await t(a["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"}),await t(a["onUpdate:sortBy"]).toHaveBeenCalledTimes(2)}},In=["Default","Loading","Empty","RowsNotReceived","HiddenAndMovedColumns","CellSlot","ToolbarSlots","RowColors","Events","FilterValues","FilterSlot","Selection","AllSelected","SingleSelect","SelectAllLimit","SelectAllAllowed","SelectAllWhileLoading","RowClick","ItemTo","NotSelectable","Filters","FiltersInPage","IconColumns","LongFilterList","TileFilters","Display","Groups","GroupsWithoutSelection","Tiles","TilesWithoutSearch","SortWithoutColumn"];var se,ce,de;x.parameters={...x.parameters,docs:{...(se=x.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    "onUpdate:range": fn()
  },
  play: async ({ canvas, args }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1001");
    await waitFor(() => expect(args["onUpdate:range"]).toHaveBeenLastCalledWith({ first: 0, end: canvas.getAllByRole("row").length - 1 }));
  }
}`,...(de=(ce=x.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var ue,me,pe;k.parameters={...k.parameters,docs:{...(ue=k.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  args: {
    items: [],
    loading: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
  }
}`,...(pe=(me=k.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var we,ye,Be;C.parameters={...C.parameters,docs:{...(we=C.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    items: []
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No data")).toBeVisible();
    // Les cases à cocher, puis les trois colonnes.
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(4);
  }
}`,...(Be=(ye=C.parameters)==null?void 0:ye.docs)==null?void 0:Be.source}}};var ve,he,fe;R.parameters={...R.parameters,docs:{...(ve=R.parameters)==null?void 0:ve.docs,source:{originalSource:`{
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
}`,...(fe=(he=R.parameters)==null?void 0:he.docs)==null?void 0:fe.source}}};var ge,be,xe;T.parameters={...T.parameters,docs:{...(ge=T.parameters)==null?void 0:ge.docs,source:{originalSource:`{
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
}`,...(xe=(be=T.parameters)==null?void 0:be.docs)==null?void 0:xe.source}}};var ke,Ce,Re;S.parameters={...S.parameters,docs:{...(ke=S.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableCellSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableCellSlotSource } } },
  play: async ({ canvas }) => {
    await expect((await canvas.findAllByText("Offline"))[0]).toBeVisible();
  }
}`,...(Re=(Ce=S.parameters)==null?void 0:Ce.docs)==null?void 0:Re.source}}};var Te,Se,He;H.parameters={...H.parameters,docs:{...(Te=H.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h("div", { style: { width: "800px" } }, h(VirtualTableToolbarSlots))
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableToolbarSlotsSource } } },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 2");
    const boxOf = (element: HTMLElement) => element.getBoundingClientRect();
    const offlineOnly = canvas.getByRole("button", { name: "Offline only" });
    const exportButton = canvas.getByRole("button", { name: "Export" });
    const tiles = canvas.getByRole("button", { name: "Tiles" });

    await expect(boxOf(offlineOnly).left).toBeGreaterThan(boxOf(canvas.getByRole("textbox")).right);
    await expect(boxOf(exportButton).left).toBeGreaterThan(boxOf(offlineOnly).right);
    await expect(boxOf(tiles).left - boxOf(exportButton).right).toBeLessThan(20);
    await expect(boxOf(canvas.getByRole("table")).right - boxOf(canvas.getByRole("button", { name: "Table" })).right).toBeLessThan(10);
    // Une seule ligne : chaque contrôle est à la hauteur des autres.
    await expect(boxOf(exportButton).top).toBeLessThan(boxOf(offlineOnly).bottom);

    await userEvent.click(offlineOnly);
    await waitFor(() => expect(canvas.queryByText("Device 2")).toBeNull());
  }
}`,...(He=(Se=H.parameters)==null?void 0:Se.docs)==null?void 0:He.source}}};var Ve,Ue,Ae;V.parameters={...V.parameters,docs:{...(Ve=V.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  args: {
    items: [0, 2, 4, 1, 3, 5].map(index => devices[index]),
    groupBy: { key: "model", order: "asc" },
    rowColor: fn((device: { model: string }) => device.model === "Pump" ? ColorEnum.Error : null),
    rowMarked: fn((device: { id: string }) => device.id === "0")
  },
  play: async ({ canvas, args }) => {
    await canvas.findByText("Device 1");
    const rowOf = (label: string) => canvas.getByText(label).closest<HTMLElement>("[role=row]")!;
    const colorOf = (label: string) => getComputedStyle(rowOf(label)).backgroundColor;
    const markerOf = (label: string) => getComputedStyle(rowOf(label), "::before");

    await expect(colorOf("Device 1")).not.toBe(colorOf("Device 2"));
    await expect(colorOf("Device 3")).toBe(colorOf("Device 1"));
    await expect(markerOf("Device 1").width).toBe("4px");
    await expect(markerOf("Device 1").backgroundColor).not.toBe(colorOf("Device 1"));
    await expect(markerOf("Device 3").content).toBe("none");

    for (const rowFunction of [args.rowColor, args.rowMarked]) {
      const ids = (rowFunction as ReturnType<typeof fn>).mock.calls.map(([device]) => device.id);
      await expect(ids.every(id => devices.some(device => device.id === id))).toBe(true);
    }
  }
}`,...(Ae=(Ue=V.parameters)==null?void 0:Ue.docs)==null?void 0:Ae.source}}};var Le,De,Fe;U.parameters={...U.parameters,docs:{...(Le=U.parameters)==null?void 0:Le.docs,source:{originalSource:`{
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
}`,...(Fe=(De=U.parameters)==null?void 0:De.docs)==null?void 0:Fe.source}}};var Oe,Ee,qe;A.parameters={...A.parameters,docs:{...(Oe=A.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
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
}`,...(qe=(Ee=A.parameters)==null?void 0:Ee.docs)==null?void 0:qe.source}}};var We,Pe,Me;L.parameters={...L.parameters,docs:{...(We=L.parameters)==null?void 0:We.docs,source:{originalSource:`{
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
}`,...(Me=(Pe=L.parameters)==null?void 0:Pe.docs)==null?void 0:Me.source}}};var Ne,_e,$e;D.parameters={...D.parameters,docs:{...(Ne=D.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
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
}`,...($e=(_e=D.parameters)==null?void 0:_e.docs)==null?void 0:$e.source}}};var Ie,Ze,Ge;F.parameters={...F.parameters,docs:{...(Ie=F.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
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
}`,...(Ge=(Ze=F.parameters)==null?void 0:Ze.docs)==null?void 0:Ge.source}}};var je,ze,Ke;O.parameters={...O.parameters,docs:{...(je=O.parameters)==null?void 0:je.docs,source:{originalSource:`{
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
}`,...(Ke=(ze=O.parameters)==null?void 0:ze.docs)==null?void 0:Ke.source}}};var Ye,Je,Qe;E.parameters={...E.parameters,docs:{...(Ye=E.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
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
}`,...(Qe=(Je=E.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Xe,et,tt;q.parameters={...q.parameters,docs:{...(Xe=q.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 500),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).toHaveBeenCalledTimes(1);
  }
}`,...(tt=(et=q.parameters)==null?void 0:et.docs)==null?void 0:tt.source}}};var at,nt,ot;W.parameters={...W.parameters,docs:{...(at=W.parameters)==null?void 0:at.docs,source:{originalSource:`{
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
}`,...(ot=(nt=W.parameters)==null?void 0:nt.docs)==null?void 0:ot.source}}};var lt,it,rt;P.parameters={...P.parameters,docs:{...(lt=P.parameters)==null?void 0:lt.docs,source:{originalSource:`{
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
}`,...(rt=(it=P.parameters)==null?void 0:it.docs)==null?void 0:rt.source}}};var st,ct,dt;M.parameters={...M.parameters,docs:{...(st=M.parameters)==null?void 0:st.docs,source:{originalSource:`{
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
}`,...(dt=(ct=M.parameters)==null?void 0:ct.docs)==null?void 0:dt.source}}};var ut,mt,pt;N.parameters={...N.parameters,docs:{...(ut=N.parameters)==null?void 0:ut.docs,source:{originalSource:`{
  args: {
    selectable: false
  },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["Label", "Code", "Model"]);
    await expect(canvasElement.querySelector(".fs-checkbox")).toBeNull();
    // Sans cases, la première colonne est celle d'un champ : son texte commence à gauche, comme dans les autres.
    const cell = canvasElement.querySelector(".fs-virtual-grid__row")!.children[0];
    await expect(cell.firstElementChild!.getBoundingClientRect().left - cell.getBoundingClientRect().left).toBeLessThan(10);
  }
}`,...(pt=(mt=N.parameters)==null?void 0:mt.docs)==null?void 0:pt.source}}};var wt,yt,Bt;_.parameters={..._.parameters,docs:{...(wt=_.parameters)==null?void 0:wt.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    "onUpdate:filters": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.queryByRole("button", { name: /^Filter( \\d+)?$/ })).toBeNull();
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

    await expect(canvas.getByRole("button", { name: "Filter Model" })).toHaveTextContent("1");
    await expect(canvas.queryByRole("button", { name: "Remove Pump" })).toBeNull();
  }
}`,...(Bt=(yt=_.parameters)==null?void 0:yt.docs)==null?void 0:Bt.source}}};var vt,ht,ft;$.parameters={...$.parameters,docs:{...(vt=$.parameters)==null?void 0:vt.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    height: null
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    const menu = within(await screen.findByRole("dialog", { name: "Model" }));
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemcheckbox", { name: "Pump" })));
    await new Promise(resolve => setTimeout(resolve, 500));
    await expect(screen.getByRole("dialog", { name: "Model" })).toBeVisible();
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemcheckbox", { name: "Valve" })));
    await expect(menu.getByRole("menuitemcheckbox", { name: "Valve" })).toHaveAttribute("aria-checked", "true");
  }
}`,...(ft=(ht=$.parameters)==null?void 0:ht.docs)==null?void 0:ft.source}}};var gt,bt,xt;I.parameters={...I.parameters,docs:{...(gt=I.parameters)==null?void 0:gt.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders.map(header => header.value === "model"
      ? { ...header, icon: "mdi-water-pump", align: "center", width: 80, sortable: true }
      : header),
    filters: modelFilters,
    "onUpdate:filters": fn(),
    "onUpdate:sortBy": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    const menuButton = canvas.getByRole("button", { name: "Model" });
    await expect(within(menuButton).queryByRole("status")).toBeNull();

    await userEvent.click(menuButton);
    const menu = within(await screen.findByRole("dialog", { name: "Model" }));
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemradio", { name: "From A to Z" })));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "model", order: "asc" });
    await expect(canvas.getAllByRole("columnheader")[3]).toHaveAttribute("aria-sort", "ascending");
    await expect(menu.getByRole("menuitemradio", { name: "From A to Z" })).toHaveAttribute("aria-checked", "true");
    await expect(within(menuButton).getByRole("status")).toBeVisible();

    await userEvent.click(menu.getByRole("menuitemcheckbox", { name: "Pump" }));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: [{ value: "Pump", text: "Pump", checked: true }, { value: "Valve", text: "Valve", checked: false }]
    });

    await userEvent.click(menu.getByRole("menuitemradio", { name: "From A to Z" }));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null);
    await expect(canvas.getAllByRole("columnheader")[3]).not.toHaveAttribute("aria-sort");
    // Toujours filtrée : le point reste.
    await expect(within(menuButton).getByRole("status")).toBeVisible();
    await userEvent.click(menu.getByRole("menuitemcheckbox", { name: "Pump" }));
    await waitFor(() => expect(within(menuButton).queryByRole("status")).toBeNull());
  }
}`,...(xt=(bt=I.parameters)==null?void 0:bt.docs)==null?void 0:xt.source}}};var kt,Ct,Rt;Z.parameters={...Z.parameters,docs:{...(kt=Z.parameters)==null?void 0:kt.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: { model: manyModels },
    "onUpdate:filters": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Filter Model" }));
    const menu = await screen.findByRole("dialog", { name: "Model" });
    await within(menu).findByRole("menuitemcheckbox", { name: "Model 1" });
    // Dès l'ouverture, sans attendre une mesure : la liste rend ce qui tient dans sa hauteur, même pendant l'animation
    // du menu, où sa place à l'écran n'est pas encore la bonne.
    const list = menu.querySelector(".fs-table-menu__options") as HTMLElement;
    const shownOptions = () => within(menu).queryAllByRole("menuitemcheckbox");
    // Une valeur occupe 44 px (36 de haut, 8 d'écart) : sans défilement, il en faut assez pour toute la hauteur.
    await expect(shownOptions().length).toBeGreaterThanOrEqual(Math.ceil(list.clientHeight / 44));
    await expect(shownOptions().length).toBeLessThan(30);

    verticalScroller(shownOptions()[0]).scrollTop = 100000;
    await userEvent.click(await untilClickable(await within(menu).findByRole("menuitemcheckbox", { name: "Model 500" })));
    await expect(args["onUpdate:filters"]).toHaveBeenLastCalledWith({
      model: manyModels.map(option => option.value === "Model 500" ? { ...option, checked: true } : option)
    });
  }
}`,...(Rt=(Ct=Z.parameters)==null?void 0:Ct.docs)==null?void 0:Rt.source}}};var Tt,St,Ht;G.parameters={...G.parameters,docs:{...(Tt=G.parameters)==null?void 0:Tt.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    mode: "iterator",
    "onUpdate:filters": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: /^Filter( \\d+)?$/ }));
    // Une colonne est un FSCard, visible une image après le menu (sa transition) : on l'attend, comme les valeurs.
    await userEvent.click(await untilClickable(await within(await screen.findByRole("dialog", { name: "Filter the content" })).findByRole("button", { name: /^Model/ })));
    await userEvent.click(await untilClickable(await screen.findByRole("menuitemcheckbox", { name: "Pump" })));
    // Le rappel suit tout de suite : le bouton est au-dessus, rien ne se décale sous la souris.
    await expect(await canvas.findByRole("button", { name: "Remove Pump" })).toBeVisible();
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
}`,...(Ht=(St=G.parameters)==null?void 0:St.docs)==null?void 0:Ht.source}}};var Vt,Ut,At;j.parameters={...j.parameters,docs:{...(Vt=j.parameters)==null?void 0:Vt.docs,source:{originalSource:`{
  args: {
    "onUpdate:mode": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getByRole("button", { name: "Table" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Tiles" }));
    await expect(args["onUpdate:mode"]).toHaveBeenCalledWith("iterator");
  }
}`,...(At=(Ut=j.parameters)==null?void 0:Ut.docs)==null?void 0:At.source}}};var Lt,Dt,Ft;z.parameters={...z.parameters,docs:{...(Lt=z.parameters)==null?void 0:Lt.docs,source:{originalSource:`{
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
}`,...(Ft=(Dt=z.parameters)==null?void 0:Dt.docs)==null?void 0:Ft.source}}};var Ot,Et,qt;K.parameters={...K.parameters,docs:{...(Ot=K.parameters)==null?void 0:Ot.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 10),
    groupBy: { key: "model", order: "asc" }
  },
  play: async ({ canvas }) => {
    await canvas.findByText("Device 1");
    await expect(bodyRows(canvas)[0].querySelector(".fs-checkbox")).toBeNull();
    await expect(checkboxOf(bodyRows(canvas)[1])).toBeVisible();
  }
}`,...(qt=(Et=K.parameters)==null?void 0:Et.docs)==null?void 0:qt.source}}};var Wt,Pt,Mt;Y.parameters={...Y.parameters,docs:{...(Wt=Y.parameters)==null?void 0:Wt.docs,source:{originalSource:`{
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
}`,...(Mt=(Pt=Y.parameters)==null?void 0:Pt.docs)==null?void 0:Mt.source}}};var Nt,_t,$t;J.parameters={...J.parameters,docs:{...(Nt=J.parameters)==null?void 0:Nt.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    filters: modelFilters,
    mode: "iterator",
    showSearch: false,
    disableTable: true
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByRole("textbox")).toBeNull();
    await expect(canvas.queryByRole("button")).toBeNull();
  }
}`,...($t=(_t=J.parameters)==null?void 0:_t.docs)==null?void 0:$t.source}}};var It,Zt,Gt;Q.parameters={...Q.parameters,docs:{...(It=Q.parameters)==null?void 0:It.docs,source:{originalSource:`{
  args: {
    headers: criteriaHeaders,
    mode: "iterator",
    "onUpdate:sortBy": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(canvas.getByRole("button", { name: "Sort" }));
    const ascending = await screen.findByRole("menuitemradio", { name: "From A to Z" });
    await expect(ascending).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(await untilClickable(ascending));
    await expect(args["onUpdate:sortBy"]).not.toHaveBeenCalled();

    await userEvent.click(await untilClickable(screen.getByRole("menuitemradio", { name: "Label" })));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "asc" });
    await waitFor(() => expect(screen.getByRole("menuitemradio", { name: "From Z to A" })).toHaveAttribute("aria-disabled", "false"));
    await userEvent.click(screen.getByRole("menuitemradio", { name: "From Z to A" }));
    await expect(args["onUpdate:sortBy"]).toHaveBeenLastCalledWith({ key: "label", order: "desc" });
    await expect(args["onUpdate:sortBy"]).toHaveBeenCalledTimes(2);
  }
}`,...(Gt=(Zt=Q.parameters)==null?void 0:Zt.docs)==null?void 0:Gt.source}}};export{F as AllSelected,S as CellSlot,x as Default,j as Display,C as Empty,U as Events,L as FilterSlot,A as FilterValues,_ as Filters,$ as FiltersInPage,z as Groups,K as GroupsWithoutSelection,T as HiddenAndMovedColumns,I as IconColumns,M as ItemTo,k as Loading,Z as LongFilterList,N as NotSelectable,P as RowClick,V as RowColors,R as RowsNotReceived,q as SelectAllAllowed,E as SelectAllLimit,W as SelectAllWhileLoading,D as Selection,O as SingleSelect,Q as SortWithoutColumn,G as TileFilters,Y as Tiles,J as TilesWithoutSearch,H as ToolbarSlots,In as __namedExportsOrder,$n as default};
