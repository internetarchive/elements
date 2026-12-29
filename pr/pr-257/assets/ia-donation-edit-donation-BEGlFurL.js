import{r as B,i as V,m as h,A as I,b as d,s as z,t as O,a as R,n as g,e as $,c as P}from"./index-Bzbl-KLa.js";import{l as K}from"./localized-decorator-c2u1RJqR.js";import{DonationSectionBadgeMode as k}from"./ia-donation-section-DXlNe9pp.js";var H={symbol:"$",separator:",",decimal:".",errorOnInvalid:!1,precision:2,pattern:"!#",negativePattern:"-!#",format:j,fromCents:!1},x=function(t){return Math.round(t)},w=function(t){return Math.pow(10,t)},U=function(t,n){return x(t/n)*n},_=/(\d)(?=(\d{3})+\b)/g,q=/(\d)(?=(\d\d)+\d\b)/g;function l(o,t){var n=this;if(!(n instanceof l))return new l(o,t);var e=Object.assign({},H,t),a=w(e.precision),i=M(o,e);n.intValue=i,n.value=i/a,e.increment=e.increment||1/a,e.useVedic?e.groups=q:e.groups=_,this.s=e,this.p=a}function M(o,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,e=0,a=t.decimal,i=t.errorOnInvalid,r=t.precision,u=t.fromCents,m=w(r),f=typeof o=="number",y=o instanceof l;if(y&&u)return o.intValue;if(f||y)e=y?o.value:o;else if(typeof o=="string"){var G=new RegExp("[^-\\d"+a+"]","g"),L=new RegExp("\\"+a,"g");e=o.replace(/\((.*)\)/,"-$1").replace(G,"").replace(L,"."),e=e||0}else{if(i)throw Error("Invalid Input");e=0}return u||(e*=m,e=e.toFixed(4)),n?x(e):e}function j(o,t){var n=t.pattern,e=t.negativePattern,a=t.symbol,i=t.separator,r=t.decimal,u=t.groups,m=(""+o).replace(/^-/,"").split("."),f=m[0],y=m[1];return(o.value>=0?n:e).replace("!",a).replace("#",f.replace(u,"$1"+i)+(y?r+y:""))}l.prototype={add:function(t){var n=this.intValue,e=this.s,a=this.p;return l((n+=M(t,e))/(e.fromCents?1:a),e)},subtract:function(t){var n=this.intValue,e=this.s,a=this.p;return l((n-=M(t,e))/(e.fromCents?1:a),e)},multiply:function(t){var n=this.intValue,e=this.s;return l((n*=t)/(e.fromCents?1:w(e.precision)),e)},divide:function(t){var n=this.intValue,e=this.s;return l(n/=M(t,e,!1),e)},distribute:function(t){for(var n=this.intValue,e=this.p,a=this.s,i=[],r=Math[n>=0?"floor":"ceil"](n/t),u=Math.abs(n-r*t),m=a.fromCents?1:e;t!==0;t--){var f=l(r/m,a);u-- >0&&(f=f[n>=0?"add":"subtract"](1/m)),i.push(f)}return i},dollars:function(){return~~this.value},cents:function(){var t=this.intValue,n=this.p;return~~(t%n)},format:function(t){var n=this.s;return typeof t=="function"?t(this,n):n.format(this,Object.assign({},n,t))},toString:function(){var t=this.intValue,n=this.p,e=this.s;return U(t/n,e.increment).toFixed(e.precision)},toJSON:function(){return this.value}};const J={AF:"Afghanistan",AX:"Aland Islands",AL:"Albania",DZ:"Algeria",AS:"American Samoa",AD:"Andorra",AO:"Angola",AI:"Anguilla",AQ:"Antarctica",AG:"Antigua and Barbuda",AR:"Argentina",AM:"Armenia",AW:"Aruba",AU:"Australia",AT:"Austria",AZ:"Azerbaijan",BS:"Bahamas",BH:"Bahrain",BD:"Bangladesh",BB:"Barbados",BY:"Belarus",BE:"Belgium",BZ:"Belize",BJ:"Benin",BM:"Bermuda",BT:"Bhutan",BO:"Bolivia",BQ:"Bonaire, Saint Eustatius and Saba ",BA:"Bosnia and Herzegovina",BW:"Botswana",BV:"Bouvet Island",BR:"Brazil",IO:"British Indian Ocean Territory",VG:"British Virgin Islands",BN:"Brunei",BG:"Bulgaria",BF:"Burkina Faso",BI:"Burundi",KH:"Cambodia",CM:"Cameroon",CA:"Canada",CV:"Cape Verde",KY:"Cayman Islands",CF:"Central African Republic",TD:"Chad",CL:"Chile",CN:"China",CX:"Christmas Island",CC:"Cocos Islands",CO:"Colombia",KM:"Comoros",CK:"Cook Islands",CR:"Costa Rica",HR:"Croatia",CU:"Cuba",CW:"Curacao",CY:"Cyprus",CZ:"Czech Republic",CD:"Democratic Republic of the Congo",DK:"Denmark",DJ:"Djibouti",DM:"Dominica",DO:"Dominican Republic",TL:"East Timor",EC:"Ecuador",EG:"Egypt",SV:"El Salvador",GQ:"Equatorial Guinea",ER:"Eritrea",EE:"Estonia",ET:"Ethiopia",FK:"Falkland Islands",FO:"Faroe Islands",FJ:"Fiji",FI:"Finland",FR:"France",GF:"French Guiana",PF:"French Polynesia",TF:"French Southern Territories",GA:"Gabon",GM:"Gambia",GE:"Georgia",DE:"Germany",GH:"Ghana",GI:"Gibraltar",GR:"Greece",GL:"Greenland",GD:"Grenada",GP:"Guadeloupe",GU:"Guam",GT:"Guatemala",GG:"Guernsey",GN:"Guinea",GW:"Guinea-Bissau",GY:"Guyana",HT:"Haiti",HM:"Heard Island and McDonald Islands",HN:"Honduras",HK:"Hong Kong",HU:"Hungary",IS:"Iceland",IN:"India",ID:"Indonesia",IR:"Iran",IQ:"Iraq",IE:"Ireland",IM:"Isle of Man",IL:"Israel",IT:"Italy",CI:"Ivory Coast",JM:"Jamaica",JP:"Japan",JE:"Jersey",JO:"Jordan",KZ:"Kazakhstan",KE:"Kenya",KI:"Kiribati",XK:"Kosovo",KW:"Kuwait",KG:"Kyrgyzstan",LA:"Laos",LV:"Latvia",LB:"Lebanon",LS:"Lesotho",LR:"Liberia",LY:"Libya",LI:"Liechtenstein",LT:"Lithuania",LU:"Luxembourg",MO:"Macao",MK:"Macedonia",MG:"Madagascar",MW:"Malawi",MY:"Malaysia",MV:"Maldives",ML:"Mali",MT:"Malta",MH:"Marshall Islands",MQ:"Martinique",MR:"Mauritania",MU:"Mauritius",YT:"Mayotte",MX:"Mexico",FM:"Micronesia",MD:"Moldova",MC:"Monaco",MN:"Mongolia",ME:"Montenegro",MS:"Montserrat",MA:"Morocco",MZ:"Mozambique",MM:"Myanmar",NA:"Namibia",NR:"Nauru",NP:"Nepal",NL:"Netherlands",NC:"New Caledonia",NZ:"New Zealand",NI:"Nicaragua",NE:"Niger",NG:"Nigeria",NU:"Niue",NF:"Norfolk Island",KP:"North Korea",MP:"Northern Mariana Islands",NO:"Norway",OM:"Oman",PK:"Pakistan",PW:"Palau",PS:"Palestinian Territory",PA:"Panama",PG:"Papua New Guinea",PY:"Paraguay",PE:"Peru",PH:"Philippines",PN:"Pitcairn",PL:"Poland",PT:"Portugal",PR:"Puerto Rico",QA:"Qatar",CG:"Republic of the Congo",RE:"Reunion",RO:"Romania",RU:"Russia",RW:"Rwanda",BL:"Saint Barthelemy",SH:"Saint Helena",KN:"Saint Kitts and Nevis",LC:"Saint Lucia",MF:"Saint Martin",PM:"Saint Pierre and Miquelon",VC:"Saint Vincent and the Grenadines",WS:"Samoa",SM:"San Marino",ST:"Sao Tome and Principe",SA:"Saudi Arabia",SN:"Senegal",RS:"Serbia",SC:"Seychelles",SL:"Sierra Leone",SG:"Singapore",SX:"Sint Maarten",SK:"Slovakia",SI:"Slovenia",SB:"Solomon Islands",SO:"Somalia",ZA:"South Africa",GS:"South Georgia and the South Sandwich Islands",KR:"South Korea",SS:"South Sudan",ES:"Spain",LK:"Sri Lanka",SD:"Sudan",SR:"Suriname",SJ:"Svalbard and Jan Mayen",SZ:"Swaziland",SE:"Sweden",CH:"Switzerland",SY:"Syria",TW:"Taiwan",TJ:"Tajikistan",TZ:"Tanzania",TH:"Thailand",TG:"Togo",TK:"Tokelau",TO:"Tonga",TT:"Trinidad and Tobago",TN:"Tunisia",TR:"Turkey",TM:"Turkmenistan",TC:"Turks and Caicos Islands",TV:"Tuvalu",VI:"U.S. Virgin Islands",UG:"Uganda",UA:"Ukraine",AE:"United Arab Emirates",GB:"United Kingdom",UM:"United States Minor Outlying Islands",US:"United States",UY:"Uruguay",UZ:"Uzbekistan",VU:"Vanuatu",VA:"Vatican",VE:"Venezuela",VN:"Vietnam",WF:"Wallis and Futuna",EH:"Western Sahara",YE:"Yemen",ZM:"Zambia",ZW:"Zimbabwe"};let T;typeof window<"u"&&window.addEventListener("lit-localize-status",o=>{const t=o.detail;t.status==="ready"&&(T=t.readyLocale)});function E(){return T||(typeof document>"u"?"en":document.documentElement.lang||"en")}function F(o){return o==="en"||o.startsWith("en-")}function N(o,t=2){const n=E();if(F(n))return l(o,{symbol:"$",precision:t}).format();try{return new Intl.NumberFormat(n,{style:"currency",currency:"USD",minimumFractionDigits:t,maximumFractionDigits:t}).format(o)}catch{return l(o,{symbol:"$",precision:t}).format()}}function at(){const o=E(),t=Object.entries(J);if(F(o))return t;try{const n=new Intl.DisplayNames([o],{type:"region"}),e=new Intl.Collator(o);return t.map(([a,i])=>{const r=n.of(a);return[a,r&&r!==a?r:i.trim()]}).sort((a,i)=>e.compare(a[1],i[1]))}catch{return t}}class Z{keydown(t){const n=t.key;if(t.metaKey)return;switch(n){case"Tab":case"Delete":case"Backspace":case"ArrowLeft":case"ArrowRight":case"ArrowUp":case"ArrowDown":return}const e=t.target,a=e.value,i=a.slice(0,e.selectionStart??0),r=a.slice(e.selectionEnd??0),u=`${i}${n}${r}`;/^[0-9]+(\.[0-9]{0,2})?$/.test(u)||t.preventDefault()}}function W(o){const t=o.trim();if(!/^[0-9]+([.,][0-9]*)*$/.test(t))return NaN;const n=Math.max(t.lastIndexOf(","),t.lastIndexOf("."));if(n===-1)return parseFloat(t);const e=t[n],a=e===","?".":",",i=t.length-n-1,r=(u,m)=>new RegExp(`^[0-9]{1,3}(\\${m}[0-9]{3})*$`).test(u);if(i<=2){const u=t.slice(0,n);if(!(u.includes(a)?r(u,a):/^[0-9]+$/.test(u)))return NaN;const f=t.slice(n+1);return parseFloat(`${u.split(a).join("")}.${f||"0"}`)}return i===3&&e===","&&r(t,e)?parseFloat(t.split(e).join("")):NaN}const v={OneTime:"one-time",Monthly:"monthly",Upsell:"up_sell"};class A{constructor(t){this.donationType=t.donationType,this.amount=t.amount,this.coverFees=t.coverFees}get feeAmountCovered(){return this.coverFees?this.fee:0}get fee(){return A.calculateFeeAmount(this.amount)}get total(){return A.calculateTotal(this.amount,this.coverFees)}static calculateTotal(t,n){const e=n?this.calculateFeeAmount(t):0,a=t+e;return isNaN(a)?0:this.roundAmount(a)}static calculateFeeAmount(t){const n=t*.0219+.29;return isNaN(n)?0:this.roundAmount(n)}static roundAmount(t){return Math.round(t*100)/100}}const Y=[5,10,25,50,100,500,1e3],Q=new A({donationType:v.OneTime,amount:10,coverFees:!1});var X=Object.defineProperty,tt=Object.getOwnPropertyDescriptor,c=(o,t,n,e)=>{for(var a=e>1?void 0:e?tt(t,n):t,i=o.length-1,r;i>=0;i--)(r=o[i])&&(a=(e?r(t,n,a):r(a))||a);return e&&a&&X(t,n,a),a};const C={HideNumbers:"hidenumbers",ShowNumbers:"shownumbers"},b={DonationType:"donationType",Amount:"amount"},p={ValidDonationAmount:"valid_donation_amount",InvalidDonationAmount:"invalid_donation_amount",DonationTooHigh:"donation_too_high",DonationTooLow:"donation_too_low"},S={Button:"button",Checkbox:"checkbox",Hide:"hide"},D={SingleLine:"single-line",MultiLine:"multi-line"};let s=class extends V{constructor(){super(...arguments),this.donationInfo=Q,this.stepNumberMode=C.ShowNumbers,this.amountOptions=Y,this.amountSelectionLayout=D.MultiLine,this.frequencySelectionMode=S.Button,this.customAmountMode="display",this.coverFeesCheckboxMode="display",this.amountTitleDisplayMode="default",this.customAmountSelected=!1,this.currencyValidator=new Z}render(){const o=this.amountTitleDisplayMode==="default"?h("Choose an amount (USD)"):"";return d`
      ${this.frequencySelectionMode===S.Button?this.frequencyButtonsTemplate:I}

      <ia-donation-section
        sectionBadge="${this.amountSelectionSectionNumber}"
        headline=${o}
        badgeMode=${this.formSectionNumberMode}
      >
        ${this.amountTitleDisplayMode==="slot"?d`<slot name="edit-donation-amount-title"></slot>`:I}
        <ul class="amount-selector">
          ${this.presetAmountsTemplate}
          ${this.customAmountMode==="display"?d`<li class="custom-amount">${this.customAmountTemplate}</li>`:I}
        </ul>

        <div class="errors" id="amount-errors" aria-live="polite">
          ${this.error}
        </div>

        ${this.coverFeesCheckboxMode==="display"?d`<div class="checkbox-options">
              ${this.coverFeesCheckboxTemplate}
              ${this.frequencySelectionMode===S.Checkbox?this.frequencyCheckboxTemplate:I}
            </div>`:I}
      </ia-donation-section>
    `}updated(o){o.has("customAmountSelected")&&this.customAmountButton&&(this.customAmountButton.checked=this.customAmountSelected),o.has("amountOptions")&&(this.customAmountSelected=!1,this.updateSelectedDonationInfo(),this.setupAmountColumnsLayoutConfig()),o.has("amountSelectionLayout")&&this.setupAmountColumnsLayoutConfig(),o.has("donationInfo")&&this.updateSelectedDonationInfo(),o.has("defaultSelectedAmount")&&this.defaultSelectedAmount!==void 0&&(this.customAmountSelected=!1,this.donationInfo=new A({donationType:this.donationInfo.donationType,amount:this.defaultSelectedAmount,coverFees:this.donationInfo.coverFees}))}get frequencyButtonsTemplate(){return d`
      <ia-donation-section
        sectionBadge="1"
        headline=${h("Choose a frequency")}
        badgeMode=${this.formSectionNumberMode}
      >
        <ul class="frequency-selector">
          ${this.frequencyTemplate}
        </ul>
      </ia-donation-section>
    `}get frequencyCheckboxTemplate(){return d`
      <div class="checkbox-option-container">
        <input
          type="checkbox"
          id="make-this-monthly"
          @input=${this.monthlyCheckboxChecked}
          .checked=${this.donationInfo.donationType===v.Monthly}
          tabindex="0"
        />
        <label for="make-this-monthly">${h("Make this monthly")}</label>
      </div>
    `}get coverFeesCheckboxTemplate(){return d`
      <div class="checkbox-option-container">
        <input
          type="checkbox"
          id="cover-fees"
          @input=${this.coverFeesChecked}
          .checked=${this.donationInfo.coverFees}
          tabindex="0"
        />
        <label for="cover-fees">${this.coverFeesText}</label>
      </div>
    `}get amountSelectionSectionNumber(){return this.frequencySelectionMode===S.Button?2:1}get formSectionNumberMode(){switch(this.stepNumberMode){case C.ShowNumbers:return k.ShowBadge;case C.HideNumbers:return k.HideBadge}}setupAmountColumnsLayoutConfig(){const o=this.customAmountMode==="hide"&&this.coverFeesCheckboxMode==="hide"&&this.frequencySelectionMode===S.Hide,t=this.amountOptions.length;let n=5,e=3;switch(t){case 7:n=5,e=3;break;case 6:n=4,e=2;break;case 5:n=4,e=3;break;case 4:if(o){n=4,e=0;break}n=3,e=2;break;case 3:n=2,e=1;break}this.amountSelectionLayout===D.SingleLine&&(n=t+3,e=3),this.style.setProperty("--ia-donation-edit-amount-column-count",`${n}`),this.style.setProperty("--ia-donation-edit-custom-amount-col-span",`${e}`)}updateSelectedDonationInfo(){const o=!!this.customAmountInput&&this.shadowRoot?.activeElement===this.customAmountInput;if(!this.isCustomAmount&&!(this.customAmountSelected&&o)){const t=this.shadowRoot?.querySelector(`input[type="radio"][name="${b.Amount}"][value="${this.donationInfo.amount}"]`);t&&(t.checked=!0),this.customAmountSelected=!1,this.error=void 0,this.customAmountInput&&(this.customAmountInput.value="")}else if(this.customAmountSelected=!0,!o&&this.customAmountInput){this.customAmountInput.value=this.customAmountDisplayValue;const t=this.getDonationInfoStatus(this.donationInfo.amount);this.handleDonationInfoStatus(t)}}get coverFeesText(){const o=N(this.donationInfo.fee);return h(z`I'll generously add ${o} to cover fees.`)}formatShortenedAmount(o){const t=o%1===0?0:2;return N(o,t)}get frequencyTemplate(){return d`
      <li>
        ${this.getRadioButton({group:b.DonationType,value:v.OneTime,displayText:h("One time"),checked:this.donationInfo.donationType===v.OneTime})}
      </li>

      <li>
        ${this.getRadioButton({group:b.DonationType,value:v.Monthly,displayText:h("Monthly"),checked:this.donationInfo.donationType===v.Monthly})}
      </li>
    `}get presetAmountsTemplate(){return d`
      ${this.amountOptions.map(o=>{const t=!this.customAmountSelected&&o===this.donationInfo.amount;return d`
          <li>
            ${this.getRadioButton({group:b.Amount,value:`${o}`,displayText:this.formatShortenedAmount(o),checked:t})}
          </li>
        `})}
    `}getRadioButton(o){const t=`${o.group}-${o.value}-option`;return d`
      <div class="selection-button">
        <input
          type="radio"
          name=${o.group}
          value=${o.value}
          id=${t}
          tabindex="0"
          .checked=${o.checked}
          @change=${this.radioSelected}
          @click=${n=>{o.group===b.Amount&&parseFloat(o.value)===this.donationInfo.amount&&this.radioSelected(n)}}
        />
        <label for=${t}>${o.displayText}</label>
      </div>
    `}get isCustomAmount(){return!this.amountOptions.includes(this.donationInfo.amount)}get customAmountDisplayValue(){return this.isCustomAmount?l(this.donationInfo.amount,{symbol:"",separator:""}).format():""}get customAmountTemplate(){return d`
      <div class="selection-button">
        <input
          type="radio"
          name=${b.Amount}
          value="custom"
          id="custom-amount-button"
          tabindex="0"
          @change=${this.customRadioSelected}
        />

        <label for="custom-amount-button">
          <span class="custom-amount-text">${h("Custom: $")}</span
          ><input
            type="text"
            id="custom-amount-input"
            tabindex="-1"
            aria-label=${h("Custom amount in dollars")}
            aria-describedby="amount-errors"
            value=${this.customAmountDisplayValue}
            @input=${this.customAmountChanged}
            @keydown=${this.currencyValidator.keydown}
            @focus=${this.customAmountFocused}
            @blur=${this.customAmountBlurred}
          />
        </label>
      </div>
    `}customRadioSelected(){this.customAmountInput.focus()}customAmountFocused(o){const t=o.target;this.customAmountSelected=!0,this.handleCustomAmountInput(t.value)}customAmountBlurred(){this.updateSelectedDonationInfo()}coverFeesChecked(o){const t=o.target;this.updateDonationInfo({coverFees:t.checked})}customAmountChanged(o){const t=o.target;this.customAmountSelected=!0,this.handleCustomAmountInput(t.value)}handleCustomAmountInput(o){const t=W(o);isNaN(t)?this.dispatchEditDonationError(p.InvalidDonationAmount):this.amountChanged(t)}handleDonationInfoStatus(o){switch(o){case p.ValidDonationAmount:this.error=void 0;break;case p.DonationTooHigh:this.error=h(d`
          To make a donation of $10,000 or more, please contact our philanthropy
          department at
          <a href="mailto:donations@archive.org">donations@archive.org</a>
        `),this.dispatchEditDonationError(o);break;case p.DonationTooLow:this.customAmountInput.value.length>0&&(this.error=d`${h("Please select an amount (minimum $1)")}`),this.dispatchEditDonationError(o);break;case p.InvalidDonationAmount:this.error=d`${h("Please enter a valid donation amount")}`,this.dispatchEditDonationError(o);break}}amountChanged(o){const t=this.getDonationInfoStatus(o);this.handleDonationInfoStatus(t),t===p.ValidDonationAmount&&this.updateDonationInfo({amount:o})}getDonationInfoStatus(o){return isNaN(o)?p.InvalidDonationAmount:o>=1e4?p.DonationTooHigh:o<1?p.DonationTooLow:p.ValidDonationAmount}radioSelected(o){const t=o.target,n=t.name,{value:e}=t;switch(n){case b.Amount:this.presetAmountChanged(parseFloat(e));break;case b.DonationType:this.updateDonationInfo({donationType:e});break}}monthlyCheckboxChecked(o){const n=o.target.checked?v.Monthly:v.OneTime;this.updateDonationInfo({donationType:n})}dispatchEditDonationError(o){const t=new CustomEvent("editDonationError",{detail:{error:o}});this.dispatchEvent(t)}presetAmountChanged(o){this.error=void 0,this.customAmountSelected=!1,this.customAmountInput&&(this.customAmountInput.value=""),this.updateDonationInfo({amount:o})}updateDonationInfo(o){const t=new A({donationType:o.donationType??this.donationInfo.donationType,amount:o.amount??this.donationInfo.amount,coverFees:o.coverFees??this.donationInfo.coverFees});this.donationInfo=t;const n=new CustomEvent("donationInfoChanged",{detail:{donationInfo:t}});this.dispatchEvent(n)}static get styles(){return[O,R`
        :host {
          /*
           * The donation form was built for a 10px root font size. Sizing off
           * this base keeps the element self-contained, so it looks the same
           * whatever the page's root size is. Override it to rescale
           * everything, sections included.
           */
          --donation-edit-base-font-size--: var(
            --ia-donation-edit-base-font-size,
            10px
          );

          --donation-edit-button-border-color--: var(
            --ia-donation-edit-button-border-color,
            var(--ia-color-donation-amount-border--)
          );
          --donation-edit-button-grid-gap--: var(
            --ia-donation-edit-button-grid-gap,
            var(--donation-edit-base-font-size--)
          );
          --donation-edit-button-font-size--: var(
            --ia-donation-edit-button-font-size,
            calc(var(--donation-edit-base-font-size--) * 1.6)
          );
          --donation-edit-button-font-color--: var(
            --ia-donation-edit-button-font-color,
            var(--ia-color-donation-amount-text--)
          );
          --donation-edit-button-selected-font-color--: var(
            --ia-donation-edit-button-selected-font-color,
            var(--ia-color-donation-amount-selected-text--)
          );
          --donation-edit-button-selected-color--: var(
            --ia-donation-edit-button-selected-color,
            var(--ia-color-donation-amount-selected-fill--)
          );
          --donation-edit-button-focused-outline-color--: var(
            --ia-donation-edit-button-focused-outline-color,
            var(--ia-color-border-focus--)
          );
          --donation-edit-button-color--: var(
            --ia-donation-edit-button-color,
            var(--ia-color-donation-amount-fill--)
          );
          --donation-edit-cover-fees-font-size--: var(
            --ia-donation-edit-cover-fees-font-size,
            calc(var(--donation-edit-base-font-size--) * 1.2)
          );
          --donation-edit-cover-fees-font-weight--: var(
            --ia-donation-edit-cover-fees-font-weight,
            var(--ia-font-weight-bold--)
          );
          --donation-edit-custom-amount-width--: var(
            --ia-donation-edit-custom-amount-width,
            calc(var(--donation-edit-base-font-size--) * 4)
          );
          --donation-edit-input-font-color--: var(
            --ia-donation-edit-input-font-color,
            var(--mid-gray)
          );
          --donation-edit-input-border--: var(
            --ia-donation-edit-input-border,
            var(--ia-border-control--)
          );
          /* These two are set on the host by the element itself, from the number of amounts */
          --donation-edit-amount-column-count--: var(
            --ia-donation-edit-amount-column-count,
            5
          );
          --donation-edit-custom-amount-col-span--: var(
            --ia-donation-edit-custom-amount-col-span,
            3
          );
          --donation-edit-error-color--: var(--color-danger);

          /* Passed through to the sections */
          --ia-donation-section-base-font-size: var(
            --donation-edit-base-font-size--
          );
          --ia-donation-section-background-color: var(
            --ia-donation-edit-background-color,
            transparent
          );
          --ia-donation-section-badge-background-color: var(
            --ia-donation-edit-badge-background-color,
            var(--ia-color-surface-chrome-secondary--)
          );
          --ia-donation-section-badge-font-color: var(
            --ia-donation-edit-badge-font-color,
            var(--ia-color-text-inverse--)
          );
        }

        .errors {
          color: var(--donation-edit-error-color--);
          font-size: calc(var(--donation-edit-base-font-size--) * 1.4);
          margin-top: var(--padding-sm);
        }

        ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-gap: var(--donation-edit-button-grid-gap--);
        }

        li {
          margin: 0;
          padding: 0;
          display: inline-block;
        }

        .frequency-selector {
          grid-template-columns: repeat(2, 1fr);
        }

        .amount-selector {
          grid-template-columns: repeat(
            var(--donation-edit-amount-column-count--),
            1fr
          );
        }

        .custom-amount {
          grid-column: span var(--donation-edit-custom-amount-col-span--);
        }

        .selection-button {
          height: calc(var(--donation-edit-base-font-size--) * 3);
        }

        .selection-button label {
          padding: 0 calc(var(--donation-edit-base-font-size--) * 0.3);
          display: flex;
          cursor: pointer;
          text-align: center;
          font-size: var(--donation-edit-button-font-size--);
          font-weight: var(--ia-font-weight-bold--);
          border: var(--ia-size-border-width--) solid
            var(--donation-edit-button-border-color--);
          border-radius: var(--ia-radius-default--);
          height: 100%;
          justify-content: center;
          align-items: center;
        }

        label[for='custom-amount-button'] {
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .custom-amount-text {
          white-space: nowrap;
          margin-right: var(--padding-sm);
        }

        input[type='radio'] {
          opacity: 0;
          width: 0;
          height: 0;
          position: absolute;
        }

        input[type='radio'] + label {
          color: var(--donation-edit-button-font-color--);
          background-color: var(--donation-edit-button-color--);
        }

        input[type='radio']:checked + label {
          color: var(--donation-edit-button-selected-font-color--);
          background-color: var(--donation-edit-button-selected-color--);
        }

        input[type='radio']:focus-visible + label {
          outline: var(--ia-size-focus-ring--) solid
            var(--donation-edit-button-focused-outline-color--);
          outline-offset: var(--ia-size-focus-ring-offset--);
        }

        .checkbox-options {
          margin-top: var(--donation-edit-base-font-size--);
        }

        .checkbox-option-container {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .checkbox-option-container input {
          width: calc(var(--donation-edit-base-font-size--) * 2);
        }

        .checkbox-option-container label {
          font-size: var(--donation-edit-cover-fees-font-size--);
          font-weight: var(--donation-edit-cover-fees-font-weight--);
          flex: 1;
        }

        #custom-amount-input {
          width: var(--donation-edit-custom-amount-width--);
          font-size: var(--donation-edit-button-font-size--);
          font-weight: var(--ia-font-weight-bold--);
          color: var(--donation-edit-input-font-color--);
          padding: calc(var(--donation-edit-base-font-size--) * 0.1);
          border: var(--donation-edit-input-border--);
          appearance: none;
        }
      `]}};c([g({type:Object})],s.prototype,"donationInfo",2);c([g({type:String})],s.prototype,"stepNumberMode",2);c([g({type:Number})],s.prototype,"defaultSelectedAmount",2);c([g({type:Array})],s.prototype,"amountOptions",2);c([g({type:String})],s.prototype,"amountSelectionLayout",2);c([g({type:String,reflect:!0})],s.prototype,"frequencySelectionMode",2);c([g({type:String,reflect:!0})],s.prototype,"customAmountMode",2);c([g({type:String,reflect:!0})],s.prototype,"coverFeesCheckboxMode",2);c([g({type:String,reflect:!0})],s.prototype,"amountTitleDisplayMode",2);c([B()],s.prototype,"error",2);c([B()],s.prototype,"customAmountSelected",2);c([$("#custom-amount-button")],s.prototype,"customAmountButton",2);c([$("#custom-amount-input")],s.prototype,"customAmountInput",2);s=c([P("ia-donation-edit-donation"),K()],s);const it=Object.freeze(Object.defineProperty({__proto__:null,EditDonationAmountSelectionLayout:D,EditDonationFrequencySelectionMode:S,EditDonationInfoStatus:p,EditDonationSelectionGroup:b,EditDonationStepNumberMode:C,get IADonationEditDonation(){return s}},Symbol.toStringTag,{value:"Module"}));export{Z as C,v as D,D as E,A as a,J as b,l as c,Y as d,S as e,N as f,Q as g,it as i,at as l,W as p};
