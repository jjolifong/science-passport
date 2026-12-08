/* 섞기, 무작위 고르기 */
(function (SP) {
  'use strict';

  function randInt(n) { return Math.floor(Math.random() * n); }   // 0 ~ n-1

  SP.rng = {
    randInt: randInt,
    randomOf: function (list) { return list[randInt(list.length)]; },
    // 피셔-예이츠. 원본은 건드리지 않고 새 배열을 돌려줌
    shuffle: function (list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = randInt(i + 1);
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
  };
})(window.SP);
