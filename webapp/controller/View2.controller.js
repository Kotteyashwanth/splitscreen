sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "project7/model/formatter"
], function (Controller, JSONModel, Filter, FilterOperator, formatter) {
  "use strict";

  return Controller.extend("project7.controller.View2", {

    formatter: formatter,

    onInit: function () {
      var oSelectedModel = new JSONModel({});
      this.getView().setModel(oSelectedModel, "selectedModel");
    },

    onSelect: function (oEvent) {
      var oItem = oEvent.getParameter("listItem");
      var oData = oItem.getBindingContext().getObject();

      this.getView().getModel("selectedModel").setData(oData);

      this.byId("tableBox").setWidth("40%");
      this.byId("detailBox").setWidth("60%");
      this.byId("detailBox").setVisible(true);
    },

    onSearch: function (oEvent) {
      var sValue = oEvent.getParameter("newValue");
      var oTable = this.byId("toyTable");
      var oBinding = oTable.getBinding("items");

      var oFilter = new Filter("name", FilterOperator.Contains, sValue);
      oBinding.filter([oFilter]);
    },

    onBackToTable: function () {
      this.byId("detailBox").setVisible(false);
      this.byId("tableBox").setWidth("100%");
      this.byId("detailBox").setWidth("0%");
    }

  });
});