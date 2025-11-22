module.exports = function (source) {
  console.log('---------------1---------------')
  console.log(source)
  console.log('---------------2---------------')
  console.log(source.replace(/var/g, 'const'))
  console.log('---------------3---------------')
  return source.replace(/var/g, 'const');
};
