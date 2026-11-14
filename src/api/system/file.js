import request from '@/utils/request';

export function del(path) {
  return request({
    url: '/youlai-admin/api/v1/files',
    method: 'delete',
    params: { path: path }
  });
}

export function add(data) {
  console.log(data);
  return request({
    url: '/wms/servlet/file/add',
    method: 'post',
    headers: {
      class: '2022',
      method: '1',
      json: data
    }
  });
}
