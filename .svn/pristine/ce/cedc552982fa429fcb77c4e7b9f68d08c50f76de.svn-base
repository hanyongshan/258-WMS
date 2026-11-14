function isNull(obj) {
  let str = String(obj);
  if (
    str === 'undefined' ||
    str === 'null' ||
    str === '' ||
    !str ||
    !/[^\s]/.test(str)
  ) {
    return true;
  }
  if (typeof obj === 'object') {
    let json = JSON.stringify(obj);
    if (json === '{}') {
      return true;
    }
    if (json === '[]') {
      return true;
    }
    return false;
  } else {
    return false;
  }
}
function AntiSqlValid(oField) {
  oField = oField.toLowerCase()
  let re = /select |update |delete |truncate |join |union |exec |insert |drop |count | and | or |mid |from |=|add |&|-- |>|<|%/i;
  if (re.test(oField)) {
    return true;
  } else {
    return false;
  }
}
export default {
  isNull,
  AntiSqlValid
};
