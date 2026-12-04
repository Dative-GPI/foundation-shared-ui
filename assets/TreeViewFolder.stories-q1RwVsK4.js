import{af as v,c as S,ag as h,ah as d,aj as s,m as y,an as b,ao as u,ap as T,aq as C,am as x}from"./iframe-BA4YvDXV.js";import{F as _}from"./FSTreeViewField-C7svP1Eg.js";import{F as g}from"./FSIcon-BAj-WuY7.js";import{u as k}from"./useTreeView-b24QVIat.js";import{u as q}from"./useFolders-anpyNEIP.js";import{F as $}from"./FSCol-BkhUY45U.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-Coa6YlMq.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSRouterLink-CSHEO-RV.js";import"./useColors-Qw2_e5NM.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./VDialog-HXq2c-k3.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./anchor-CMOPXtNZ.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./transition-9__N8JpF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./FSTextField-DLxNFMCw.js";import"./FSBaseField-9KDtNB4R.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./FSButton-Dr79wryi.js";import"./FSText-vlW3Hdvx.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./index-TAvX5UWw.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./VIcon-DI4mIUoj.js";import"./density-DK8SSnBf.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./rounded-D1GhDbXm.js";import"./index-Cef_DBAF.js";import"./FSCheckbox-CUbUlTBh.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./index-BDQp_OpT.js";import"./FSTreeView-C4QwNEnl.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./VList-9fCtfHhM.js";import"./border-CO7FqMSb.js";import"./variant-DI8eInup.js";import"./VImg-BcS9Qjd9.js";import"./VDivider-B0LXxBVY.js";import"./VBtn-BdIopoZY.js";import"./group-BmeYL8ST.js";import"./position--Qi8EWXm.js";import"./filter-CD4OMRSh.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSRadio-mVKfT0-p.js";import"./FSMenu-DKiqLMJT.js";import"./VMenu-aX5G9uH9.js";import"./composableFactory-cLXb6STv.js";import"./pathCrumb-Db-cq5HI.js";import"./base-3kTyIQyU.js";const j=v({name:"FSTreeViewFolder",components:{FSTreeViewField:_,FSIcon:g},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:m}){const{getMany:p,fetching:a,entities:t}=q(),l=S(()=>e.exclude?t.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):t.value),i=()=>p({...e.folderFilters}),{onUpdate:r}=k(l,[()=>e.folderFilters],m,i);return{props:e,fetchingFolders:a,folders:l,onUpdate:r}}});function O(e,m,p,a,t,l){const i=b("FSTreeViewField");return u(),d(i,y({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":s(({item:r})=>[r.icon?(u(),d(g,{key:0},{default:s(()=>[T(C(r.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=h(j,[["render",O]]),Re={title:"Core/Components/TreeViews/TreeViewFolder",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewFolder:w,FSCol:$},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},We=["Variations"];var c,F,f;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args) => ({
    components: { FSTreeViewFolder, FSCol },
    props: Object.keys(args),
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
}`,...(f=(F=o.parameters)==null?void 0:F.docs)==null?void 0:f.source}}};export{o as Variations,We as __namedExportsOrder,Re as default};
