import{_ as n}from"./FSSpan-5deBeXaD.js";import{F as x}from"./FSText-BQXKAHto.js";import{F}from"./FSCol-BbYZQNrG.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-8x5inhSQ.js";import"./useSlots-BbVg3zx4.js";import"./useColors-DVdtQ7FF.js";import"./css-6AmbDtvG.js";const T={title:"Shared/Components/Global/Texts",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={render:()=>({components:{FSSpan:n,FSCol:F,FSText:x},template:`
      <FSCol>
        <FSSpan font="text-h1"> text-h1</FSSpan>
        <FSSpan font="text-h2"> text-h2 </FSSpan>
        <FSSpan font="text-h3"> text-h3 </FSSpan>
        <FSSpan font="text-body"> text-body </FSSpan>
        <FSSpan font="text-button"> text-button </FSSpan>
        <FSSpan font="text-overline"> text-overline </FSSpan>
        <FSSpan font="text-formula"> text-formula </FSSpan>
        <FSText font="text-formula"> f(x) = a * x + b </FSText>
        <FSCol width="50px">
          <FSSpan font="text-h3" 
          wordBreak="break-word"
          :ellipsis="false"
          > 
            longgg text Span
          </FSSpan>
        </FSCol>
        <FSCol width="50px">
          <FSText font="text-body"
          wordBreak="break-word"
          :ellipsis="false"
          >
            long textttttt Text
          </FSText>
        </FSCol>
      </FSCol>`})},e={render:()=>({components:{FSSpan:n,FSCol:F},template:`
      <FSCol>
        <pre>&lt;FSSpan font="text-body"&gt;
  Jumped a line
  Again Tabulated   3 Spaces
&lt;/FSSpan&gt;</pre>
        <FSSpan style="border: 2px dotted black" font="text-body">
          Jumped a line
          Again Tabulated   3 Spaces
        </FSSpan>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <pre>&lt;FSSpan font="text-body" v-text="'\\r\\nJumped a line\\r\\nAgain\\tTabulated   3 Spaces'" /&gt;</pre>
        <FSSpan style="border: 2px dotted black" font="text-body" v-text="'\\r\\nJumped a line\\r\\nAgain\\tTabulated   3 Spaces'" />
      </FSCol>`})},h=["AllFonts","VTextDirective"];var o,a,S;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => ({
    components: { FSSpan, FSCol, FSText },
    template: \`
      <FSCol>
        <FSSpan font="text-h1"> text-h1</FSSpan>
        <FSSpan font="text-h2"> text-h2 </FSSpan>
        <FSSpan font="text-h3"> text-h3 </FSSpan>
        <FSSpan font="text-body"> text-body </FSSpan>
        <FSSpan font="text-button"> text-button </FSSpan>
        <FSSpan font="text-overline"> text-overline </FSSpan>
        <FSSpan font="text-formula"> text-formula </FSSpan>
        <FSText font="text-formula"> f(x) = a * x + b </FSText>
        <FSCol width="50px">
          <FSSpan font="text-h3" 
          wordBreak="break-word"
          :ellipsis="false"
          > 
            longgg text Span
          </FSSpan>
        </FSCol>
        <FSCol width="50px">
          <FSText font="text-body"
          wordBreak="break-word"
          :ellipsis="false"
          >
            long textttttt Text
          </FSText>
        </FSCol>
      </FSCol>\`
  })
}`,...(S=(a=t.parameters)==null?void 0:a.docs)==null?void 0:S.source}}};var p,r,l;e.parameters={...e.parameters,docs:{...(p=e.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => ({
    components: { FSSpan, FSCol },
    template: \`
      <FSCol>
        <pre>&lt;FSSpan font="text-body"&gt;
  Jumped a line
  Again Tabulated   3 Spaces
&lt;/FSSpan&gt;</pre>
        <FSSpan style="border: 2px dotted black" font="text-body">
          Jumped a line
          Again Tabulated   3 Spaces
        </FSSpan>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <pre>&lt;FSSpan font="text-body" v-text="'\\\\r\\\\nJumped a line\\\\r\\\\nAgain\\\\tTabulated   3 Spaces'" /&gt;</pre>
        <FSSpan style="border: 2px dotted black" font="text-body" v-text="'\\\\r\\\\nJumped a line\\\\r\\\\nAgain\\\\tTabulated   3 Spaces'" />
      </FSCol>\`
  })
}`,...(l=(r=e.parameters)==null?void 0:r.docs)==null?void 0:l.source}}};export{t as AllFonts,e as VTextDirective,h as __namedExportsOrder,T as default};
