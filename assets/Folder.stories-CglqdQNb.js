import{ad as g,R as v,Q as y,ae as F,af as l,m as I,ak as b,al as i,am as n}from"./iframe-Bns9NQvz.js";import{F as S}from"./FSFolderTileUI-BmBL4Dwc.js";import{F as T}from"./FSLoadTile-DBFWL9tS.js";import{a as V}from"./useFolders-DcgFtzmP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-C0gXCFsD.js";import"./FSColor-Bg6z1PN6.js";import"./FSCard-56BXbROH.js";import"./FSRow-BXtkxrak.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSRouterLink--Gzry7sP.js";import"./useColors-DMslDC7c.js";import"./VProgressCircular-qEQFvE5y.js";import"./color-CsOgBmzK.js";import"./intersectionObserver-BY0nEVbd.js";import"./size-BQfbS-ay.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-9WwFcRqc.js";import"./FSIconCard-CnrwsoiQ.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./FSImage-Cvg8h9oc.js";import"./FSImageUI-DZJaqPZU.js";import"./FSLoader-BpePMl0Q.js";import"./elevation--aePn05g.js";import"./VImg-d5paW-Z_.js";import"./rounded-DRXG9ws9.js";import"./transition-C8IOkPaZ.js";import"./index-D-xfs-_K.js";import"./useImages-O8Ss24Q6.js";import"./composableFactory-rf5m9pV5.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CGnxABCm.js";import"./FSTile-C96jrJek.js";import"./FSCheckbox-DD0P6lia.js";import"./FSCol-BisTvxip.js";import"./useRules-DOLDUG5s.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./density-Ck3Cgj2J.js";import"./index-CkJBgXCJ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./index-7Dv9tkVR.js";import"./pathCrumb-Db-cq5HI.js";import"./base-CpwnInk9.js";const k=g({name:"FSFolderTile",components:{FSFolderTileUI:S,FSLoadTile:T},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},setup(e){const{get:o,getting:a,entity:s}=V();return v(()=>{o(e.folderId)}),y(()=>e.folderId,()=>{o(e.folderId)}),{getting:a,entity:s}}});function w(e,o,a,s,$,h){const c=i("FSLoadTile"),f=i("FSFolderTileUI");return e.getting?(n(),l(c,{key:0,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(n(),l(f,I({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.$props.selectable,modelValue:e.$props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):b("",!0)}const u=F(k,[["render",w]]),Ve={title:"Core/Components/Tiles/Folder",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{values:["1","2","3","6","7"],selected:[!1,!1,!1,!1,!1]}},render:(e,{argTypes:o})=>({components:{FSFolderTile:u},props:Object.keys(o),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},ke=["Variations"];var d,p,m;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSFolderTile },
    props: Object.keys(argTypes),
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
}`,...(m=(p=r.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{r as Variations,ke as __namedExportsOrder,Ve as default};
