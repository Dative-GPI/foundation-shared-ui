import{af as b,R as V,Q as S,ag as w,ah as n,m as T,am as k,an as i,ao as d,a7 as h}from"./iframe-C6XcUpek.js";import{f as C}from"./selection-BneK83h5.js";import{F as O}from"./FSFolderTileUI-Bci5ETb_.js";import{F as U}from"./FSLoadTile-DWTtZk_j.js";import{a as $}from"./useFolders-CIr3wisM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-DpjIpfBr.js";import"./FSColor-BN7sOF7y.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSRouterLink-C1FAT5Cs.js";import"./useColors-B7w7mNm3.js";import"./VProgressCircular-DwdRW7VI.js";import"./color-tFOZ4N26.js";import"./intersectionObserver-3urkT1sl.js";import"./size-7DzDip6s.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CqehYOEL.js";import"./FSIconCard-CHNgtWNx.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./VImg-CSoXHrHq.js";import"./rounded-BWTlvFTj.js";import"./transition-CmB_j7Dq.js";import"./index-CuNRufVb.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./FSTile-DhdCmAe-.js";import"./FSCheckbox-BmW6Tfkg.js";import"./FSCol-D0cfG9wp.js";import"./useRules-BEprJMJf.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./density-BkucZmPB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./index-CQnHMG20.js";import"./pathCrumb-Db-cq5HI.js";import"./base-7AdV28L9.js";const B=b({name:"FSFolderTile",components:{FSFolderTileUI:O,FSLoadTile:U},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:a,entity:s}=$();return V(()=>{o(e.folderId)}),S(()=>e.folderId,()=>{o(e.folderId)}),{getting:a,entity:s}}});function E(e,o,a,s,x,H){const I=i("FSLoadTile"),F=i("FSFolderTileUI");return e.getting?(d(),n(I,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=l=>e.$emit("update:modelValue",l))},null,8,["selectable","modelValue"])):e.entity?(d(),n(F,T({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=l=>e.$emit("update:modelValue",l))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):k("",!0)}const y=w(B,[["render",E]]);h();const{expect:p,fn:D}=__STORYBOOK_MODULE_TEST__,Ee={title:"Core/Components/Tiles/Folder",component:y,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{values:["1","2","3","6","7"],selected:[!1,!1,!1,!1,!1]}},render:e=>({components:{FSFolderTile:y},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},t={args:{folderId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":D()},play:async({canvasElement:e,userEvent:o,args:a})=>{await o.click(await C(e)),await p(a["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await p(a["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},De=["Variations","SelectionEmitsOnce"];var m,u,c;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(v=(g=t.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};export{t as SelectionEmitsOnce,r as Variations,De as __namedExportsOrder,Ee as default};
