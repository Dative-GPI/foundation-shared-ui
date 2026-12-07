import{ag as T,R as U,ah as F,ai as L,ak as S,m as v,ao as y,b as h,s as w}from"./iframe-Dq1Ehh4q.js";import{f as C}from"./selection-ASbFhFn6.js";import{a as E,b as k}from"./properties-BMq2UD_t.js";import{F as n}from"./FSTileList-hCsN2GBN.js";import{F as f}from"./FSUserOrganisationTileUI-W8A9J4M6.js";import{L as I}from"./lists-Dmp0D7yf.js";import{u as $}from"./useUserOrganisations-Cpz2LAMT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-DCvxQM3q.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./FSLoader-C8EXawyW.js";import"./useColors-DxKxWZRM.js";import"./color-C6JC4OL3.js";import"./elevation-DRsS3IpH.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./FSButton-D-jQhIIy.js";import"./FSRouterLink-D8AawwqJ.js";import"./FSText-LAMX95Ai.js";import"./useSlots-BgZlUOGR.js";import"./FSSpan-Cl21WZfD.js";import"./FSIcon-BmVDCr68.js";import"./VIcon-aOXE7672.js";import"./size-Drv_KcCh.js";import"./FSCard-Clo5ybFh.js";import"./FSRow-DCXGlgzb.js";import"./VProgressCircular-inKIda1-.js";import"./intersectionObserver-BG2eFXjj.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Bwy46KNo.js";import"./index-Bnthc0We.js";import"./group-D1avFdnx.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSSearchField-QolVaZ3r.js";import"./FSTextField-BY01MaMW.js";import"./FSBaseField-SQ7FYpq6.js";import"./useRules-TualVcx4.js";import"./VInput-Df3DLbaP.js";import"./transition-CRPs7TJ0.js";import"./density-RscNfGJd.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./anchor-Blcq0h28.js";import"./rounded-BXJJwnBn.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-3hTfohez.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DR_ZhA5S.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-C0LpdQS3.js";import"./FSIconCard-B8zE3oja.js";import"./FSImage-CWY5aIRr.js";import"./FSImageUI-DI8j9GSZ.js";import"./VImg-B1d_uma7.js";import"./useImages-OcZxsXJT.js";import"./composableFactory-Dx2oMZtY.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DwNNfRcv.js";import"./FSTile-CjfnwC_3.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-6IIJyVbA.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=$();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:I}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[h(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);w();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,it={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...k([n],s),...E(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
      <FSTileUserOrganisationsList
      v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],userOrganisationFilters:{}}},i={args:{selectable:!0,modelValue:[],userOrganisationFilters:{},"onUpdate:modelValue":q()},play:async({canvasElement:e,userEvent:r,args:o})=>{await r.click(await C(e)),await D(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},st=["Default","SelectionEmitsOnce"];var l,p,d;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTileUserOrganisationsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTileUserOrganisationsList
      v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args:{
    modelValue: [],
    userOrganisationFilters: {}
  }
}`,...(d=(p=a.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var u,c,g;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    selectable: true,
    modelValue: [],
    userOrganisationFilters: {},
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
  }
}`,...(g=(c=i.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};export{a as Default,i as SelectionEmitsOnce,st as __namedExportsOrder,it as default};
