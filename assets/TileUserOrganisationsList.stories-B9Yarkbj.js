import{ah as T,K as U,am as F,an as L,ap as S,m as v,at as y,b as h,s as w}from"./iframe-QyqT_2C4.js";import{f as C}from"./selection-B4yXLYS3.js";import{a as E,b as I}from"./properties-BMq2UD_t.js";import{F as n}from"./FSTileList-Bbgr9u-h.js";import{F as f}from"./FSUserOrganisationTileUI-xGuThwHK.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as k}from"./useUserOrganisations--pqtS4ai.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-DMOCFiX8.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSLoader-DsjCr_XA.js";import"./useColors-ZRmFGePm.js";import"./color-D9QnzjdJ.js";import"./elevation-BoErLJ_a.js";import"./FSFadeOut-DspUgE_n.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./FSButton-YORmWKyJ.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSText-D3E8ajF9.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSSpan-xQAFXdYG.js";import"./FSIcon-DWFB6_mQ.js";import"./VIcon-BxpqLi_P.js";import"./size-DIT7cU7l.js";import"./FSCard-DScNKM0y.js";import"./FSRow-xJ-qW8-Z.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLlwZa_P.js";import"./index-BJpyORQ1.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSSearchField-BqdP2IoP.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./useRules-DQKIhHe6.js";import"./VInput-CcJGcy18.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-CEDIbTKh.js";import"./FSIconCard-DZIgHLAP.js";import"./FSImage-h31fZ2ZV.js";import"./FSImageUI-DsRk8HYl.js";import"./VImg-fqzqBs6j.js";import"./useImages-BuJqI5a_.js";import"./composableFactory-C8FDmN3y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BNfzEUgq.js";import"./FSTile-CGY74YKy.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Cy2IbiE0.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=k();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:$}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[h(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);w();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,st={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...I([n],s),...E(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
      <FSTileUserOrganisationsList
      v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],userOrganisationFilters:{}}},i={args:{selectable:!0,modelValue:[],userOrganisationFilters:{},"onUpdate:modelValue":q()},play:async({canvasElement:e,userEvent:r,args:o})=>{await r.click(await C(e)),await D(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},nt=["Default","SelectionEmitsOnce"];var p,l,d;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(d=(l=a.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var u,c,g;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(g=(c=i.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};export{a as Default,i as SelectionEmitsOnce,nt as __namedExportsOrder,st as default};
