import{aa as I,Q as w,af as b,ag as p,m as T,al as k,am as n,a7 as S}from"./iframe-De564Lvy.js";import{f as O}from"./selection-C8La6WgI.js";import{F as v}from"./FSGroupTileUI-cZGC_5Q5.js";import{F as y}from"./FSLoadTile-CecFYIrr.js";import{a as C}from"./useGroups-C8WE9pm7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-s1MfyhiH.js";import"./FSColor-CG6peuZH.js";import"./FSCard-Czht5O4F.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./FSRouterLink-DPG4bpex.js";import"./useColors-BWhAc6hj.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./FSSpan-NdrW4Ufv.js";import"./useSlots-BcFBxyLv.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DNvhKcqg.js";import"./FSIconCard-CopZY7Mc.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./FSImage-BRxSeNm2.js";import"./FSImageUI-Dgmh9Lc-.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./VImg-CaNpXLnj.js";import"./rounded-CAyt5aWE.js";import"./transition-CF66bC4x.js";import"./index-3iFR3_JY.js";import"./useImages-et-JNlfO.js";import"./composableFactory-CgvDcGkH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSqErqwQ.js";import"./FSTile-CbY0Bf07.js";import"./FSCheckbox-CMJTx6IY.js";import"./FSCol-DWYCFRJ_.js";import"./useRules-Djw0cvfd.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./density-Bl9AYoQi.js";import"./index-CvTcGn1x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./index-VQR60qMC.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Cba2z5b0.js";const G=I({name:"FSGroupTile",components:{FSGroupTileUI:v,FSLoadTile:y},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:r,getting:t,entity:s}=C();return w(()=>e.groupId,()=>{r(e.groupId)},{immediate:!0}),{props:e,getting:t,entity:s}}});function U(e,r,t,s,E,F){return e.getting?(n(),p(y,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(n(),p(v,T({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[1]||(r[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):k("",!0)}const V=b(G,[["render",U]]);S();const{expect:l,fn:B}=__STORYBOOK_MODULE_TEST__,Be={title:"Core/Components/Tiles/Group",component:V,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2"],selected:[!1,!1]}},render:e=>({components:{FSGroupTile:V},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSGroupTile
        v-for="(groupId, index) in args.values"
        :key="index"
        :groupId="groupId"
        v-model="args.selected[index]"
      />
    </div>`})},a={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":B()},play:async({canvasElement:e,userEvent:r,args:t})=>{await r.click(await O(e)),await l(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await l(t["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ee=["Variations","SelectionEmitsOnce"];var m,d,u;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(u=(d=o.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var c,g,f;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(f=(g=a.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};export{a as SelectionEmitsOnce,o as Variations,Ee as __namedExportsOrder,Be as default};
