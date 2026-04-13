sap.ui.define([], function () {
  "use strict";

  return {

    priceState: function (value) {
      console.log("VALUE:", value); // 🔥 debug

      if (!value) return "None";

      var num = parseInt(value.toString().replace("₹", ""));

      if (num >= 1000) {
        return "Error";
      } else {
        return "Success";
      }
    }

  };
});