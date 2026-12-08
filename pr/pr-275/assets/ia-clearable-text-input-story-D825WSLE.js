import{i,b as s,c as p}from"./index-Cw04LKFi.js";import"./ia-clearable-text-input-uQk2J8Qg.js";import"./story-template-D-Em03HB.js";import"./syntax-highlighter-ClZeWtXa.js";import"./theme-styles-DHcKaS_7.js";var u=Object.getOwnPropertyDescriptor,d=(a,l,n,r)=>{for(var e=r>1?void 0:r?u(l,n):l,t=a.length-1,o;t>=0;t--)(o=a[t])&&(e=o(e)||e);return e};const b=[{label:"Height",cssVariable:"--input-height",defaultValue:"3rem"},{label:"Text color",cssVariable:"--input-color",defaultValue:"#555555",inputType:"color"},{label:"Border color",cssVariable:"--input-border-color",defaultValue:"#cccccc",inputType:"color"},{label:"Border radius",cssVariable:"--input-border-radius",defaultValue:"2rem"},{label:"Font size",cssVariable:"--input-font-size",defaultValue:"1.7rem"},{label:"Clear icon background",cssVariable:"--clear-button-icon-background",defaultValue:"#2c2c2c",inputType:"color"},{label:"Clear icon color",cssVariable:"--clear-button-icon-color",defaultValue:"#ffffff",inputType:"color"}],h=[{label:"Value",propertyName:"value"},{label:"Placeholder",propertyName:"placeholder",defaultValue:"Search..."},{label:"Screen reader label",propertyName:"screenReaderLabel",defaultValue:"Search the archive"},{label:"Clear button screen reader label",propertyName:"clearButtonScreenReaderLabel"},{label:"Focus the field after clearing",propertyName:"focusOnClear",inputType:"radio"},{label:"Always show the clear button",propertyName:"forceClearButton",inputType:"radio"}];let c=class extends i{render(){return s`
      <story-template
        elementTag="ia-clearable-text-input"
        elementClassName="IaClearableTextInput"
        .styleInputData=${{settings:b}}
        .propInputData=${{settings:h}}
      >
        <ia-clearable-text-input slot="demo"></ia-clearable-text-input>
        <div slot="usage-notes">
          <p>
            A text field with a clear button that appears once there's something
            to clear. Set <code>forceClearButton</code> to keep the button
            visible even when the field is empty.
          </p>
          <p>
            Emits <code>input</code> on every value change, including when the
            clear button empties the field, <code>clear</code> carrying the
            value the field held beforehand, and <code>submit</code> carrying
            the current value when Enter is pressed.
          </p>
          <p>
            <code>screenReaderLabel</code> is what labels the field, so it needs
            setting for the component to be accessible.
          </p>
        </div>
      </story-template>
    `}};c=d([p("ia-clearable-text-input-story")],c);export{c as IaClearableTextInputStory};
