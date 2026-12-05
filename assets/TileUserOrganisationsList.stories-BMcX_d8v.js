import{ag as T,Q as U,ah as F,ai as L,ak as S,m as v,ao as y,b as h,a9 as w}from"./iframe-ChWg1bO0.js";import{f as C}from"./selection-Bn2SdQqK.js";import{a as E,b as k}from"./properties-Bh9z9y1n.js";import{F as n}from"./FSTileList-BEwg-iei.js";import{F as f}from"./FSUserOrganisationTileUI-DB_N23ae.js";import{L as I}from"./lists-Dmp0D7yf.js";import{u as $}from"./useUserOrganisations-CaAcmyCq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-COe1NFk4.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./FSLoader-g1qUD_xw.js";import"./useColors-is7B3m9j.js";import"./color-D4e_dZpm.js";import"./elevation-DiSDk9It.js";import"./FSFadeOut-DQpD8SKh.js";import"./FSSlideGroup-DuOnX67f.js";import"./FSButtonNextIcon-BDvP7Ief.js";import"./FSButton-BMjJkItZ.js";import"./FSRouterLink-CF3ryPgf.js";import"./FSText-jFLrOBk9.js";import"./useSlots-DBH3ABeW.js";import"./FSSpan-77fyAZvC.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./size-CngttphG.js";import"./FSCard-B5u5-E6q.js";import"./FSRow-BXp5ti0G.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DsiII2Cc.js";import"./index-rGAyaoUO.js";import"./group-DT13Ga8j.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./FSSearchField-DC-5lJLz.js";import"./FSTextField-BGq8d6Ay.js";import"./FSBaseField-DFU7FU2i.js";import"./useRules-BMprzCjs.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./transition-DD5wxsg9.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./density-OKRASUA3.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./anchor-CQZdfAWC.js";import"./rounded-BtWJHexY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C3GIxot4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DPanDaW9.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-BVWsgJb3.js";import"./FSIconCard-D9YxgpgX.js";import"./FSImage-C5_6zqyA.js";import"./FSImageUI-B73LTKgq.js";import"./VImg-C0XMNFpw.js";import"./useImages-espLT7Nm.js";import"./composableFactory-_-_URc74.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQBWLJw3.js";import"./FSTile-RKM1Dnuc.js";import"./FSCheckbox-CIwd1V_q.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./index-DhraZP1z.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DUUtR_BO.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=$();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:I}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[h(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);w();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,it={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...k([n],s),...E(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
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
