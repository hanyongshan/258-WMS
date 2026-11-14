import Vue from 'vue';
import App from './App.vue';
import store from './store';
import router from './router';
import permission from './utils/permission';
import { MAP_KEY, LICENSE_CODE } from '@/config/setting';
import EleAdmin from 'ele-admin';
import './styles/index.scss';
import VueClipboard from 'vue-clipboard2';
import i18n from './i18n';
import request from '@/utils/request';
import { Splitpanes, Pane } from 'splitpanes';
import 'splitpanes/dist/splitpanes.css';
import * as echarts from 'echarts';
import dataV from '@jiaminghi/data-view';
import Icon from 'vue-awesome/components/Icon';
import clientUtil from './skutils/client-util';
import DialogDirective from 'ele-admin/packages/utils/dialog-directive';
import './assets/scss/font_4690860_3dr606fiquw/iconfont.css';
import './assets/scss/font_4690860_wv71qeg36q/iconfont.css';
import './assets/scss/font_4690860_gcqdr0vxmy/iconfont.css';
import './assets/scss/font_4690860_2fj88ptzayy/iconfont.css';
import './assets/scss/font_4690860_uqfgazil8vr/iconfont.css';
import Print from 'vue-print-nb';
Vue.use(Print);

Vue.use(DialogDirective);

Vue.prototype.$clientUtil = clientUtil;

Vue.prototype.$echarts = echarts;

Vue.prototype.$http = request;

Vue.config.productionTip = false;

Vue.component('Splitpanes', Splitpanes);
Vue.component('Pane', Pane);

Vue.use(EleAdmin, {
  response: {
    dataName: 'list'
  },
  mapKey: MAP_KEY,
  license: LICENSE_CODE,
  i18n: (key, value) => i18n.t(key, value)
});

Vue.use(permission);

Vue.use(VueClipboard);

Vue.component('icon', Icon);
Vue.use(dataV);

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App)
}).$mount('#app');
