import{ai as j,an as Va,au as Ua,ao as Aa,aq as z,b as La,r as Wa,av as qa,aw as Pa,B as Fa,bD as Ma,s as Oa}from"./iframe-BNPwdpDM.js";import{u as p,v as Ea}from"./visibility-lTyl-t9M.js";import{c as v,a as i}from"./selection-CcwPm08I.js";import{_ as K}from"./FSVirtualTableUI-Crm0e8sk.js";import{C as Y}from"./useColors-E_Q6oA-h.js";import{_ as Na}from"./FSChip-BtcAUQMe.js";import{_ as _a}from"./FSText-DeWK1YgR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDataIteratorItem-CjJzjDaN.js";import"./FSRow-C7DTK866.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./FSCol-XFdQJ_Q2.js";import"./FSTile-DJ8BdkwN.js";import"./FSCard-DPHiPHiA.js";import"./FSRouterLink-CAS2BZex.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./FSCheckbox-CnCGcvLm.js";import"./FSIcon-jVq2Stqv.js";import"./VIcon-0fn6ndsg.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useRules-BaEZxeq_.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./density-DodmD8N_.js";import"./index-CW-9kUM4.js";import"./VLabel-BN-VgCSR.js";import"./VInput-VadDcZ20.js";import"./index-u4cVXQkS.js";import"./transition-cS2hT4Jz.js";import"./FSVirtualCol-DgCo2lJ7.js";import"./FSFadeOut-h6KMK7YX.js";import"./index-Bx28fFn-.js";import"./useEagerImages-B3jaR1SU.js";import"./FSSearchField-BnPGKEgP.js";import"./FSTextField-DppCt1gR.js";import"./FSBaseField-CB9ixHq7.js";import"./FSButton-If7Tyrs8.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./rounded-BrsMGifT.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bj9wjnnV.js";import"./props-CkbQL5BV.js";import"./FSLink-9BiaSef8.js";import"./FSMenu-DSvChK88.js";import"./VMenu-DE7lflCJ.js";import"./VOverlay-CoPB58nf.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./dialog-transition-C04SYrL5.js";import"./FSDivider-pf6DmaZj.js";import"./FSBadge-B6z2MoHl.js";import"./FSVirtualGrid-DA_E_Wzo.js";import"./FSVirtualWrap-C61O6UIM.js";import"./FSOptionGroup-Do8eZjpH.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSWrapGroup-DFAJC66A.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";const $a=j({name:"VirtualTableCellSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Status",value:"status",index:1,hidden:!1,width:160}],t=Array.from({length:200},(n,l)=>({id:l.toString(),label:`Device ${l+1}`,status:l%3===0?"Offline":"Online",statusColor:l%3===0?Y.Error:Y.Success}));return{headers:e,devices:t}}});function Ia(e,t,n,l,c,d){return Ua(),Aa(K,{headers:e.headers,items:e.devices,height:400},{"item.status":z(({item:m})=>[La(Na,{label:m.status,color:m.statusColor},null,8,["label","color"])]),_:1},8,["headers","items"])}const Za=Va($a,[["render",Ia]]),Ga=`<template>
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
`,ja=j({name:"VirtualTableFilterSlot",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Model",value:"model",index:1,hidden:!1,filterable:!0}],t=Array.from({length:200},(c,d)=>({id:d.toString(),label:`Device ${d+1}`,model:d%2===0?"Pump":"Valve"})),n=Wa({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]});return{headers:e,devices:t,filters:n,labels:{Pump:"Pump, 100 devices",Valve:"Valve, 100 devices"}}}});function za(e,t,n,l,c,d){return Ua(),Aa(K,{headers:e.headers,items:e.devices,height:400,filters:e.filters,"onUpdate:filters":t[0]||(t[0]=m=>e.filters=m)},{"filter.model":z(({filter:m})=>[La(_a,null,{default:z(()=>[qa(Pa(e.labels[m.value]),1)]),_:2},1024)]),_:1},8,["headers","items","filters"])}const Ka=Va(ja,[["render",za]]),Ya=`<template>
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
`;Oa();const{expect:a,fn:o,screen:r,spyOn:J,waitFor:y,within:w}=__STORYBOOK_MODULE_TEST__,Ja=[{text:"Label",value:"label",index:0,hidden:!1},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1}],u=Array.from({length:1e3},(e,t)=>({id:t.toString(),label:`Device ${t+1}`,code:`D-${t+1}`,model:t%2===0?"Pump":"Valve"})),B=[{text:"Label",value:"label",index:0,hidden:!1,sortable:!0},{text:"Code",value:"code",index:1,hidden:!1,width:160},{text:"Model",value:"model",index:2,hidden:!1,filterable:!0}],h={model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]},fn={title:"Shared/Components/Lists/VirtualTable",component:K,tags:["autodocs","!manifest"],args:{headers:Ja,items:u,height:400}},g={args:{"onUpdate:range":o()},play:async({canvas:e,args:t})=>{await a(await e.findByText("Device 1")).toBeVisible(),await a(e.queryByText("Device 1000")).toBeNull(),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","1001"),await y(()=>a(t["onUpdate:range"]).toHaveBeenLastCalledWith({first:0,end:e.getAllByRole("row").length-1}))}},b={args:{items:[],loading:!0},play:async({canvas:e})=>{await a(e.getByRole("table")).toHaveAttribute("aria-busy","true"),await a(e.queryByText("No data")).toBeNull()}},x={args:{items:[]},play:async({canvas:e})=>{await a(e.getByText("No data")).toBeVisible(),await a(e.getAllByRole("columnheader")).toHaveLength(4)}},f={args:{items:u.map((e,t)=>t>1&&t<6?null:e),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=(await e.findByText("Device 7")).closest("[role=row]");await a(l).toHaveAttribute("aria-rowindex","8"),await a(e.getAllByRole("row",{busy:!0})).toHaveLength(4),await a(e.queryAllByRole("alert")).toEqual([]),await n.click(e.getAllByRole("row",{busy:!0})[0]),await a(t["onClick:row"]).not.toHaveBeenCalled()}},k={args:{headers:[{text:"Label",value:"label",index:1,hidden:!1},{text:"Code",value:"code",index:2,hidden:!0},{text:"Model",value:"model",index:0,hidden:!1}]},play:async({canvas:e})=>{await a(e.getAllByRole("columnheader").map(t=>{var n;return(n=t.textContent)==null?void 0:n.trim()})).toEqual(["","Model","Label"])}},C={render:()=>j({inheritAttrs:!1,render:()=>Fa(Za)}),parameters:{controls:{disable:!0},docs:{source:{code:Ga}}},play:async({canvas:e})=>{await a((await e.findAllByText("Offline"))[0]).toBeVisible()}},R={args:{headers:B,items:u.slice(0,100),filters:h,"onUpdate:search":o(),"onUpdate:filters":o(),"onUpdate:sortBy":o(),"onUpdate:range":o(),"onUpdate:modelValue":o(),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=()=>e.getAllByRole("row").slice(1).map(Da=>Da.textContent),c=await e.findByText("Device 1"),d=l();await n.type(e.getByRole("textbox"),"7"),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:search"]).toHaveBeenCalledWith("7"),await n.click(e.getByRole("button",{name:"Filter Model"})),await n.click(await p(await r.findByRole("menuitemcheckbox",{name:"Valve"}))),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!0}]}),await n.keyboard("{Escape}");const m=e.getByRole("button",{name:"Label"});await n.click(m),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"asc"}),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","ascending"),await n.click(m),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"}),await a(e.getAllByRole("columnheader")[1]).toHaveAttribute("aria-sort","descending"),await n.click(m),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3),await a(e.getAllByRole("columnheader")[1]).not.toHaveAttribute("aria-sort"),await a(l()).toEqual(d),Ea(c).scrollTop=2e3,await y(()=>a(e.queryByText("Device 1")).toBeNull()),await a(t["onUpdate:range"]).not.toHaveBeenLastCalledWith(a.objectContaining({first:0})),await a(t["onUpdate:search"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:filters"]).toHaveBeenCalledTimes(1),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).toHaveBeenCalledTimes(1),await a(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(3)}},H={args:{headers:B,filters:h},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Filter Model"})),await y(()=>a(r.getByRole("menuitemcheckbox",{name:"Pump"})).toBeVisible()),await a(r.getByRole("menuitemcheckbox",{name:"Valve"})).toBeVisible(),await a(r.getByRole("button",{name:"Select all"})).toBeVisible()}},T={render:()=>j({inheritAttrs:!1,render:()=>Fa(Ka)}),parameters:{controls:{disable:!0},docs:{source:{code:Ya}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("button",{name:"Filter Model"})),await y(()=>a(r.getByText("Pump, 100 devices")).toBeVisible()),await a(r.getByText("Valve, 100 devices")).toBeVisible()}},s=e=>e.getAllByRole("row").slice(1),S={args:{items:u.slice(0,100),modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1");const l=i(e.getAllByRole("columnheader")[0]);await a(v(l)).toBe("unchecked"),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await n.click(i(s(e)[2])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0","2"]),await a(v(i(s(e)[2]))).toBe("checked"),await a(v(i(s(e)[1]))).toBe("unchecked"),await a(v(i(e.getAllByRole("columnheader")[0]))).toBe("indeterminate"),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["2"]),await a(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(3)}},V={args:{items:u.slice(0,3),modelValue:["0","1","2"],"onUpdate:modelValue":o(),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(v(i(e.getAllByRole("columnheader")[0]))).toBe("checked"),await a(e.getByText("Warning: all elements are selected (3 elements)")).toBeVisible(),await a(e.queryByRole("button",{name:"Label"})).toBeNull(),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledWith([]),await a(t["onSelect:all"]).not.toHaveBeenCalled(),await y(()=>a(e.queryByText(/all elements are selected/)).toBeNull())}},U={args:{items:u.slice(0,100),singleSelect:!0,modelValue:[],"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(e.getAllByRole("columnheader")[0].querySelector(".fs-checkbox")).toBeNull(),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["0"]),await n.click(i(s(e)[1])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(["1"]),await a(v(i(s(e)[0]))).toBe("unchecked")}},A={args:{items:u.slice(0,501),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1");const l=i(e.getAllByRole("columnheader")[0]);await n.click(l),await a(t["onSelect:all"]).not.toHaveBeenCalled(),await n.hover(l),await y(()=>a(r.getByText("Select all is limited to 500 elements")).toBeVisible())}},L={args:{items:u.slice(0,500),"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).toHaveBeenCalledTimes(1)}},F={args:{items:u.slice(0,100),loading:!0,"onSelect:all":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(i(e.getAllByRole("columnheader")[0])),await a(t["onSelect:all"]).not.toHaveBeenCalled()}},E={args:{items:u.slice(0,100),"onClick:row":o(),"onUpdate:modelValue":o()},play:async({canvas:e,args:t,userEvent:n})=>{await n.click(await e.findByText("Device 3")),await a(t["onClick:row"]).toHaveBeenCalledTimes(1),await a(t["onClick:row"]).toHaveBeenCalledWith(u[2]),await n.click(i(s(e)[3])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledWith(["3"]),await a(t["onClick:row"]).toHaveBeenCalledTimes(1)}},D={args:{items:u.slice(0,100),itemTo:e=>({name:"Home",query:{device:e.id}}),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{const l=J(Ma,"push").mockImplementation(async()=>{}),c=J(window,"open").mockImplementation(()=>null);try{const d=await e.findByText("Device 3");await n.click(d),await a(l).toHaveBeenCalledWith({name:"Home",query:{device:"2"}}),await n.keyboard("{Control>}"),await n.click(d),await n.keyboard("{/Control}"),await a(c).toHaveBeenCalledWith("/?device=2","_blank"),await a(l).toHaveBeenCalledTimes(1),await a(t["onClick:row"]).not.toHaveBeenCalled()}finally{l.mockRestore(),c.mockRestore()}}},W={args:{selectable:!1},play:async({canvas:e,canvasElement:t})=>{await e.findByText("Device 1"),await a(e.getAllByRole("columnheader").map(n=>{var l;return(l=n.textContent)==null?void 0:l.trim()})).toEqual(["Label","Code","Model"]),await a(t.querySelector(".fs-checkbox")).toBeNull()}},q={args:{headers:B,filters:h,"onUpdate:filters":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(e.queryByRole("button",{name:/^Filter( \d+)?$/})).toBeNull(),await n.click(e.getByRole("button",{name:"Filter Model"}));const l=w(await r.findByRole("dialog",{name:"Model"}));await n.click(await p(l.getByRole("button",{name:"Select all"}))),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!0},{value:"Valve",text:"Valve",checked:!0}]}),await n.click(await p(l.getByRole("button",{name:"Clear filters"}))),await n.click(await p(l.getByRole("menuitemcheckbox",{name:"Pump"}))),await n.keyboard("{Escape}"),await a(e.getByRole("button",{name:"Filter Model"})).toHaveTextContent("1"),await a(e.queryByRole("button",{name:"Remove Pump"})).toBeNull()}},P={args:{headers:B,filters:h,height:null},play:async({canvas:e,userEvent:t})=>{await e.findByText("Device 1"),await t.click(e.getByRole("button",{name:"Filter Model"}));const n=w(await r.findByRole("dialog",{name:"Model"}));await t.click(await p(await n.findByRole("menuitemcheckbox",{name:"Pump"}))),await new Promise(l=>setTimeout(l,500)),await a(r.getByRole("dialog",{name:"Model"})).toBeVisible(),await t.click(await p(await n.findByRole("menuitemcheckbox",{name:"Valve"}))),await a(n.getByRole("menuitemcheckbox",{name:"Valve"})).toHaveAttribute("aria-checked","true")}},M={args:{headers:B.map(e=>e.value==="model"?{...e,icon:"mdi-water-pump",align:"center",width:80,sortable:!0}:e),filters:h,"onUpdate:filters":o(),"onUpdate:sortBy":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1");const l=e.getByRole("button",{name:"Model"});await a(w(l).queryByRole("status")).toBeNull(),await n.click(l);const c=w(await r.findByRole("dialog",{name:"Model"}));await n.click(await p(await c.findByRole("menuitemradio",{name:"From A to Z"}))),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"model",order:"asc"}),await a(e.getAllByRole("columnheader")[3]).toHaveAttribute("aria-sort","ascending"),await a(c.getByRole("menuitemradio",{name:"From A to Z"})).toHaveAttribute("aria-checked","true"),await a(w(l).getByRole("status")).toBeVisible(),await n.click(c.getByRole("menuitemcheckbox",{name:"Pump"})),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!0},{value:"Valve",text:"Valve",checked:!1}]}),await n.click(c.getByRole("menuitemradio",{name:"From A to Z"})),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith(null),await a(e.getAllByRole("columnheader")[3]).not.toHaveAttribute("aria-sort"),await a(w(l).getByRole("status")).toBeVisible(),await n.click(c.getByRole("menuitemcheckbox",{name:"Pump"})),await y(()=>a(w(l).queryByRole("status")).toBeNull())}},Q=Array.from({length:500},(e,t)=>({value:`Model ${t+1}`,text:`Model ${t+1}`,checked:!1})),O={args:{headers:B,filters:{model:Q},"onUpdate:filters":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(e.getByRole("button",{name:"Filter Model"}));const l=await r.findByRole("dialog",{name:"Model"});await w(l).findByRole("menuitemcheckbox",{name:"Model 1"});const c=l.querySelector(".fs-table-menu__options"),d=()=>w(l).queryAllByRole("menuitemcheckbox");await a(d().length).toBeGreaterThanOrEqual(Math.ceil(c.clientHeight/44)),await a(d().length).toBeLessThan(30),Ea(d()[0]).scrollTop=1e5,await n.click(await p(await w(l).findByRole("menuitemcheckbox",{name:"Model 500"}))),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:Q.map(m=>m.value==="Model 500"?{...m,checked:!0}:m)})}},N={args:{headers:B,filters:h,mode:"iterator","onUpdate:filters":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(e.getByRole("button",{name:/^Filter( \d+)?$/})),await n.click(await p(await w(await r.findByRole("dialog",{name:"Filter the content"})).findByRole("button",{name:/^Model/}))),await n.click(await p(await r.findByRole("menuitemcheckbox",{name:"Pump"}))),await a(await e.findByRole("button",{name:"Remove Pump"})).toBeVisible(),await n.click(await p(await r.findByRole("menuitemcheckbox",{name:"Valve"}))),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!0},{value:"Valve",text:"Valve",checked:!0}]}),await n.keyboard("{Escape}"),await n.click(e.getByRole("button",{name:"Remove Pump"})),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!0}]}),await n.click(e.getByRole("button",{name:"Clear filters"})),await a(t["onUpdate:filters"]).toHaveBeenLastCalledWith({model:[{value:"Pump",text:"Pump",checked:!1},{value:"Valve",text:"Valve",checked:!1}]}),await y(()=>a(e.queryByRole("button",{name:"Clear filters"})).toBeNull())}},_={args:{"onUpdate:mode":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await a(e.getByRole("button",{name:"Table"})).toHaveAttribute("aria-pressed","true"),await n.click(e.getByRole("button",{name:"Tiles"})),await a(t["onUpdate:mode"]).toHaveBeenCalledWith("iterator")}},$={args:{items:[...u.filter(e=>e.model==="Pump"),...u.filter(e=>e.model==="Valve")],groupBy:{key:"model",order:"asc"},selectableGroups:!0,modelValue:[],"onUpdate:modelValue":o(),"onUpdate:range":o(),"onClick:row":o()},play:async({canvas:e,args:t,userEvent:n})=>{var c;const l=()=>s(e).map(d=>{var m;return(m=(d.querySelectorAll("[role=cell]")[1]??d).textContent)==null?void 0:m.trim()});await e.findByText("Device 1"),await a(l().slice(0,3)).toEqual(["Pump","Device 1","Device 3"]),await a(e.getByRole("table")).toHaveAttribute("aria-rowcount","1003"),await a(t["onUpdate:range"]).toHaveBeenLastCalledWith(a.objectContaining({first:0})),await a(s(e)[0].getBoundingClientRect().height).toBe(48),await a(s(e)[1].getBoundingClientRect().height).toBe(40),await a(s(e)[1].getBoundingClientRect().top-s(e)[0].getBoundingClientRect().top).toBe(48),await n.click(s(e)[0]),await a(t["onClick:row"]).not.toHaveBeenCalled(),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await a((c=t["onUpdate:modelValue"].mock.lastCall)==null?void 0:c[0]).toHaveLength(500),await a(v(i(s(e)[0]))).toBe("checked"),await n.click(i(s(e)[0])),await a(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith([])}},I={args:{items:u.slice(0,10),groupBy:{key:"model",order:"asc"}},play:async({canvas:e})=>{await e.findByText("Device 1"),await a(s(e)[0].querySelector(".fs-checkbox")).toBeNull(),await a(i(s(e)[1])).toBeVisible()}},Z={args:{headers:B,mode:"iterator",sneakyHeaders:["code"],sortBy:{key:"label",order:"asc"},"onUpdate:sortBy":o()},play:async({canvas:e,args:t,userEvent:n})=>{await a(await e.findByText("Device 1")).toBeVisible(),await a(e.queryByRole("table")).toBeNull(),await a(e.queryByText("D-1")).toBeNull(),await a(e.queryByText("Device 1000")).toBeNull(),await n.click(e.getByRole("button",{name:"Sort"})),await a(await r.findByRole("menuitemradio",{name:"Label"})).toHaveAttribute("aria-checked","true"),await n.click(await p(r.getByRole("menuitemradio",{name:"From Z to A"}))),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"})}},G={args:{headers:B,mode:"iterator","onUpdate:sortBy":o()},play:async({canvas:e,args:t,userEvent:n})=>{await e.findByText("Device 1"),await n.click(e.getByRole("button",{name:"Sort"}));const l=await r.findByRole("menuitemradio",{name:"From A to Z"});await a(l).toHaveAttribute("aria-disabled","true"),await n.click(await p(l)),await a(t["onUpdate:sortBy"]).not.toHaveBeenCalled(),await n.click(await p(r.getByRole("menuitemradio",{name:"Label"}))),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"asc"}),await y(()=>a(r.getByRole("menuitemradio",{name:"From Z to A"})).toHaveAttribute("aria-disabled","false")),await n.click(r.getByRole("menuitemradio",{name:"From Z to A"})),await a(t["onUpdate:sortBy"]).toHaveBeenLastCalledWith({key:"label",order:"desc"}),await a(t["onUpdate:sortBy"]).toHaveBeenCalledTimes(2)}},kn=["Default","Loading","Empty","RowsNotReceived","HiddenAndMovedColumns","CellSlot","Events","FilterValues","FilterSlot","Selection","AllSelected","SingleSelect","SelectAllLimit","SelectAllAllowed","SelectAllWhileLoading","RowClick","ItemTo","NotSelectable","Filters","FiltersInPage","IconColumns","LongFilterList","TileFilters","Display","Groups","GroupsWithoutSelection","Tiles","SortWithoutColumn"];var X,ee,ae;g.parameters={...g.parameters,docs:{...(X=g.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    "onUpdate:range": fn()
  },
  play: async ({ canvas, args }) => {
    await expect(await canvas.findByText("Device 1")).toBeVisible();
    await expect(canvas.queryByText("Device 1000")).toBeNull();
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-rowcount", "1001");
    await waitFor(() => expect(args["onUpdate:range"]).toHaveBeenLastCalledWith({ first: 0, end: canvas.getAllByRole("row").length - 1 }));
  }
}`,...(ae=(ee=g.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,ne,le;b.parameters={...b.parameters,docs:{...(te=b.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    items: [],
    loading: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("table")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("No data")).toBeNull();
  }
}`,...(le=(ne=b.parameters)==null?void 0:ne.docs)==null?void 0:le.source}}};var oe,ie,re;x.parameters={...x.parameters,docs:{...(oe=x.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    items: []
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No data")).toBeVisible();
    // Les cases à cocher, puis les trois colonnes.
    await expect(canvas.getAllByRole("columnheader")).toHaveLength(4);
  }
}`,...(re=(ie=x.parameters)==null?void 0:ie.docs)==null?void 0:re.source}}};var se,ce,de;f.parameters={...f.parameters,docs:{...(se=f.parameters)==null?void 0:se.docs,source:{originalSource:`{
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
}`,...(de=(ce=f.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};var me,ue,pe;k.parameters={...k.parameters,docs:{...(me=k.parameters)==null?void 0:me.docs,source:{originalSource:`{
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
}`,...(pe=(ue=k.parameters)==null?void 0:ue.docs)==null?void 0:pe.source}}};var we,ye,Be;C.parameters={...C.parameters,docs:{...(we=C.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: () => defineComponent({
    inheritAttrs: false,
    render: () => h(VirtualTableCellSlot)
  }),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualTableCellSlotSource } } },
  play: async ({ canvas }) => {
    await expect((await canvas.findAllByText("Offline"))[0]).toBeVisible();
  }
}`,...(Be=(ye=C.parameters)==null?void 0:ye.docs)==null?void 0:Be.source}}};var ve,he,ge;R.parameters={...R.parameters,docs:{...(ve=R.parameters)==null?void 0:ve.docs,source:{originalSource:`{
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
}`,...(ge=(he=R.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};var be,xe,fe;H.parameters={...H.parameters,docs:{...(be=H.parameters)==null?void 0:be.docs,source:{originalSource:`{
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
}`,...(fe=(xe=H.parameters)==null?void 0:xe.docs)==null?void 0:fe.source}}};var ke,Ce,Re;T.parameters={...T.parameters,docs:{...(ke=T.parameters)==null?void 0:ke.docs,source:{originalSource:`{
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
}`,...(Re=(Ce=T.parameters)==null?void 0:Ce.docs)==null?void 0:Re.source}}};var He,Te,Se;S.parameters={...S.parameters,docs:{...(He=S.parameters)==null?void 0:He.docs,source:{originalSource:`{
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
}`,...(Se=(Te=S.parameters)==null?void 0:Te.docs)==null?void 0:Se.source}}};var Ve,Ue,Ae;V.parameters={...V.parameters,docs:{...(Ve=V.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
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
}`,...(Ae=(Ue=V.parameters)==null?void 0:Ue.docs)==null?void 0:Ae.source}}};var Le,Fe,Ee;U.parameters={...U.parameters,docs:{...(Le=U.parameters)==null?void 0:Le.docs,source:{originalSource:`{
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
}`,...(Ee=(Fe=U.parameters)==null?void 0:Fe.docs)==null?void 0:Ee.source}}};var De,We,qe;A.parameters={...A.parameters,docs:{...(De=A.parameters)==null?void 0:De.docs,source:{originalSource:`{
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
}`,...(qe=(We=A.parameters)==null?void 0:We.docs)==null?void 0:qe.source}}};var Pe,Me,Oe;L.parameters={...L.parameters,docs:{...(Pe=L.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 500),
    "onSelect:all": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await userEvent.click(checkboxOf(canvas.getAllByRole("columnheader")[0]));
    await expect(args["onSelect:all"]).toHaveBeenCalledTimes(1);
  }
}`,...(Oe=(Me=L.parameters)==null?void 0:Me.docs)==null?void 0:Oe.source}}};var Ne,_e,$e;F.parameters={...F.parameters,docs:{...(Ne=F.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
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
}`,...($e=(_e=F.parameters)==null?void 0:_e.docs)==null?void 0:$e.source}}};var Ie,Ze,Ge;E.parameters={...E.parameters,docs:{...(Ie=E.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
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
}`,...(Ge=(Ze=E.parameters)==null?void 0:Ze.docs)==null?void 0:Ge.source}}};var je,ze,Ke;D.parameters={...D.parameters,docs:{...(je=D.parameters)==null?void 0:je.docs,source:{originalSource:`{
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
}`,...(Ke=(ze=D.parameters)==null?void 0:ze.docs)==null?void 0:Ke.source}}};var Ye,Je,Qe;W.parameters={...W.parameters,docs:{...(Ye=W.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  args: {
    selectable: false
  },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getAllByRole("columnheader").map(header => header.textContent?.trim())).toEqual(["Label", "Code", "Model"]);
    await expect(canvasElement.querySelector(".fs-checkbox")).toBeNull();
  }
}`,...(Qe=(Je=W.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Xe,ea,aa;q.parameters={...q.parameters,docs:{...(Xe=q.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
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
}`,...(aa=(ea=q.parameters)==null?void 0:ea.docs)==null?void 0:aa.source}}};var ta,na,la;P.parameters={...P.parameters,docs:{...(ta=P.parameters)==null?void 0:ta.docs,source:{originalSource:`{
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
}`,...(la=(na=P.parameters)==null?void 0:na.docs)==null?void 0:la.source}}};var oa,ia,ra;M.parameters={...M.parameters,docs:{...(oa=M.parameters)==null?void 0:oa.docs,source:{originalSource:`{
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
}`,...(ra=(ia=M.parameters)==null?void 0:ia.docs)==null?void 0:ra.source}}};var sa,ca,da;O.parameters={...O.parameters,docs:{...(sa=O.parameters)==null?void 0:sa.docs,source:{originalSource:`{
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
}`,...(da=(ca=O.parameters)==null?void 0:ca.docs)==null?void 0:da.source}}};var ma,ua,pa;N.parameters={...N.parameters,docs:{...(ma=N.parameters)==null?void 0:ma.docs,source:{originalSource:`{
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
}`,...(pa=(ua=N.parameters)==null?void 0:ua.docs)==null?void 0:pa.source}}};var wa,ya,Ba;_.parameters={..._.parameters,docs:{...(wa=_.parameters)==null?void 0:wa.docs,source:{originalSource:`{
  args: {
    "onUpdate:mode": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await canvas.findByText("Device 1");
    await expect(canvas.getByRole("button", { name: "Table" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Tiles" }));
    await expect(args["onUpdate:mode"]).toHaveBeenCalledWith("iterator");
  }
}`,...(Ba=(ya=_.parameters)==null?void 0:ya.docs)==null?void 0:Ba.source}}};var va,ha,ga;$.parameters={...$.parameters,docs:{...(va=$.parameters)==null?void 0:va.docs,source:{originalSource:`{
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
}`,...(ga=(ha=$.parameters)==null?void 0:ha.docs)==null?void 0:ga.source}}};var ba,xa,fa;I.parameters={...I.parameters,docs:{...(ba=I.parameters)==null?void 0:ba.docs,source:{originalSource:`{
  args: {
    items: devices.slice(0, 10),
    groupBy: { key: "model", order: "asc" }
  },
  play: async ({ canvas }) => {
    await canvas.findByText("Device 1");
    await expect(bodyRows(canvas)[0].querySelector(".fs-checkbox")).toBeNull();
    await expect(checkboxOf(bodyRows(canvas)[1])).toBeVisible();
  }
}`,...(fa=(xa=I.parameters)==null?void 0:xa.docs)==null?void 0:fa.source}}};var ka,Ca,Ra;Z.parameters={...Z.parameters,docs:{...(ka=Z.parameters)==null?void 0:ka.docs,source:{originalSource:`{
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
}`,...(Ra=(Ca=Z.parameters)==null?void 0:Ca.docs)==null?void 0:Ra.source}}};var Ha,Ta,Sa;G.parameters={...G.parameters,docs:{...(Ha=G.parameters)==null?void 0:Ha.docs,source:{originalSource:`{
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
}`,...(Sa=(Ta=G.parameters)==null?void 0:Ta.docs)==null?void 0:Sa.source}}};export{V as AllSelected,C as CellSlot,g as Default,_ as Display,x as Empty,R as Events,T as FilterSlot,H as FilterValues,q as Filters,P as FiltersInPage,$ as Groups,I as GroupsWithoutSelection,k as HiddenAndMovedColumns,M as IconColumns,D as ItemTo,b as Loading,O as LongFilterList,W as NotSelectable,E as RowClick,f as RowsNotReceived,L as SelectAllAllowed,A as SelectAllLimit,F as SelectAllWhileLoading,S as Selection,U as SingleSelect,G as SortWithoutColumn,N as TileFilters,Z as Tiles,kn as __namedExportsOrder,fn as default};
