import{af as V,a4 as v,r as C,c,Q as F,aw as y,ag as A,ah as b,ai as w,ay as T,m as k,an as $,ao as B,aj as I,at as P,au as _,av as K}from"./iframe-BA4YvDXV.js";import{F as U}from"./FSAutocompleteField-CY_tekhM.js";import{F as j}from"./FSCol-BkhUY45U.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BfwWL2AK.js";import"./FSTextField-DLxNFMCw.js";import"./FSBaseField-9KDtNB4R.js";import"./FSSpan-C8ID-C0D.js";import"./useBreakpoints-uE1swXB9.js";import"./useSlots-DGj2SLml.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useColors-Qw2_e5NM.js";import"./FSButton-Dr79wryi.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./index-TAvX5UWw.js";import"./transition-9__N8JpF.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./density-DK8SSnBf.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";import"./FSDialogMenu-Coa6YlMq.js";import"./VDialog-HXq2c-k3.js";import"./VOverlay-C7yA1o7r.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./dialog-transition-0CrSdrYN.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./VSlideGroup-B0fOBuHd.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSToggleSet-DQxmv4ti.js";import"./FSWrapGroup-B9P7ZWms.js";import"./FSCheckbox-CUbUlTBh.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./index-BDQp_OpT.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./FSRadio-mVKfT0-p.js";import"./VSelect-qHV6nsSn.js";import"./VList-9fCtfHhM.js";import"./border-CO7FqMSb.js";import"./variant-DI8eInup.js";import"./VImg-BcS9Qjd9.js";import"./VDivider-B0LXxBVY.js";import"./VMenu-aX5G9uH9.js";import"./filter-CD4OMRSh.js";const q=V({name:"FSAutocompleteTag",components:{FSAutocompleteField:U},props:{placeholder:{type:String,required:!1,default:null},items:{type:Array,required:!1,default:()=>[]},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:modelValue"],setup(e,{emit:a}){const{$tr:d}=v(),i=C([]),s=c(()=>e.items.concat(i.value)),u=c(()=>{var t;return!e.modelValue||e.modelValue.length===0?null:e.placeholder??d("autocomplete.tag.selecteds","{0} item(s) selected",((t=e.modelValue)==null?void 0:t.length)??0)}),n=t=>{a("update:modelValue",t==null?void 0:t.map(o=>s.value.find(p=>p.id===o)))},r=t=>{a("update:modelValue",[...e.modelValue??[],{id:y(),label:t,isCustom:!0}])},l=t=>{t.key==="Backspace"&&a("update:modelValue",[...e.modelValue??[]])};return F(()=>e.modelValue,t=>{var o;t&&(i.value=((o=e.modelValue)==null?void 0:o.filter(p=>p.isCustom))??[])},{immediate:!0}),{innerPlaceholder:u,innerItems:s,onUpdateModelValue:n,onAddItem:r,onKeydown:l}}});function O(e,a,d,i,s,u){var r;const n=$("FSAutocompleteField");return B(),b(n,k({placeholder:e.innerPlaceholder,items:e.innerItems,showSearch:!0,multiple:!0,modelValue:(r=e.modelValue)==null?void 0:r.map(l=>l.id),"onUpdate:modelValue":e.onUpdateModelValue,"onAdd:item":e.onAddItem,onKeydown:e.onKeydown},e.$attrs),w({_:2},[T(e.$slots,(l,t)=>({name:t,fn:I(o=>[P(e.$slots,t,_(K(o)))])}))]),1040,["placeholder","items","modelValue","onUpdate:modelValue","onAdd:item","onKeydown"])}const S=A(q,[["render",O]]),xe={title:"Shared/Components/Input fields/AutocompleteTag",component:S,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},m={args:{args:{items:[{id:"1",label:"Alpha",isCustom:!1},{id:"2",label:"Beta",isCustom:!1},{id:"3",label:"Charly",isCustom:!1}],value1:null,value2:null}},render:e=>({components:{FSAutocompleteTag:S,FSCol:j},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSAutocompleteTag
        label="Default items and new value"
        :items="args.items"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTag
        label="New value"
        v-model="args.value2"
      />
    </FSCol>`})},et=["Variations"];var g,f,h;m.parameters={...m.parameters,docs:{...(g=m.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    args: {
      items: [
        {id: "1", label: "Alpha" , isCustom: false},
        {id: "2", label: "Beta"  , isCustom: false},
        {id: "3", label: "Charly", isCustom: false}
      ],
      value1: null,
      value2: null
    }
  },
  render: (args) => ({
    components: { FSAutocompleteTag, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSAutocompleteTag
        label="Default items and new value"
        :items="args.items"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTag
        label="New value"
        v-model="args.value2"
      />
    </FSCol>\`
  })
}`,...(h=(f=m.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};export{m as Variations,et as __namedExportsOrder,xe as default};
