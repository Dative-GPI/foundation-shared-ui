import{aa as v,c as S,ag as h,ah as d,aj as s,m as y,an as b,ao as u,ap as T,aq as C,am as x}from"./iframe-DlyuLlRf.js";import{F as _}from"./FSTreeViewField-4rFOnqOs.js";import{F as f}from"./FSIcon-CkifHRCh.js";import{u as k}from"./useTreeView-CbsGq_6n.js";import{u as q}from"./useFolders-BD3bFfEj.js";import{F as $}from"./FSCol-CyS6Xbs4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-H3p2wm6W.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSRouterLink-EjJeIo1b.js";import"./useColors-DM2uc4hv.js";import"./VProgressCircular-CiEv4GLy.js";import"./color-Cc7hPuSA.js";import"./intersectionObserver-CUWXNr_f.js";import"./size-BRtepytB.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSTextField-D0PPDsxX.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSButton-BWw-DcjC.js";import"./FSText-BA6K_Ux5.js";import"./attrs-MHE5gvkP.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-USpEXbTj.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./VIcon-8GWb4HvZ.js";import"./density-CYCKSToe.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./rounded-D8D6MXVY.js";import"./index-9C63Hyvt.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";import"./FSTreeView-CicqYQGj.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VBtn-CyG6XtxQ.js";import"./group-qwIezQ_B.js";import"./position-BvIKENM5.js";import"./filter-B0AExuV_.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSRadio-M98W3yTN.js";import"./FSMenu-CBRFKOXN.js";import"./VMenu-BUYag6TQ.js";import"./composableFactory-BQZCttSA.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C3ObeiEv.js";const j=v({name:"FSTreeViewFolder",components:{FSTreeViewField:_,FSIcon:f},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:m}){const{getMany:p,fetching:a,entities:t}=q(),l=S(()=>e.exclude?t.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):t.value),i=()=>p({...e.folderFilters}),{onUpdate:r}=k(l,[()=>e.folderFilters],m,i);return{props:e,fetchingFolders:a,folders:l,onUpdate:r}}});function O(e,m,p,a,t,l){const i=b("FSTreeViewField");return u(),d(i,y({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":s(({item:r})=>[r.icon?(u(),d(f,{key:0},{default:s(()=>[T(C(r.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=h(j,[["render",O]]),We={title:"Core/Components/TreeViews/TreeViewFolder",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewFolder:w,FSCol:$},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},Xe=["Variations"];var c,F,g;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(g=(F=o.parameters)==null?void 0:F.docs)==null?void 0:g.source}}};export{o as Variations,Xe as __namedExportsOrder,We as default};
