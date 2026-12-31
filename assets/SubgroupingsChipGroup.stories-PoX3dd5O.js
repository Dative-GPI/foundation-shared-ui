import{a as d,b}from"./properties-BMq2UD_t.js";import{F as r}from"./FSSubgroupingsChipGroup-DZVa1h5V.js";import{F as g}from"./FSChipGroup-BUXDzE1z.js";import{S as o}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-Bg2LHfbk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-Bx5p2H4e.js";import"./FSIcon-DgVXcX6T.js";import"./useBreakpoints-BxP3qh29.js";import"./useColors-D9zcCcLj.js";import"./css-FmQSOGkq.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSChip-Bsqu5MF8.js";import"./FSRow-BXcZH9Yg.js";import"./FSCard-BnBuM8J3.js";import"./FSRouterLink-K3jD-Apa.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./FSButton-IOjgFtgv.js";import"./FSText-BrIEZV9y.js";import"./FSCol-B-fQlsqm.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BVFpSSpR.js";import"./index-BL6Fe43C.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSWrapGroup-Dwja3nYn.js";import"./FSMenu-COrbBVIu.js";import"./VMenu-BDO7gyAa.js";import"./VOverlay-DA8SJlpx.js";import"./easing-DY7PVvcf.js";import"./anchor-DE1dbtGr.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./transition-C5t6RN5C.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CyPpdojl.js";import"./VDefaultsProvider-CdMpZFiy.js";const sr={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:r,tags:["autodocs"],argTypes:{...b([g],r),...d(r)}},c=[new o({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new o({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new o({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new o({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:p=>({components:{FSSubgroupingsChipGroup:r},setup(){return{args:p}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:c}},n={render:p=>({components:{FSSubgroupingsChipGroup:r},setup(){return{args:p}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:[c[0]]}},tr=["Multiple","Single"];var e,s,t;i.parameters={...i.parameters,docs:{...(e=i.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(t=(s=i.parameters)==null?void 0:s.docs)==null?void 0:t.source}}};var u,m,a;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(a=(m=n.parameters)==null?void 0:m.docs)==null?void 0:a.source}}};export{i as Multiple,n as Single,tr as __namedExportsOrder,sr as default};
