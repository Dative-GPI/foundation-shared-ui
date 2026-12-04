import{ad as g,R as v,Q as F,ae as I,af as l,m as y,ak as b,al as i,am as n}from"./iframe-DGrE3sco.js";import{F as S}from"./FSFolderTileUI-DpkYFXTG.js";import{F as V}from"./FSLoadTile-BqdUj1Fb.js";import{a as k}from"./useFolders-ULSQPMS3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-DhxSzB0X.js";import"./FSColor-DnqNTB1N.js";import"./FSCard-BNvHxZT9.js";import"./FSRow-Ccnaq1UN.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./FSRouterLink-BA5iOh5w.js";import"./useColors-aktergZq.js";import"./VProgressCircular-DMX7k46v.js";import"./color-DsfGJZ6Z.js";import"./intersectionObserver-R5_4huu0.js";import"./size-DTposuRR.js";import"./FSSpan-C9ZQ8dZv.js";import"./useSlots-C5a0tuM-.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-B0W7CHDR.js";import"./FSIconCard-Dr4XmsWV.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./FSImage-BgUtvRc0.js";import"./FSImageUI-rzHXHdpm.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./VImg-DHf39lJ6.js";import"./rounded-D6dLEKrX.js";import"./transition-lEJicoeG.js";import"./index-CWr6aFMC.js";import"./useImages-NJ5T1qis.js";import"./composableFactory-B8Qo0fHg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTciF7P2.js";import"./FSTile-CW1_cCT1.js";import"./FSCheckbox-CgqEEmTd.js";import"./FSCol-B4lut_Yk.js";import"./useRules-C5gkZ8R5.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./density-DyGLdfAA.js";import"./index-BzPQW7Tv.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./index-CWwdxThY.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C4ijpkyU.js";const T=g({name:"FSFolderTile",components:{FSFolderTileUI:S,FSLoadTile:V},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},setup(e){const{get:o,getting:a,entity:s}=k();return v(()=>{o(e.folderId)}),F(()=>e.folderId,()=>{o(e.folderId)}),{getting:a,entity:s}}});function w(e,o,a,s,$,h){const c=i("FSLoadTile"),f=i("FSFolderTileUI");return e.getting?(n(),l(c,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(n(),l(f,y({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):b("",!0)}const u=I(T,[["render",w]]),ke={title:"Core/Components/Tiles/Folder",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{values:["1","2","3","6","7"],selected:[!1,!1,!1,!1,!1]}},render:e=>({components:{FSFolderTile:u},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},Te=["Variations"];var d,p,m;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(m=(p=r.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{r as Variations,Te as __namedExportsOrder,ke as default};
