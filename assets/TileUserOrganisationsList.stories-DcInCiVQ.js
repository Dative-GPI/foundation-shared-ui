import{aa as T,Q as U,af as F,ag as L,ai as S,m as v,am as y,b as w,a7 as C}from"./iframe-D66aMssq.js";import{f as E}from"./selection-DgS1_XS5.js";import{a as h,b as I}from"./properties-Qw-O9fbT.js";import{F as n}from"./FSTileList-qgByFCVY.js";import{F as f}from"./FSUserOrganisationTileUI-DDWusVbN.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as k}from"./useUserOrganisations-DoTLHpUt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-ZQsvlvlu.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./FSLoader-Di3FCchD.js";import"./useColors-CBh8UXXb.js";import"./color-BGBH_ofn.js";import"./elevation-CVupcpGk.js";import"./FSFadeOut-B6zgWQx0.js";import"./FSSlideGroup-D8iXgnty.js";import"./FSButtonNextIcon-T5oJhxWT.js";import"./FSButton-BqXFFlkY.js";import"./FSRouterLink-CHcsiFxb.js";import"./FSText-DuJMK2v2.js";import"./useSlots-DYTPHP8z.js";import"./FSSpan-5ne5ewzW.js";import"./FSIcon-BOKikhNu.js";import"./VIcon-cu7EpKkS.js";import"./size-CHb9InAl.js";import"./FSCard-BSSNnuQR.js";import"./FSRow-lMkV5MGu.js";import"./VProgressCircular-BtIpFCUL.js";import"./intersectionObserver-DmWHhma8.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-ndNF53wm.js";import"./index-BWRjBuYh.js";import"./group-D2vfIZci.js";import"./VSlideGroupItem-BRPaS6gS.js";import"./FSSearchField-CjXnGfmm.js";import"./FSTextField-DKepci-n.js";import"./FSBaseField-Db74vm8i.js";import"./useRules-DNolPdez.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./transition-lGG7H3s-.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./density-Dpw5K7Y6.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./anchor-3Q5UAXgw.js";import"./rounded-C1bO1qni.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3D3jRU_.js";import"./FSSimpleTileUI-gAZC8gII.js";import"./FSIconCard-Bg1eO_kw.js";import"./FSImage-C5PhVSXO.js";import"./FSImageUI-CNTvPstp.js";import"./VImg-DuMd95wV.js";import"./useImages-y8HMu_Lh.js";import"./composableFactory-nP2UYz4D.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnI7kKOi.js";import"./FSTile-BzOntmsi.js";import"./FSCheckbox-BsdjMYht.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./index-gRDotd2t.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-C4XLBcWF.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=k();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:$}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[w(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);C();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,at={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...I([n],s),...h(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
      <FSTileUserOrganisationsList
      v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],userOrganisationFilters:{}}},i={args:{selectable:!0,modelValue:[],userOrganisationFilters:{},"onUpdate:modelValue":q()},play:async({canvasElement:e,userEvent:r,args:o})=>{await r.click(await E(e)),await D(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},it=["Default","SelectionEmitsOnce"];var l,p,d;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(g=(c=i.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};export{a as Default,i as SelectionEmitsOnce,it as __namedExportsOrder,at as default};
