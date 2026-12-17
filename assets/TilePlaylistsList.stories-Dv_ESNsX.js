import{ag as U,K as $,al as B,am as O,an as k,aA as D,ao as g,m as y,as as q,ax as A,ay as _,az as z,b as H,s as K}from"./iframe-CHdT1Dsh.js";import{f as M}from"./selection-Cbvd76fD.js";import{a as R,b as j}from"./properties-BMq2UD_t.js";import{F as d}from"./FSPlaylistTileUI-dwcoLQX0.js";import{F as u}from"./FSTileList-B6BbxIh8.js";import{u as I}from"./usePlaylists-DXV_Ne4F.js";import{C as N}from"./useColors-DcO9tLdB.js";import{L as Y}from"./lists-Dmp0D7yf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCheck-BMNgPmdt.js";import"./FSIcon-CVpC2YIh.js";import"./useBreakpoints-DPNULOQ8.js";import"./css-D4F6Be9X.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./FSTile-DvZdVBom.js";import"./FSCard-DR1Ecsgv.js";import"./FSRow-C4Mzg3R8.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./FSCheckbox--TL5otHD.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSCol-TykoByYv.js";import"./useRules-BvobiXJL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./density-nJawhpsL.js";import"./index-YDQUipiA.js";import"./VLabel-Cv-ZJtce.js";import"./VInput-mSPIOScr.js";import"./index-CBbud8R4.js";import"./transition-DigiY9AW.js";import"./time-N-t_K49c.js";import"./times-CqUFey1a.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./FSFadeOut-CmTR45D5.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSText-jkujOz3O.js";import"./VSlideGroup-DnKj0cO9.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSSearchField-BqmCCG5j.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Ddjv852W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-CKW8K2GC.js";import"./FSIconCard-Bczqj_ge.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./VImg-yNZvnhdu.js";import"./useImages-Bope4cdv.js";import"./composableFactory-CYU2rHlA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-MBHtFBH9.js";const G=U({name:"FSTilePlaylistsList",title:"FSTilePlaylistsList",components:{FSPlaylistTileUI:d,FSTileList:u},props:{playlistFilters:{type:Object,required:!0},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1},singleSelect:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:s,getMany:l,fetching:c}=I();return $(()=>e.playlistFilters,()=>{l(e.playlistFilters)},{immediate:!0}),{props:e,ListDirections:Y,playlists:s,ColorEnum:N,fetching:c}}});function J(e,s,l,c,w,X){return q(),O(u,y({items:e.playlists,loading:e.fetching,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:e.props.modelValue,"onUpdate:modelValue":s[0]||(s[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),k({"item.tile":g(({item:t,toggleSelect:a,direction:p})=>[H(d,y({dashboardsCount:t.dashboards.length,selectable:e.props.selectable,singleSelect:e.props.singleSelect,modelValue:(e.props.modelValue??[]).includes(t.id),width:p===e.ListDirections.Column?"fill":void 0,"onUpdate:modelValue":Z=>a(t)},t),null,16,["dashboardsCount","selectable","singleSelect","modelValue","width","onUpdate:modelValue"])]),_:2},[D(e.$slots,(t,a)=>({name:a,fn:g(p=>[A(e.$slots,a,_(z(p)))])}))]),1040,["items","loading","selectable","singleSelect","modelValue"])}const r=B(G,[["render",J]]);K();const{expect:Q,fn:W}=__STORYBOOK_MODULE_TEST__,Ft={title:"Core/Components/Lists/Base Lists/TilePlaylistsList",component:r,tags:["autodocs"],argTypes:{...j([u,d],r),...R(r)}},o={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{}}},i={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0}},n={render:e=>({components:{FSTilePlaylistsList:r},setup(){return{args:e}},template:`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],playlistFilters:{},selectable:!0,singleSelect:!0}},m={args:{selectable:!0,modelValue:[],playlistFilters:{},"onUpdate:modelValue":W()},play:async({canvasElement:e,userEvent:s,args:l})=>{await s.click(await M(e)),await Q(l["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},Tt=["Default","Selectable","SingleSelect","SelectionEmitsOnce"];var S,f,V;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTilePlaylistsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    playlistFilters: {},
  },
}`,...(V=(f=o.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};var b,F,T;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTilePlaylistsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    playlistFilters: {},
    selectable: true,
  },
}`,...(T=(F=i.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var v,L,P;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTilePlaylistsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTilePlaylistsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    playlistFilters: {},
    selectable: true,
    singleSelect: true,
  },
}`,...(P=(L=n.parameters)==null?void 0:L.docs)==null?void 0:P.source}}};var C,h,E;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    selectable: true,
    modelValue: [],
    playlistFilters: {},
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
  }
}`,...(E=(h=m.parameters)==null?void 0:h.docs)==null?void 0:E.source}}};export{o as Default,i as Selectable,m as SelectionEmitsOnce,n as SingleSelect,Tt as __namedExportsOrder,Ft as default};
