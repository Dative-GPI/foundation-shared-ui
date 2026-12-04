import{aa as b,Q as V,ag as S,ah as n,m as w,am as T,an as i,ao as d,a7 as k}from"./iframe-o7GgpNdu.js";import{f as h}from"./selection-D2kbna1E.js";import{F as C}from"./FSFolderTileUI-CdpWQt8H.js";import{F as O}from"./FSLoadTile-DeEYhHy_.js";import{a as U}from"./useFolders-Bm1Gcaco.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-OTyeGUl8.js";import"./FSColor-BKt3asml.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSRouterLink-BG_A7DIL.js";import"./useColors-BNi1wxOe.js";import"./VProgressCircular-CtxYPqn-.js";import"./color-DDM4Y9pa.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./FSSpan-Cp8O4g9-.js";import"./useSlots-CjW_5Cz9.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-B4Z54uoY.js";import"./FSIconCard-CNk1mSrq.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./FSImage-D9NQLewT.js";import"./FSImageUI-DxYBZcFS.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./VImg-C3IHoHl8.js";import"./rounded-Cvb6P2KU.js";import"./transition-D10ufFqv.js";import"./index-XlQsFLJ6.js";import"./useImages-B3IHY3zq.js";import"./composableFactory-CJj8kFxG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BloxA9xi.js";import"./FSTile-DHSuf-M5.js";import"./FSCheckbox-BwrE-0eJ.js";import"./FSCol-CBBt1YBe.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./density-CZHwXjVL.js";import"./index-2ij-qyu-.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./index-gJ20pEED.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DfP5nJyS.js";const B=b({name:"FSFolderTile",components:{FSFolderTileUI:C,FSLoadTile:O},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:a,entity:s}=U();return V(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:a,entity:s}}});function E(e,o,a,s,$,x){const F=i("FSLoadTile"),I=i("FSFolderTileUI");return e.getting?(d(),n(F,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=l=>e.$emit("update:modelValue",l))},null,8,["selectable","modelValue"])):e.entity?(d(),n(I,w({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=l=>e.$emit("update:modelValue",l))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):T("",!0)}const y=S(B,[["render",E]]);k();const{expect:p,fn:D}=__STORYBOOK_MODULE_TEST__,De={title:"Core/Components/Tiles/Folder",component:y,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{values:["1","2","3","6","7"],selected:[!1,!1,!1,!1,!1]}},render:e=>({components:{FSFolderTile:y},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},t={args:{folderId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":D()},play:async({canvasElement:e,userEvent:o,args:a})=>{await o.click(await h(e)),await p(a["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await p(a["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},$e=["Variations","SelectionEmitsOnce"];var m,u,c;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    args: {
      values: [
          "1",
          "2",
          "3",
          "6",
          "7"
      ],
      selected: [
        false,
        false,
        false,
        false,
        false
      ]
    }
  },
  render: (args) => ({
    components: { FSFolderTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(c=(u=r.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var f,g,v;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    folderId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(v=(g=t.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};export{t as SelectionEmitsOnce,r as Variations,$e as __namedExportsOrder,De as default};
