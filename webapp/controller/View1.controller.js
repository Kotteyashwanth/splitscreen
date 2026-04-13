sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/Fragment",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], function (Controller, Fragment, JSONModel, MessageToast) {
  "use strict";

  return Controller.extend("project7.controller.View1", {

    onInit: function () {
      var oData = {
        name: "Teddy Bear",
        price: "₹499",
        category: "Soft Toy"
      };

      var oModel = new JSONModel(oData);
      this.getView().setModel(oModel, "formModel");
    },

    onOpenDialog: function () {
      var that = this;

      if (!this._dialog) {
        Fragment.load({
          name: "project7.fragment.StaticDialog",
          controller: this
        }).then(function (oDialog) {
          that._dialog = oDialog;
          that.getView().addDependent(oDialog);

          Fragment.load({
            name: "project7.fragment.DynamicForm",
            controller: that
          }).then(function (oForm) {
            that._dialog.getContent()[0].addItem(oForm);
          });

          that._dialog.open();
        });
      } else {
        this._dialog.open();
      }
    },

    onCloseDialog: function () {
      this._dialog.close();
    },

    onSubmit: function () {
      MessageToast.show("Updated!");
      this._dialog.close();
    },

    onNavToPage2: function () {
      this.getOwnerComponent().getRouter().navTo("view2");
    }

  });
});