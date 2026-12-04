import{ad as f,R as v,Q as y,ae as I,af as a,m as T,ak as V,al as s,am as n}from"./iframe-DXtIDDGi.js";import{F}from"./FSGroupTileUI-wJlowBuH.js";import{F as G}from"./FSLoadTile-COoIIOGV.js";import{a as S}from"./useGroups-BI50a8DT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-DfljBLOj.js";import"./FSColor-CsumtYcT.js";import"./FSCard-C4Y7iaLs.js";import"./FSRow-BXvpFw5b.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./FSRouterLink-CJmS8FXl.js";import"./useColors-DbidNPa-.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./FSSpan-Bp9Bjgpc.js";import"./useSlots-DAYNJ7Da.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CKNwu7x6.js";import"./FSIconCard-DLsngm4R.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./FSImage-CAkssBKK.js";import"./FSImageUI-C_gZhTtO.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./VImg-D62Dk3q8.js";import"./rounded-CS5t-qw8.js";import"./transition-9tt8Ko_E.js";import"./index-Cb9y5HRs.js";import"./useImages-NPpbNHzx.js";import"./composableFactory-BFCuaLUG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./FSTile-jSQqY7e2.js";import"./FSCheckbox-B9B1ZIkD.js";import"./FSCol-Xbj7V-5e.js";import"./useRules-A47m6nC8.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./density-DjRrwrpK.js";import"./index-Dphu82nd.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./index-KqrmgjWc.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DN2r4D2v.js";const b=f({name:"FSGroupTile",components:{FSGroupTileUI:F,FSLoadTile:G},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},setup(e){const{get:r,getting:p,entity:i}=S();return v(()=>{r(e.groupId)}),y(()=>e.groupId,()=>{r(e.groupId)}),{getting:p,entity:i}}});function k(e,r,p,i,w,$){const c=s("FSLoadTile"),g=s("FSGroupTileUI");return e.getting?(n(),a(c,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(n(),a(g,T({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":r[1]||(r[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):V("",!0)}const u=I(b,[["render",k]]),Se={title:"Core/Components/Tiles/Group",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2"],selected:[!1,!1]}},render:(e,{argTypes:r})=>({components:{FSGroupTile:u},props:Object.keys(r),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSGroupTile
        v-for="(groupId, index) in args.values"
        :key="index"
        :groupId="groupId"
        v-model="args.selected[index]"
      />
    </div>`})},be=["Variations"];var l,m,d;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSGroupTile },
    props: Object.keys(argTypes),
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
}`,...(d=(m=o.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{o as Variations,be as __namedExportsOrder,Se as default};
