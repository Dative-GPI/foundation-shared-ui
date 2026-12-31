import{a as d,b}from"./properties-BMq2UD_t.js";import{F as r}from"./FSSubgroupingsChipGroup-DY3DObVl.js";import{F as g}from"./FSChipGroup-UQKZnJBI.js";import{S as o}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-t61Uw_wq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-Dk9Hjer-.js";import"./FSIcon-CIeoubGq.js";import"./useBreakpoints-DEqbQhD1.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSChip-G8ZJsiq2.js";import"./FSRow-COLt22nu.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./VProgressCircular-BXss7C5q.js";import"./intersectionObserver-Bn79pqEF.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSButton-CuKpbHj0.js";import"./FSText-nVm17Fai.js";import"./FSCol-Cd028VgW.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSWrapGroup-6_kgpUWQ.js";import"./FSMenu-CmDdMMV7.js";import"./VMenu-B65fJ57W.js";import"./VOverlay-D2rmqGIU.js";import"./easing-DY7PVvcf.js";import"./anchor-CTQBcaU-.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./transition-BL3NSQLF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Cy5oGBWX.js";import"./VDefaultsProvider-ByhRhdAi.js";const sr={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:r,tags:["autodocs"],argTypes:{...b([g],r),...d(r)}},c=[new o({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new o({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new o({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new o({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:p=>({components:{FSSubgroupingsChipGroup:r},setup(){return{args:p}},template:`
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
