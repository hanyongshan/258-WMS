import axios from '@/utils/request';

export async function getBackupInfo(params) {
  const res = await axios.get('/wms/servlet/server/system/dbbackup/getBackupInfo', {headers: {
    'class':'4000',
    'method':'13',
    'json': params==undefined?'{}': params
  }});
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function start(data) {
    const res = await axios.post('/wms/servlet/server/system/dbbackup/start', data,
    {headers: {
      'class':'4000',
      'method':'17'
    }});
    if (res.data.code === 0) {
      return res.data.message;
    }
    return Promise.reject(new Error(res.data.message));
  }

  export async function stop(params) {
    const res = await axios.post('/wms/servlet/server/system/dbbackup/stop', params,
    {headers: {
      'class':'4000',
      'method':'20',
      'json': params==undefined?'{}': params
    }});
    if (res.data.code === 0) {
      return res.data.message;
    }
    return Promise.reject(new Error(res.data.message));
  }

  export async function backup(data) {
    const res = await axios.post('/wms/servlet/server/system/dbbackup/backup', data,
    {headers: {
      'class':'4000',
      'method':'19'
    }});
    if (res.data.code === 0) {
      return res.data.message;
    }
    return Promise.reject(new Error(res.data.message));
  }