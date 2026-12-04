import{aa as v,c as S,ag as b,ah as u,aj as s,m as h,an as y,ao as d,ap as G,aq as T,am as C}from"./iframe-DlyuLlRf.js";import{F as x}from"./FSTreeViewField-4rFOnqOs.js";import{F}from"./FSIcon-CkifHRCh.js";import{u as k}from"./useTreeView-CbsGq_6n.js";import{u as q}from"./useGroups-Uw_UT9Rh.js";import{F as _}from"./FSCol-CyS6Xbs4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-H3p2wm6W.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSRouterLink-EjJeIo1b.js";import"./useColors-DM2uc4hv.js";import"./VProgressCircular-CiEv4GLy.js";import"./color-Cc7hPuSA.js";import"./intersectionObserver-CUWXNr_f.js";import"./size-BRtepytB.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSTextField-D0PPDsxX.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSButton-BWw-DcjC.js";import"./FSText-BA6K_Ux5.js";import"./attrs-MHE5gvkP.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-USpEXbTj.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./VIcon-8GWb4HvZ.js";import"./density-CYCKSToe.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./rounded-D8D6MXVY.js";import"./index-9C63Hyvt.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";import"./FSTreeView-CicqYQGj.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VBtn-CyG6XtxQ.js";import"./group-qwIezQ_B.js";import"./position-BvIKENM5.js";import"./filter-B0AExuV_.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSRadio-M98W3yTN.js";import"./FSMenu-CBRFKOXN.js";import"./VMenu-BUYag6TQ.js";import"./composableFactory-BQZCttSA.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C3ObeiEv.js";const $=v({name:"FSTreeViewGroup",components:{FSTreeViewField:x,FSIcon:F},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:l}){const{getMany:m,fetching:a,entities:t}=q(),i=S(()=>e.exclude?t.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):t.value),p=()=>m({...e.groupFilters}),{onUpdate:r}=k(i,[()=>e.groupFilters],l,p);return{props:e,fetchingGroups:a,groups:i,onUpdate:r}}});function j(e,l,m,a,t,i){const p=y("FSTreeViewField");return d(),u(p,h({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":s(({item:r})=>[r.icon?(d(),u(F,{key:0},{default:s(()=>[G(T(r.icon),1)]),_:2},1024)):C("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=b($,[["render",j]]),We={title:"Core/Components/TreeViews/TreeViewGroup",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewGroup:w,FSCol:_},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSTreeViewGroup
        label="Group"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with sawn branch"
        exclude="12"
        v-model="args.value3"
      />
    </FSCol>`})},Xe=["Variations"];var c,g,f;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args) => ({
    components: { FSTreeViewGroup, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTreeViewGroup
        label="Group"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with sawn branch"
        exclude="12"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(f=(g=o.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};export{o as Variations,Xe as __namedExportsOrder,We as default};
