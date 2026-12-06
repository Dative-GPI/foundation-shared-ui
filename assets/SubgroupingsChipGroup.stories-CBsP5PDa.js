import{a as d,b}from"./properties-Bh9z9y1n.js";import{_ as o}from"./FSSubgroupingsChipGroup-CHyKv_jY.js";import{F as g}from"./FSChipGroup-Ca2gA7Zt.js";import{S as r}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-DbScePhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-DiIMvgBR.js";import"./FSIcon-wxqPtTHy.js";import"./useBreakpoints-CRuIxWVI.js";import"./useColors-DZetX1di.js";import"./css-DFC7C-8P.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./FSSpan-BessVZtE.js";import"./useSlots-B0rU1NU8.js";import"./FSChip-BNOxsJri.js";import"./FSRow-KxCttluq.js";import"./FSCard-BBWKVJLI.js";import"./FSRouterLink-TpoWe-yy.js";import"./VProgressCircular-CAc1zZbz.js";import"./intersectionObserver-ze4CBjuC.js";import"./FSSlideGroup-C3N-weAx.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./FSButton-NYV3j1zR.js";import"./FSText-DzRySWY-.js";import"./FSCol-CKZq2EvR.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-D93dHD5J.js";import"./index-BdAzZl9u.js";import"./group-DKKhCp81.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./FSWrapGroup-BiDnmmt1.js";import"./FSMenu-B9kr3fTe.js";import"./VMenu-WJAo7GY6.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./anchor-C1eEl0Tq.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./transition-DsZ9EWaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./VDefaultsProvider-DsF6priO.js";const uo={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:o,tags:["autodocs"],argTypes:{...b([g],o),...d(o)}},c=[new r({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new r({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new r({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new r({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:n=>({components:{FSSubgroupingsChipGroup:o},setup(){return{args:n}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:c}},p={render:n=>({components:{FSSubgroupingsChipGroup:o},setup(){return{args:n}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:[c[0]]}},so=["Multiple","Single"];var u,s,e;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
    render: (args) => ({
        components: { FSSubgroupingsChipGroup },
        setup() {
            return { args };
        },
        template: \`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    \`,
    }),
    args: {
        subgroupings: SUBGROUPINGS,
    },
}`,...(e=(s=i.parameters)==null?void 0:s.docs)==null?void 0:e.source}}};var t,m,a;p.parameters={...p.parameters,docs:{...(t=p.parameters)==null?void 0:t.docs,source:{originalSource:`{
    render: (args) => ({
        components: { FSSubgroupingsChipGroup },
        setup() {
            return { args };
        },
        template: \`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    \`,
    }),
    args: {
        subgroupings: [SUBGROUPINGS[0]],
    },
}`,...(a=(m=p.parameters)==null?void 0:m.docs)==null?void 0:a.source}}};export{i as Multiple,p as Single,so as __namedExportsOrder,uo as default};
