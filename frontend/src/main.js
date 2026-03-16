import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import VueFluent from "@creatorsn/vfluent3";
import '@creatorsn/vfluent3/style.css';

import PowerEditor from "@creatorsn/powereditor3";
import "@creatorsn/powereditor3/powereditor3.css";

import apiPlugin from '@/axios'
import { initAxiosWithConfig } from '@/axios/config'

const urlParams = new URLSearchParams(window.location.search)
const initialApiBaseUrl = urlParams.get('dcaiApiBase')
if (initialApiBaseUrl) {
    initAxiosWithConfig({ apiBaseUrl: initialApiBaseUrl })
}

const app = createApp(App)
app.use(VueFluent);

app.use(PowerEditor);

app.use(createPinia())
app.use(router)

app.config.globalProperties.$Go = (str) => {
    router.push(str)
}

app.config.globalProperties.$Back = () => {
    router.back()
}

app.config.globalProperties.$Jump = (str) => {
    window.open(str)
}

app.config.globalProperties.$Guid = () => {
    let guid = app.config.globalProperties.$SUtility.Guid();
    guid = guid.split('-')[0];
    return guid;
}

app.use(apiPlugin);

app.mount('#app')

// PostMessage bridge: receive JWT + apiBaseUrl from dcai-demo-platform host
window.addEventListener('message', (event) => {
    if (event.data?.type === 'DCAI_INIT') {
        initAxiosWithConfig({
            token: event.data.token,
            apiBaseUrl: event.data.apiBaseUrl,
        })
    }
})
