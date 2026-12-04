import{ad as f,R as v,Q as y,ae as I,af as a,m as T,ak as V,al as s,am as n}from"./iframe-Bns9NQvz.js";import{F}from"./FSGroupTileUI-CnrsveZ1.js";import{F as G}from"./FSLoadTile-DBFWL9tS.js";import{a as S}from"./useGroups-TSYq8KtK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-C0gXCFsD.js";import"./FSColor-Bg6z1PN6.js";import"./FSCard-56BXbROH.js";import"./FSRow-BXtkxrak.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSRouterLink--Gzry7sP.js";import"./useColors-DMslDC7c.js";import"./VProgressCircular-qEQFvE5y.js";import"./color-CsOgBmzK.js";import"./intersectionObserver-BY0nEVbd.js";import"./size-BQfbS-ay.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-9WwFcRqc.js";import"./FSIconCard-CnrwsoiQ.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./FSImage-Cvg8h9oc.js";import"./FSImageUI-DZJaqPZU.js";import"./FSLoader-BpePMl0Q.js";import"./elevation--aePn05g.js";import"./VImg-d5paW-Z_.js";import"./rounded-DRXG9ws9.js";import"./transition-C8IOkPaZ.js";import"./index-D-xfs-_K.js";import"./useImages-O8Ss24Q6.js";import"./composableFactory-rf5m9pV5.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CGnxABCm.js";import"./FSTile-C96jrJek.js";import"./FSCheckbox-DD0P6lia.js";import"./FSCol-BisTvxip.js";import"./useRules-DOLDUG5s.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./density-Ck3Cgj2J.js";import"./index-CkJBgXCJ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./index-7Dv9tkVR.js";import"./pathCrumb-Db-cq5HI.js";import"./base-CpwnInk9.js";const b=f({name:"FSGroupTile",components:{FSGroupTileUI:F,FSLoadTile:G},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},setup(e){const{get:r,getting:p,entity:i}=S();return v(()=>{r(e.groupId)}),y(()=>e.groupId,()=>{r(e.groupId)}),{getting:p,entity:i}}});function k(e,r,p,i,w,$){const c=s("FSLoadTile"),g=s("FSGroupTileUI");return e.getting?(n(),a(c,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(n(),a(g,T({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":r[1]||(r[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):V("",!0)}const u=I(b,[["render",k]]),Se={title:"Core/Components/Tiles/Group",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2"],selected:[!1,!1]}},render:(e,{argTypes:r})=>({components:{FSGroupTile:u},props:Object.keys(r),setup(){return{...e}},template:`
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
