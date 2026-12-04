var V=Object.defineProperty;var D=(e,t,o)=>t in e?V(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var a=(e,t,o)=>D(e,typeof t!="symbol"?t+"":t,o);import{a_ as _,aa as $,a4 as k,c as p,ag as U,ah as u,aj as g,m as q,an as s,ao as G,ap as j,am as B}from"./iframe-B-aTjdgU.js";import{_ as S}from"./FSAutocompleteField-BJM9ZhGP.js";import{F as h}from"./FSIcon-kYxhQpBa.js";import{C as M}from"./composableFactory-Cvrq7u9E.js";import{G as N}from"./base-CmdGny12.js";import{u as O}from"./useAutocomplete-DBKbUIjB.js";import{F as T}from"./FSCol-CbFaK-Y1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-CFXJchDd.js";import"./FSTextField-CFF1H_s6.js";import"./FSBaseField-DTaVVJzy.js";import"./FSSpan-C0hD_rtU.js";import"./useBreakpoints-BUlwDCMl.js";import"./useSlots-BVnWFlln.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useColors-CjhsT2PJ.js";import"./FSButton-CnMC0QuD.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./attrs-MHE5gvkP.js";import"./useRules-JJhMymbD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./index-DFnmWODV.js";import"./transition-6b1RHmDX.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./VIcon-pB5lRje4.js";import"./density-CdvoM63E.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./anchor-CUFzslut.js";import"./rounded-Da_MCWre.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-X_8bFy3h.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./dialog-transition-CgoHC2GQ.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./VSlideGroup-D1WRucuF.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./index-CE-Aj58t.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";import"./filter-WQ6XVx5a.js";class v{constructor(t){a(this,"id");a(this,"icon");a(this,"code");a(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class x extends v{constructor(t){super(t)}}const E=()=>`${N()}/languages`,I=new _("language",x).create(e=>e.build(e.addGetMany(E,v),e.addNotify())),R=M.getMany(I),P=$({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:S,FSIcon:h},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:o,fetching:i,entities:n}=R(),{$tr:m}=k(),l=p(()=>A.value&&i.value),F=p(()=>e.multiple&&e.modelValue?m("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),L=C=>o({...e.languageFilters,search:C??void 0}),{toggleSet:y,init:A,onUpdate:w}=O(n,[()=>e.languageFilters],t,L);return{props:e,placeholder:F,languages:n,toggleSet:y,loading:l,onUpdate:w}}});function W(e,t,o,i,n,m){return s(),u(S,q({label:e.$tr("ui.common.language","Language"),toggleSet:!e.props.toggleSetDisabled&&e.toggleSet,multiple:e.props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":g(({item:l})=>[l.icon?(s(),u(h,{key:0},{default:g(()=>[G(j(l.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const f=U(P,[["render",W]]),st={title:"Shared/Components/Autocompletes/AutocompleteLanguage",component:f,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:null,value2:null,value3:null,value4:null}},render:e=>({components:{FSAutocompleteLanguage:f,FSCol:T},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSAutocompleteLanguage
        label="Language"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with toggleset disabled"
        :toggleSetDisabled="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with multiple"
        :multiple="true"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with multiple and toggleSet disabled"
        :multiple="true"
        :toggleSetDisabled="true"
        v-model="args.value4"
      />
    </FSCol>`})},dt=["Variations"];var d,c,b;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null,
      value4: null
    }
  },
  render: (args) => ({
    components: { FSAutocompleteLanguage, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSAutocompleteLanguage
        label="Language"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with toggleset disabled"
        :toggleSetDisabled="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with multiple"
        :multiple="true"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with multiple and toggleSet disabled"
        :multiple="true"
        :toggleSetDisabled="true"
        v-model="args.value4"
      />
    </FSCol>\`
  })
}`,...(b=(c=r.parameters)==null?void 0:c.docs)==null?void 0:b.source}}};export{r as Variations,dt as __namedExportsOrder,st as default};
