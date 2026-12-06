import{a as d,b}from"./properties-Bh9z9y1n.js";import{_ as o}from"./FSSubgroupingsChipGroup-b9LAPflY.js";import{F as g}from"./FSChipGroup-HbHTRyEX.js";import{S as r}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-CkC45jAy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-DkrwPjGg.js";import"./FSIcon-B99MOAiC.js";import"./useBreakpoints-CkGckYhj.js";import"./useColors-BPnqWDtq.js";import"./css-CzU187de.js";import"./VIcon-CdtM-kKo.js";import"./color-CeUo9Cvb.js";import"./size-Dpp-Nah2.js";import"./FSSpan-DWR0FWec.js";import"./useSlots-CKYINoUb.js";import"./FSChip-DmNSvJV4.js";import"./FSRow-CfxGF3lD.js";import"./FSCard-DPrAgtxq.js";import"./FSRouterLink-DdMVO48O.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./FSButton-2cbrHP3b.js";import"./FSText-DmbNpsZA.js";import"./FSCol-DTldi-Hq.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-bvzmESIM.js";import"./index-BP3LWmJf.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./FSMenu-Dg6wbJjK.js";import"./VMenu-DOjS2EKI.js";import"./VOverlay-BUBVTt7-.js";import"./easing-DY7PVvcf.js";import"./anchor-tFamw4V2.js";import"./lazy-B7DjjUrR.js";import"./router-CQxsOXnD.js";import"./scopeId-3nkrrvQP.js";import"./transition-BAHyRWKk.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C-2l8wz5.js";import"./VDefaultsProvider-BMQtpPZn.js";const uo={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:o,tags:["autodocs"],argTypes:{...b([g],o),...d(o)}},c=[new r({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new r({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new r({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new r({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:n=>({components:{FSSubgroupingsChipGroup:o},setup(){return{args:n}},template:`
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
