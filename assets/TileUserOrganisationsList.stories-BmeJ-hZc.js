import{ah as T,K as U,am as F,an as L,ap as S,m as v,at as y,b as h,s as w}from"./iframe-Bla3ysyI.js";import{f as C}from"./selection-IBKuuJVE.js";import{a as E,b as I}from"./properties-BMq2UD_t.js";import{F as n}from"./FSTileList-cQseyKmM.js";import{F as f}from"./FSUserOrganisationTileUI-D8BGzhS5.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as k}from"./useUserOrganisations-C99gvFYv.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-DWOHqMvw.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./FSLoader-t2nLANo3.js";import"./useColors-CvWdWTD-.js";import"./color-C8tM1JjY.js";import"./elevation-DpnZQtOp.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./FSButton-CcbGG3Av.js";import"./FSRouterLink-BV1bG_Nk.js";import"./FSText-BSwaf2eJ.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./FSSpan-CIFcnJ1k.js";import"./FSIcon-BDu9pm0c.js";import"./VIcon-QyYTs4DH.js";import"./size-SHR7cyV3.js";import"./FSCard-DXDTY8wP.js";import"./FSRow-BpQ6HypM.js";import"./VProgressCircular-BO2luBtg.js";import"./intersectionObserver-jrYND8Ec.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BDtNOgzf.js";import"./index-C7u_LPZA.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSSearchField-DptnknMd.js";import"./FSTextField-CeUTI5zm.js";import"./FSBaseField-BSCN0f2M.js";import"./useRules-B2xozqXz.js";import"./VInput-ykbSfnxz.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DThSxL_X.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dm-oDpf6.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-BqnaR7ID.js";import"./FSIconCard-BvL4UbG_.js";import"./FSImage-DUcDvd7o.js";import"./FSImageUI-BCo7in9z.js";import"./VImg-DDoV2nby.js";import"./useImages-k-4Ft0Xr.js";import"./composableFactory-B0JEktX8.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tcXUSrcK.js";import"./FSTile-DAOtwa9K.js";import"./FSCheckbox-DYwLJhHe.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./index-BXs9pQTN.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-_2KXNnk9.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=k();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:$}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[h(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);w();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,st={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...I([n],s),...E(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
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
