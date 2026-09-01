<#-- login-config-totp.ftl -->

<!DOCTYPE html>

<html>
<head>
    <meta charset="utf-8">
    <title>Setup Two-Factor Authentication - terrifix</title>
     <link 
      rel="icon"
      type="image/x-icon"
      href="${url.resourcesPath}/img/favicon.ico"
    />

    <link 
      rel="stylesheet"
      href="${url.resourcesPath}/css/styles.css"
    />

     <link 
      rel="stylesheet"
      href="${url.resourcesPath}/css/login-config-totp.css"
    />
</head>
<body>

<div id='login-pf'>
<div id='left-side'>


  <div id='left-side-container' >
  <div>
<svg width="190" height="53" viewBox="0 0 190 53" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M48.8872 38.9592L42.143 36.0132L29.9783 41.3515C28.4218 42.0524 26.732 42.408 25.025 42.394C23.3222 42.3815 21.6392 42.027 20.0761 41.3515L7.90707 36.0132L1.16718 38.9592C0.0597246 39.448 0.0078125 40.616 0.0078125 40.9837C0.0078125 41.3515 0.111636 42.5195 1.16718 43.0083L21.3912 51.9069C22.5333 52.4223 23.772 52.6889 25.025 52.6889C26.2781 52.6889 27.5168 52.4223 28.6589 51.9069L48.8829 43.0083C49.9903 42.5195 50.0422 41.3515 50.0422 40.9837C50.0422 40.616 49.9384 39.448 48.8872 38.9592Z" fill="white"/>
<path d="M48.884 24.2857L42.1398 21.3397L29.9751 26.6823C28.4186 27.3832 26.7288 27.7389 25.0218 27.7249C23.319 27.7124 21.636 27.3579 20.0729 26.6823L7.90387 21.3397L1.16397 24.2857C0.792801 24.4726 0.484905 24.7647 0.278721 25.1256C0.0725365 25.4864 -0.0228019 25.8999 0.00460688 26.3146C-0.0101563 26.7266 0.0905903 27.1345 0.295461 27.4923C0.500331 27.8501 0.801161 28.1434 1.16397 28.3392L21.388 37.2377C22.5301 37.7532 23.7688 38.0198 25.0218 38.0198C26.2749 38.0198 27.5135 37.7532 28.6557 37.2377L48.8797 28.3392C49.2505 28.153 49.5582 27.8617 49.7644 27.5016C49.9706 27.1415 50.0661 26.7287 50.039 26.3146C50.039 25.9426 49.9352 24.7789 48.884 24.2857Z" fill="white"/>
<path d="M1.16718 13.7297L21.3955 22.6326C22.5376 23.1481 23.7763 23.4146 25.0294 23.4146C26.2824 23.4146 27.5211 23.1481 28.6632 22.6326L48.8872 13.7297C49.9947 13.2409 50.0422 11.9993 50.0422 11.7052C50.0422 11.411 49.9384 10.1694 48.8872 9.68059L28.6589 0.782027C27.5168 0.266577 26.2781 0 25.025 0C23.772 0 22.5333 0.266577 21.3912 0.782027L1.16718 9.68059C0.0597246 10.1694 0.0078125 11.3374 0.0078125 11.7052C0.0078125 12.0729 0.115962 13.2409 1.16718 13.7297Z" fill="white"/>
<path d="M63.079 39.4915C62.3116 39.5066 61.5479 39.382 60.8251 39.1238C60.2071 38.8953 59.6462 38.5351 59.1813 38.0682C58.7287 37.5975 58.3847 37.0335 58.1733 36.4157C57.9324 35.7205 57.8153 34.9884 57.8272 34.2527V24.9951H56.3045C56.1671 25.0013 56.03 24.9779 55.9024 24.9265C55.7749 24.8752 55.6598 24.797 55.5651 24.6974C55.4704 24.5977 55.3981 24.4788 55.3533 24.3488C55.3084 24.2188 55.292 24.0807 55.3052 23.9439V21.8544L58.156 21.3007L59.2072 16.9271C59.2645 16.6672 59.4171 16.4381 59.6349 16.2852C59.8527 16.1322 60.12 16.0665 60.3839 16.1008H63.1828V21.3353H67.5348V24.9951H63.1828V33.8936C63.1677 34.2608 63.2742 34.6227 63.4856 34.9232C63.5855 35.0567 63.7166 35.1637 63.8675 35.2346C64.0183 35.3055 64.1843 35.3382 64.3508 35.3299C64.6416 35.3366 64.9292 35.2681 65.1857 35.1309C65.2852 35.079 65.3761 35.0314 65.4626 34.9924C65.558 34.9508 65.6613 34.9301 65.7654 34.9319C65.904 34.9262 66.0406 34.9657 66.1548 35.0443C66.2753 35.1443 66.3778 35.2643 66.4576 35.3991L68.0798 37.9384C67.3784 38.4636 66.5887 38.8591 65.7481 39.1065C64.882 39.3644 63.9827 39.4941 63.079 39.4915Z" fill="white"/>
<path d="M76.8018 21.0231C77.9122 21.0088 79.016 21.1964 80.0593 21.5769C81.0108 21.9241 81.8767 22.4714 82.5986 23.1818C83.3288 23.9205 83.8949 24.805 84.2598 25.7774C84.6691 26.8846 84.87 28.0579 84.8525 29.2382C84.8566 29.5678 84.8392 29.8972 84.8006 30.2245C84.7807 30.4362 84.7158 30.6413 84.6102 30.8258C84.5286 30.9701 84.3983 31.0806 84.2425 31.1373C84.0504 31.2021 83.8481 31.2314 83.6455 31.2238H73.3107C73.4838 32.725 73.938 33.8194 74.6778 34.4813C75.4618 35.174 76.4833 35.5367 77.5286 35.4936C78.0722 35.506 78.6143 35.43 79.1335 35.2686C79.5473 35.1341 79.9495 34.9663 80.3362 34.7668C80.6866 34.5808 81.011 34.4164 81.3052 34.265C81.5904 34.1187 81.9061 34.0417 82.2266 34.0401C82.4145 34.0292 82.6021 34.0663 82.7717 34.1481C82.9412 34.2298 83.0871 34.3535 83.1956 34.5073L84.7487 36.4237C84.235 37.0274 83.6326 37.5496 82.962 37.9724C82.3449 38.3601 81.6842 38.6737 80.9937 38.9068C80.3356 39.1279 79.6576 39.2844 78.9691 39.374C78.3306 39.4548 77.6877 39.4967 77.0441 39.4995C75.8391 39.5079 74.6422 39.3014 73.5097 38.8895C72.4298 38.4915 71.4464 37.8694 70.6243 37.0639C69.7694 36.2104 69.1046 35.1858 68.6733 34.0574C68.1717 32.7223 67.9281 31.3043 67.9552 29.8785C67.9502 28.7156 68.1584 27.5617 68.5695 26.4739C68.9627 25.4164 69.5687 24.4507 70.35 23.6367C71.1313 22.8227 72.0712 22.1776 73.1117 21.7413C74.2786 21.2485 75.5353 21.0039 76.8018 21.0231ZM76.9056 24.7219C76.4677 24.6955 76.0289 24.7587 75.6162 24.9074C75.2034 25.0562 74.8252 25.2874 74.5047 25.5871C73.8739 26.287 73.475 27.1649 73.3627 28.1005H80.0506C80.0508 27.6812 79.9955 27.2637 79.8862 26.8589C79.783 26.4656 79.6004 26.0976 79.3498 25.7774C79.088 25.4502 78.7552 25.1868 78.3765 25.0074C77.9137 24.8033 77.4111 24.7058 76.9056 24.7219Z" fill="white"/>
<path d="M86.4453 39.2187V21.3004H89.6249C89.8476 21.295 90.0701 21.3182 90.2868 21.3696C90.4454 21.4084 90.5932 21.4823 90.7194 21.5859C90.8464 21.6871 90.9423 21.8221 90.9963 21.9752C91.0701 22.164 91.1251 22.3597 91.1606 22.5593L91.4548 24.2377C92.0336 23.3051 92.7837 22.4905 93.6654 21.8368C94.4424 21.2692 95.381 20.966 96.3432 20.9716C97.0487 20.9364 97.7449 21.144 98.3158 21.56L97.6237 25.4966C97.6015 25.6964 97.5022 25.8796 97.3468 26.0071C97.1822 26.1129 96.9885 26.1643 96.7931 26.1542C96.5604 26.15 96.3287 26.1239 96.1009 26.0763C95.771 26.0189 95.4364 25.9928 95.1016 25.9984C93.6971 25.9984 92.5911 26.7468 91.7836 28.2436V39.2359L86.4453 39.2187Z" fill="white"/>
<path d="M99.2227 39.2188V21.3005H102.402C102.626 21.2953 102.85 21.3186 103.068 21.3698C103.227 21.4095 103.374 21.4833 103.501 21.5861C103.627 21.6885 103.722 21.823 103.778 21.9754C103.848 22.1655 103.903 22.3608 103.942 22.5594L104.236 24.2379C104.814 23.3046 105.565 22.4898 106.447 21.837C107.224 21.2688 108.163 20.9655 109.125 20.9718C109.829 20.9358 110.524 21.1436 111.093 21.5601L110.401 25.4968C110.38 25.696 110.283 25.8793 110.128 26.0072C109.964 26.113 109.77 26.1645 109.575 26.1543C109.342 26.1506 109.11 26.1245 108.883 26.0764C108.551 26.0191 108.215 25.993 107.879 25.9986C106.474 25.9986 105.368 26.747 104.561 28.2438V39.2361L99.2227 39.2188Z" fill="white"/>
<path d="M117.543 21.3H112.188V39.2183H117.543V21.3Z" fill="white"/>
<path d="M117.609 13.3967H112.254V19.505H117.609V13.3967Z" fill="white"/>
<path d="M121.169 39.2186V24.9817L119.992 24.7395C119.639 24.6669 119.306 24.5194 119.015 24.3069C118.889 24.202 118.79 24.069 118.725 23.9187C118.661 23.7684 118.632 23.605 118.643 23.4417V21.3349H121.169V21.0754C121.163 20.0272 121.352 18.987 121.727 18.0082C122.1 17.0496 122.693 16.1918 123.457 15.5035C124.331 14.7424 125.351 14.1682 126.455 13.8164C127.855 13.3782 129.315 13.1693 130.781 13.1977C131.301 13.1977 131.837 13.2237 132.391 13.2756C132.873 13.3171 133.351 13.3937 133.823 13.5049L133.65 16.2216C133.648 16.35 133.605 16.4745 133.527 16.5766C133.449 16.6787 133.34 16.753 133.217 16.7883C132.946 16.8832 132.66 16.9301 132.373 16.9267C131.376 16.9084 130.379 17.0013 129.401 17.2036C128.729 17.3393 128.094 17.6198 127.541 18.0255C127.098 18.3727 126.768 18.8441 126.594 19.3796C126.404 19.984 126.314 20.6151 126.326 21.2484V21.3349H137.694V39.2186H132.365V24.9947H126.525V39.2186H121.169Z" fill="white"/>
<path d="M144.907 29.9571L139.136 21.3052H144.288C144.574 21.2867 144.861 21.3371 145.123 21.4522C145.322 21.5698 145.487 21.7386 145.599 21.9411L148.796 27.2491C148.865 27.0403 148.952 26.8377 149.055 26.6434C149.159 26.4488 149.272 26.2411 149.402 26.0205L151.681 22.0189C151.796 21.7903 151.969 21.5962 152.183 21.4566C152.388 21.3396 152.622 21.2826 152.858 21.2922H157.764L151.993 29.7062L158.006 39.2234H152.858C152.53 39.2384 152.206 39.1408 151.941 38.9465C151.713 38.7633 151.519 38.5406 151.37 38.289L148.173 32.795C148.119 32.9849 148.049 33.17 147.965 33.3487C147.89 33.5147 147.803 33.6751 147.706 33.8289L145.08 38.289C144.937 38.5378 144.749 38.7579 144.526 38.9379C144.282 39.1345 143.974 39.2359 143.661 39.2234H138.902L144.907 29.9571Z" fill="white"/>
<path d="M160.449 39.1957V34.5849H164.797V39.1957H160.449Z" fill="white"/>
<path d="M174.148 39.5909C172.896 39.5909 171.809 39.3823 170.887 38.9651C169.965 38.548 169.251 37.9552 168.746 37.1867C168.241 36.3963 167.989 35.4851 167.989 34.4532C167.989 33.4651 168.208 32.5869 168.648 31.8184C169.087 31.028 169.767 30.3693 170.689 29.8424C171.612 29.3154 172.775 28.9422 174.18 28.7226L180.043 27.7675V31.0609L175.004 31.9172C174.148 32.0709 173.511 32.3454 173.094 32.7406C172.676 33.1358 172.468 33.6518 172.468 34.2885C172.468 34.9033 172.698 35.3973 173.159 35.7705C173.643 36.1218 174.235 36.2975 174.938 36.2975C175.838 36.2975 176.629 36.1108 177.309 35.7376C178.012 35.3424 178.55 34.8045 178.923 34.1238C179.318 33.4432 179.516 32.6967 179.516 31.8843V27.2735C179.516 26.505 179.208 25.8683 178.594 25.3633C178.001 24.8364 177.21 24.5729 176.222 24.5729C175.3 24.5729 174.477 24.8254 173.752 25.3304C173.05 25.8134 172.534 26.4611 172.204 27.2735L168.68 25.5609C169.032 24.6168 169.581 23.8044 170.327 23.1238C171.096 22.4212 171.996 21.8723 173.028 21.4771C174.06 21.0819 175.179 20.8843 176.387 20.8843C177.858 20.8843 179.154 21.1587 180.273 21.7076C181.393 22.2346 182.26 22.9811 182.875 23.9472C183.512 24.8913 183.83 26.0001 183.83 27.2735V39.1957H179.746V36.1328L180.668 36.0669C180.207 36.8354 179.659 37.4831 179.022 38.01C178.385 38.515 177.66 38.9102 176.848 39.1957C176.036 39.4592 175.136 39.5909 174.148 39.5909Z" fill="white"/>
<path d="M185.677 39.1957V21.2795H189.991V39.1957H185.677Z" fill="white"/>
<path d="M185.68 14.6593V19.2701H189.994V14.6593H185.68Z" fill="white"/>
</svg>
</div>

      <div id='welcome-container'>
      <span id='welcome-text' >ACCOUNT SECURITY</span>
      </div>

      <div id='desc-welcome-container'>
      <span id='title-totp' >Enhance Your Account Security</span>
      <span id='description' >Follow the steps below to continue securely.</span>
      
      </div>
  </div>


