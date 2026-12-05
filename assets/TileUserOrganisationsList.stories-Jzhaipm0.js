import{aa as T,Q as U,af as F,ag as L,ai as S,m as v,am as y,b as w,a7 as C}from"./iframe-KZFTAGMf.js";import{f as E}from"./selection-C6_7Ntzm.js";import{a as h,b as I}from"./properties-Qw-O9fbT.js";import{F as n}from"./FSTileList-yQTWeysA.js";import{F as f}from"./FSUserOrganisationTileUI-CJXR0S-B.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as k}from"./useUserOrganisations-BAAD5jJe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-CzZjqlUv.js";import"./css-CVvFac3y.js";import"./useBreakpoints-7nK3XIqQ.js";import"./FSLoader-DhPVywrd.js";import"./useColors-C8eBSsqS.js";import"./color-DmKNYxq8.js";import"./elevation-CnLPtxZh.js";import"./FSFadeOut-BD6t33PG.js";import"./FSSlideGroup-DAIxHd9P.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./FSButton-CMhSTukt.js";import"./FSRouterLink--h6V-zAw.js";import"./FSText-Ca9jLGbY.js";import"./useSlots-qGqrcwWi.js";import"./FSSpan-CIM7kD4T.js";import"./FSIcon-BLA9u7Nx.js";import"./VIcon-Bwb25Jjs.js";import"./size-B6BMzTEx.js";import"./FSCard-LqSVA9TF.js";import"./FSRow-DVcnl2k7.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CrRcS0dW.js";import"./index-CVbvLUfJ.js";import"./group-BkbS6jLU.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./FSSearchField-CMrgTVwj.js";import"./FSTextField-CU3c0uHo.js";import"./FSBaseField-De38zAqj.js";import"./useRules-Bp52OV5s.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./transition-C2AracA3.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./density-DV2rsm8C.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./anchor-D_5xqt-F.js";import"./rounded-Cr2z7dM5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D7lp_nxB.js";import"./FSSimpleTileUI-DfJpMi_V.js";import"./FSIconCard-CsDGnd-f.js";import"./FSImage-DXHdQlD8.js";import"./FSImageUI-33TAhBdL.js";import"./VImg-4Iou7Fyq.js";import"./useImages-cSsvCamv.js";import"./composableFactory-DbKIpVTR.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7fHdGhs.js";import"./FSTile-ivNwHxlb.js";import"./FSCheckbox-DDyIluf4.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./index-BPAdyE_c.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-BVx0RwHx.js";const B=T({name:"FSTileUserOrganisationsList",components:{FSTileList:n,FSUserOrganisationTileUI:f},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:r,getMany:o,fetching:m}=k();return U(()=>e.userOrganisationFilters,()=>{o(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:r,fetching:m,ListDirections:$}}});function _(e,r,o,m,O,A){return y(),L(n,v({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":S(({item:t,toggleSelect:V,direction:b})=>[w(f,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":H=>V(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=F(B,[["render",_]]);C();const{expect:D,fn:q}=__STORYBOOK_MODULE_TEST__,at={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...I([n],s),...h(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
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
