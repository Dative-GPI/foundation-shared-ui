import{aa as T,Q as U,af as F,ag as L,ai as S,m as v,am as y,b as w,a7 as C}from"./iframe-CqaQTXhi.js";import{f as E}from"./selection-BCjvknBL.js";import{a as h,b as I}from"./properties-Qw-O9fbT.js";import{F as n}from"./FSTileList-B_UAPjYl.js";import{F as f}from"./FSUserOrganisationTileUI-Cfq79IVS.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as k}from"./useUserOrganisations-CkhJACMw.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-Cwu5D1SH.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./FSLoader-Cn4ADndb.js";import"./useColors-CW83VpO0.js";import"./color-uQlCN3pX.js";import"./elevation-DTU_jagA.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./FSButton-DCNW1ZiI.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSText-D37cMHUP.js";import"./useSlots-j8gPBmhn.js";import"./FSSpan-Cigt6HQ5.js";import"./FSIcon-BsqnJI98.js";import"./VIcon-DOwf5xO9.js";import"./size-DyCck3zO.js";import"./FSCard-DJEuwrFk.js";import"./FSRow-KyG-G4t4.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BwcSqDQX.js";import"./index-GbsXjlHU.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSSearchField-Wm6K5J4p.js";import"./FSTextField-CyLMPtJU.js";import"./FSBaseField-DvrmTAzk.js";import"./useRules-GoBI7Ym2.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./transition-cZksfqAw.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./density-HjwagAH_.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cqbt-H4n.js";import"./FSSimpleTileUI-4MBIhhMn.js";import"./FSIconCard-I8wtYV9R.js";import"./FSImage-BKJEq3zw.js";import"./FSImageUI-BIMNX4JA.js";import"./VImg-Cp6dxyK8.js";import"./useImages-BzI7XPWC.js";import"./composableFactory-BlDK59NH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C1SkQV_7.js";import"./FSTile-Dw_6_bqO.js";import"./FSCheckbox-rhLLa7bD.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./index-CMGC8Mb5.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-BD9mHHcQ.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=k();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:$}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[w(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);C();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,at={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...I([n],s),...h(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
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