</div>

<div id="right-side">
    <div id='two-factor-container'>  

     <div id='login-header'>
  <span id='login-header-title'>3-Step Verification Process</span>
 </div>
    <div id='divider'></div>

    <div id='two-factor-content'>
      <div class='authentificator-app-container'>
        <div>
            <span class="two-factor-content-title"><span class='two-factor-content-title-number'>01.</span> Download an Authenticator Application </span>
        </div>

        <p class='two-factor-content-desc'>Install one of these authenticator application:</p>

        <div class='authenticator-app-container'>
            <div class="authenticator-app-container-content">
                <svg width="4" height="26" viewBox="0 0 4 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="11" width="4" height="4" fill="#80358A"/>
                </svg>
                <span class="authenticator-app-container-content-title">Google Authenticator</span>
            </div>
            <div id='divider'></div>
            <div class="authenticator-app-container-content">
                <svg width="4" height="26" viewBox="0 0 4 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="11" width="4" height="4" fill="#80358A"/>
                </svg>
                <span class="authenticator-app-container-content-title">Microsoft Authenticator</span>
            </div>
            <div id='divider'></div>
            <div class="authenticator-app-container-content">
                <svg width="4" height="26" viewBox="0 0 4 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="11" width="4" height="4" fill="#80358A"/>
                </svg>
                <span class="authenticator-app-container-content-title">FreeOTP</span>
            </div>
        </div>

      </div>

    <div  id='step-two-qrCode'>
      <div  class='step-two-container'>
        <div>
            <span class="two-factor-content-title"><span class='two-factor-content-title-number'>02.</span> Scan the QR Code </span>
        </div>

        <p class='two-factor-content-desc'>Scan the QR code below using your authenticator application:</p>
      </div>
      

        <div class='qr-code-container'>
            <img class='qr-code-image' src="data:image/png;base64,${totp.totpSecretQrCode}" alt="QR Code"/>
        </div>

        <div class='tag-container'>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 14C3.1386 14 0 10.8614 0 7C0 3.1386 3.1386 0 7 0C10.8614 0 14 3.1386 14 7C14 10.8614 10.8614 14 7 14Z" fill="#8D9598"/>
                <path d="M6.99618 8.13972C6.72921 8.13972 6.50781 7.91833 6.50781 7.65135V4.39554C6.50781 4.12856 6.72921 3.90717 6.99618 3.90717C7.26316 3.90717 7.48456 4.12856 7.48456 4.39554V7.65135C7.48456 7.91833 7.26316 8.13972 6.99618 8.13972Z" fill="white"/>
                <path d="M7.00273 10.2556C6.91807 10.2556 6.83342 10.2361 6.75528 10.2035C6.67714 10.171 6.60552 10.1254 6.5404 10.0668C6.4818 10.0017 6.43621 9.93654 6.40366 9.85189C6.3711 9.77375 6.35156 9.6891 6.35156 9.60445C6.35156 9.5198 6.3711 9.43515 6.40366 9.35701C6.43621 9.27887 6.4818 9.20724 6.5404 9.14212C6.60552 9.08352 6.67714 9.03794 6.75528 9.00538C6.91156 8.94026 7.09389 8.94026 7.25017 9.00538C7.32831 9.03794 7.39993 9.08352 7.46505 9.14212C7.52366 9.20724 7.56924 9.27887 7.6018 9.35701C7.63435 9.43515 7.65389 9.5198 7.65389 9.60445C7.65389 9.6891 7.63435 9.77375 7.6018 9.85189C7.56924 9.93654 7.52366 10.0017 7.46505 10.0668C7.39993 10.1254 7.32831 10.171 7.25017 10.2035C7.17203 10.2361 7.08738 10.2556 7.00273 10.2556Z" fill="white"/>
            </svg>

            <span>Remove the existing authenticator entry before scanning the new QR code.</span>
        </div>

        <div class="unable-scan-btn-container">
            <a id='unable-btn' class='unable-scan-btn'>Unable to Scan?</a>
        </div>
