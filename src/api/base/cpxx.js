import request from '@/utils/request';

export async function list(queryParams) {
  const res = await request.post('/wms/servlet/server/system/querycpxx', queryParams, {
    headers: { class: '2022', method: '2' }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export function detail(id) {
  return request({
    url: '/mall-sms/api/v1/adverts/' + id,
    method: 'get'
  });
}

export function add(data) {
  return request({
    url: '/wms/servlet/base/addCpxx',
    method: 'post',
    data: JSON.stringify(data),
    headers: {
      class: '2022',
      method: '5'
    }
  });
}

export function update(data) {
  return request({
    url: '/wms/servlet/base/updateCpxx',
    method: 'put',
    data: data,
    headers: {
      class: '2022',
      method: '6'
    }
  });
}

export function del(ids) {
  return request({
    url: '/wms/servlet/base/delCpxx',
    method: 'put',
    headers: {
      class: '2022',
      method: '7',
      json: JSON.stringify({ cpbh: ids })
    }
  });
}

export function patch(id, data) {
  return request({
    url: '/mall-sms/api/v1/adverts/' + id,
    method: 'patch',
    data: data
  });
}

/**
 * 检查产品编号是否存在
 * @param field 检查的字段
 * @param value 字段的值
 * @param id 修改时的id
 */
export async function checkExistence(field, value, id) {
  const res = await request.post(
    '/wms/servlet/server/base/cpbh/existence',
    { field: field, value: value, id: id },
    {
      headers: {
        class: '2021',
        method: '2005'
      }
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
