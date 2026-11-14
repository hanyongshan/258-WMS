
import axios from '@/utils/request';

/**
 * 删除入库空托盘指令
 * @param 
 */
 export async function removektpcrk(data) {

  const res = await axios.post('/wms/servlet/server/tray/del', 
  data,{headers: {
      'class':'2500',
      'method':'2'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 完成入库空托盘指令
 * @param 
 */
 export async function finishktpcrk(data) {
  const res = await axios.post('/wms/servlet/server/tray/finish', 
  data,{headers: {
      'class':'2500',
      'method':'2'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加入库空托盘指令
 * @param data 空托盘指令
 */
 export async function addktpcrk(data) {
  const res = await axios.post('/wms/servlet/server/tray/add', 
  data,{headers: {
      'class':'2500',
      'method':'3'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改入库空托盘指令
 * @param data 空托盘指令
 */
 export async function updatektpcrk(data) {
  const res = await axios.post('/wms/servlet/server/tray/edit', 
  data,{headers: {
      'class':'2500',
      'method':'3'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}


/**
 * 修改入库空托盘指令
 * @param data 空托盘指令
 */
 export async function executeInst(data) {
  const res = await axios.post('/wms/servlet/server/tray/putins', 
  data,{headers: {
      'class':'2500',
      'method':'2'
    }}
  );
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}



