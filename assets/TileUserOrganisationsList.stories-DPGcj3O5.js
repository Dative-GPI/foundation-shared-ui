import{ag as T,R as U,ah as F,ai as L,ak as S,m as v,ao as y,b as h,s as w}from"./iframe-BH4-ANPI.js";import{f as C}from"./selection-B602nbkE.js";import{a as E,b as k}from"./properties-Bh9z9y1n.js";import{F as n}from"./FSTileList-CGo7G8nj.js";import{F as f}from"./FSUserOrganisationTileUI-FoEHrzzf.js";import{L as I}from"./lists-Dmp0D7yf.js";import{u as $}from"./useUserOrganisations-DiF8QKuD.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-DN5hATBE.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./FSLoader-DQw6XwiG.js";import"./useColors-b9iW5NUu.js";import"./color-CVWm3h_d.js";import"./elevation-D74fCQWm.js";import"./FSFadeOut-D8HC-V5G.js";import"./FSSlideGroup-DVZUJeyr.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./FSButton-DJyeefwW.js";import"./FSRouterLink-E2Jh4vVX.js";import"./FSText-D6D59gb_.js";import"./useSlots-DXLDqfrS.js";import"./FSSpan-BL9yI-eD.js";import"./FSIcon-BychSWsL.js";import"./VIcon-0QF0XkUq.js";import"./size-BHwM4Oob.js";import"./FSCard-BXDuTvED.js";import"./FSRow-CYsqV3ei.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-zbbZ3Arp.js";import"./index-B-Qutnfi.js";import"./group-BP4wtDAl.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./FSSearchField-gHvTFjKN.js";import"./FSTextField-B_RoYreF.js";import"./FSBaseField-PjyyTPcu.js";import"./useRules-BvF8CjO6.js";import"./VInput-CPA_bpAY.js";import"./transition-DVqul4Lb.js";import"./density-ByJsg2Df.js";import"./VTextField-BKmxq8Su.js";import"./VField-CLgoD6OQ.js";import"./VLabel-B2MRPALN.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./anchor-kKhaUkDv.js";import"./rounded-Bn7wwJ26.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DbarXfNY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-TzuLTxkm.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-CSxUdLyI.js";import"./FSIconCard-C_0Ze-Bb.js";import"./FSImage-Bilcf2am.js";import"./FSImageUI-B_TMEzHp.js";import"./VImg-CLc_QuuD.js";import"./useImages-D2UVarp7.js";import"./composableFactory-C-_zaoeK.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzl0hGiK.js";import"./FSTile-B9WV7c2o.js";import"./FSCheckbox--LTy2tYt.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./index-DWfEsNbz.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Una2ec1U.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=$();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:I}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[h(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);w();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,it={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...k([n],s),...E(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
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
