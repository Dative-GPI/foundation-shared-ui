import{ah as h,K as f,am as C,an as p,ap as F,m as I,at as s,ar as S,F as _,aB as U,b as y}from"./iframe-DMYeYGUI.js";import{_ as c}from"./FSRow-C_o03QhH.js";import{F as d}from"./FSLoader-CQtu96Rq.js";import{F as O}from"./FSChipGroup-DfkPQozc.js";import{C as G}from"./useColors-DPZe6YlA.js";import{u as k}from"./useUserOrganisations-DF9miJIS.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./color-pvObJoDH.js";import"./elevation-yPmQR0yC.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./FSButton-ByS4w4re.js";import"./FSRouterLink-BAtKjC-j.js";import"./FSText-DtkbyUf5.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSSpan-x0yq0j6-.js";import"./FSIcon-BOJAtHr8.js";import"./VIcon-BdErpwYE.js";import"./size-CWiToH8d.js";import"./FSCard-BT4pBvj7.js";import"./VProgressCircular-tUgnyFMv.js";import"./intersectionObserver-CPraYNp9.js";import"./FSCol-BAoOJJGY.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-trmmPi5N.js";import"./index-CpWU_abl.js";import"./group-wHAUaqiu.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSWrapGroup-DaM_tMpK.js";import"./FSChip-ppL4h7T0.js";import"./FSMenu-CkDQzseP.js";import"./VMenu-DfmMXha7.js";import"./VOverlay-BU23YekE.js";import"./easing-DY7PVvcf.js";import"./anchor-BY-X7c2p.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./transition-DgG61vSp.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BwFOtVkb.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./composableFactory-B00h1xWb.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-BOZbPj4p.js";const $=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:n,entities:a}=k();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:a,ColorEnum:G,fetching:n}}});function w(r,i,n,a,B,E){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>y(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),$r={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
