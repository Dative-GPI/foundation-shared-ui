import{aa as h,c as S,ag as y,ah as n,aj as d,m as b,an as s,ao as T,ap as C,am as x}from"./iframe-B-aTjdgU.js";import{F as g}from"./FSTreeViewField-A8tK1Apq.js";import{F as f}from"./FSIcon-kYxhQpBa.js";import{u as k}from"./useTreeView-CGXIQWnC.js";import{u as _}from"./useFolders-okUlqvMf.js";import{F as $}from"./FSCol-CbFaK-Y1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./useColors-CjhsT2PJ.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSTextField-CFF1H_s6.js";import"./FSBaseField-DTaVVJzy.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./FSButton-CnMC0QuD.js";import"./FSText-C9yQxUsL.js";import"./attrs-MHE5gvkP.js";import"./useRules-JJhMymbD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./index-DFnmWODV.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./VIcon-pB5lRje4.js";import"./density-CdvoM63E.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./rounded-Da_MCWre.js";import"./index-X_8bFy3h.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./index-CE-Aj58t.js";import"./FSTreeView-C4iBoMK1.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VBtn-lhwc0ATv.js";import"./group-DXpaBL_F.js";import"./position-0YWoewom.js";import"./filter-WQ6XVx5a.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSRadio-IcRjWxeR.js";import"./FSMenu-B862qL2H.js";import"./VMenu-Dvtg1ILC.js";import"./composableFactory-Cvrq7u9E.js";import"./pathCrumb-Db-cq5HI.js";import"./base-xj8-rbMS.js";const j=h({name:"FSTreeViewFolder",components:{FSTreeViewField:g,FSIcon:f},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:i}){const{getMany:m,fetching:p,entities:o}=_(),l=S(()=>e.exclude?o.value.filter(a=>a.id!==e.exclude&&!a.path.some(V=>V.id===e.exclude)):o.value),r=()=>m({...e.folderFilters}),{onUpdate:w}=k(l,[()=>e.folderFilters],i,r);return{props:e,fetchingFolders:p,folders:l,onUpdate:w}}});function q(e,i,m,p,o,l){return s(),n(g,b({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":d(({item:r})=>[r.icon?(s(),n(f,{key:0},{default:d(()=>[T(C(r.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const v=y(j,[["render",q]]),Re={title:"Core/Components/TreeViews/TreeViewFolder",component:v,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewFolder:v,FSCol:$},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},We=["Variations"];var u,c,F;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(F=(c=t.parameters)==null?void 0:c.docs)==null?void 0:F.source}}};export{t as Variations,We as __namedExportsOrder,Re as default};
