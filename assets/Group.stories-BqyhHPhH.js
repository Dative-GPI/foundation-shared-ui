import{af as T,R as S,Q as w,ag as b,ah as s,m as k,am as F,an as p,ao as l,a7 as G}from"./iframe-C6XcUpek.js";import{f as C}from"./selection-BneK83h5.js";import{F as O}from"./FSGroupTileUI-B2v2S6VY.js";import{F as U}from"./FSLoadTile-DWTtZk_j.js";import{a as B}from"./useGroups-Z0emrRoI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-DpjIpfBr.js";import"./FSColor-BN7sOF7y.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSRouterLink-C1FAT5Cs.js";import"./useColors-B7w7mNm3.js";import"./VProgressCircular-DwdRW7VI.js";import"./color-tFOZ4N26.js";import"./intersectionObserver-3urkT1sl.js";import"./size-7DzDip6s.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CqehYOEL.js";import"./FSIconCard-CHNgtWNx.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./VImg-CSoXHrHq.js";import"./rounded-BWTlvFTj.js";import"./transition-CmB_j7Dq.js";import"./index-CuNRufVb.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./FSTile-DhdCmAe-.js";import"./FSCheckbox-BmW6Tfkg.js";import"./FSCol-D0cfG9wp.js";import"./useRules-BEprJMJf.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./density-BkucZmPB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./index-CQnHMG20.js";import"./pathCrumb-Db-cq5HI.js";import"./base-7AdV28L9.js";const E=T({name:"FSGroupTile",components:{FSGroupTileUI:O,FSLoadTile:U},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:t,entity:i}=B();return S(()=>{o(e.groupId)}),w(()=>e.groupId,()=>{o(e.groupId)}),{getting:t,entity:i}}});function $(e,o,t,i,h,D){const I=p("FSLoadTile"),V=p("FSGroupTileUI");return e.getting?(l(),s(I,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=n=>e.$emit("update:modelValue",n))},null,8,["selectable","modelValue"])):e.entity?(l(),s(V,k({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[1]||(o[1]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):F("",!0)}const y=b(E,[["render",$]]);G();const{expect:m,fn:x}=__STORYBOOK_MODULE_TEST__,$e={title:"Core/Components/Tiles/Group",component:y,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{values:["1","2"],selected:[!1,!1]}},render:e=>({components:{FSGroupTile:y},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSGroupTile
        v-for="(groupId, index) in args.values"
        :key="index"
        :groupId="groupId"
        v-model="args.selected[index]"
      />
    </div>`})},a={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":x()},play:async({canvasElement:e,userEvent:o,args:t})=>{await o.click(await C(e)),await m(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await m(t["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},xe=["Variations","SelectionEmitsOnce"];var d,u,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(v=(f=a.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};export{a as SelectionEmitsOnce,r as Variations,xe as __namedExportsOrder,$e as default};
