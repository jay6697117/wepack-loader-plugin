module.exports = function (source) {
  console.log('this', this)
  const callback = this.async();
  setTimeout(() => {
    console.log('-------------4:异步------------');
    console.log(source.replace(/;/g, ''));
    console.log('-------------5:异步------------');
    callback(null, source.replace(/;/g, ''));
  }, 5000);
};
