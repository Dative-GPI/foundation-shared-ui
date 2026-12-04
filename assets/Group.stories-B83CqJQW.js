import{aa as T,Q as S,ag as w,ah as n,m as b,am as k,an as p,ao as l,a7 as F}from"./iframe-o7GgpNdu.js";import{f as G}from"./selection-D2kbna1E.js";import{F as C}from"./FSGroupTileUI-D99Q_2QA.js";import{F as O}from"./FSLoadTile-DeEYhHy_.js";import{a as U}from"./useGroups-Cu8lHDJU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-OTyeGUl8.js";import"./FSColor-BKt3asml.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSRouterLink-BG_A7DIL.js";import"./useColors-BNi1wxOe.js";import"./VProgressCircular-CtxYPqn-.js";import"./color-DDM4Y9pa.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./FSSpan-Cp8O4g9-.js";import"./useSlots-CjW_5Cz9.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-B4Z54uoY.js";import"./FSIconCard-CNk1mSrq.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./FSImage-D9NQLewT.js";import"./FSImageUI-DxYBZcFS.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./VImg-C3IHoHl8.js";import"./rounded-Cvb6P2KU.js";import"./transition-D10ufFqv.js";import"./index-XlQsFLJ6.js";import"./useImages-B3IHY3zq.js";import"./composableFactory-CJj8kFxG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BloxA9xi.js";import"./FSTile-DHSuf-M5.js";import"./FSCheckbox-BwrE-0eJ.js";import"./FSCol-CBBt1YBe.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./density-CZHwXjVL.js";import"./index-2ij-qyu-.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./index-gJ20pEED.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DfP5nJyS.js";const B=T({name:"FSGroupTile",components:{FSGroupTileUI:C,FSLoadTile:O},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:t,entity:s}=U();return S(()=>e.groupId,()=>{o(e.groupId)},{immediate:!0}),{props:e,getting:t,entity:s}}});function E(e,o,t,s,$,h){const I=p("FSLoadTile"),V=p("FSGroupTileUI");return e.getting?(l(),n(I,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(l(),n(V,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):k("",!0)}const y=w(B,[["render",E]]);F();const{expect:m,fn:x}=__STORYBOOK_MODULE_TEST__,xe={title:"Core/Components/Tiles/Group",component:y,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{values:["1","2"],selected:[!1,!1]}},render:e=>({components:{FSGroupTile:y},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSGroupTile
        v-for="(groupId, index) in args.values"
        :key="index"
        :groupId="groupId"
        v-model="args.selected[index]"
      />
    </div>`})},a={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":x()},play:async({canvasElement:e,userEvent:o,args:t})=>{await o.click(await G(e)),await m(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await m(t["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},$e=["Variations","SelectionEmitsOnce"];var d,u,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    args: {
      values: [
          "1",
          "2"
      ],
      selected: [
        false,
        false
      ]
    }
  },
  render: (args) => ({
    components: { FSGroupTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSGroupTile
        v-for="(groupId, index) in args.values"
        :key="index"
        :groupId="groupId"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(c=(u=r.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var g,f,v;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    groupId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(v=(f=a.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};export{a as SelectionEmitsOnce,r as Variations,$e as __namedExportsOrder,xe as default};
