var C=Object.defineProperty;var V=(e,t,o)=>t in e?C(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var l=(e,t,o)=>V(e,typeof t!="symbol"?t+"":t,o);import{a$ as $,af as D,a4 as k,c as u,ag as U,ah as g,aj as s,m as q,an as _,ao as d,ap as G,aq as j,am as B}from"./iframe-Mi2eNX2m.js";import{F as M}from"./FSAutocompleteField-K55yVdsJ.js";import{F as h}from"./FSIcon-y6WkFsx5.js";import{C as N}from"./composableFactory-BBkt5JTg.js";import{G as O}from"./base-CmdGny12.js";import{u as T}from"./useAutocomplete-9Xs_JFyr.js";import{F as x}from"./FSCol-BOD_w1bJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-DEKxMiYQ.js";import"./FSTextField-D4hvv6fX.js";import"./FSBaseField-hVnOEn1q.js";import"./FSSpan-BB0fkNzc.js";import"./useBreakpoints-C_woxSra.js";import"./useSlots-SJVUhN_d.js";import"./FSRow-DwHOXwQy.js";import"./css-CPtEQI-m.js";import"./useColors-ID7wYEyi.js";import"./FSButton-AWxWEMZe.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSText-nAnQandJ.js";import"./FSCard-Bi3yHnRH.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./useRules-C18I3UL8.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./index-DzpMdIL-.js";import"./transition-Bz-WQG0V.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./VIcon-CALWg0qU.js";import"./density-DwCNQOys.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./anchor-q-uUiDsq.js";import"./rounded-SLYbuqW-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D61k8P8W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-KutvwFBR.js";import"./FSDialogMenu-15kfPiBA.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./dialog-transition-DVzKEBXs.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./VSlideGroup-Ojf8MK3G.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./filter-wUlvuFHk.js";class v{constructor(t){l(this,"id");l(this,"icon");l(this,"code");l(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class E extends v{constructor(t){super(t)}}const I=()=>`${O()}/languages`,R=new $("language",E).create(e=>e.build(e.addGetMany(I,v),e.addNotify())),P=N.getMany(R),W=D({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:M,FSIcon:h},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:o,fetching:m,entities:n}=P(),{$tr:p}=k(),i=u(()=>y.value&&m.value),a=u(()=>e.multiple&&e.modelValue?p("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),f=w=>o({...e.languageFilters,search:w??void 0}),{toggleSet:L,init:y,onUpdate:A}=T(n,[()=>e.languageFilters],t,f);return{placeholder:a,languages:n,toggleSet:L,loading:i,onUpdate:A}}});function Y(e,t,o,m,n,p){const i=_("FSAutocompleteField");return d(),g(i,q({label:e.$tr("ui.common.language","Language"),toggleSet:!e.$props.toggleSetDisabled&&e.toggleSet,multiple:e.$props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":s(({item:a})=>[a.icon?(d(),g(h,{key:0},{default:s(()=>[G(j(a.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const F=U(W,[["render",Y]]),st={title:"Shared/Components/Autocompletes/AutocompleteLanguage",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:null,value2:null,value3:null,value4:null}},render:e=>({components:{FSAutocompleteLanguage:F,FSCol:x},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},dt=["Variations"];var c,b,S;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(S=(b=r.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};export{r as Variations,dt as __namedExportsOrder,st as default};
