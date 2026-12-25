/* Pure logic, shared by the page and the tests. */
(function (root) {
'use strict';

var VPA = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/;
var LANG = {
  en: { title: 'Scan and pay', foot: 'Works with any UPI app' },
  hi: { title: 'स्कैन करें और भुगतान करें', foot: 'किसी भी UPI ऐप से भुगतान करें' },
  bn: { title: 'স্ক্যান করে পেমেন্ট করুন', foot: 'যেকোনো UPI অ্যাপ দিয়ে পেমেন্ট করুন' },
  ne: { title: 'स्क्यान गरेर भुक्तानी गर्नुहोस्', foot: 'जुनसुकै UPI एपबाट भुक्तानी गर्नुहोस्' }
};
function check(vpa, amount) {
  if (vpa && !VPA.test(vpa)) return 'This does not look like a UPI ID. It should look like name@bank.';
  if (amount && !(parseFloat(amount) > 0)) return 'Amount must be more than zero.';
  return '';
}
function link(o) {
  if (!o.vpa || check(o.vpa, o.amount)) return '';
  return 'upi://pay?pa=' + encodeURIComponent(o.vpa) + (o.name ? '&pn=' + encodeURIComponent(o.name) : '') +
    (o.amount ? '&am=' + parseFloat(o.amount).toFixed(2) : '') + '&cu=INR' + (o.note ? '&tn=' + encodeURIComponent(o.note) : '');
}
var Core = { LANG: LANG, check: check, link: link };

if (typeof module === 'object') module.exports = Core; else root.Core = Core;
})(this);