</div>
        <div id='step-two-code' class='step-two-container hide-element'>
            <div class='two-factor-content-title-container'>
                <span class="two-factor-content-title"><span class='two-factor-content-title-number'>02.</span> Enter the Setup Key </span>
            </div>

            <p class='two-factor-content-desc'>Enter the setup key below in your authenticator application:</p>

            <div>
                <div class='totpSecret-input-container'>
                    <span class='setup-key-title'>Setup Key</span>
                    <div class='totpSecret-input'>
                        <span id='totp-code' class='totpSecret-code'>${totp.totpSecret}</span>
                       <div id='copy-icon'></div>
                    </div>
                </div>
            </div>

            <div class='configuration-values-container'>
                <span class='configuration-values-title'><strong>Configuration Values</strong> <span class='configuration-values-text'>(If Needed)</span></span>
                <span class='configuration-values-desc'>Use these settings if required by your authenticator application:</span>
            </div>

            <div class='configuration-settings-container'>
                <div class='configuration-settings'>
                    <div class='configuration-settings-item'>
                        <svg width="4" height="26" viewBox="0 0 4 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect y="11" width="4" height="4" fill="#80358A"/>
                        </svg>
                        <span class='title'>Type</span>
                    </div>
                    <span class='value'>Time-based</span>
                </div>
                <div id='divider'></div>
                <div class='configuration-settings'>
                    <div class='configuration-settings-item'>
                        <svg width="4" height="26" viewBox="0 0 4 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect y="11" width="4" height="4" fill="#80358A"/>
                        </svg>
                        <span class='title'>Algorithm</span>
                    </div>
                    <span class='value'>SHA1</span>
                </div>
                <div id='divider'></div>
                 <div class='configuration-settings'>
                    <div class='configuration-settings-item'>
                        <svg width="4" height="26" viewBox="0 0 4 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect y="11" width="4" height="4" fill="#80358A"/>
                        </svg>
                        <span class='title'>Digits</span>
                    </div>
                    <span class='value'>6</span>
                </div>
                <div id='divider'></div>
                 <div class='configuration-settings'>
                    <div class='configuration-settings-item'>
                        <svg width="4" height="26" viewBox="0 0 4 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect y="11" width="4" height="4" fill="#80358A"/>
                        </svg>
                        <span class='title'>Interval</span>
                    </div>
                    <span class='value'>30 seconds</span>
                </div>
            </div>

             <div class="unable-scan-btn-container">
            <a id='scan-qr-code-btn' class='unable-scan-btn'>Scan QR Code Instead</a>
        </div>
      </div>
       
        
        <div class='step-three-container'>
            <div>
                <span class="two-factor-content-title"><span class='two-factor-content-title-number'>03.</span> Enter the 6-digit code </span>
            </div>

            <p class='two-factor-content-desc'>Enter the 6-digit code from your authenticator application:</p>
        </div>

        <form id="kc-totp-settings-form" action="${url.loginAction}" method="post">
         <div id='input-form'>
            <label for="totp" class="sr-only">6 Digits Code *</label>
            <input
                type="text"
                name="totp"
                placeholder="Enter your 6-digits code without spaces"
                autocomplete="totp"
                id="totp"
                inputmode="numeric"

            />
            <div>

            <#if message?has_content && message.type == "error">
                <span id="input-error-msg" class="error-message">
                    Invalid code. Please make sure you entered the 6-digit code correctly without spaces.
                </span>
            <#else>
                <span id="input-error-msg" class="error-message"></span>
            </#if>
               
            </div>

  
        </div>
    

          <div id='input-form'>
            <label for="userLabel" class="sr-only">Device Name </label>
            <input
                type="text"
                name="userLabel"
                placeholder="Enter your device name"
                id="userLabel"
            />
        </div>

        <input type="hidden" name="totpSecret" value="${totp.totpSecret}" />

            <div id="logout-sessions-form">
        <label class='checkbox-container'>
            <input
                type="checkbox"
                name="logout-sessions"
                value="on"
            />
            <span class='checkbox-title'>Sign out from other devices</span>
        </label>
    </div>

       <div class='confirm-btn-container'>
        <button id='confirm-btn'  class='confirm-btn' type="submit">
        <span>CONFIRM</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.6707 3.97636L1.64706 14L0 12.353L10.0237 2.3293H1.1889V0H14V12.8111H11.6707V3.97636Z" fill="white"/>
</svg>

        </button>
        </div>


        </form>
    </div>

      
    </div>
</div>

<script src="${url.resourcesPath}/js/login-config-totp.js"></script>
</body>
</html>
