import{ad as v,c as S,ae as h,af as s,ah as d,m as y,al as b,am as u,an as T,ao as C,ak as x}from"./iframe-BA_5j3Yx.js";import{F as k}from"./FSTreeViewField-Bz0WyK1N.js";import{F as f}from"./FSIcon-VHWSg40z.js";import{u as _}from"./useTreeView-gQNZ32yU.js";import{u as $}from"./useFolders-DnVYmvKJ.js";import{F as q}from"./FSCol-DsQBcOF1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSRouterLink-BYy7ekAH.js";import"./useColors-DoMEMiiA.js";import"./VProgressCircular-C_aG1KR6.js";import"./color-D0naL10Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./size-CIMC8sfB.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./anchor-BH1qGRT6.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./transition-D8CuXEPr.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSTextField-CfNRjohq.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSButton-KNHNJCt6.js";import"./FSText-D7oq31NB.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./index-BKzF_qPE.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./VIcon-cOSes0AN.js";import"./density-CwoznOpw.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./rounded-FgSGa9rN.js";import"./index-B8NMjeEA.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./index-CMzvHKHp.js";import"./FSTreeView-DCkYVkRi.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VBtn-D-LhJ3dz.js";import"./group-DfpjW3zB.js";import"./position-DEQ_0uLx.js";import"./filter-DiBv2Dzq.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSRadio-gHQ-ylu4.js";import"./FSMenu-7c0ofHCz.js";import"./VMenu-uGQ08lLr.js";import"./composableFactory-dL1w0j3x.js";import"./pathCrumb-Db-cq5HI.js";import"./base-D9UyQI5D.js";const O=v({name:"FSTreeViewFolder",components:{FSTreeViewField:k,FSIcon:f},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:p,fetching:a,entities:l}=$(),i=S(()=>e.exclude?l.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):l.value),m=()=>p({...e.folderFilters}),{onUpdate:o}=_(i,[()=>e.folderFilters],r,m);return{fetchingFolders:a,folders:i,onUpdate:o}}});function U(e,r,p,a,l,i){const m=b("FSTreeViewField");return u(),s(m,y({multiple:e.$props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":d(({item:o})=>[o.icon?(u(),s(f,{key:0},{default:d(()=>[T(C(o.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=h(O,[["render",U]]),Re={title:"Core/Components/TreeViews/TreeViewFolder",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value1:null,value2:null,value3:null}},render:(e,{argTypes:r})=>({components:{FSTreeViewFolder:w,FSCol:q},props:Object.keys(r),setup(){return{...e}},template:`
    <FSCol>
      <FSTreeViewFolder
        label="Folder"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with sawn branch"
        exclude="1"
        v-model="args.value3"
      />
    </FSCol>`})},We=["Variations"];var c,F,g;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTreeViewFolder, FSCol },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTreeViewFolder
        label="Folder"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with sawn branch"
        exclude="1"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(g=(F=t.parameters)==null?void 0:F.docs)==null?void 0:g.source}}};export{t as Variations,We as __namedExportsOrder,Re as default};
