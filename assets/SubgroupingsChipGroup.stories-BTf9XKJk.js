import{a as d,b}from"./properties-BMq2UD_t.js";import{F as r}from"./FSSubgroupingsChipGroup-Cl-44YIk.js";import{F as g}from"./FSChipGroup-C_vPNw5I.js";import{S as o}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-DroBzPkr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-BtGnfCnI.js";import"./FSIcon-BgZN47n8.js";import"./useBreakpoints-CJdN3H02.js";import"./useColors-C-alLrGn.js";import"./css-CJa-9T-X.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./FSSpan-Cw5dnHah.js";import"./useSlots-DgjIzSMg.js";import"./FSChip-D1GyrS-B.js";import"./FSRow-BGc1z4Ma.js";import"./FSCard-CQrRD5Y9.js";import"./FSRouterLink-BxnzvJHV.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./FSButton-Dl3kH6aE.js";import"./FSText-vgHZ-RwU.js";import"./FSCol-Dz7iMIFH.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLDo7b2Y.js";import"./index-DAqgCEPG.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSMenu-aWXTzou3.js";import"./vuetify-CTP8_15k.js";import"./VMenu-D7iBYDRT.js";import"./VOverlay-BZF6cYsY.js";import"./easing-DY7PVvcf.js";import"./anchor-DH_rRwF3.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./transition-D8RmgN6H.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D--AuTLU.js";import"./VDefaultsProvider-DWL1EUTH.js";const sr={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:r,tags:["autodocs"],argTypes:{...b([g],r),...d(r)}},c=[new o({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new o({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new o({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new o({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:p=>({components:{FSSubgroupingsChipGroup:r},setup(){return{args:p}},template:`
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
