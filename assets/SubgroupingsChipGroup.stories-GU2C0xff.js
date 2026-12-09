import{a as d,b}from"./properties-BMq2UD_t.js";import{_ as o}from"./FSSubgroupingsChipGroup-DdFhShaJ.js";import{F as g}from"./FSChipGroup-COpl5EjN.js";import{S as r}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-CKilQI4c.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-JQcV9g3k.js";import"./FSIcon-BRKRp60x.js";import"./useBreakpoints-DTbx8TBI.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./FSSpan-Cua4FIjD.js";import"./useSlots-D1QMvMfv.js";import"./FSChip-Dsx99B5R.js";import"./FSRow-DCBHNBHG.js";import"./FSCard-CRAiuq5y.js";import"./FSRouterLink-Cdem03Sr.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./FSButton-AWeELm6Z.js";import"./FSText-CIoynTuL.js";import"./FSCol-CZSh5uzs.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DBM_t-_x.js";import"./index-BRZHt_Jf.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSWrapGroup-0BU4zIcq.js";import"./FSMenu-AaAscf0w.js";import"./vuetify-CTP8_15k.js";import"./VMenu-CYj1x3sQ.js";import"./VOverlay-BaF7pTPb.js";import"./easing-DY7PVvcf.js";import"./anchor-iU8-btvJ.js";import"./lazy-PnGfbgRm.js";import"./router-BfYA4_7P.js";import"./scopeId-CTwmbqMg.js";import"./transition-BdvIprwd.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C5CBb9rL.js";import"./VDefaultsProvider-DUKDRVoO.js";const so={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:o,tags:["autodocs"],argTypes:{...b([g],o),...d(o)}},c=[new r({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new r({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new r({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new r({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:n=>({components:{FSSubgroupingsChipGroup:o},setup(){return{args:n}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:c}},p={render:n=>({components:{FSSubgroupingsChipGroup:o},setup(){return{args:n}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:[c[0]]}},eo=["Multiple","Single"];var u,s,e;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(a=(m=p.parameters)==null?void 0:m.docs)==null?void 0:a.source}}};export{i as Multiple,p as Single,eo as __namedExportsOrder,so as default};
