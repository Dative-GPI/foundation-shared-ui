import{af as T,R as U,ak as F,al as L,an as S,m as v,ar as y,b as w,s as C}from"./iframe-B2tmmtrZ.js";import{f as E}from"./selection-C99ALUND.js";import{a as h,b as k}from"./properties-BMq2UD_t.js";import{F as n}from"./FSTileList-D8mVZ2iP.js";import{F as f}from"./FSUserOrganisationTileUI-Bf4yPGep.js";import{L as I}from"./lists-Dmp0D7yf.js";import{u as $}from"./useUserOrganisations-CWdqsLkV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-BZAyVGY5.js";import"./css-CxUcJr3i.js";import"./useBreakpoints-BgKkZEs2.js";import"./FSLoader-BXQ5aJwA.js";import"./useColors-CjOonG2V.js";import"./color-e2DXD-Yc.js";import"./elevation-DWJKMoZ7.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSText-CKBDuNBO.js";import"./useSlots-DjUAJY28.js";import"./FSSpan-TFmrMckI.js";import"./FSIcon-NesiT0Qb.js";import"./VIcon-CL07pHB2.js";import"./size-IRir-LdZ.js";import"./FSCard-DYwToATe.js";import"./FSRow-D6vQm9fv.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSSearchField-RcUmrG4u.js";import"./FSTextField-BBgF_lrl.js";import"./FSBaseField-53jy7ulj.js";import"./useRules-0auqTLxy.js";import"./VInput-BF5cV1lj.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./anchor-Bog-mXrk.js";import"./rounded-B7yX6N47.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BhzperQm.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C2k4QwqR.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-lfJOmTAv.js";import"./FSIconCard-CRzswqEW.js";import"./FSImage-C5W0vTT8.js";import"./FSImageUI-DiODbibW.js";import"./VImg-Dvfij_oL.js";import"./useImages-BqPF1--l.js";import"./composableFactory-63nSY6qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaMCK_pC.js";import"./FSTile-BNHT3MDw.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DQF4Nuhs.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=$();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:I}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[w(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);C();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,it={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...k([n],s),...h(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
      <FSTileUserOrganisationsList
      v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],userOrganisationFilters:{}}},i={args:{selectable:!0,modelValue:[],userOrganisationFilters:{},"onUpdate:modelValue":q()},play:async({canvasElement:e,userEvent:r,args:o})=>{await r.click(await E(e)),await D(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},st=["Default","SelectionEmitsOnce"];var l,p,d;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
