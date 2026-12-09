import{a as d,b}from"./properties-BMq2UD_t.js";import{_ as o}from"./FSSubgroupingsChipGroup-BM74q9OA.js";import{F as g}from"./FSChipGroup-Cpoo3zJH.js";import{S as r}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-BuabV4aR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-iTU8ii5_.js";import"./FSIcon-L7xyclwD.js";import"./useBreakpoints-CHtCcuGl.js";import"./useColors-Bp5teqI9.js";import"./css-Ct5Cx4CD.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./FSSpan-P1VVDxmF.js";import"./useSlots-CXGi5-BT.js";import"./FSChip-BMj5a5DP.js";import"./FSRow-YYPS-wX9.js";import"./FSCard-3HVhtEPx.js";import"./FSRouterLink-DpY-GFvn.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./FSButton-D5PQo3XK.js";import"./FSText-DyAHu9ZO.js";import"./FSCol-6ZnQ5Nna.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CuFLQqvZ.js";import"./index-C-StIGJx.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSWrapGroup-DSPKyUYq.js";import"./FSMenu-BmOho5DI.js";import"./vuetify-CTP8_15k.js";import"./VMenu-CuY68KrB.js";import"./VOverlay-SLH7PaqT.js";import"./easing-DY7PVvcf.js";import"./anchor-0sdB4fbN.js";import"./lazy-hh_SHvjk.js";import"./router-DpLTZfLb.js";import"./scopeId-BkKOIfh5.js";import"./transition-zQ425ypI.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D3cSt0On.js";import"./VDefaultsProvider-DuDdkhb4.js";const so={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:o,tags:["autodocs"],argTypes:{...b([g],o),...d(o)}},c=[new r({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new r({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new r({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new r({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:n=>({components:{FSSubgroupingsChipGroup:o},setup(){return{args:n}},template:`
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
