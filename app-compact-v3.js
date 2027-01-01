const translations = {
 zh: {
  metaDescription:"Wall-E AI 网页烧录器，浏览器直接给 XIAO ESP32-S3 Sense 安装完整固件。",
  ogDescription:"插入 USB。唤醒瓦力。",
  heroTitle:"插入USB接口。<br>唤醒<em>瓦力</em>。",
  heroDescription:"Wall-E AI 官方网页安装程序，无需 VS Code 或额外烧录软件。",
  webInstaller:"网页安装器", readyToFlash:"完整固件安装器",
  checkingBrowser:"正在检测浏览器…", browserReady:"已就绪 · 可烧录",
  useDesktopBrowser:"请用电脑版 Chrome 或 Edge 打开", httpsRequired:"安装页面需要 HTTPS",
  installButton:"连接设备并安装固件",
  unsupportedBrowser:"当前设备不支持网页烧录，请使用电脑版 Chrome 或 Edge。",
  openNewTab:"请在新标签页打开安装页以授予 USB 权限。",
  usbHint:"已有支持 OTA 的小车可联网重启更新。USB 烧录时如需保留设置，请勿勾选 Erase device。未授权设备需扫码付款并等待放行。",
  realRobotAltOne:"Wall-E AI 小车实拍", realRobotAltTwo:"Wall-E AI 小车实拍",
  threeSteps:"三步搞定", localProcess:"整个安装过程都在您的本地计算机上运行。",
  stepOneTitle:"连接 USB 电缆", stepOneBody:"用可传输数据的 USB 线连接 XIAO ESP32-S3 Sense。",
  stepTwoTitle:"选择您的设备", stepTwoBody:"点击安装并选择 ESP32-S3 的 USB/JTAG 端口。",
  stepThreeTitle:"醒吧，瓦力", stepThreeBody:"烧录中请勿拔线，完成后设备将自动重启。",
  beforeStart:"安装前须知", fullInstall:"双分区固件，<br>支持无线升级。",
  board:"板", format:"格式", verification:"验证", buildVerified:"镜像校验通过",
  importantNote:"重要提示", wifiWarning:"仅适用 XIAO ESP32-S3 Sense 8 MB 双分区版。安装前请备份，断开电机电源，升级期间保持供电。首次配网请连接屏幕显示的 Wall-E 热点。",
  designedBy:"设计 & 开发 by Harry", installerOnline:"安装器在线"
 },
 en: {
  metaDescription:"Install Wall-E AI firmware for XIAO ESP32-S3 Sense directly from your browser.",
  ogDescription:"Plug in USB. Wake up Wall-E.",
  heroTitle:"Plug in USB.<br>Wake up <em>Wall‑E.</em>",
  heroDescription:"The official installer for Wall-E AI by Harry. No VS Code or separate flashing software required.",
  webInstaller:"WEB INSTALLER", readyToFlash:"Full firmware installer",
  checkingBrowser:"Checking your browser…", browserReady:"Ready to flash",
  useDesktopBrowser:"Open this page in Chrome or Edge on a computer", httpsRequired:"The installer requires a secure HTTPS connection",
  installButton:"Connect and install firmware",
  unsupportedBrowser:"This device does not support browser installation. Use Chrome or Edge on a computer.",
  openNewTab:"Open the installer in a new tab to grant USB access.",
  usbHint:"Compatible cars can update over Wi-Fi on restart. Leave Erase device unchecked to keep settings. Unlicensed devices require QR payment and approval.",
  realRobotAltOne:"The real Wall-E AI robot", realRobotAltTwo:"The real Wall-E AI robot",
  threeSteps:"Ready in three steps", localProcess:"The entire installation runs locally on your computer.",
  stepOneTitle:"Connect the USB cable", stepOneBody:"Connect the XIAO ESP32‑S3 Sense using a USB data cable.",
  stepTwoTitle:"Select your device", stepTwoBody:"Click install and select the ESP32‑S3 USB/JTAG port.",
  stepThreeTitle:"Wake up Wall‑E", stepThreeBody:"Do not unplug the cable while flashing. The device will restart automatically.",
  beforeStart:"BEFORE YOU BEGIN", fullInstall:"Dual-slot firmware<br>with OTA updates.",
  board:"Board", format:"Format", verification:"Verification", buildVerified:"Image verified",
  importantNote:"Important note", wifiWarning:"For the 8 MB dual-slot XIAO ESP32-S3 Sense only. Back up first, disconnect motor power and keep USB power on during installation. For initial Wi-Fi setup, use the hotspot shown on the screen.",
  designedBy:"Designed & built by Harry", installerOnline:"Installer online"
 }
};
const browserStatus=document.querySelector("[data-browser-status]");
const installerPanel=document.querySelector("[data-installer-panel]");
const languageButtons=document.querySelectorAll("[data-language]");
const secureAndSerial=window.isSecureContext && "serial" in navigator;
let currentLanguage="zh";
function updateBrowserStatus(){
 const copy=translations[currentLanguage];
 if(secureAndSerial){browserStatus.textContent=copy.browserReady;browserStatus.dataset.state="ready";return}
 browserStatus.textContent=window.isSecureContext?copy.useDesktopBrowser:copy.httpsRequired;
 browserStatus.dataset.state="blocked";installerPanel.dataset.unsupported="true";
}
function setLanguage(language,remember=true){
 currentLanguage=translations[language]?language:"zh";
 const copy=translations[currentLanguage];
 document.documentElement.lang=currentLanguage;
 document.title="Wall-E AI — Web Installer";
 document.querySelector('meta[name="description"]').content=copy.metaDescription;
 document.querySelector('meta[property="og:description"]').content=copy.ogDescription;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const v=copy[el.dataset.i18n];if(v)el.textContent=v});
 document.querySelectorAll("[data-i18n-html]").forEach(el=>{const v=copy[el.dataset.i18nHtml];if(v)el.innerHTML=v});
 document.querySelectorAll("[data-i18n-alt]").forEach(el=>{const v=copy[el.dataset.i18nAlt];if(v)el.alt=v});
 languageButtons.forEach(b=>{const on=b.dataset.language===currentLanguage;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});
 updateBrowserStatus();
 if(remember)localStorage.setItem("wall-e-language",currentLanguage);
}
languageButtons.forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.language)));
try{localStorage.removeItem("wall-e-language")}catch(e){}
setLanguage(new URLSearchParams(location.search).get('lang')==='en'?'en':'zh',false);
function showNotes(){if(location.hash==='#updates'){const notes=document.querySelector('#updates');notes.open=true;notes.scrollIntoView({block:'start'})}}
window.addEventListener('hashchange',showNotes);showNotes();
document.querySelector("[data-year]").textContent=new Date().getFullYear();
