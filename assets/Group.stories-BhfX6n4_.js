import{ad as f,R as v,Q as y,ae as I,af as a,m as T,ak as V,al as s,am as n}from"./iframe-BA_5j3Yx.js";import{F}from"./FSGroupTileUI-C1n3aU2j.js";import{F as G}from"./FSLoadTile-zZNkUSPy.js";import{a as S}from"./useGroups-BXDwiJd8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-BC3j5yPw.js";import"./FSColor-DO32_W6-.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSRouterLink-BYy7ekAH.js";import"./useColors-DoMEMiiA.js";import"./VProgressCircular-C_aG1KR6.js";import"./color-D0naL10Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./size-CIMC8sfB.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DPxe8CKq.js";import"./FSIconCard-DsBLk_nT.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./FSImage-DxHm_23s.js";import"./FSImageUI-DgYYMmJh.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./VImg-NchEJ6yF.js";import"./rounded-FgSGa9rN.js";import"./transition-D8CuXEPr.js";import"./index-B8NMjeEA.js";import"./useImages-aekmuIAw.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVH0TQsE.js";import"./FSTile-BhscJEnC.js";import"./FSCheckbox-f3s3G2KI.js";import"./FSCol-DsQBcOF1.js";import"./useRules-ilGMijOd.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./density-CwoznOpw.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./index-BKzF_qPE.js";import"./pathCrumb-Db-cq5HI.js";import"./base-D9UyQI5D.js";const b=f({name:"FSGroupTile",components:{FSGroupTileUI:F,FSLoadTile:G},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},setup(e){const{get:r,getting:p,entity:i}=S();return v(()=>{r(e.groupId)}),y(()=>e.groupId,()=>{r(e.groupId)}),{getting:p,entity:i}}});function k(e,r,p,i,w,$){const c=s("FSLoadTile"),g=s("FSGroupTileUI");return e.getting?(n(),a(c,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=t=>e.$emit("update:modelValue",t))},null,8,["selectable","modelValue"])):e.entity?(n(),a(g,T({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":r[1]||(r[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):V("",!0)}const u=I(b,[["render",k]]),Se={title:"Core/Components/Tiles/Group",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2"],selected:[!1,!1]}},render:(e,{argTypes:r})=>({components:{FSGroupTile:u},props:Object.keys(r),setup(){return{...e}},template:`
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
