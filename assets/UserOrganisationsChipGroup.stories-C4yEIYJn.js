import{ag as f,K as h,al as C,am as p,ao as F,m as I,as as s,aq as S,F as _,aA as U,b as y}from"./iframe-CkBeCRg1.js";import{_ as c}from"./FSRow-pvQOH7xM.js";import{F as d}from"./FSLoader-KN3S_Lf-.js";import{F as O}from"./FSChipGroup-BPSBRkgS.js";import{C as G}from"./useColors-DXDGzb1e.js";import{u as k}from"./useUserOrganisations-CNMYUzrW.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./color-Ct6aOhJY.js";import"./elevation-CKTqC80q.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./FSButton-DibsBrvU.js";import"./FSRouterLink-CsvEWju6.js";import"./FSText-CyKReT4f.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSSpan-DBfiF-xO.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./size-DKGPRplY.js";import"./FSCard-B4zJhfCb.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./FSCol-DuxGvjN4.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CY3ob_ic.js";import"./index-CDns08Hh.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSWrapGroup-C6MTPZwp.js";import"./FSChip-DjKr_gSj.js";import"./FSMenu-DzEGrQ-T.js";import"./VMenu-CGYtmB1Y.js";import"./VOverlay-Ci3oKc1-.js";import"./easing-DY7PVvcf.js";import"./anchor-CeiV1w57.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./transition-DIJeF4Y_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-UweVePck.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./composableFactory-Cf8i2qw1.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-C_IxgXkK.js";const $=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=k();return h(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:G,fetching:a}}});function w(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>y(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),$r={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
      <FSUserOrganisationsChipGroup
        :userOrganisationIds="args.userOrganisationIds"
      />
    `}),args:{userOrganisationIds:["1","2"]}},wr=["userOrganisations"];var m,u,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
    render: (args) => ({
        components: { FSUserOrganisationsChipGroup },
        setup() {
            return { args };
        },
        template: \`
      <FSUserOrganisationsChipGroup
        :userOrganisationIds="args.userOrganisationIds"
      />
    \`,
    }),
    args: {
        userOrganisationIds: ["1", "2"],
    },
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};export{wr as __namedExportsOrder,$r as default,t as userOrganisations};
