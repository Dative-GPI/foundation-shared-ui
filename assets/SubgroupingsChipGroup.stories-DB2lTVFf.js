import{a as d,b}from"./properties-Bh9z9y1n.js";import{_ as o}from"./FSSubgroupingsChipGroup-BubzFVrw.js";import{F as g}from"./FSChipGroup-01X9WF3D.js";import{S as r}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-oAv8dEFM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-CfBJTj2E.js";import"./FSIcon-BK3rZzTK.js";import"./useBreakpoints-6lQKgfvh.js";import"./useColors-eGSZYKOI.js";import"./css-igWhbTIH.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./FSSpan-CYzsXPBG.js";import"./useSlots-ouNS1fsA.js";import"./FSChip-C4Y_C0Zl.js";import"./FSRow-CRUcO92-.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./VProgressCircular-DNtaXojr.js";import"./intersectionObserver-BX5KGs6d.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./FSButton-DaV9d4P0.js";import"./FSText-t5kZgSLR.js";import"./FSCol-Fo5HCwXK.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Du0sy0sA.js";import"./index-CAsRS_M4.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./FSMenu-DrhLr4TB.js";import"./VMenu-Zz7coeTt.js";import"./VOverlay-BZKjxyJd.js";import"./easing-DY7PVvcf.js";import"./anchor-k5doXiBg.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./transition-COAzpLhB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-pIioGp8Z.js";import"./VDefaultsProvider-De9HNF_A.js";const uo={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:o,tags:["autodocs"],argTypes:{...b([g],o),...d(o)}},c=[new r({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new r({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new r({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new r({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:n=>({components:{FSSubgroupingsChipGroup:o},setup(){return{args:n}},template:`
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
