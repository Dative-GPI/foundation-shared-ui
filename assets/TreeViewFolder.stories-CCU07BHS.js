import{af as v,c as S,ag as h,ah as s,aj as d,m as y,an as b,ao as u,ap as T,aq as C,am as x}from"./iframe-Mi2eNX2m.js";import{F as _}from"./FSTreeViewField-D1bU0xw-.js";import{F as g}from"./FSIcon-y6WkFsx5.js";import{u as k}from"./useTreeView-CrmqRlHf.js";import{u as $}from"./useFolders-BzwIETfY.js";import{F as q}from"./FSCol-BOD_w1bJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-15kfPiBA.js";import"./FSCard-Bi3yHnRH.js";import"./FSRow-DwHOXwQy.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSRouterLink-rgKTqnzA.js";import"./useColors-ID7wYEyi.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./anchor-q-uUiDsq.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./transition-Bz-WQG0V.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSTextField-D4hvv6fX.js";import"./FSBaseField-hVnOEn1q.js";import"./FSSpan-BB0fkNzc.js";import"./useSlots-SJVUhN_d.js";import"./FSButton-AWxWEMZe.js";import"./FSText-nAnQandJ.js";import"./useRules-C18I3UL8.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./index-DzpMdIL-.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./VIcon-CALWg0qU.js";import"./density-DwCNQOys.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./rounded-SLYbuqW-.js";import"./index-KutvwFBR.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./FSTreeView-DKaqahLu.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VBtn-Y9b4XKRs.js";import"./group-1Segt5IE.js";import"./position-DXF1JlLo.js";import"./filter-wUlvuFHk.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSRadio-HWrygArH.js";import"./FSMenu-LqiPt2Im.js";import"./VMenu-BxHhIivw.js";import"./composableFactory-BBkt5JTg.js";import"./pathCrumb-Db-cq5HI.js";import"./base-BYKcgPof.js";const j=v({name:"FSTreeViewFolder",components:{FSTreeViewField:_,FSIcon:g},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:m}){const{getMany:p,fetching:a,entities:t}=$(),l=S(()=>e.exclude?t.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):t.value),i=()=>p({...e.folderFilters}),{onUpdate:r}=k(l,[()=>e.folderFilters],m,i);return{fetchingFolders:a,folders:l,onUpdate:r}}});function O(e,m,p,a,t,l){const i=b("FSTreeViewField");return u(),s(i,y({multiple:e.$props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":d(({item:r})=>[r.icon?(u(),s(g,{key:0},{default:d(()=>[T(C(r.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=h(j,[["render",O]]),Re={title:"Core/Components/TreeViews/TreeViewFolder",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewFolder:w,FSCol:q},props:Object.keys(e),setup(){return{...e}},template:`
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
